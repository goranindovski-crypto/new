/* =========================================================================
   core/store.js — ЦЕНТРАЛНА МЕМОРИЈА, ДОЗВОЛИ И БЕКАП (Дневен ритам · 2028)
   • Единствен `userState` објект (localStorage + подготвен Cloud / Supabase hook)
   • Автоматска миграција од старите V3 клучеви (ниту 1 податок не се губи)
   • Централен систем за дозволи: DR_STORE.can("editExisting") за Free / PRO / VIP / Coach
   • Overlay поддршка: сопствени артикли, рецепти, вежби, суплементи, ритуали и overrides
   • Кеш и автоматско освежување на цени (prices.json / pazarluk.mk Worker)
   • Универзален JSON Бекап (чита и V4 и стари V3 бекапи) и Ресет
   ========================================================================= */
(function (global) {
  "use strict";

  var DATA = global.DR_DATA || {};
  var CFG = DATA.CONFIG || {};
  var STORAGE_CFG = CFG.STORAGE || {};
  var STATE_KEY = STORAGE_CFG.stateKey || "dneven_ritam_2028_state_v4";
  var PRICES_CACHE_KEY = "dneven_ritam_2028_prices_v1";

  var listeners = [];
  var cloudAdapter = null;
  var state = null;

  /* =======================================================================
     1. ПОМОШНИ ФУНКЦИИ ЗА БЕЗБЕДНО КОПИРАЊЕ И ДАТУМИ
     ======================================================================= */
  function safeClone(obj) {
    try {
      return JSON.parse(JSON.stringify(obj));
    } catch (err) {
      return obj;
    }
  }

  function toDateKey(d) {
    var dt = d instanceof Date ? d : new Date();
    var y = dt.getFullYear();
    var m = String(dt.getMonth() + 1).padStart(2, "0");
    var day = String(dt.getDate()).padStart(2, "0");
    return y + "-" + m + "-" + day;
  }

  function clampWakeHour(val) {
    var tl = CFG.TIMELINE || {};
    var minH = tl.minWakeHour != null ? tl.minWakeHour : 4;
    var maxH = tl.maxWakeHour != null ? tl.maxWakeHour : 12;
    var defH = tl.defaultWakeHour != null ? tl.defaultWakeHour : 8;
    var n = parseInt(val, 10);
    if (isNaN(n) || n < minH || n > maxH) return defH;
    return n;
  }

  function normalizeDietId(id) {
    var raw = String(id || "").trim();
    /* Компатибилност: ако некој имал стара вредност "fitnes", префрли на "balansirana" */
    if (raw === "fitnes") raw = "balansirana";
    var profiles = Array.isArray(CFG.DIET_PROFILES) ? CFG.DIET_PROFILES : [];
    for (var i = 0; i < profiles.length; i++) {
      if (profiles[i].id === raw) return raw;
    }
    return CFG.DEFAULT_DIET || "mediteranska";
  }

  function normalizeSoundMode(val, legacyMuted) {
    var sCfg = CFG.SOUND || {};
    var opts = Array.isArray(sCfg.options) ? sCfg.options : ["loud", "normal", "off"];
    var str = val != null ? String(val).trim() : "";
    if (opts.indexOf(str) !== -1) return str;
    if (typeof legacyMuted === "boolean") return legacyMuted ? "off" : "normal";
    return sCfg.defaultMode || "normal";
  }

  function normalizeToastMode(val) {
    var tCfg = CFG.TOAST || {};
    var opts = Array.isArray(tCfg.options) ? tCfg.options : ["short", "long", "click"];
    var str = val != null ? String(val).trim() : "";
    if (opts.indexOf(str) !== -1) return str;
    if (str === "5") return "short";
    if (str === "15" || str === "30" || str === "60") return "long";
    return tCfg.defaultMode || "short";
  }

  function buildDefaultBasketToBuy() {
    var map = {};
    var groups = Array.isArray(DATA.MARKET_GROUPS) ? DATA.MARKET_GROUPS : [];
    for (var g = 0; g < groups.length; g++) {
      var items = groups[g].items || [];
      for (var i = 0; i < items.length; i++) {
        if (items[i].buy) map[items[i].id] = true;
      }
    }
    return map;
  }

  /* =======================================================================
     2. ПОЧЕТНА СТРУКТУРА НА userState (V4 ШЕМА)
     ======================================================================= */
  function createDefaultState() {
    var tl = CFG.TIMELINE || {};
    var appCfg = CFG.APP || {};
    var plansCfg = CFG.PLANS || {};
    var soundCfg = CFG.SOUND || {};
    var toastCfg = CFG.TOAST || {};
    var defaultLang = (global.DR_I18N && typeof global.DR_I18N.detectDefaultLanguage === "function")
      ? global.DR_I18N.detectDefaultLanguage()
      : (appCfg.defaultLang || "mk");

    return {
      schemaVersion: appCfg.schemaVersion || 4,
      updatedAt: new Date().toISOString(),

      profile: {
        activeTab: "day",
        wakeHour: tl.defaultWakeHour != null ? tl.defaultWakeHour : 8,
        timelinePreset: tl.defaultPreset || "eu_16_8",
        dietId: normalizeDietId(CFG.DEFAULT_DIET),
        allergens: [],
        lang: defaultLang,
        soundMode: soundCfg.defaultMode || "normal",
        lastSoundMode: "normal",
        toastMode: toastCfg.defaultMode || "short"
      },

      /* Дневни записи по датум ("YYYY-MM-DD") */
      daily: {},

      /* Маркет корпа */
      basket: {
        toBuy: buildDefaultBasketToBuy(),
        qtys: {},
        collapsedGroups: {},
        filter: "all",
        dietOnly: false
      },

      /* UI состојба за Рецепти */
      recipes: {
        slot: "all",
        openIds: {},
        servingsById: {}
      },

      /* UI состојба за Вежби */
      exercises: {
        slot: "all",
        physioOnly: false,
        compactList: false,
        openIds: {}
      },

      /* МОЈ ФОКУС */
      focus: {
        selected: {},
        sets: {},
        collapsedGroups: {},
        filter: "all",
        physioOnly: false
      },

      /* Лични додатоци и измени (Overlay слој за PRO) */
      custom: {
        marketItems: [],
        recipes: [],
        workouts: [],
        supplements: [],
        habits: [],
        timelineOverrides: {},
        overrides: {},
        hiddenIds: {}
      },

      /* Дозволи / План (Free | PRO | VIP | Coach) */
      entitlement: {
        plan: plansCfg.defaultPlan || "free",
        extraFeatures: {},
        expiresAt: null,
        source: "local"
      }
    };
  }

  /* =======================================================================
     3. АВТОМАТСКА МИГРАЦИЈА ОД V3 (СТАРИ КЛУЧЕВИ → ЕДЕН V4 ОБЈЕКТ)
     ======================================================================= */
  function readJsonLS(key) {
    if (!key) return null;
    try {
      var raw = global.localStorage.getItem(key);
      if (!raw) return null;
      var parsed = JSON.parse(raw);
      return (parsed && typeof parsed === "object") ? parsed : null;
    } catch (err) {
      return null;
    }
  }

  function migrateFromLegacyV3(baseState) {
    var lk = STORAGE_CFG.legacyKeys || {};
    var migratedAny = false;

    /* 1. Home */
    var oldHome = readJsonLS(lk.home);
    if (oldHome) {
      migratedAny = true;
      if (oldHome.wakeHour != null) baseState.profile.wakeHour = clampWakeHour(oldHome.wakeHour);
      if (oldHome.activeTab === "food" || oldHome.activeTab === "workout") {
        baseState.profile.activeTab = oldHome.activeTab;
      }
      if (oldHome.weatherByDate && typeof oldHome.weatherByDate === "object") {
        Object.keys(oldHome.weatherByDate).forEach(function (dateKey) {
          var v = oldHome.weatherByDate[dateKey];
          if (!baseState.daily[dateKey]) baseState.daily[dateKey] = createEmptyDay();
          baseState.daily[dateKey].weatherGym = (v === "gym" || v === "rain");
        });
      }
    }

    /* 2. Basket */
    var oldBasket = readJsonLS(lk.basket);
    if (oldBasket) {
      migratedAny = true;
      if (oldBasket.toBuy && typeof oldBasket.toBuy === "object") baseState.basket.toBuy = oldBasket.toBuy;
      if (oldBasket.qtys && typeof oldBasket.qtys === "object") baseState.basket.qtys = oldBasket.qtys;
      if (oldBasket.collapsedGroups && typeof oldBasket.collapsedGroups === "object") baseState.basket.collapsedGroups = oldBasket.collapsedGroups;
      if (["all", "missing", "have"].indexOf(oldBasket.filter) !== -1) baseState.basket.filter = oldBasket.filter;
      baseState.basket.dietOnly = Boolean(oldBasket.dietOnly);
    }

    /* 3. Recipes */
    var oldRec = readJsonLS(lk.recipes);
    if (oldRec) {
      migratedAny = true;
      if (["all", "pojadok", "rucek", "vecera"].indexOf(oldRec.slot) !== -1) baseState.recipes.slot = oldRec.slot;
      if (oldRec.openIds && typeof oldRec.openIds === "object") baseState.recipes.openIds = oldRec.openIds;
      if (oldRec.servingsById && typeof oldRec.servingsById === "object") baseState.recipes.servingsById = oldRec.servingsById;
    }

    /* 4. Exercises UI */
    var oldEx = readJsonLS(lk.exercises);
    if (oldEx) {
      migratedAny = true;
      if (["all", "start", "trening", "relaks"].indexOf(oldEx.slot) !== -1) baseState.exercises.slot = oldEx.slot;
      baseState.exercises.physioOnly = Boolean(oldEx.physioOnly);
      baseState.exercises.compactList = Boolean(oldEx.compactList);
      if (oldEx.openIds && typeof oldEx.openIds === "object") baseState.exercises.openIds = oldEx.openIds;
    }

    /* 5. Focus */
    var oldFocus = readJsonLS(lk.focus);
    if (oldFocus) {
      migratedAny = true;
      if (oldFocus.selected && typeof oldFocus.selected === "object") baseState.focus.selected = oldFocus.selected;
      if (oldFocus.sets && typeof oldFocus.sets === "object") baseState.focus.sets = oldFocus.sets;
      if (oldFocus.collapsedGroups && typeof oldFocus.collapsedGroups === "object") baseState.focus.collapsedGroups = oldFocus.collapsedGroups;
      if (["all", "plan", "rest"].indexOf(oldFocus.filter) !== -1) baseState.focus.filter = oldFocus.filter;
      baseState.focus.physioOnly = Boolean(oldFocus.physioOnly);
    }

    /* 6. Settings */
    var oldSet = readJsonLS(lk.settings);
    if (oldSet) {
      migratedAny = true;
      baseState.profile.soundMode = normalizeSoundMode(oldSet.soundMode, oldSet.soundMuted);
      baseState.profile.lastSoundMode = (oldSet.lastSoundMode === "loud" || oldSet.lastSoundMode === "normal")
        ? oldSet.lastSoundMode
        : (baseState.profile.soundMode === "loud" ? "loud" : "normal");
      baseState.profile.toastMode = normalizeToastMode(oldSet.toastMode);
    }

    return migratedAny;
  }

  function mergeWithDefaults(parsed) {
    var def = createDefaultState();
    if (!parsed || typeof parsed !== "object") return def;

    var out = def;
    out.schemaVersion = parsed.schemaVersion || def.schemaVersion;
    out.updatedAt = parsed.updatedAt || def.updatedAt;

    if (parsed.profile && typeof parsed.profile === "object") {
      out.profile = Object.assign({}, def.profile, parsed.profile);
      out.profile.wakeHour = clampWakeHour(out.profile.wakeHour);
      out.profile.dietId = normalizeDietId(out.profile.dietId);
      out.profile.soundMode = normalizeSoundMode(out.profile.soundMode);
      out.profile.toastMode = normalizeToastMode(out.profile.toastMode);
      if (!Array.isArray(out.profile.allergens)) out.profile.allergens = [];
    }

    if (parsed.daily && typeof parsed.daily === "object") out.daily = parsed.daily;
    if (parsed.basket && typeof parsed.basket === "object") out.basket = Object.assign({}, def.basket, parsed.basket);
    if (parsed.recipes && typeof parsed.recipes === "object") out.recipes = Object.assign({}, def.recipes, parsed.recipes);
    if (parsed.exercises && typeof parsed.exercises === "object") out.exercises = Object.assign({}, def.exercises, parsed.exercises);
    if (parsed.focus && typeof parsed.focus === "object") out.focus = Object.assign({}, def.focus, parsed.focus);
    if (parsed.custom && typeof parsed.custom === "object") {
      out.custom = Object.assign({}, def.custom, parsed.custom);
      ["marketItems", "recipes", "workouts", "supplements", "habits"].forEach(function (arrKey) {
        if (!Array.isArray(out.custom[arrKey])) out.custom[arrKey] = [];
      });
    }
    if (parsed.entitlement && typeof parsed.entitlement === "object") {
      out.entitlement = Object.assign({}, def.entitlement, parsed.entitlement);
    }

    return out;
  }

  /* =======================================================================
     4. ВЧИТУВАЊЕ, ЗАЧУВУВАЊЕ И СЛУШАЧИ (CROSS-TAB SYNC)
     ======================================================================= */
  function loadState() {
    var existing = readJsonLS(STATE_KEY);
    if (existing) {
      state = mergeWithDefaults(existing);
      return state;
    }

    var fresh = createDefaultState();
    var didMigrate = migrateFromLegacyV3(fresh);
    state = fresh;
    if (didMigrate) {
      persistState("migrate");
    }
    return state;
  }

  function notify(reason) {
    for (var i = 0; i < listeners.length; i++) {
      try { listeners[i](state, reason); } catch (err) {}
    }
  }

  function persistState(reason) {
    if (!state) state = createDefaultState();
    state.updatedAt = new Date().toISOString();
    try {
      global.localStorage.setItem(STATE_KEY, JSON.stringify(state));
    } catch (err) {}
    notify(reason || "update");
    if (cloudAdapter && typeof cloudAdapter.onLocalChange === "function" && can("cloudSync")) {
      try { cloudAdapter.onLocalChange(state, reason); } catch (err) {}
    }
  }

  function getState() {
    if (!state) loadState();
    return state;
  }

  function subscribe(fn) {
    if (typeof fn !== "function") return function () {};
    if (listeners.indexOf(fn) === -1) listeners.push(fn);
    return function () {
      var idx = listeners.indexOf(fn);
      if (idx !== -1) listeners.splice(idx, 1);
    };
  }

  if (typeof global.addEventListener === "function") {
    global.addEventListener("storage", function (e) {
      if (e && e.key === STATE_KEY) {
        loadState();
        notify("storage");
      }
    });
  }

  /* =======================================================================
     5. ДОЗВОЛИ (ENTITLEMENTS: Free / PRO / VIP / Coach)
     • Единствена проверка низ цел код: DR_STORE.can("editExisting")
     ======================================================================= */
  function isPlanExpired(ent) {
    if (!ent || !ent.expiresAt || ent.expiresAt === "lifetime") return false;
    var ts = Date.parse(ent.expiresAt);
    return !isNaN(ts) && Date.now() > ts;
  }

  function getPlan() {
    var st = getState();
    var ent = st.entitlement || {};
    var plansCfg = CFG.PLANS || {};
    var rules = plansCfg.rules || {};
    var rawPlan = String(ent.plan || plansCfg.defaultPlan || "free").toLowerCase();
    if (!rules[rawPlan] || isPlanExpired(ent)) return "free";
    return rawPlan;
  }

  function can(featureKey) {
    if (!featureKey) return false;
    var st = getState();
    var ent = st.entitlement || {};
    /* 1. Индивидуално „сецкање“ по корисник (extraFeatures има највисок приоритет) */
    if (ent.extraFeatures && Object.prototype.hasOwnProperty.call(ent.extraFeatures, featureKey)) {
      return Boolean(ent.extraFeatures[featureKey]);
    }
    /* 2. Правила според активниот план */
    var plan = getPlan();
    var rules = (CFG.PLANS && CFG.PLANS.rules && CFG.PLANS.rules[plan]) || {};
    return Boolean(rules[featureKey]);
  }

  function getMaxFocusItems() {
    var plan = getPlan();
    var rules = (CFG.PLANS && CFG.PLANS.rules && CFG.PLANS.rules[plan]) || {};
    return typeof rules.maxFocusItems === "number" ? rules.maxFocusItems : 5;
  }

  function setBetaPlan(nextPlan) {
    var plansCfg = CFG.PLANS || {};
    if (plansCfg.betaAllowLocalToggle === false) return false;
    var rules = plansCfg.rules || {};
    var p = String(nextPlan || "free").toLowerCase();
    if (!rules[p]) p = "free";
    var st = getState();
    st.entitlement.plan = p;
    st.entitlement.source = "beta_local";
    st.entitlement.expiresAt = null;
    persistState("plan");
    return true;
  }

  function applyCloudEntitlement(entObj) {
    if (!entObj || typeof entObj !== "object") return;
    var st = getState();
    st.entitlement = {
      plan: String(entObj.plan || "free").toLowerCase(),
      extraFeatures: (entObj.extraFeatures && typeof entObj.extraFeatures === "object") ? entObj.extraFeatures : {},
      expiresAt: entObj.expiresAt || null,
      source: "cloud"
    };
    persistState("cloud_entitlement");
  }

  /* =======================================================================
     6. ПРОФИЛ, ПОСТАВКИ, ЗВУК, ИЗВЕСТУВАЊА, ДИЕТА И ЈАЗИК
     ======================================================================= */
  function getProfile() {
    return getState().profile;
  }

  function updateProfile(patch) {
    if (!patch || typeof patch !== "object") return getProfile();
    var p = getProfile();
    Object.keys(patch).forEach(function (k) {
      if (k === "wakeHour") p.wakeHour = clampWakeHour(patch[k]);
      else if (k === "dietId") p.dietId = normalizeDietId(patch[k]);
      else if (k === "soundMode") {
        p.soundMode = normalizeSoundMode(patch[k]);
        if (p.soundMode === "loud" || p.soundMode === "normal") p.lastSoundMode = p.soundMode;
      } else if (k === "toastMode") {
        p.toastMode = normalizeToastMode(patch[k]);
      } else {
        p[k] = patch[k];
      }
    });
    persistState("profile");
    return p;
  }

  function getSoundMode() { return normalizeSoundMode(getProfile().soundMode); }
  function isSoundMuted() { return getSoundMode() === "off"; }
  function setSoundMode(mode) { updateProfile({ soundMode: mode }); return getSoundMode(); }

  function cycleSoundMode() {
    var opts = (CFG.SOUND && Array.isArray(CFG.SOUND.options)) ? CFG.SOUND.options : ["loud", "normal", "off"];
    var cur = getSoundMode();
    var idx = opts.indexOf(cur);
    return setSoundMode(opts[(idx + 1) % opts.length]);
  }

  function toggleSoundMute() {
    var p = getProfile();
    if (p.soundMode === "off") {
      var restore = (p.lastSoundMode === "loud" || p.lastSoundMode === "normal") ? p.lastSoundMode : "normal";
      return setSoundMode(restore);
    }
    return setSoundMode("off");
  }

  function getToastMode() { return normalizeToastMode(getProfile().toastMode); }
  function setToastMode(mode) { updateProfile({ toastMode: mode }); return getToastMode(); }

  function getToastDurationMs(hasUndo) {
    var durs = (CFG.TOAST && CFG.TOAST.durations) || {};
    var m = getToastMode();
    if (m === "click") return 0;
    if (m === "long") return durs.longAll || 20000;
    return hasUndo ? (durs.shortUndo || 6000) : (durs.shortInfo || 3000);
  }

  function getConfirmDurationMs() {
    var durs = (CFG.TOAST && CFG.TOAST.durations) || {};
    var m = getToastMode();
    if (m === "click") return 0;
    if (m === "long") return durs.longAll || 20000;
    return durs.shortConfirm || 6000;
  }

  function getAlarmDurationMs() {
    var durs = (CFG.TOAST && CFG.TOAST.durations) || {};
    var m = getToastMode();
    if (m === "click") return durs.clickAlarmMax || 60000;
    if (m === "long") return durs.longAll || 20000;
    return durs.shortAlarm || 6000;
  }

  function getDietId() { return normalizeDietId(getProfile().dietId); }
  function setDietId(dietId) { updateProfile({ dietId: dietId }); return getDietId(); }

  function getAllergens() {
    var a = getProfile().allergens;
    return Array.isArray(a) ? a.slice() : [];
  }

  function toggleAllergen(allergenId) {
    if (!allergenId) return getAllergens();
    var p = getProfile();
    if (!Array.isArray(p.allergens)) p.allergens = [];
    var idx = p.allergens.indexOf(allergenId);
    if (idx === -1) p.allergens.push(allergenId);
    else p.allergens.splice(idx, 1);
    persistState("allergens");
    return p.allergens.slice();
  }

  function getLang() { return getProfile().lang || "mk"; }
  function setLang(code) {
    var c = String(code || "mk").toLowerCase().trim();
    updateProfile({ lang: c });
    if (global.DR_I18N && typeof global.DR_I18N.setLanguage === "function") {
      return global.DR_I18N.setLanguage(c);
    }
    return Promise.resolve(c);
  }

  /* =======================================================================
     7. ДНЕВЕН ЗАПИС (ВОДА, СУПЛЕМЕНТИ, РИТУАЛИ, БИЛАНС, ВРЕМЕ, ЗАМЕНИ)
     ======================================================================= */
  function createEmptyDay() {
    var dCfg = CFG.DAILY || {};
    return {
      waterCups: 0,
      supDone: {},
      habitDone: {},
      weatherGym: false,
      mealSwaps: {},
      balance: {
        weight: dCfg.defaultWeightKg != null ? dCfg.defaultWeightKg : 75.0,
        energy: dCfg.defaultEnergy != null ? dCfg.defaultEnergy : 4,
        pain: dCfg.defaultPain != null ? dCfg.defaultPain : 0
      }
    };
  }

  function getDayState(dateKey) {
    var key = dateKey || toDateKey(new Date());
    var st = getState();
    if (!st.daily[key]) {
      st.daily[key] = createEmptyDay();
    }
    var day = st.daily[key];
    if (!day.supDone) day.supDone = {};
    if (!day.habitDone) day.habitDone = {};
    if (!day.mealSwaps) day.mealSwaps = {};
    if (!day.balance) day.balance = createEmptyDay().balance;
    return day;
  }

  function updateDayState(dateKey, mutatorOrPatch) {
    var key = dateKey || toDateKey(new Date());
    var day = getDayState(key);
    if (typeof mutatorOrPatch === "function") {
      mutatorOrPatch(day);
    } else if (mutatorOrPatch && typeof mutatorOrPatch === "object") {
      Object.assign(day, mutatorOrPatch);
    }
    persistState("daily");
    return day;
  }

  function getStreakDays() {
    var st = getState();
    var streak = 0;
    var now = new Date();
    var base = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    for (var i = 0; i < 365; i++) {
      var d = new Date(base.getFullYear(), base.getMonth(), base.getDate() - i);
      var key = toDateKey(d);
      var rec = st.daily[key];
      var active = Boolean(
        rec && (
          (rec.waterCups && rec.waterCups > 0) ||
          (rec.supDone && Object.keys(rec.supDone).some(function (k) { return rec.supDone[k]; })) ||
          (rec.habitDone && Object.keys(rec.habitDone).some(function (k) { return rec.habitDone[k]; }))
        )
      );
      if (active) {
        streak++;
      } else if (i > 0) {
        break;
      }
    }
    return streak;
  }

  /* =======================================================================
     8. МАРКЕТ КОРПА, МОЈ ФОКУС И OVERLAY (СОПСТВЕНИ СТАВКИ И ИЗМЕНИ)
     ======================================================================= */
  function getBasket() { return getState().basket; }
  function saveBasket(patch) {
    var b = getBasket();
    if (patch && typeof patch === "object") Object.assign(b, patch);
    persistState("basket");
    return b;
  }

  function getRecipesUI() { return getState().recipes; }
  function saveRecipesUI(patch) {
    var r = getRecipesUI();
    if (patch && typeof patch === "object") Object.assign(r, patch);
    persistState("recipes");
    return r;
  }

  function getExercisesUI() { return getState().exercises; }
  function saveExercisesUI(patch) {
    var ex = getExercisesUI();
    if (patch && typeof patch === "object") Object.assign(ex, patch);
    persistState("exercises");
    return ex;
  }

  function getFocus() { return getState().focus; }
  function saveFocus(patch) {
    var f = getFocus();
    if (patch && typeof patch === "object") Object.assign(f, patch);
    persistState("focus");
    return f;
  }

  function getCustom() { return getState().custom; }

  function addCustomItem(bucket, item) {
    var c = getCustom();
    if (!Array.isArray(c[bucket]) || !item || typeof item !== "object") return null;
    var entry = Object.assign({}, item, {
      id: item.id || ("custom_" + bucket + "_" + Date.now() + "_" + Math.floor(Math.random() * 1000)),
      custom: true
    });
    c[bucket].push(entry);
    persistState("custom_add");
    return entry;
  }

  function deleteCustomItem(bucket, id) {
    var c = getCustom();
    if (!Array.isArray(c[bucket])) return false;
    var before = c[bucket].length;
    c[bucket] = c[bucket].filter(function (x) { return x.id !== id; });
    if (c[bucket].length !== before) {
      persistState("custom_delete");
      return true;
    }
    return false;
  }

  function getOverride(id) {
    var c = getCustom();
    return (c.overrides && c.overrides[id]) || null;
  }

  function setOverride(id, patch) {
    if (!id || !patch || typeof patch !== "object") return;
    var c = getCustom();
    if (!c.overrides) c.overrides = {};
    c.overrides[id] = Object.assign({}, c.overrides[id] || {}, patch);
    persistState("override");
  }

  function clearOverride(id) {
    var c = getCustom();
    if (c.overrides && c.overrides[id]) {
      delete c.overrides[id];
      persistState("override_clear");
    }
  }

  function isHidden(id) {
    var c = getCustom();
    return Boolean(c.hiddenIds && c.hiddenIds[id]);
  }

  function setHidden(id, hidden) {
    var c = getCustom();
    if (!c.hiddenIds) c.hiddenIds = {};
    if (hidden) c.hiddenIds[id] = true;
    else delete c.hiddenIds[id];
    persistState("hidden");
  }

  /* =======================================================================
     9. ЦЕНИ ОД 1 ИЗВОР (prices.json / pazarluk.mk WORKER + ЛОКАЛЕН КЕШ)
     ======================================================================= */
  function readPricesCache() {
    var cached = readJsonLS(PRICES_CACHE_KEY);
    if (cached && cached.prices && typeof cached.prices === "object") return cached;
    return {
      updatedAt: 0,
      storeName: (DATA.MARKET_PRICE_SOURCE && DATA.MARKET_PRICE_SOURCE.storeName) || "",
      prices: Object.assign({}, DATA.MARKET_PRICES_FALLBACK || {})
    };
  }

  function getPrices() {
    return readPricesCache();
  }

  function getItemPrice(itemId) {
    var cache = readPricesCache();
    var p = cache.prices && cache.prices[itemId];
    return typeof p === "number" && !isNaN(p) && p > 0 ? p : 0;
  }

  function refreshPrices(force) {
    var src = DATA.MARKET_PRICE_SOURCE || {};
    if (!src.enabled || !src.feedUrl || typeof fetch !== "function") {
      return Promise.resolve(readPricesCache());
    }
    var cache = readPricesCache();
    var maxAgeMs = (src.refreshHours || 24) * 3600 * 1000;
    if (!force && cache.updatedAt && (Date.now() - cache.updatedAt) < maxAgeMs) {
      return Promise.resolve(cache);
    }

    return fetch(src.feedUrl, { cache: "no-cache" })
      .then(function (res) { return res.ok ? res.json() : null; })
      .then(function (payload) {
        if (!payload || typeof payload !== "object") return cache;
        var pricesMap = (payload.prices && typeof payload.prices === "object") ? payload.prices : payload;
        var nextCache = {
          updatedAt: Date.now(),
          storeName: payload.storeName || src.storeName || "",
          prices: Object.assign({}, DATA.MARKET_PRICES_FALLBACK || {}, pricesMap)
        };
        try {
          global.localStorage.setItem(PRICES_CACHE_KEY, JSON.stringify(nextCache));
        } catch (err) {}
        notify("prices");
        return nextCache;
      })
      .catch(function () {
        return cache;
      });
  }

  /* =======================================================================
     10. JSON БЕКАП (ПОДДРЖУВА И V4 И СТАРИ V3 ФАЈЛОВИ) + РЕСЕТ + CLOUD HOOK
     ======================================================================= */
  function exportBackup() {
    var st = getState();
    return {
      app: (CFG.APP && CFG.APP.id) || "DnevenRitam",
      version: (CFG.APP && CFG.APP.version) || "2028",
      schemaVersion: (CFG.APP && CFG.APP.schemaVersion) || 4,
      exportedAt: new Date().toISOString(),
      state: safeClone(st)
    };
  }

  function importBackup(rawInput) {
    try {
      var obj = typeof rawInput === "string" ? JSON.parse(rawInput) : rawInput;
      if (!obj || typeof obj !== "object") {
        return { ok: false, error: "Невалиден бекап фајл" };
      }

      /* Случај 1: Нов V4 бекап */
      if (obj.state && typeof obj.state === "object") {
        state = mergeWithDefaults(obj.state);
        persistState("import_v4");
        return { ok: true, version: 4 };
      }

      /* Случај 2: Стар V3 бекап ({ data: { home, basket, recipes, exercises, focus, settings } }) */
      if (obj.data && typeof obj.data === "object") {
        var fresh = createDefaultState();
        var d = obj.data;
        if (d.home && d.home.wakeHour != null) fresh.profile.wakeHour = clampWakeHour(d.home.wakeHour);
        if (d.basket) fresh.basket = Object.assign({}, fresh.basket, d.basket);
        if (d.recipes) fresh.recipes = Object.assign({}, fresh.recipes, d.recipes);
        if (d.exercises) fresh.exercises = Object.assign({}, fresh.exercises, d.exercises);
        if (d.focus) fresh.focus = Object.assign({}, fresh.focus, d.focus);
        if (d.settings) {
          fresh.profile.soundMode = normalizeSoundMode(d.settings.soundMode, d.settings.soundMuted);
          fresh.profile.toastMode = normalizeToastMode(d.settings.toastMode);
        }
        state = fresh;
        persistState("import_v3");
        return { ok: true, version: 3 };
      }

      return { ok: false, error: "Бекапот е празен" };
    } catch (err) {
      return { ok: false, error: "Грешка при читање на фајлот" };
    }
  }

  function resetAll() {
    try {
      global.localStorage.removeItem(STATE_KEY);
      var lk = STORAGE_CFG.legacyKeys || {};
      Object.keys(lk).forEach(function (k) {
        if (lk[k]) global.localStorage.removeItem(lk[k]);
      });
    } catch (err) {}
    state = createDefaultState();
    persistState("reset");
    return true;
  }

  function setCloudAdapter(adapter) {
    cloudAdapter = adapter || null;
  }

  function syncCloudNow() {
    if (!cloudAdapter || typeof cloudAdapter.sync !== "function" || !can("cloudSync")) {
      return Promise.resolve({ ok: false, reason: "disabled" });
    }
    return cloudAdapter.sync(getState());
  }

  /* Автоматско иницијализирање при вчитување */
  loadState();

  global.DR_STORE = {
    STATE_KEY: STATE_KEY,
    getState: getState,
    loadState: loadState,
    persistState: persistState,
    subscribe: subscribe,
    toDateKey: toDateKey,

    /* Entitlements (Free / PRO / VIP / Coach) */
    getPlan: getPlan,
    can: can,
    getMaxFocusItems: getMaxFocusItems,
    setBetaPlan: setBetaPlan,
    applyCloudEntitlement: applyCloudEntitlement,

    /* Профил и поставки */
    getProfile: getProfile,
    updateProfile: updateProfile,
    getSoundMode: getSoundMode,
    isSoundMuted: isSoundMuted,
    setSoundMode: setSoundMode,
    cycleSoundMode: cycleSoundMode,
    toggleSoundMute: toggleSoundMute,
    getToastMode: getToastMode,
    setToastMode: setToastMode,
    getToastDurationMs: getToastDurationMs,
    getConfirmDurationMs: getConfirmDurationMs,
    getAlarmDurationMs: getAlarmDurationMs,
    getDietId: getDietId,
    setDietId: setDietId,
    getAllergens: getAllergens,
    toggleAllergen: toggleAllergen,
    getLang: getLang,
    setLang: setLang,

    /* Ден, Маркет, Рецепти, Вежби, Фокус и Overlay */
    getDayState: getDayState,
    updateDayState: updateDayState,
    getStreakDays: getStreakDays,
    getBasket: getBasket,
    saveBasket: saveBasket,
    getRecipesUI: getRecipesUI,
    saveRecipesUI: saveRecipesUI,
    getExercisesUI: getExercisesUI,
    saveExercisesUI: saveExercisesUI,
    getFocus: getFocus,
    saveFocus: saveFocus,
    getCustom: getCustom,
    addCustomItem: addCustomItem,
    deleteCustomItem: deleteCustomItem,
    getOverride: getOverride,
    setOverride: setOverride,
    clearOverride: clearOverride,
    isHidden: isHidden,
    setHidden: setHidden,

    /* Цени (pazarluk.mk / prices.json), Бекап, Ресет и Cloud */
    getPrices: getPrices,
    getItemPrice: getItemPrice,
    refreshPrices: refreshPrices,
    exportBackup: exportBackup,
    importBackup: importBackup,
    resetAll: resetAll,
    setCloudAdapter: setCloudAdapter,
    syncCloudNow: syncCloudNow
  };
})(window);
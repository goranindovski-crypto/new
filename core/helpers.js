/* =========================================================================
   core/helpers.js — ЦЕНТРАЛЕН ПОМОШЕН МОДУЛ (Дневен ритам · 2028 / V4)
   • Ги спојува data/*.js со корисничките додатоци/измени (custom/overrides/hiddenIds)
   • Филтрира по диета (balansirana, mediteranska, posna, fitnes) и алергени
   • Гради 16h временски скали со автоматски бројки за празните часови
   • Време, количини, тајмер-сегменти и динамични фазни икони (prep / rest / work)
   • Viber компактност, YouTube линкови и безбедна PWA Service Worker регистрација
   ========================================================================= */
(function (global) {
  "use strict";

  var DATA = global.DR_DATA || {};
  var CFG = DATA.CONFIG || {};

  function getStore() {
    return global.DR_STORE || null;
  }

  function getI18n() {
    return global.DR_I18N || null;
  }

  /* =======================================================================
     1. ВРЕМЕ И ФОРМАТИРАЊЕ
     ======================================================================= */
  function parseHMS(val) {
    if (typeof val === "number" && !isNaN(val)) return Math.max(0, Math.round(val));
    var parts = String(val || "00:00:00").trim().split(":");
    if (parts.length === 2) {
      var m2 = parseInt(parts[0], 10) || 0;
      var s2 = parseInt(parts[1], 10) || 0;
      return Math.max(0, m2 * 60 + s2);
    }
    var h = parseInt(parts[0], 10) || 0;
    var m = parseInt(parts[1], 10) || 0;
    var s = parseInt(parts[2], 10) || 0;
    return Math.max(0, h * 3600 + m * 60 + s);
  }

  function hmsToHours(val) {
    return parseHMS(val) / 3600;
  }

  function formatTime(hmsOrSec, mode) {
    var totalSec = typeof hmsOrSec === "number" ? Math.max(0, Math.round(hmsOrSec)) : parseHMS(hmsOrSec);

    if (mode === "clock") {
      var modSec = ((totalSec % 86400) + 86400) % 86400;
      var ch = Math.floor(modSec / 3600);
      var cm = Math.floor((modSec % 3600) / 60);
      return String(ch).padStart(2, "0") + ":" + String(cm).padStart(2, "0");
    }

    var h = Math.floor(totalSec / 3600);
    var m = Math.floor((totalSec % 3600) / 60);
    var s = totalSec % 60;
    var hh = String(h).padStart(2, "0");
    var mm = String(m).padStart(2, "0");
    var ss = String(s).padStart(2, "0");

    if (mode === "full") return hh + ":" + mm + ":" + ss;
    return h > 0 ? (hh + ":" + mm + ":" + ss) : (mm + ":" + ss);
  }

  function formatClockFromHours(realHour) {
    var totalMins = Math.round(realHour * 60);
    var modMins = ((totalMins % 1440) + 1440) % 1440;
    var hh = Math.floor(modMins / 60);
    var mm = modMins % 60;
    return String(hh).padStart(2, "0") + ":" + String(mm).padStart(2, "0");
  }

  function formatDurationShort(hmsOrSec) {
    var totalSec = typeof hmsOrSec === "number" ? Math.max(0, Math.round(hmsOrSec)) : parseHMS(hmsOrSec);
    var h = Math.floor(totalSec / 3600);
    var m = Math.floor((totalSec % 3600) / 60);
    if (h > 0 && m === 0) return h + " h";
    if (h > 0) return h + " h " + m + " min";
    if (m > 0) return m + " min";
    return totalSec + " s";
  }

  /* =======================================================================
     2. ТЕКСТ, VIBER, YOUTUBE И СКАЛИРАЊЕ НА КОЛИЧИНИ
     ======================================================================= */
  var VIBER_MAP = {
    "А": "A", "В": "B", "Е": "E", "Ј": "J", "К": "K", "М": "M",
    "Н": "H", "О": "O", "Р": "P", "С": "C", "Т": "T", "Х": "X",
    "а": "a", "е": "e", "ј": "j", "о": "o", "р": "p", "с": "c", "х": "x", "у": "y", "к": "k"
  };

  function toViberCompact(text) {
    return String(text || "").replace(/[АВЕЈКМНОРСТХаејорсхук]/g, function (ch) {
      return Object.prototype.hasOwnProperty.call(VIBER_MAP, ch) ? VIBER_MAP[ch] : ch;
    });
  }

  function joinList(arr, conj) {
    if (!Array.isArray(arr) || !arr.length) return "";
    var clean = arr.filter(function (v) { return Boolean(String(v || "").trim()); });
    if (!clean.length) return "";
    if (clean.length === 1) return clean[0];
    var sep = conj || " и ";
    if (clean.length === 2) return clean[0] + sep + clean[1];
    return clean.slice(0, -1).join(", ") + sep + clean[clean.length - 1];
  }

  function gcd(a, b) {
    var x = Math.abs(a);
    var y = Math.abs(b);
    while (y) {
      var t = y;
      y = x % y;
      x = t;
    }
    return x || 1;
  }

  function scaleRecipeQty(qtyStr, servings) {
    var raw = String(qtyStr || "").trim();
    var mult = parseInt(servings, 10);
    if (!raw || isNaN(mult) || mult <= 1) return raw;

    var fracMatch = raw.match(/^(\d+)\s*\/\s*(\d+)(.*)$/);
    if (fracMatch) {
      var num = parseInt(fracMatch[1], 10) * mult;
      var den = parseInt(fracMatch[2], 10);
      var suffix = fracMatch[3] || "";
      if (den > 0) {
        var d = gcd(num, den);
        num = num / d;
        den = den / d;
        if (den === 1) return String(num) + suffix;
        if (num > den) {
          var whole = Math.floor(num / den);
          var rem = num % den;
          return whole + " " + rem + "/" + den + suffix;
        }
        return num + "/" + den + suffix;
      }
    }

    var numMatch = raw.match(/^(\d+(?:[.,]\d+)?)(.*)$/);
    if (numMatch) {
      var val = parseFloat(numMatch[1].replace(",", ".")) * mult;
      var unitPart = numMatch[2] || "";
      var formatted = Math.abs(val - Math.round(val)) < 1e-6 ? String(Math.round(val)) : String(Number(val.toFixed(1)));
      return formatted + unitPart;
    }

    return raw;
  }

  function buildYouTubeUrl(obj, fallbackQuery) {
    if (obj && obj.yt) {
      var rawYt = String(obj.yt).trim();
      if (rawYt) {
        var baseUrl = /^https?:\/\//i.test(rawYt)
          ? rawYt
          : ("https://www.youtube.com/watch?v=" + encodeURIComponent(rawYt));
        var startSec = obj.ytAt ? parseHMS(obj.ytAt) : 0;
        if (startSec > 0) {
          baseUrl += (baseUrl.indexOf("?") === -1 ? "?" : "&") + "t=" + startSec + "s";
        }
        return baseUrl;
      }
    }
    var q = String((obj && obj.ytSearch) || fallbackQuery || "").trim();
    if (!q) return null;
    return "https://www.youtube.com/results?search_query=" + encodeURIComponent(q);
  }

  /* =======================================================================
     3. ДИЕТИ, АЛЕРГЕНИ И OVERLAY ИНДЕКСИ
     ======================================================================= */
  function getActiveDietId() {
    var st = getStore();
    if (st && typeof st.getDietId === "function") return st.getDietId();
    return CFG.DEFAULT_DIET || "mediteranska";
  }

  function getActiveAllergens() {
    var st = getStore();
    if (st && typeof st.getAllergens === "function") return st.getAllergens();
    return [];
  }

  function hasAllergenConflict(item, activeAllergens) {
    var list = Array.isArray(activeAllergens) ? activeAllergens : getActiveAllergens();
    if (!list.length || !item || !Array.isArray(item.allergens)) return false;
    for (var i = 0; i < item.allergens.length; i++) {
      if (list.indexOf(item.allergens[i]) !== -1) return true;
    }
    return false;
  }

  function isItemInDiet(item, dietId) {
    if (!item) return false;
    var targetDiet = dietId || getActiveDietId();
    if (Array.isArray(item.diets)) return item.diets.indexOf(targetDiet) !== -1;
    return Boolean(item.diet);
  }

  function applyItemOverlay(item, bucket) {
    if (!item) return null;
    var st = getStore();
    if (st && typeof st.isHidden === "function" && st.isHidden(item.id)) return null;
    var ov = (st && typeof st.getOverride === "function") ? st.getOverride(item.id) : null;
    if (!ov) return item;
    return Object.assign({}, item, ov, { _bucket: bucket || item._bucket, _edited: true });
  }

  /* Гради свежи мапи на базата + кориснички додатоци (custom) */
  function buildCatalogIndexes() {
    var st = getStore();
    var custom = (st && typeof st.getCustom === "function") ? st.getCustom() : {};
    var baseGroups = Array.isArray(DATA.MARKET_GROUPS) ? DATA.MARKET_GROUPS : [];

    var groups = baseGroups.map(function (grp) {
      var items = (grp.items || []).map(function (it) { return applyItemOverlay(it, "market"); }).filter(Boolean);
      return Object.assign({}, grp, { items: items });
    });

    /* Додај ги сопствените маркет-артикли во соодветниот оддел */
    var customMarket = Array.isArray(custom.marketItems) ? custom.marketItems : [];
    customMarket.forEach(function (cItem) {
      var targetGroupId = cItem.groupId || (CFG.MARKET && CFG.MARKET.defaultCustomGroupId) || "neprehrambeno";
      var foundGrp = null;
      for (var i = 0; i < groups.length; i++) {
        if (groups[i].id === targetGroupId) { foundGrp = groups[i]; break; }
      }
      if (!foundGrp && groups.length) foundGrp = groups[groups.length - 1];
      if (foundGrp) {
        foundGrp.items = foundGrp.items.concat([Object.assign({}, cItem, { custom: true })]);
      }
    });

    var marketById = {};
    var marketValidIds = {};
    groups.forEach(function (grp) {
      (grp.items || []).forEach(function (it) {
        marketById[it.id] = { group: grp, item: it };
        marketValidIds[it.id] = true;
      });
    });

    /* Рецепти */
    var baseRecipes = Array.isArray(DATA.RECIPES) ? DATA.RECIPES : [];
    var customRecipes = Array.isArray(custom.recipes) ? custom.recipes : [];
    var recipes = baseRecipes.map(function (r) { return applyItemOverlay(r, "recipes"); }).filter(Boolean)
      .concat(customRecipes.map(function (r) { return Object.assign({}, r, { custom: true }); }));

    var recipeById = {};
    recipes.forEach(function (r) { recipeById[r.id] = r; });

    /* Вежби (каталог по фокус-групи) */
    var baseExGroups = Array.isArray(DATA.EXERCISE_GROUPS) ? DATA.EXERCISE_GROUPS : [];
    var exGroups = baseExGroups.map(function (grp) {
      var items = (grp.items || []).map(function (ex) { return applyItemOverlay(ex, "exercises"); }).filter(Boolean);
      return Object.assign({}, grp, { items: items });
    });

    var exerciseById = {};
    var exerciseValidIds = {};
    exGroups.forEach(function (grp) {
      (grp.items || []).forEach(function (ex) {
        exerciseById[ex.id] = { group: grp, item: ex };
        exerciseValidIds[ex.id] = true;
      });
    });

    /* Рутини (Вежби + Одмор) */
    var baseWorkouts = Array.isArray(DATA.WORKOUTS) ? DATA.WORKOUTS : [];
    var customWorkouts = Array.isArray(custom.workouts) ? custom.workouts : [];
    var workouts = baseWorkouts.map(function (w) { return applyItemOverlay(w, "workouts"); }).filter(Boolean)
      .concat(customWorkouts.map(function (w) { return Object.assign({}, w, { custom: true }); }));

    var workoutById = {};
    workouts.forEach(function (w) {
      var steps = (w.steps || []).map(function (stp) {
        var found = stp.exId ? exerciseById[stp.exId] : null;
        var ex = found ? found.item : null;
        var merged = Object.assign({}, stp);
        if (ex) {
          if (!merged.name) merged.name = ex.name;
          if (!merged.tip) merged.tip = ex.tip || "";
          if (merged.sets == null) merged.sets = ex.sets || 1;
          if (merged.reps == null) merged.reps = ex.reps || "";
          if (!merged.time) merged.time = ex.time || "00:00:30";
          if (merged.rest == null && ex.rest != null) merged.rest = ex.rest;
          if (!merged.restLabel && ex.restLabel) merged.restLabel = ex.restLabel;
          if (!merged.timerLabel) merged.timerLabel = ex.name;
          if (merged.yt == null) merged.yt = ex.yt || "";
          if (!merged.ytAt) merged.ytAt = ex.ytAt || "00:00:00";
          if (!merged.ytSearch) merged.ytSearch = ex.ytSearch || ex.name;
          merged.physio = Boolean(ex.physio);
          merged.cylinder = ex.cylinder || w.cylinder || "workout";
          merged.focusGroupId = found.group.id;
        }
        return merged;
      });
      var enriched = Object.assign({}, w, {
        cylinder: w.cylinder || (w.slot === "relaks" ? "rest" : "workout"),
        steps: steps
      });
      workoutById[enriched.id] = enriched;
    });

    workouts = workouts.map(function (w) { return workoutById[w.id]; });

    return {
      marketGroups: groups,
      marketById: marketById,
      marketValidIds: marketValidIds,
      recipes: recipes,
      recipeById: recipeById,
      exerciseGroups: exGroups,
      exerciseById: exerciseById,
      exerciseValidIds: exerciseValidIds,
      workouts: workouts,
      workoutById: workoutById
    };
  }

  function getMarketGroups() { return buildCatalogIndexes().marketGroups; }
  function getMarketItemById(id) { return buildCatalogIndexes().marketById[id] || null; }
  function getRecipes() { return buildCatalogIndexes().recipes; }
  function getRecipeById(id) { return buildCatalogIndexes().recipeById[id] || null; }
  function getExerciseGroups() { return buildCatalogIndexes().exerciseGroups; }
  function getExerciseById(id) { return buildCatalogIndexes().exerciseById[id] || null; }
  function getWorkouts(cylinderFilter) {
    var list = buildCatalogIndexes().workouts;
    if (!cylinderFilter) return list;
    return list.filter(function (w) { return (w.cylinder || "workout") === cylinderFilter; });
  }
  function getWorkoutById(id) { return buildCatalogIndexes().workoutById[id] || null; }

  function getSupplements() {
    var st = getStore();
    var custom = (st && typeof st.getCustom === "function") ? st.getCustom() : {};
    var base = Array.isArray(DATA.DEFAULT_SUPPLEMENTS) ? DATA.DEFAULT_SUPPLEMENTS : [];
    var merged = base.map(function (s) { return applyItemOverlay(s, "supplements"); }).filter(Boolean);
    return merged.concat(Array.isArray(custom.supplements) ? custom.supplements : []);
  }

  function getHabits() {
    var st = getStore();
    var custom = (st && typeof st.getCustom === "function") ? st.getCustom() : {};
    var base = Array.isArray(DATA.DEFAULT_HABITS) ? DATA.DEFAULT_HABITS : [];
    var merged = base.map(function (h) { return applyItemOverlay(h, "habits"); }).filter(Boolean);
    return merged.concat(Array.isArray(custom.habits) ? custom.habits : []);
  }

  /* =======================================================================
     4. РЕПЕРИ, РЕЦЕПТИ ОПИСИ И НЕДЕЛЕН РАСПОРЕД ПО ДИЕТА + ДАТУМ
     ======================================================================= */
  function getFoodReper(dietId) {
    var id = dietId || getActiveDietId();
    var map = DATA.FOOD_REPER_BY_DIET || {};
    return map[id] || map.mediteranska || [];
  }

  function itemHasReper(item, reperId) {
    if (!item || !reperId) return false;
    if (Array.isArray(item.reper)) return item.reper.indexOf(reperId) !== -1;
    return item.reper === reperId;
  }

  var REPER_SHORT_LABELS = {
    ovosje: "овошје", zelencuk: "зеленчук", zelencuk_tursija: "туршија",
    riba: "риба", meso: "месо", mlecni: "млечни", jajca: "јајца",
    mesunki: "мешунки", zitarki: "житарки", jatki: "јатки", tecnosti: "течности"
  };

  function getRecipeGroupsTitle(recipe, idxMap) {
    var i18n = getI18n();
    if (recipe && i18n && i18n.getLanguage() !== "mk") {
      var trTitle = i18n.tr("recipes", recipe.id, "title", "");
      if (trTitle) return trTitle;
    }
    if (!recipe || !Array.isArray(recipe.ingredients)) return (recipe && recipe.title) || "";
    var idx = idxMap || buildCatalogIndexes();
    var fishCats = CFG.FISH_CATEGORIES || {};
    var labels = [];
    var seen = {};
    function add(lbl) {
      if (!lbl || seen[lbl]) return;
      seen[lbl] = true;
      labels.push(lbl);
    }
    for (var i = 0; i < recipe.ingredients.length; i++) {
      var ing = recipe.ingredients[i];
      if (!ing || ing.qty === "по вкус") continue;
      var mIds = Array.isArray(ing.marketIds) ? ing.marketIds : [];
      for (var j = 0; j < mIds.length; j++) {
        var found = idx.marketById[mIds[j]];
        if (!found || !found.item) continue;
        var it = found.item;
        if (it.fishCat && fishCats[it.fishCat]) add(fishCats[it.fishCat].shortLabel);
        else if (Array.isArray(it.reper) && it.reper.length > 0) add(REPER_SHORT_LABELS[it.reper[0]] || "");
      }
    }
    if (!labels.length) return recipe.title || "";
    var joined = joinList(labels.slice(0, 3));
    return joined.charAt(0).toUpperCase() + joined.slice(1);
  }

  function getRecipeIngredientsSummary(recipe) {
    if (!recipe || !Array.isArray(recipe.ingredients)) return "";
    var i18n = getI18n();
    var lang = i18n ? i18n.getLanguage() : "mk";
    var all = [];
    for (var i = 0; i < recipe.ingredients.length; i++) {
      var ing = recipe.ingredients[i];
      if (!ing || !ing.name) continue;
      var txt = String(ing.name).trim();
      if (lang !== "mk" && i18n && Array.isArray(ing.marketIds) && ing.marketIds.length) {
        var trName = i18n.tr("market", ing.marketIds[0], null, "");
        if (trName) txt = trName;
      }
      if (!txt) continue;
      all.push(all.length === 0 ? txt : (txt.charAt(0).toLowerCase() + txt.slice(1)));
    }
    return all.join(", ");
  }

  function jsDayToMenuIdx(jsDay) {
    return jsDay === 0 ? 6 : jsDay - 1;
  }

  function buildCenteredMenuWindow(daysCount) {
    var count = daysCount || 7;
    var half = Math.floor(count / 2);
    var now = new Date();
    var base = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    var st = getStore();
    var list = [];

    for (var off = -half; off <= half; off++) {
      var d = new Date(base.getFullYear(), base.getMonth(), base.getDate() + off);
      var key = st ? st.toDateKey(d) : (d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"));
      list.push({
        offset: off,
        dateKey: key,
        dateNum: d.getDate(),
        menuIdx: jsDayToMenuIdx(d.getDay()),
        rel: off < 0 ? "past" : (off === 0 ? "today" : "future")
      });
    }
    return list;
  }

  function getDayPlan(menuIdx, dateKey, dietId) {
    var dIdx = ((menuIdx % 7) + 7) % 7;
    var names = Array.isArray(DATA.DAY_NAMES) ? DATA.DAY_NAMES : [];
    var dName = names[dIdx] || { abbr: "", fullName: "" };
    var i18n = getI18n();
    var abbr = i18n ? i18n.getDayName(dIdx, true) : dName.abbr;
    var fullName = i18n ? i18n.getDayName(dIdx, false) : dName.fullName;

    var activeDiet = dietId || getActiveDietId();
    var mealsMap = DATA.WEEKLY_MEALS_BY_DIET || {};
    var dietWeek = mealsMap[activeDiet] || mealsMap.mediteranska || [];
    var mealEntry = dietWeek[dIdx] || { theme: "sea", meals: [] };

    var st = getStore();
    var dayRec = (dateKey && st && typeof st.getDayState === "function") ? st.getDayState(dateKey) : null;
    var swaps = (dayRec && dayRec.mealSwaps) || {};

    var meals = (mealEntry.meals || []).map(function (m, mIdx) {
      var swappedId = swaps[String(mIdx)] || swaps[mIdx];
      return swappedId ? Object.assign({}, m, { recipeId: swappedId, swapped: true }) : m;
    });

    var workWeek = Array.isArray(DATA.WEEKLY_WORKOUTS) ? DATA.WEEKLY_WORKOUTS : [];
    var workouts = workWeek[dIdx] || { home: "doma-krevet-pod", outdoor: "nadvor-brzo-pesacenje", gym: "bilding-goren-del", rest: "fizikalna-veceren-son" };

    var themes = CFG.DAY_THEMES || {};
    var themeMeta = themes[mealEntry.theme] || themes.sea || { icon: "fa-fish", label: "Риба" };

    return {
      menuIdx: dIdx,
      abbr: abbr,
      fullName: fullName,
      dietId: activeDiet,
      theme: mealEntry.theme || "sea",
      dietIcon: themeMeta.icon,
      dietTitle: themeMeta.label,
      meals: meals,
      workouts: workouts
    };
  }

  /* =======================================================================
     5. 16-ЧАСОВЕН РАСПОРЕД (СО АВТОМАТСКИ БРОЈКИ ЗА ПРАЗНИ ЧАСОВИ)
     ======================================================================= */
  function getTimelinePreset(presetId) {
    var tl = CFG.TIMELINE || {};
    var presets = tl.presets || {};
    var id = presetId || (getStore() && getStore().getProfile().timelinePreset) || tl.defaultPreset || "eu_16_8";
    return presets[id] || presets.eu_16_8 || {
      id: "eu_16_8",
      sleepOffset: 16,
      lastCoffeeOffset: 8,
      windDownOffset: 15.25,
      events: []
    };
  }

  function buildTimelineModel(wakeHour, presetId, nowDecimalHour) {
    var tl = CFG.TIMELINE || {};
    var startHour = typeof wakeHour === "number" ? wakeHour : (tl.defaultWakeHour || 8);
    var spanHours = tl.spanHours || 16;
    var graceHours = tl.overnightGraceHours || 2;
    var activeWindow = tl.activeWindowHours || 0.75;
    var preset = getTimelinePreset(presetId);

    var st = getStore();
    var custom = (st && typeof st.getCustom === "function") ? st.getCustom() : {};
    var tlOverrides = custom.timelineOverrides || {};

    var events = (preset.events || []).map(function (ev) {
      var ov = tlOverrides[ev.id];
      return ov ? Object.assign({}, ev, ov) : Object.assign({}, ev);
    }).filter(function (ev) {
      return ev.enabled !== false;
    });

    /* Секој цел час (0..spanHours-1) без настан (со толеранција ±0.4h) станува бројка */
    var numbers = [];
    for (var h = 0; h < spanHours; h++) {
      var occupied = events.some(function (ev) {
        return Math.abs(Number(ev.offset) - h) < 0.4;
      });
      if (!occupied) {
        numbers.push(h);
      }
    }

    var bedOffset = preset.sleepOffset || 16;
    var bedHour = startHour + bedOffset;
    var wrapEndHour = bedHour + graceHours;

    var effectiveNow = typeof nowDecimalHour === "number" ? nowDecimalHour : 0;
    if (wrapEndHour > 24 && effectiveNow < startHour && effectiveNow < (wrapEndHour - 24)) {
      effectiveNow += 24;
    }

    var isPastBed = effectiveNow >= bedHour && effectiveNow <= wrapEndHour;
    var elapsed = effectiveNow - startHour;
    var progressPct = Math.max(0, Math.min(100, (elapsed / spanHours) * 100));
    var isInsideDay = effectiveNow >= startHour && effectiveNow <= bedHour;

    /* Најблизок следен настан за секој цилиндар (за да свети само 1 контрастен круг) */
    var nextByCylinder = {};
    ["day", "food", "workout", "rest"].forEach(function (cyl) {
      nextByCylinder[cyl] = -1;
      for (var i = 0; i < events.length; i++) {
        if (events[i].cylinder !== cyl) continue;
        var evHour = startHour + Number(events[i].offset);
        if (!isPastBed && effectiveNow < evHour + activeWindow) {
          nextByCylinder[cyl] = i;
          break;
        }
      }
    });

    return {
      startHour: startHour,
      spanHours: spanHours,
      bedHour: bedHour,
      lastCoffeeHour: startHour + (preset.lastCoffeeOffset != null ? preset.lastCoffeeOffset : 8),
      windDownHour: startHour + (preset.windDownOffset != null ? preset.windDownOffset : 15.25),
      nowHour: effectiveNow,
      progressPct: progressPct,
      isInsideDay: isInsideDay,
      isPastBed: isPastBed,
      numbers: numbers,
      events: events,
      nextByCylinder: nextByCylinder
    };
  }

  /* =======================================================================
     6. ТАЈМЕР ФАЗИ (ПРОПОРЦИОНАЛНА БАТЕРИЈА + ПЕСОЧЕН ЧАСОВНИК)
     ======================================================================= */
  function getTimerPhaseState(phaseType, elapsedSec, totalSec) {
    var iconsCfg = (CFG.TIMER && CFG.TIMER.icons) || {};
    var elapsed = Math.max(0, Math.floor(Number(elapsedSec) || 0));
    var total = Math.max(0, Math.floor(Number(totalSec) || 0));

    if (phaseType === "done") return { icon: iconsCfg.done || "fa-bell", ready: false };

    if (phaseType === "prep") {
      var pCfg = iconsCfg.prep || {};
      var pIcons = Array.isArray(pCfg.icons) && pCfg.icons.length
        ? pCfg.icons
        : ["fa-hourglass-start", "fa-hourglass-half", "fa-hourglass-end"];
      var pStep = Math.max(1, parseInt(pCfg.stepSec, 10) || 2);
      var pIdx = Math.min(pIcons.length - 1, Math.floor(elapsed / pStep));
      return { icon: pIcons[pIdx], ready: false };
    }

    if (phaseType === "rest") {
      var rCfg = iconsCfg.rest || {};
      var rIcons = Array.isArray(rCfg.icons) && rCfg.icons.length
        ? rCfg.icons
        : ["fa-battery-quarter", "fa-battery-half", "fa-battery-three-quarters", "fa-battery-full"];
      if (rCfg.mode !== "fixed" && total > 0) {
        var readySec = Math.max(1, parseInt(rCfg.readySec, 10) || 5);
        if (total > readySec) {
          var remaining = Math.max(0, total - elapsed);
          if (remaining <= readySec) return { icon: rIcons[rIcons.length - 1], ready: true };
          var chargeSpan = total - readySec;
          var cIdx = Math.min(rIcons.length - 1, Math.floor((elapsed / chargeSpan) * rIcons.length));
          return { icon: rIcons[cIdx], ready: false };
        }
        var slot = Math.min(rIcons.length, Math.floor((elapsed / total) * (rIcons.length + 1)));
        return slot >= rIcons.length
          ? { icon: rIcons[rIcons.length - 1], ready: true }
          : { icon: rIcons[slot], ready: false };
      }
      var rStep = Math.max(1, parseInt(rCfg.stepSec, 10) || 7);
      var rIdx = Math.min(rIcons.length - 1, Math.floor(elapsed / rStep));
      return { icon: rIcons[rIdx], ready: elapsed >= rIcons.length * rStep };
    }

    return { icon: iconsCfg.work || "fa-stopwatch", ready: false };
  }

  function getTimerPhaseIcon(phaseType, elapsedSec, totalSec) {
    return getTimerPhaseState(phaseType, elapsedSec, totalSec).icon;
  }

  function getTimerAddOptions() {
    var tCfg = CFG.TIMER || {};
    var raw = Array.isArray(tCfg.addOptions) && tCfg.addOptions.length
      ? tCfg.addOptions
      : ["00:00:30", "00:01:00", "00:02:00", "00:05:00", "00:10:00"];
    return raw.map(function (hms) {
      var sec = Math.max(1, parseHMS(hms));
      return { sec: sec, label: "+" + formatTime(sec, "stopwatch") };
    });
  }

  function formatExerciseSetsReps(setsVal, repsVal, timeVal) {
    var s = Math.max(1, parseInt(setsVal, 10) || 1);
    var r = String(repsVal || "").trim();
    if (r) return s > 1 ? (s + "×" + r) : r;
    var t = formatTime(timeVal || "00:00:30", "stopwatch");
    return s > 1 ? (s + "×" + t) : t;
  }

  function countValidFocusPlan() {
    var st = getStore();
    if (!st) return 0;
    var focus = st.getFocus() || {};
    var sel = focus.selected || {};
    var valid = buildCatalogIndexes().exerciseValidIds;
    var n = 0;
    Object.keys(sel).forEach(function (id) {
      if (sel[id] && valid[id]) n++;
    });
    return n;
  }

  function countValidBasketBuy(dietOnly) {
    var st = getStore();
    if (!st) return 0;
    var toBuy = (st.getBasket() && st.getBasket().toBuy) || {};
    var idx = buildCatalogIndexes();
    var activeDiet = getActiveDietId();
    var n = 0;
    Object.keys(toBuy).forEach(function (id) {
      if (!toBuy[id] || !idx.marketValidIds[id]) return;
      if (dietOnly) {
        var found = idx.marketById[id];
        if (!found || !isItemInDiet(found.item, activeDiet)) return;
      }
      n++;
    });
    return n;
  }

  /* =======================================================================
     7. БЕЗБЕДНА PWA SERVICE WORKER РЕГИСТРАЦИЈА
     ======================================================================= */
  function registerOfflineSW() {
    try {
      var proto = global.location && global.location.protocol;
      var host = global.location && global.location.hostname;
      var isAllowed = proto === "https:" || host === "localhost" || host === "127.0.0.1";
      if (!isAllowed || typeof navigator === "undefined" || !("serviceWorker" in navigator)) return;
      global.addEventListener("load", function () {
        navigator.serviceWorker.register("./sw.js").then(function (reg) {
          if (!reg || typeof reg.update !== "function") return;
          if (typeof document !== "undefined" && typeof document.addEventListener === "function") {
            document.addEventListener("visibilitychange", function () {
              if (document.visibilityState === "visible") reg.update().catch(function () {});
            });
          }
        }).catch(function () {});
      });
    } catch (err) {}
  }

  global.DR_HELPERS = {
    parseHMS: parseHMS,
    hmsToHours: hmsToHours,
    formatTime: formatTime,
    formatClockFromHours: formatClockFromHours,
    formatDurationShort: formatDurationShort,
    toViberCompact: toViberCompact,
    joinList: joinList,
    scaleRecipeQty: scaleRecipeQty,
    buildYouTubeUrl: buildYouTubeUrl,

    getActiveDietId: getActiveDietId,
    getActiveAllergens: getActiveAllergens,
    hasAllergenConflict: hasAllergenConflict,
    isItemInDiet: isItemInDiet,

    buildCatalogIndexes: buildCatalogIndexes,
    getMarketGroups: getMarketGroups,
    getMarketItemById: getMarketItemById,
    getRecipes: getRecipes,
    getRecipeById: getRecipeById,
    getExerciseGroups: getExerciseGroups,
    getExerciseById: getExerciseById,
    getWorkouts: getWorkouts,
    getWorkoutById: getWorkoutById,
    getSupplements: getSupplements,
    getHabits: getHabits,
    getFoodReper: getFoodReper,
    itemHasReper: itemHasReper,
    getRecipeGroupsTitle: getRecipeGroupsTitle,
    getRecipeIngredientsSummary: getRecipeIngredientsSummary,
    buildCenteredMenuWindow: buildCenteredMenuWindow,
    getDayPlan: getDayPlan,

    getTimelinePreset: getTimelinePreset,
    buildTimelineModel: buildTimelineModel,

    getTimerPhaseState: getTimerPhaseState,
    getTimerPhaseIcon: getTimerPhaseIcon,
    getTimerAddOptions: getTimerAddOptions,
    formatExerciseSetsReps: formatExerciseSetsReps,
    countValidFocusPlan: countValidFocusPlan,
    countValidBasketBuy: countValidBasketBuy,
    registerOfflineSW: registerOfflineSW
  };
})(window);
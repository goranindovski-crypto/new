/* =========================================================================
   core/i18n.js — ПОВЕЌЕЈАЗИЧЕН МОТОР („ТИТЛ“ СИСТЕМ · Дневен ритам 2028)
   • Работи 100% офлајн и локално (file://) без CORS и без сервер
   • Секој нов фајл lang/xx.js сам се пријавува и АВТОМАТСКИ се појавува во Поставки
   • Поддржува динамично вчитување (<script src="lang/xx.js">) и безбеден fallback (active → en → mk)
   • Преведува UI текстови (t), единици/количини (formatQtyOption) и база по ID (tr)
   ========================================================================= */
(function (global) {
  "use strict";

  var packs = {};
  var listeners = [];
  var loadingScripts = {};
  var activeCode = "mk";

  /* Стандардни кодови за автоматско препознавање и опционален каталог */
  var KNOWN_CATALOG = [
    { code: "mk", name: "Македонски", file: "lang/mk.js", dir: "ltr" },
    { code: "en", name: "English",    file: "lang/en.js", dir: "ltr" }
  ];

  /* =======================================================================
     1. РЕГИСТРАЦИЈА НА „ТИТЛ“ ФАЈЛОВИ (lang/mk.js, lang/en.js, lang/de.js...)
     ======================================================================= */
  function register(pack) {
    if (!pack || !pack.code) return;
    var code = String(pack.code).toLowerCase().trim();
    packs[code] = {
      code: code,
      name: pack.name || code.toUpperCase(),
      nativeName: pack.nativeName || pack.name || code.toUpperCase(),
      dir: pack.dir === "rtl" ? "rtl" : "ltr",
      units: pack.units || {},
      qtyLabels: pack.qtyLabels || null,
      ui: pack.ui || {},
      days: pack.days || null,
      marketGroups: pack.marketGroups || {},
      market: pack.market || {},
      reper: pack.reper || {},
      recipes: pack.recipes || {},
      exerciseGroups: pack.exerciseGroups || {},
      exercises: pack.exercises || {},
      workouts: pack.workouts || {},
      supplements: pack.supplements || {},
      habits: pack.habits || {},
      hints: pack.hints || {}
    };

    /* Додај го во каталогот ако е нов фајл залепен од корисникот (пр. lang/de.js) */
    var exists = KNOWN_CATALOG.some(function (item) { return item.code === code; });
    if (!exists) {
      KNOWN_CATALOG.push({
        code: code,
        name: packs[code].nativeName,
        file: "lang/" + code + ".js",
        dir: packs[code].dir
      });
    }
  }

  /* Вчитај ги сите пакети што се пријавиле пред да се вчита core/i18n.js */
  function flushQueue() {
    var q = global.DR_LANG_QUEUE;
    if (!Array.isArray(q)) return;
    for (var i = 0; i < q.length; i++) {
      register(q[i]);
    }
    global.DR_LANG_QUEUE = {
      push: function (pack) {
        register(pack);
        return 1;
      }
    };
  }

  /* =======================================================================
     2. ЛИСТА ЗА ПАЃАЧКОТО МЕНИ „ЈАЗИК“ ВО ПОСТАВКИ (АВТОМАТСКА!)
     • Ги собира сите регистрирани lang/*.js + оние наведени во CONFIG.I18N
     ======================================================================= */
  function getAvailableLanguages() {
    var map = {};
    var list = [];

    function addEntry(code, name, file, dir) {
      var c = String(code || "").toLowerCase().trim();
      if (!c || map[c]) return;
      map[c] = true;
      list.push({
        code: c,
        name: name || c.toUpperCase(),
        file: file || ("lang/" + c + ".js"),
        dir: dir === "rtl" ? "rtl" : "ltr",
        loaded: Boolean(packs[c])
      });
    }

    /* 1) Прво сите веќе вчитани пакети (лепени со <script src="lang/xx.js">) */
    Object.keys(packs).forEach(function (c) {
      addEntry(c, packs[c].nativeName, "lang/" + c + ".js", packs[c].dir);
    });

    /* 2) Опционална листа од CONFIG.I18N.languages (ако е дефинирана) */
    var cfgLangs = global.DR_DATA && global.DR_DATA.CONFIG && global.DR_DATA.CONFIG.I18N && global.DR_DATA.CONFIG.I18N.languages;
    if (Array.isArray(cfgLangs)) {
      cfgLangs.forEach(function (entry) {
        if (typeof entry === "string") addEntry(entry, entry.toUpperCase());
        else if (entry && entry.code) addEntry(entry.code, entry.name, entry.file, entry.dir);
      });
    }

    /* 3) Основен каталог (mk, en) */
    KNOWN_CATALOG.forEach(function (item) {
      addEntry(item.code, item.name, item.file, item.dir);
    });

    return list;
  }

  /* =======================================================================
     3. ДИНАМИЧНО ВЧИТУВАЊЕ (LAZY LOAD НА lang/xx.js — РАБОТИ И НА file://)
     ======================================================================= */
  function getScriptBasePath() {
    try {
      var scripts = document.getElementsByTagName("script");
      for (var i = 0; i < scripts.length; i++) {
        var src = scripts[i].getAttribute("src") || "";
        var idx = src.indexOf("core/i18n.js");
        if (idx !== -1) return src.slice(0, idx);
      }
    } catch (err) {}
    return "";
  }

  function loadLanguageFile(code) {
    var c = String(code || "mk").toLowerCase().trim();
    if (packs[c]) return Promise.resolve(packs[c]);
    if (loadingScripts[c]) return loadingScripts[c];

    var avail = getAvailableLanguages();
    var found = avail.filter(function (item) { return item.code === c; })[0];
    var fileRel = (found && found.file) ? found.file : ("lang/" + c + ".js");
    var fullSrc = getScriptBasePath() + fileRel;

    loadingScripts[c] = new Promise(function (resolve) {
      try {
        var sc = document.createElement("script");
        sc.src = fullSrc;
        sc.async = true;
        sc.onload = function () {
          delete loadingScripts[c];
          resolve(packs[c] || null);
        };
        sc.onerror = function () {
          delete loadingScripts[c];
          resolve(null);
        };
        document.head.appendChild(sc);
      } catch (err) {
        delete loadingScripts[c];
        resolve(null);
      }
    });

    return loadingScripts[c];
  }

  function applyDocumentAttrs(code) {
    try {
      var pack = packs[code] || packs.mk;
      if (document && document.documentElement) {
        document.documentElement.lang = code;
        document.documentElement.dir = (pack && pack.dir) || "ltr";
      }
    } catch (err) {}
  }

  function notifyListeners(code) {
    for (var i = 0; i < listeners.length; i++) {
      try { listeners[i](code); } catch (err) {}
    }
  }

  function setLanguage(code, callback) {
    var c = String(code || "mk").toLowerCase().trim();
    return loadLanguageFile(c).then(function (loadedPack) {
      var finalCode = loadedPack ? c : (packs.en ? "en" : "mk");
      activeCode = finalCode;
      applyDocumentAttrs(finalCode);
      notifyListeners(finalCode);
      if (typeof callback === "function") callback(finalCode);
      return finalCode;
    });
  }

  function detectDefaultLanguage() {
    try {
      var nav = (navigator && (navigator.language || navigator.userLanguage)) || "";
      var shortCode = String(nav).toLowerCase().split("-")[0];
      var avail = getAvailableLanguages();
      for (var i = 0; i < avail.length; i++) {
        if (avail[i].code === shortCode) return shortCode;
      }
    } catch (err) {}
    return "mk";
  }

  function getLanguage() {
    return activeCode;
  }

  function getPack(code) {
    return packs[code || activeCode] || packs.en || packs.mk || null;
  }

  function onChange(fn) {
    if (typeof fn === "function" && listeners.indexOf(fn) === -1) {
      listeners.push(fn);
    }
  }

  /* =======================================================================
     4. ФУНКЦИИ ЗА ПРЕВОД: t("ui.key", { n: 5 }) И tr("market", "domati", null, fallback)
     ======================================================================= */
  function interpolate(str, vars) {
    if (!vars || typeof vars !== "object") return str;
    return String(str).replace(/\{(\w+)\}/g, function (m, k) {
      return Object.prototype.hasOwnProperty.call(vars, k) ? String(vars[k]) : m;
    });
  }

  function t(key, vars, fallback) {
    var k = String(key || "");
    var chain = [activeCode, "en", "mk"];
    for (var i = 0; i < chain.length; i++) {
      var p = packs[chain[i]];
      if (p && p.ui && Object.prototype.hasOwnProperty.call(p.ui, k)) {
        return interpolate(p.ui[k], vars);
      }
    }
    return interpolate(fallback != null ? fallback : k, vars);
  }

  /* Преведува податоци од базата по секција и ID (пр. market, recipes, workouts, exercises, reper) */
  function tr(section, id, field, fallback) {
    if (!section || !id) return fallback || "";
    var chain = [activeCode, "en", "mk"];
    for (var i = 0; i < chain.length; i++) {
      var p = packs[chain[i]];
      var sec = p && p[section];
      if (!sec || !Object.prototype.hasOwnProperty.call(sec, id)) continue;
      var entry = sec[id];
      if (field) {
        if (entry && typeof entry === "object" && entry[field] != null && entry[field] !== "") {
          return entry[field];
        }
      } else if (typeof entry === "string" && entry !== "") {
        return entry;
      } else if (entry && typeof entry === "object" && (entry.name || entry.title)) {
        return entry.name || entry.title;
      }
    }
    return fallback != null ? fallback : "";
  }

  function getDayName(idx, shortForm) {
    var p = packs[activeCode] || packs.en || packs.mk;
    var list = p && p.days;
    if (Array.isArray(list) && list[idx]) {
      return shortForm ? list[idx].abbr : list[idx].fullName;
    }
    var baseDays = global.DR_DATA && global.DR_DATA.DAY_NAMES;
    if (Array.isArray(baseDays) && baseDays[idx]) {
      return shortForm ? baseDays[idx].abbr : baseDays[idx].fullName;
    }
    return "";
  }

  function formatUnit(unit) {
    var u = String(unit || "");
    var p = packs[activeCode] || packs.mk;
    if (p && p.units && Object.prototype.hasOwnProperty.call(p.units, u)) {
      return p.units[u];
    }
    return u;
  }

  function formatQtyOption(qtyVal, unit) {
    var p = packs[activeCode] || packs.en || packs.mk;
    if (p && typeof p.qtyLabels === "function") {
      return p.qtyLabels(String(qtyVal || "1"), String(unit || ""));
    }
    var q = String(qtyVal || "1");
    return q === "P" ? t("market.qtyPack", null, "Pack") : (q + formatUnit(unit));
  }

  /* Иницијализација */
  flushQueue();

  global.DR_I18N = {
    register: register,
    getAvailableLanguages: getAvailableLanguages,
    loadLanguageFile: loadLanguageFile,
    setLanguage: setLanguage,
    detectDefaultLanguage: detectDefaultLanguage,
    getLanguage: getLanguage,
    getPack: getPack,
    onChange: onChange,
    t: t,
    tr: tr,
    getDayName: getDayName,
    formatUnit: formatUnit,
    formatQtyOption: formatQtyOption
  };
})(window);
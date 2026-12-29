/* =========================================================================
   sw.js — ОФЛАЈН SERVICE WORKER ЗА „ДНЕВЕН РИТАМ · 2028“ (V4)
   • Мора да стои во ROOT (веднаш до index.html) за да ги покрива сите подпапки
   • "/" и "/index.html" делат 1 ист кеш-клуч (никогаш 2 застарени верзии)
   • Секогаш проверува свежи фајлови на сервер (cache: "no-cache"), офлајн паѓа на кеш
   • Игнорира URL параметри (?reper=, ?slot=, ?cat=, ?id=, ?reset=1, ?from=)
   • Секој нов lang/xx.js фајл вчитан подоцна се кешира автоматски при прво отворање
   • Font Awesome CDN (CSS + woff2 фонтови): Cache-First за 100% офлајн икони
   • При секој нов upload на нет, зголеми го CACHE_NAME: v4-r1 → v4-r2 → v4-r3...
   ========================================================================= */
"use strict";

var CACHE_NAME = "dneven-ritam-2028-v4-r1";
var CDN_CACHE_NAME = "dneven-ritam-cdn-2028-v4-r1";

/* Сите задолжителни фајлови од V4 структурата */
var CORE_ASSETS = [
  /* Главни страници и манифест (root) */
  "./index.html",
  "./market.html",
  "./recipes.html",
  "./exercises.html",
  "./help.html",
  "./privacy.html",
  "./manifest.json",

  /* Заеднички стилови */
  "./styles/theme.css",

  /* Модуларна база (data/) */
  "./data/config.js",
  "./data/market.js",
  "./data/recipes.js",
  "./data/exercises.js",
  "./data/schedule.js",

  /* Централни мотори (core/) */
  "./core/i18n.js",
  "./core/store.js",
  "./core/audio.js",
  "./core/helpers.js",

  /* Почетни „титл“ преводи (lang/) — нови lang/xx.js се кешираат автоматски при fetch */
  "./lang/mk.js",
  "./lang/en.js"
];

var FA_CSS_URL = "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css";

/* Нормализира патека така што "/" секогаш покажува на "/index.html" (без query параметри) */
function normalizeCacheKey(urlObj) {
  var path = urlObj.pathname || "/";
  if (path.slice(-1) === "/") {
    path += "index.html";
  }
  return urlObj.origin + path;
}

/* =========================================================================
   1. INSTALL: прекеширај ги сите V4 фајлови (свежи од сервер) и Font Awesome
   ========================================================================= */
self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(CACHE_NAME).then(function (cache) {
      return Promise.all(
        CORE_ASSETS.map(function (asset) {
          var req = new Request(asset, { cache: "no-cache" });
          return fetch(req).then(function (res) {
            if (res && res.ok) {
              var u = new URL(res.url || asset, self.location.href);
              return cache.put(normalizeCacheKey(u), res.clone());
            }
          }).catch(function () {});
        })
      );
    }).then(function () {
      return caches.open(CDN_CACHE_NAME).then(function (cdnCache) {
        return fetch(FA_CSS_URL, { mode: "cors" }).then(function (res) {
          if (res && res.ok) {
            return cdnCache.put(FA_CSS_URL, res.clone());
          }
        }).catch(function () {});
      });
    }).then(function () {
      return self.skipWaiting();
    })
  );
});

/* =========================================================================
   2. ACTIVATE: избриши ги сите стари кешови (V3 и претходни V4) и преземи контрола
   ========================================================================= */
self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(
        keys.map(function (key) {
          if (key !== CACHE_NAME && key !== CDN_CACHE_NAME) {
            return caches.delete(key);
          }
        })
      );
    }).then(function () {
      return self.clients.claim();
    })
  );
});

/* =========================================================================
   3. FETCH:
      • Font Awesome CDN (CSS + webfonts) → Cache-First (инстант и офлајн)
      • Надворешни API (Web3Forms, Supabase, prices.json Worker) → директно мрежа
      • Истиот домен (HTML / CSS / JS / JSON) → Network-First (no-cache) + офлајн кеш
   ========================================================================= */
self.addEventListener("fetch", function (event) {
  var req = event.request;
  if (!req || req.method !== "GET") return;

  var url;
  try {
    url = new URL(req.url);
  } catch (err) {
    return;
  }

  /* 1. Надворешен CDN за икони и фонтови */
  if (url.hostname === "cdnjs.cloudflare.com") {
    event.respondWith(
      caches.open(CDN_CACHE_NAME).then(function (cache) {
        return cache.match(req).then(function (cached) {
          if (cached) return cached;
          return fetch(req).then(function (networkRes) {
            if (networkRes && (networkRes.ok || networkRes.type === "opaque")) {
              cache.put(req, networkRes.clone()).catch(function () {});
            }
            return networkRes;
          }).catch(function () {
            return cached || new Response("", {
              status: 503,
              statusText: "Offline"
            });
          });
        });
      })
    );
    return;
  }

  /* 2. Само истиот домен (сите локални HTML / CSS / JS / JSON фајлови) */
  if (url.origin !== self.location.origin) return;

  var cacheKey = normalizeCacheKey(url);

  event.respondWith(
    fetch(req, { cache: "no-cache" }).then(function (networkRes) {
      if (networkRes && networkRes.ok) {
        var copy = networkRes.clone();
        caches.open(CACHE_NAME).then(function (cache) {
          cache.put(cacheKey, copy).catch(function () {});
        }).catch(function () {});
      }
      return networkRes;
    }).catch(function () {
      return caches.open(CACHE_NAME).then(function (cache) {
        return cache.match(cacheKey).then(function (cached) {
          if (cached) return cached;
          return cache.match(req, { ignoreSearch: true }).then(function (fallbackCached) {
            if (fallbackCached) return fallbackCached;
            if (req.mode === "navigate") {
              var idxKey = normalizeCacheKey(new URL("./index.html", self.location.href));
              return cache.match(idxKey);
            }
            return new Response("Офлајн режим", {
              status: 503,
              statusText: "Offline",
              headers: { "Content-Type": "text/plain; charset=utf-8" }
            });
          });
        });
      });
    })
  );
});
/* =========================================================================
   data/market.js — МАРКЕТ КАТАЛОГ И РЕФЕРЕНТНИ ЦЕНИ (Дневен ритам · 2028 / V4)
   • 12 оддели · 177 артикли (сите 171 V3 ID-а зачувани 1-на-1 за миграција)
   • Поддршка за 4 диети (balansirana, mediteranska, posna, slabeenje) и 5 алергени
   • Подготвено за автоматско вчитување цени (prices.json) од 1 маркет-извор
   ========================================================================= */
(function (global) {
  "use strict";

  var DR_DATA = (global.DR_DATA = global.DR_DATA || {});

  /* Заеднички кратенки за диети (за чист и лесен за уредување запис) */
  var D_ALL     = ["balansirana", "mediteranska", "posna", "slabeenje"];
  var D_NO_VEG  = ["balansirana", "mediteranska", "slabeenje"];  /* Риба, морско, јајца */
  var D_BAL_FIT = ["balansirana", "slabeenje"];                     /* Посно месо, млечни, протеини */
  var D_BAL     = ["balansirana"];                               /* Умерени млечни / класична */
  var D_FIT_VEG = ["balansirana", "posna", "slabeenje"];         /* Тофу и растителни протеини */

  /* =======================================================================
     1. ИЗВОР ЗА ЦЕНИ (1 САЈТ → АВТОМАТСКИ prices.json ПРЕКУ CLOUDFLARE WORKER)
     • Секој артикл се поврзува по неговиот id (пр. "domati": 95, "leb_bel": 38)
     • Ако feedUrl е празно или телефонот е офлајн, се користи локален кеш / 0
     ======================================================================= */
  var MARKET_PRICE_SOURCE = {
    enabled: false,                      /* Постави true штом ќе пуштиш Cloudflare Worker / prices.json */
    storeName: "",                       /* пр. "Tinex" / "Paket.mk" / "Stokomak" */
    feedUrl: "",                         /* пр. "https://prices.tvojdomen.mk/prices.json" */
    refreshHours: 24,
    currency: "ден."
  };

  /* Референтни/резервни цени во МКД по единица (се пребришуваат автоматски од feedUrl кога е активен) */
  var MARKET_PRICES_FALLBACK = {};

  /* =======================================================================
     2. МАРКЕТ ОДДЕЛИ (12 ОДДЕЛИ · 177 АРТИКЛИ)
     Полиња по артикл:
       id        — уникатен клуч (ист со V3 + клуч за prices.json и рецепти)
       name      — назив на македонски
       qty       — стандардна количина ("1", "3", "P", ...)
       unit      — единица ("x" парче, "k" кг, "l" литар)
       diets     — низа од диети каде артиклот важи како „Диета“ (празно = обичен)
       allergens — низа од алергени ("gluten" | "lactose" | "fish" | "eggs" | "nuts")
       fishCat   — само за риба ("omega" | "lesna" | "plodovi")
       reper     — групи за Неделна цел ("zelencuk", "ovosje", "riba", "meso", "mlecni", "jajca", "mesunki", "zitarki", "jatki", "tecnosti")
       buy       — опционално true за почетна корпа при прво отворање
     ======================================================================= */
  var MARKET_GROUPS = [
    /* 1. ЗЕЛЕНЧУК И ОВОШЈЕ (38) */
    {
      id: "zelencuk_ovosje",
      title: "ЗЕЛЕНЧУК И ОВОШЈЕ",
      icon: "fa-carrot",
      color: "ic-green",
      items: [
        /* Свеж зеленчук (28) */
        { id: "krastavica", name: "Краставица",  qty: "1", unit: "x", diets: D_ALL, reper: ["zelencuk"] },
        { id: "domati",     name: "Домати",      qty: "1", unit: "k", diets: D_ALL, reper: ["zelencuk"] },
        { id: "seri",       name: "Шери домати", qty: "1", unit: "k", diets: D_ALL, reper: ["zelencuk"] },
        { id: "piperki",    name: "Пиперки",     qty: "1", unit: "k", diets: D_ALL, reper: ["zelencuk"] },
        { id: "baburi",     name: "Бабури",      qty: "1", unit: "k", diets: D_ALL, reper: ["zelencuk"] },
        { id: "tikvicki",   name: "Тиквички",    qty: "1", unit: "k", diets: D_ALL, reper: ["zelencuk"] },
        { id: "patlidzan",  name: "Патлиџан",    qty: "1", unit: "k", diets: D_ALL, reper: ["zelencuk"] },
        { id: "morkov",     name: "Морков",      qty: "1", unit: "k", diets: D_ALL, reper: ["zelencuk"] },
        { id: "cveklo",     name: "Цвекло",      qty: "1", unit: "k", diets: D_ALL, reper: ["zelencuk"] },
        { id: "karfiol",    name: "Карфиол",     qty: "1", unit: "x", diets: D_ALL, reper: ["zelencuk"] },
        { id: "brokula",    name: "Брокула",     qty: "1", unit: "x", diets: D_ALL, reper: ["zelencuk"] },
        { id: "zelka",      name: "Зелка",       qty: "1", unit: "x", diets: D_ALL, reper: ["zelencuk"] },
        { id: "marula",     name: "Марула",      qty: "1", unit: "x", diets: D_ALL, reper: ["zelencuk"] },
        { id: "kelj",       name: "Кељ",         qty: "1", unit: "k", diets: D_ALL, reper: ["zelencuk"] },
        { id: "prokelj",    name: "Прокељ",      qty: "1", unit: "k", diets: D_ALL, reper: ["zelencuk"] },
        { id: "spanak",     name: "Спанаќ",      qty: "1", unit: "k", diets: D_ALL, reper: ["zelencuk"] },
        { id: "rukola",     name: "Рукола",      qty: "1", unit: "x", diets: D_ALL, reper: ["zelencuk"] },
        { id: "grasok",     name: "Грашок",      qty: "1", unit: "k", diets: D_ALL, reper: ["zelencuk", "mesunki"] },
        { id: "boranija",   name: "Боранија",    qty: "1", unit: "k", diets: D_ALL, reper: ["zelencuk", "mesunki"] },
        { id: "kromid",     name: "Кромид",      qty: "1", unit: "k", diets: D_ALL, reper: ["zelencuk"] },
        { id: "luk",        name: "Лук",         qty: "1", unit: "x", diets: D_ALL, reper: ["zelencuk"] },
        { id: "magdonos",   name: "Магдонос",    qty: "1", unit: "x", diets: D_ALL, reper: ["zelencuk"] },
        { id: "nane",       name: "Нане",        qty: "1", unit: "x", diets: D_ALL, reper: ["zelencuk"] },
        { id: "pecurki",    name: "Печурки",     qty: "1", unit: "x", diets: D_ALL, reper: ["zelencuk"] },
        { id: "kompir",     name: "Компир",      qty: "1", unit: "k", diets: D_ALL, reper: ["zelencuk"] },
        { id: "batat",      name: "Батат",       qty: "1", unit: "k", diets: D_ALL, reper: ["zelencuk"] },
        { id: "tikva",      name: "Тиква",       qty: "1", unit: "x", diets: D_ALL, reper: ["zelencuk"] },
        { id: "avokado",    name: "Авокадо",     qty: "2", unit: "x", diets: D_ALL, reper: ["zelencuk"] },
        /* Свежо овошје (10) */
        { id: "banani",     name: "Банани",      qty: "1", unit: "k", diets: D_ALL, reper: ["ovosje"] },
        { id: "kivi",       name: "Киви",        qty: "1", unit: "k", diets: D_ALL, reper: ["ovosje"] },
        { id: "kalinka",    name: "Калинка",     qty: "1", unit: "x", diets: D_ALL, reper: ["ovosje"] },
        { id: "jabolka",    name: "Јаболка",     qty: "1", unit: "k", diets: D_ALL, reper: ["ovosje"] },
        { id: "limon",      name: "Лимон",       qty: "3", unit: "x", diets: D_ALL, reper: ["ovosje"] },
        { id: "mandarini",  name: "Мандарини",   qty: "1", unit: "k", diets: D_ALL, reper: ["ovosje"] },
        { id: "ananas",     name: "Ананас",      qty: "1", unit: "x", diets: D_ALL, reper: ["ovosje"] },
        { id: "lubenica",   name: "Лубеница",    qty: "1", unit: "x", diets: D_ALL, reper: ["ovosje"] },
        { id: "bobinki",    name: "Бобинки",     qty: "1", unit: "k", diets: D_ALL, reper: ["ovosje"] },
        { id: "aronija",    name: "Аронија",     qty: "1", unit: "k", diets: D_ALL, reper: ["ovosje"] }
      ]
    },

    /* 2. РИБА И МОРСКО (16) */
    {
      id: "riba",
      title: "РИБА И МОРСКО",
      icon: "fa-fish",
      color: "ic-ocean",
      items: [
        /* Морска / Омега-3 */
        { id: "losos",    name: "Лосос",    qty: "1", unit: "k", diets: D_NO_VEG, allergens: ["fish"], fishCat: "omega",   reper: ["riba"] },
        { id: "skusa",    name: "Скуша",    qty: "1", unit: "k", diets: D_NO_VEG, allergens: ["fish"], fishCat: "omega",   reper: ["riba"] },
        { id: "sardina",  name: "Сардина",  qty: "1", unit: "x", diets: D_NO_VEG, allergens: ["fish"], fishCat: "omega",   reper: ["riba"] },
        { id: "tuna",     name: "Туна",     qty: "1", unit: "x", diets: D_NO_VEG, allergens: ["fish"], fishCat: "omega",   reper: ["riba"] },
        { id: "cipura",   name: "Ципура",   qty: "1", unit: "k", diets: D_NO_VEG, allergens: ["fish"], fishCat: "omega",   reper: ["riba"] },
        /* Езерска / лесна */
        { id: "pastrmka", name: "Пастрмка", qty: "1", unit: "k", diets: D_NO_VEG, allergens: ["fish"], fishCat: "lesna",   reper: ["riba"] },
        { id: "belvica",  name: "Белвица",  qty: "1", unit: "x", diets: D_NO_VEG, allergens: ["fish"], fishCat: "lesna",   reper: ["riba"] },
        { id: "krap",     name: "Крап",     qty: "1", unit: "k", diets: D_NO_VEG, allergens: ["fish"], fishCat: "lesna",   reper: ["riba"] },
        { id: "som",      name: "Сом",      qty: "1", unit: "k", diets: D_NO_VEG, allergens: ["fish"], fishCat: "lesna",   reper: ["riba"] },
        { id: "kostres",  name: "Костреш",  qty: "1", unit: "x", diets: D_NO_VEG, allergens: ["fish"], fishCat: "lesna",   reper: ["riba"] },
        { id: "oslik",    name: "Ослиќ",    qty: "1", unit: "k", diets: D_NO_VEG, allergens: ["fish"], fishCat: "lesna",   reper: ["riba"] },
        { id: "girici",   name: "Гирици",   qty: "1", unit: "k", diets: D_NO_VEG, allergens: ["fish"], fishCat: "lesna",   reper: ["riba"] },
        /* Морско */
        { id: "lignji",   name: "Лигњи",    qty: "1", unit: "k", diets: D_NO_VEG, allergens: ["fish"], fishCat: "plodovi", reper: ["riba"] },
        { id: "oktopod",  name: "Октопод",  qty: "1", unit: "k", diets: D_NO_VEG, allergens: ["fish"], fishCat: "plodovi", reper: ["riba"] },
        { id: "rakcinja", name: "Ракчиња",  qty: "1", unit: "k", diets: D_NO_VEG, allergens: ["fish"], fishCat: "plodovi", reper: ["riba"] },
        { id: "skolki",   name: "Школки",   qty: "1", unit: "k", diets: D_NO_VEG, allergens: ["fish"], fishCat: "plodovi", reper: ["riba"] }
      ]
    },

    /* 3. МЕСО И СУВОМЕСНО (13) */
    {
      id: "meso",
      title: "МЕСО И СУВОМЕСНО",
      icon: "fa-drumstick-bite",
      color: "ic-brown",
      items: [
        { id: "pileski_stek",  name: "Пилешки стек",  qty: "1", unit: "k", diets: D_BAL_FIT, reper: ["meso"] },
        { id: "pileski_batak", name: "Пилешки батак", qty: "1", unit: "k", diets: D_BAL,     reper: ["meso"] },
        { id: "kokoska",       name: "Кокошка",       qty: "1", unit: "x", diets: D_BAL,     reper: ["meso"] },
        { id: "telesko",       name: "Телешко месо",  qty: "1", unit: "k", diets: D_BAL_FIT, reper: ["meso"] },
        { id: "meso_krtina",   name: "Кртина",        qty: "1", unit: "k", diets: D_BAL_FIT, reper: ["meso"] },
        { id: "meso_meleno",   name: "Мелено месо",   qty: "1", unit: "k", diets: D_BAL,     reper: ["meso"] },
        { id: "argeta",        name: "Argeta",        qty: "1", unit: "x" },
        { id: "sunka",         name: "Шунка",         qty: "1", unit: "x" },
        { id: "mortadela",     name: "Мортадела",     qty: "1", unit: "x" },
        { id: "cajna",         name: "Чајна",         qty: "1", unit: "x" },
        { id: "kulen",         name: "Кулен",         qty: "1", unit: "x" },
        { id: "kolbasi",       name: "Колбаси",       qty: "1", unit: "x" },
        { id: "virsli",        name: "Виршли",        qty: "1", unit: "x" }
      ]
    },

    /* 4. МЛЕЧНИ И ЈАЈЦА (17) */
    {
      id: "mlecni_jajca",
      title: "МЛЕЧНИ И ЈАЈЦА",
      icon: "fa-egg",
      color: "ic-amber",
      items: [
        { id: "jajca_kokoska",   name: "Јајца",             qty: "P", unit: "x", diets: D_NO_VEG,  allergens: ["eggs"],    reper: ["jajca"] },
        { id: "jajca_prepelica", name: "Препеличини јајца", qty: "P", unit: "x", diets: D_NO_VEG,  allergens: ["eggs"],    reper: ["jajca"] },
        { id: "jogurt_grcki",    name: "Грчки јогурт",      qty: "1", unit: "x", diets: D_BAL_FIT, allergens: ["lactose"], reper: ["mlecni"] },
        { id: "urda",            name: "Урда",              qty: "1", unit: "x", diets: D_BAL_FIT, allergens: ["lactose"], reper: ["mlecni"] },
        { id: "kefir",           name: "Кефир",             qty: "1", unit: "l", diets: D_BAL_FIT, allergens: ["lactose"], reper: ["mlecni"] },
        { id: "kiselo_mleko",    name: "Кисело млеко",      qty: "1", unit: "x", diets: D_BAL_FIT, allergens: ["lactose"], reper: ["mlecni"] },
        { id: "jogurt_balans",   name: "Јогурт Balans",     qty: "1", unit: "l", diets: D_BAL,     allergens: ["lactose"], reper: ["mlecni"] },
        { id: "sirenje",         name: "Сирење",            qty: "1", unit: "k", diets: D_BAL,     allergens: ["lactose"], reper: ["mlecni"] },
        { id: "mleko_svezo",     name: "Свежо млеко",       qty: "1", unit: "l", diets: D_BAL,     allergens: ["lactose"], reper: ["mlecni"] },
        { id: "jogurt_32",       name: "Јогурт 3,2%",       qty: "1", unit: "l",                   allergens: ["lactose"], reper: ["mlecni"] },
        { id: "kaskaval",        name: "Кашкавал",          qty: "1", unit: "k",                   allergens: ["lactose"], reper: ["mlecni"] },
        { id: "puter",           name: "Путер",             qty: "1", unit: "x",                   allergens: ["lactose"] },
        { id: "pavlaka",         name: "Павлака",           qty: "1", unit: "x",                   allergens: ["lactose"] },
        { id: "abc",             name: "ABC",               qty: "1", unit: "x",                   allergens: ["lactose"] },
        { id: "zdenka",          name: "Zdenka",            qty: "1", unit: "x",                   allergens: ["lactose"] },
        { id: "mleko_coko",      name: "Чоко млеко",        qty: "1", unit: "l",                   allergens: ["lactose"] },
        { id: "puding",          name: "Пудинг",            qty: "1", unit: "x",                   allergens: ["lactose"] }
      ]
    },

    /* 5. ПЕКАРА И ТЕСТО (10) */
    {
      id: "pekara",
      title: "ПЕКАРА И ТЕСТО",
      icon: "fa-bread-slice",
      color: "ic-orange",
      items: [
        { id: "leb_tonus",     name: "Tonus леб",     qty: "1", unit: "x", diets: D_BAL_FIT, allergens: ["gluten"], reper: ["zitarki"] },
        { id: "leb_bel",       name: "Бел леб",       qty: "1", unit: "x",                   allergens: ["gluten"], buy: true },
        { id: "leb_tost",      name: "Тост леб",      qty: "1", unit: "x",                   allergens: ["gluten"] },
        { id: "kvasec",        name: "Квасец",        qty: "1", unit: "x" },
        { id: "brasno_t400",   name: "Брашно T400",   qty: "1", unit: "k",                   allergens: ["gluten"] },
        { id: "brasno_heljda", name: "Брашно хељда",  qty: "1", unit: "k", diets: D_ALL,                            reper: ["zitarki"] },
        { id: "brasno_spelta", name: "Брашно спелта", qty: "1", unit: "k", diets: D_BAL,     allergens: ["gluten"], reper: ["zitarki"] },
        { id: "griz",          name: "Гриз",          qty: "1", unit: "k",                   allergens: ["gluten"] },
        { id: "makaroni",      name: "Макарони",      qty: "1", unit: "x",                   allergens: ["gluten"] },
        { id: "spageti",       name: "Шпагети",       qty: "1", unit: "x",                   allergens: ["gluten"] }
      ]
    },

    /* 6. ЖИТА И МЕШУНКИ (12) */
    {
      id: "zitarki",
      title: "ЖИТА И МЕШУНКИ",
      icon: "fa-wheat-awn",
      color: "ic-wheat",
      items: [
        { id: "oriz",            name: "Бел ориз", qty: "1", unit: "k" },
        { id: "oriz_integralen", name: "Ориз",     qty: "1", unit: "k", diets: D_ALL,                          reper: ["zitarki"] },
        { id: "grav",            name: "Грав",     qty: "1", unit: "k", diets: D_ALL,                          reper: ["mesunki"] },
        { id: "leka",            name: "Леќа",     qty: "1", unit: "k", diets: D_ALL,                          reper: ["mesunki"] },
        { id: "naut",            name: "Наут",     qty: "1", unit: "k", diets: D_ALL,                          reper: ["mesunki"] },
        { id: "tofu",            name: "Тофу",     qty: "1", unit: "x", diets: D_FIT_VEG,                      reper: ["mesunki"] },
        { id: "heljda",          name: "Хељда",    qty: "1", unit: "k", diets: D_ALL,                          reper: ["zitarki"] },
        { id: "oves",            name: "Овес",     qty: "1", unit: "k", diets: D_ALL,                          reper: ["zitarki"] },
        { id: "jacmen",          name: "Јачмен",   qty: "1", unit: "k", diets: D_ALL,     allergens: ["gluten"], reper: ["zitarki"] },
        { id: "kinoa",           name: "Киноа",    qty: "1", unit: "k", diets: D_ALL,                          reper: ["zitarki"] },
        { id: "proso",           name: "Просо",    qty: "1", unit: "k", diets: D_ALL,                          reper: ["zitarki"] },
        { id: "palenta",         name: "Палента",  qty: "1", unit: "k", diets: D_ALL,                          reper: ["zitarki"] }
      ]
    },

    /* 7. ЈАТКИ И СЕМИЊА (10) */
    {
      id: "jatki",
      title: "ЈАТКИ И СЕМИЊА",
      icon: "fa-seedling",
      color: "ic-bronze",
      items: [
        { id: "orevi",     name: "Ореви",     qty: "1", unit: "k", diets: D_ALL, allergens: ["nuts"], reper: ["jatki"] },
        { id: "bademi",    name: "Бадеми",    qty: "1", unit: "k", diets: D_ALL, allergens: ["nuts"], reper: ["jatki"] },
        { id: "lesnici",   name: "Лешници",   qty: "1", unit: "x", diets: D_ALL, allergens: ["nuts"], reper: ["jatki"] },
        { id: "semki",     name: "Семки",     qty: "1", unit: "x", diets: D_ALL,                      reper: ["jatki"] },
        { id: "susam",     name: "Сусам",     qty: "1", unit: "x", diets: D_ALL,                      reper: ["jatki"] },
        { id: "cija",      name: "Чија",      qty: "1", unit: "x", diets: D_ALL,                      reper: ["jatki"] },
        { id: "leneno",    name: "Ленено",    qty: "1", unit: "x", diets: D_ALL,                      reper: ["jatki"] },
        { id: "taan",      name: "Таан",      qty: "1", unit: "x", diets: D_ALL,                      reper: ["jatki"] },
        { id: "soncogled", name: "Сончоглед", qty: "1", unit: "x",                                    reper: ["jatki"] },
        { id: "kikiriki",  name: "Кикирики",  qty: "1", unit: "x",               allergens: ["nuts"], reper: ["jatki"] }
      ]
    },

    /* 8. МАСЛА И ЗАЧИНИ (15) */
    {
      id: "masla_zacini",
      title: "МАСЛА И ЗАЧИНИ",
      icon: "fa-bottle-droplet",
      color: "ic-olive",
      items: [
        { id: "evoo",       name: "Маслиново",   qty: "1", unit: "l", diets: D_ALL },
        { id: "gjumbir",    name: "Ѓумбир",      qty: "1", unit: "x", diets: D_ALL },
        { id: "sol_morska", name: "Сол",         qty: "1", unit: "x", diets: D_ALL },
        { id: "origano",    name: "Оригано",     qty: "1", unit: "x", diets: D_ALL },
        { id: "ruzmarin",   name: "Рузмарин",    qty: "1", unit: "x", diets: D_ALL },
        { id: "c_piper",    name: "Црвен пипер", qty: "1", unit: "x", diets: D_ALL },
        { id: "biber",      name: "Бибер",       qty: "1", unit: "x", diets: D_ALL },
        { id: "kurkuma",    name: "Куркума",     qty: "1", unit: "x", diets: D_ALL },
        { id: "cimet",      name: "Цимет",       qty: "1", unit: "x", diets: D_ALL },
        { id: "kakao",      name: "Какао",       qty: "1", unit: "x", diets: D_ALL },
        { id: "med",        name: "Мед",         qty: "1", unit: "x", diets: D_BAL },
        { id: "vegeta",     name: "Vegeta",      qty: "1", unit: "x" },
        { id: "zejtin",     name: "Зејтин",      qty: "1", unit: "l" },
        { id: "ocet",       name: "Оцет",        qty: "1", unit: "l" },
        { id: "seker",      name: "Шеќер",       qty: "1", unit: "k" }
      ]
    },

    /* 9. СОСОВИ И ЗИМНИЦА (8) */
    {
      id: "sosovi_zimnica",
      title: "СОСОВИ И ЗИМНИЦА",
      icon: "fa-jar",
      color: "ic-crimson",
      items: [
        { id: "tursija",  name: "Туршија",  qty: "1", unit: "x", diets: D_ALL, reper: ["zelencuk_tursija", "zelencuk"] },
        { id: "maslinki", name: "Маслинки", qty: "1", unit: "x", diets: D_ALL, reper: ["zelencuk"] },
        { id: "ajvar",    name: "Ајвар",    qty: "1", unit: "x" },
        { id: "lutenica", name: "Лутеница", qty: "1", unit: "x" },
        { id: "tomatelo", name: "Tomatelo", qty: "1", unit: "x" },
        { id: "kecap",    name: "Кечап",    qty: "1", unit: "x" },
        { id: "majonez",  name: "Мајонез",  qty: "1", unit: "x", allergens: ["eggs"] },
        { id: "tarama",   name: "Тарама",   qty: "1", unit: "x", allergens: ["fish"] }
      ]
    },

    /* 10. ГРИЦКИ И СЛАТКИ (11) */
    {
      id: "gricki",
      title: "ГРИЦКИ И СЛАТКИ",
      icon: "fa-cookie-bite",
      color: "ic-amber",
      items: [
        { id: "plasma",     name: "Plasma",     qty: "1", unit: "x", allergens: ["gluten", "lactose"] },
        { id: "oreo",       name: "Oreo",       qty: "1", unit: "x", allergens: ["gluten"] },
        { id: "smoki",      name: "Smoki",      qty: "1", unit: "x", allergens: ["nuts"] },
        { id: "brusketi",   name: "Brusketi",   qty: "1", unit: "x", allergens: ["gluten"] },
        { id: "cips",       name: "Чипс",       qty: "1", unit: "x" },
        { id: "pukanki",    name: "Пуканки",    qty: "1", unit: "x" },
        { id: "cokolado",   name: "Чоколадо",   qty: "1", unit: "x", allergens: ["lactose"] },
        { id: "bonboniera", name: "Бонбониера", qty: "1", unit: "x", allergens: ["lactose", "nuts"] },
        { id: "nutella",    name: "Nutella",    qty: "1", unit: "x", allergens: ["lactose", "nuts"] },
        { id: "dzem",       name: "Џем",        qty: "1", unit: "x" },
        { id: "sladoled",   name: "Сладолед",   qty: "1", unit: "x", allergens: ["lactose"] }
      ]
    },

    /* 11. ПИЈАЛАЦИ И КАФЕ (9) */
    {
      id: "pijalaci",
      title: "ПИЈАЛАЦИ И КАФЕ",
      icon: "fa-mug-hot",
      color: "ic-sky",
      items: [
        { id: "caj",           name: "Чај",           qty: "1", unit: "x", diets: D_ALL, reper: ["tecnosti"] },
        { id: "voda_gazirana", name: "Газирана вода", qty: "1", unit: "l",               reper: ["tecnosti"] },
        { id: "nescafe",       name: "NesCafe",       qty: "1", unit: "x" },
        { id: "ice_tea",       name: "Ice Tea",       qty: "P", unit: "l" },
        { id: "sok_kids",      name: "Детски сок",    qty: "1", unit: "l" },
        { id: "sok_natural",   name: "Природен сок",  qty: "1", unit: "x" },
        { id: "skopsko",       name: "Skopsko",       qty: "1", unit: "x", allergens: ["gluten"] },
        { id: "vino_belo",     name: "Бело вино",     qty: "1", unit: "l" },
        { id: "vino_crno",     name: "Црно вино",     qty: "1", unit: "l" }
      ]
    },

    /* 12. ОСТАНАТИ АРТИКЛИ (18) */
    {
      id: "neprehrambeno",
      title: "ОСТАНАТИ АРТИКЛИ",
      icon: "fa-box-open",
      color: "ic-red",
      items: [
        /* Кујна и хартија */
        { id: "salfeti",            name: "Салфети",          qty: "1", unit: "x" },
        { id: "wc_papir",           name: "Тоалетна хартија", qty: "P", unit: "x" },
        { id: "hartija",            name: "Хартија печење",   qty: "1", unit: "x" },
        { id: "folija",             name: "Фолија",           qty: "1", unit: "x" },
        { id: "kesi_sendvic",       name: "Сендвич кеси",     qty: "1", unit: "x" },
        { id: "kesi_gjubre",        name: "Кеси ѓубре",       qty: "1", unit: "x" },
        /* Хемија за дом */
        { id: "tableti_dishwasher", name: "Таблети машина",   qty: "1", unit: "x" },
        { id: "prasok",             name: "Прашок",           qty: "P", unit: "x" },
        { id: "omeknuvac",          name: "Омекнувач",        qty: "1", unit: "l" },
        { id: "ajax",               name: "Ajax",             qty: "1", unit: "l" },
        { id: "domestos",           name: "Domestos",         qty: "1", unit: "l" },
        /* Хигиена и аптека */
        { id: "maramici_baby",      name: "Влажни марамици",  qty: "1", unit: "x" },
        { id: "sampon_kids",        name: "Детски шампон",    qty: "1", unit: "x" },
        { id: "sampon_adults",      name: "Шампон",           qty: "1", unit: "x" },
        { id: "zabna_pasta",        name: "Забна паста",      qty: "1", unit: "x" },
        { id: "sirup",              name: "Сируп",            qty: "1", unit: "x" },
        { id: "kafetin",            name: "Kafetin",          qty: "1", unit: "x" },
        { id: "hansaplast",         name: "Hansaplast",       qty: "1", unit: "x" }
      ]
    }
  ];

  DR_DATA.MARKET_PRICE_SOURCE = MARKET_PRICE_SOURCE;
  DR_DATA.MARKET_PRICES_FALLBACK = MARKET_PRICES_FALLBACK;
  DR_DATA.MARKET_GROUPS = MARKET_GROUPS;
})(window);
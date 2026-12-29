/* =========================================================================
   data/config.js — ГЛАВНА КОНФИГУРАЦИЈА (Дневен ритам · 2028 / V4)
   • 4 цилиндри: Ден · Храна · Вежби · Одмор
   • 3 глобални 16h шаблони (Европа 16:8 · Класичен · Долг пат) + авто-бројки
   • 4 режими на исхрана + алергени + целосна табла за Free / PRO / VIP / Coach
   • Унифициран тајмер (пропорционална батерија + 4-7-8 дишење) и WebAudio правила
   • 100% компатибилно и локално (file://) и онлајн (Cloudflare / PWA / Capacitor)
   ========================================================================= */
(function (global) {
  "use strict";

  var DR_DATA = (global.DR_DATA = global.DR_DATA || {});

  var CONFIG = {
    /* =====================================================================
       1. ОСНОВНИ ПОДАТОЦИ ЗА АПЛИКАЦИЈАТА И КОМУНИКАЦИЈА
       ===================================================================== */
    APP: {
      id: "DnevenRitam",
      name: "Дневен ритам",
      version: "2028",
      schemaVersion: 4,
      defaultLang: "mk",
      viberUrlPrefix: "viber://forward?text=",
      maxViberUrlLen: 1950,
      contact: {
        provider: "web3forms",           /* "web3forms" | "viber" */
        endpoint: "https://api.web3forms.com/submit",
        accessKey: ""                    /* Внеси Web3Forms клуч кога ќе качиш на нет (празно = Viber/Сподели fallback) */
      }
    },

    /* =====================================================================
       2. ЧЕТИРИ ЦИЛИНДРИ (V4 МОТОР — ЦИЈАН · ЗЕЛЕНА · ПУРПУРНА · ИНДИГО)
       ===================================================================== */
    CYLINDERS: [
      { id: "day",     label: "Ден",   icon: "fa-sun",            themeColor: "#0284c7", modeClass: "mode-day" },
      { id: "food",    label: "Храна", icon: "fa-utensils",       themeColor: "#15803d", modeClass: "mode-food" },
      { id: "workout", label: "Вежби", icon: "fa-person-running", themeColor: "#7e22ce", modeClass: "mode-workout" },
      { id: "rest",    label: "Одмор", icon: "fa-moon",           themeColor: "#1e3a8a", modeClass: "mode-rest" }
    ],

    /* =====================================================================
       3. ГЛОБАЛНА 16-ЧАСОВНА ЛЕНТА (3 ШАБЛОНИ + АВТОМАТСКИ БРОЈКИ ЗА ПРАЗНИ ЧАСОВИ)
       • Секој цел час (0..15) без активен настан автоматски станува бројка
       • Иконите се чисти без круг, а само моментално активната добива контрастен круг
       ===================================================================== */
    TIMELINE: {
      defaultWakeHour: 8,                /* 4..12 (при 8 -> 12/16/20 · при 7 -> 11/15/19) */
      minWakeHour: 4,
      maxWakeHour: 12,
      spanHours: 16,
      overnightGraceHours: 2,
      activeWindowHours: 0.75,           /* Колку долго настанот останува активен по неговиот час */
      defaultPreset: "eu_16_8",

      presets: {
        eu_16_8: {
          id: "eu_16_8",
          label: "16:8 Стандард",
          desc: "Европа / Дома · Оброци +4/+8/+12, Тренинг +10",
          pro: false,
          sleepOffset: 16,
          lastCoffeeOffset: 8,           /* 8h пред сон */
          windDownOffset: 15.25,         /* 45 min пред сон */
          events: [
            { id: "ev_water_1",  offset: 1,  icon: "fa-mug-saucer",   label: "Кафе, вода и чај",   cylinder: "day",     kind: "water",   slotIdx: 0, enabled: true },
            { id: "ev_start",    offset: 2,  icon: "fa-house",        label: "Старт дома",         cylinder: "workout", kind: "workout", slotIdx: 0, enabled: true },
            { id: "ev_meal_1",   offset: 4,  icon: "fa-utensils",     label: "Појадок",            cylinder: "food",    kind: "meal",    slotIdx: 0, enabled: true },
            { id: "ev_water_2",  offset: 6,  icon: "fa-droplet",      label: "Вода (хидратација)", cylinder: "day",     kind: "water",   slotIdx: 1, enabled: true },
            { id: "ev_meal_2",   offset: 8,  icon: "fa-utensils",     label: "Ручек",              cylinder: "food",    kind: "meal",    slotIdx: 1, enabled: true },
            { id: "ev_workout",  offset: 10, icon: "fa-mountain-sun", label: "Тренинг",            cylinder: "workout", kind: "workout", slotIdx: 1, enabled: true },
            { id: "ev_meal_3",   offset: 12, icon: "fa-utensils",     label: "Вечера",             cylinder: "food",    kind: "meal",    slotIdx: 2, enabled: true },
            { id: "ev_relax",    offset: 14, icon: "fa-spa",          label: "Релакс и нега",      cylinder: "rest",    kind: "rest",    slotIdx: 2, enabled: true }
          ]
        },

        classic: {
          id: "classic",
          label: "Класичен (Канцеларија)",
          desc: "Ран појадок +1, Ручек +6, Тренинг +10",
          pro: false,
          sleepOffset: 16,
          lastCoffeeOffset: 8,
          windDownOffset: 15.25,
          events: [
            { id: "ev_meal_1",   offset: 1,  icon: "fa-utensils",     label: "Појадок и кафе",     cylinder: "food",    kind: "meal",    slotIdx: 0, enabled: true },
            { id: "ev_start",    offset: 2,  icon: "fa-house",        label: "Краток старт",       cylinder: "workout", kind: "workout", slotIdx: 0, enabled: true },
            { id: "ev_water_1",  offset: 4,  icon: "fa-droplet",      label: "Вода (утро)",        cylinder: "day",     kind: "water",   slotIdx: 0, enabled: true },
            { id: "ev_meal_2",   offset: 6,  icon: "fa-utensils",     label: "Ручек",              cylinder: "food",    kind: "meal",    slotIdx: 1, enabled: true },
            { id: "ev_water_2",  offset: 8,  icon: "fa-droplet",      label: "Вода (попладне)",    cylinder: "day",     kind: "water",   slotIdx: 1, enabled: true },
            { id: "ev_workout",  offset: 10, icon: "fa-mountain-sun", label: "Тренинг по работа",  cylinder: "workout", kind: "workout", slotIdx: 1, enabled: true },
            { id: "ev_meal_3",   offset: 12, icon: "fa-utensils",     label: "Вечера",             cylinder: "food",    kind: "meal",    slotIdx: 2, enabled: true },
            { id: "ev_relax",    offset: 14, icon: "fa-spa",          label: "Релакс и нега",      cylinder: "rest",    kind: "rest",    slotIdx: 2, enabled: true }
          ]
        },

        commuter: {
          id: "commuter",
          label: "Ран тренинг (Долг пат)",
          desc: "Тренинг пред работа +1, Оброци +3/+7/+12",
          pro: true,
          sleepOffset: 16,
          lastCoffeeOffset: 8,
          windDownOffset: 15.25,
          events: [
            { id: "ev_workout",  offset: 1,  icon: "fa-mountain-sun", label: "Утрински тренинг",   cylinder: "workout", kind: "workout", slotIdx: 1, enabled: true },
            { id: "ev_meal_1",   offset: 3,  icon: "fa-utensils",     label: "Појадок",            cylinder: "food",    kind: "meal",    slotIdx: 0, enabled: true },
            { id: "ev_water_1",  offset: 5,  icon: "fa-droplet",      label: "Вода (хидратација)", cylinder: "day",     kind: "water",   slotIdx: 0, enabled: true },
            { id: "ev_meal_2",   offset: 7,  icon: "fa-utensils",     label: "Ручек",              cylinder: "food",    kind: "meal",    slotIdx: 1, enabled: true },
            { id: "ev_water_2",  offset: 10, icon: "fa-mug-saucer",   label: "Вода / Чај",         cylinder: "day",     kind: "water",   slotIdx: 1, enabled: true },
            { id: "ev_meal_3",   offset: 12, icon: "fa-utensils",     label: "Вечера",             cylinder: "food",    kind: "meal",    slotIdx: 2, enabled: true },
            { id: "ev_relax",    offset: 14, icon: "fa-spa",          label: "Релакс и сон",       cylinder: "rest",    kind: "rest",    slotIdx: 2, enabled: true }
          ]
        }
      },

      /* Дозволени икони кога PRO корисник менува настан на лентата (пр. кафе -> апчиња) */
      iconChoices: [
        { id: "fa-mug-saucer",    label: "Кафе / Чај" },
        { id: "fa-droplet",       label: "Вода" },
        { id: "fa-pills",         label: "Апчиња / Суплементи" },
        { id: "fa-utensils",      label: "Оброци" },
        { id: "fa-house",         label: "Дома (Старт)" },
        { id: "fa-mountain-sun",  label: "Надвор" },
        { id: "fa-building",      label: "Внатре / Сала" },
        { id: "fa-dumbbell",      label: "Тренинг" },
        { id: "fa-spa",           label: "Релакс / Нега" }
      ]
    },

    /* =====================================================================
       4. РЕЖИМИ НА ИСХРАНА („ЛАЖИЦИ“ ВО ПОСТАВКИ) И АЛЕРГЕНИ
       ===================================================================== */
    DEFAULT_DIET: "mediteranska",        /* За широк МК лансир можеш да смениш во "balansirana" */

    DIET_PROFILES: [
      { id: "balansirana",  label: "Балансирана",  shortDesc: "Месо, риба, јајца, млечни", icon: "fa-drumstick-bite", pro: false },
      { id: "mediteranska", label: "Медитеранска", shortDesc: "Риба, јајца, посно",        icon: "fa-fish",           pro: false },
      { id: "posna",        label: "Посна",        shortDesc: "100% растителна исхрана",   icon: "fa-seedling",       pro: true  },
      { id: "slabeenje",    label: "Слабеење",     shortDesc: "Оброци за слабеење",        icon: "fa-feather",        pro: true  }    
    ],

    ALLERGENS: [
      { id: "gluten",  label: "Без глутен",  icon: "fa-wheat-awn-circle-exclamation" },
      { id: "lactose", label: "Без лактоза", icon: "fa-cow" },
      { id: "fish",    label: "Без риба",    icon: "fa-fish" },
      { id: "eggs",    label: "Без јајца",   icon: "fa-egg" },
      { id: "nuts",    label: "Без јатки",   icon: "fa-seedling" }
    ],

    /* Бои и икони за 7-дневниот календар по тип на ден */
    DAY_THEMES: {
      vegan: { label: "Посно", icon: "fa-seedling",       color: "#29892c" },
      sea:   { label: "Риба",  icon: "fa-fish",           color: "#0891b2" },
      egg:   { label: "Јајца", icon: "fa-egg",            color: "#e37a32" },
      meat:  { label: "Месо",  icon: "fa-drumstick-bite", color: "#b91c1c" }
    },

    FISH_CATEGORIES: {
      omega:   { label: "Морска риба (Омега-3)", shortLabel: "риба" },
      lesna:   { label: "Езерска / лесна риба",  shortLabel: "риба" },
      plodovi: { label: "Морско",                shortLabel: "морско" }
    },

    /* =====================================================================
       5. ПЛАНОВИ И ДОЗВОЛИ (1 КОД ЗА FREE / PRO / VIP / COACH)
       • Секоја страница проверува само DR.can("...") — никогаш 2 index.html!
       ===================================================================== */
    PLANS: {
      defaultPlan: "free",
      betaAllowLocalToggle: true,        /* Постави false кога ќе вклучиш вистинска Supabase/Paddle наплата */
      pricingMK: {
        monthly: "199 ден./мес.",
        yearly: "1.190 ден./год.",
        lifetime: "2.490 ден. засекогаш"
      },
      labels: {
        free:  "Бесплатна",
        pro:   "PRO",
        vip:   "VIP",
        coach: "Тренер"
      },
      rules: {
        free: {
          allDiets: false,               /* Пристап до сите диети со pro: true */
          allergenFilter: false,         /* Филтер за алергени */
          allTimelinePresets: false,     /* Дополнителни 16h шаблони */
          timelineEdit: false,           /* Уредување на икони/часови на 16h лента */
          customMarket: false,           /* + Нов сопствен артикл во Маркет */
          customRecipes: false,          /* + Нов сопствен рецепт */
          customWorkouts: false,         /* + Нова сопствена вежба / рутина */
          customDaily: false,            /* + Нов суплемент / дневен ритуал */
          editExisting: false,           /* ✏️ Уредување постоечки ставки */
          mealSwap: false,               /* ↻ Брза замена на оброк на почетната */
          sleepNoise: false,             /* Офлајн кафеав/бел шум за сон */
          budgetCalc: false,             /* Пресметка на буџет во Маркет */
          cloudSync: false,              /* Google најава + Cloud Sync */
          sharedBasket: false,           /* Семејна корпа во живо */
          maxFocusItems: 5               /* Макс. вежби во Мој фокус на бесплатна верзија */
        },
        pro: {
          allDiets: true,
          allergenFilter: true,
          allTimelinePresets: true,
          timelineEdit: true,
          customMarket: true,
          customRecipes: true,
          customWorkouts: true,
          customDaily: true,
          editExisting: true,
          mealSwap: true,
          sleepNoise: true,
          budgetCalc: true,
          cloudSync: true,
          sharedBasket: true,
          maxFocusItems: 999
        },
        vip: {
          allDiets: true,
          allergenFilter: true,
          allTimelinePresets: true,
          timelineEdit: true,
          customMarket: true,
          customRecipes: true,
          customWorkouts: true,
          customDaily: true,
          editExisting: true,
          mealSwap: true,
          sleepNoise: true,
          budgetCalc: true,
          cloudSync: true,
          sharedBasket: true,
          maxFocusItems: 999
        },
        coach: {
          allDiets: true,
          allergenFilter: true,
          allTimelinePresets: true,
          timelineEdit: true,
          customMarket: true,
          customRecipes: true,
          customWorkouts: true,
          customDaily: true,
          editExisting: true,
          mealSwap: true,
          sleepNoise: true,
          budgetCalc: true,
          cloudSync: true,
          sharedBasket: true,
          coachExport: true,
          maxFocusItems: 999
        }
      }
    },

    /* =====================================================================
       6. МАРКЕТ И КОЛИЧИНИ
       ===================================================================== */
    MARKET: {
      dietIcon: "fa-leaf",
      currency: "ден.",
      defaultCustomGroupId: "neprehrambeno",
      qtyOptions: ["1/4", "1/2", "1", "2", "3", "P"],
      qtyOptionsByUnit: {
        x: ["1", "2", "3", "4", "P"],
        k: ["1/4", "1/2", "1", "2", "P"],
        l: ["1/2", "1", "2", "3", "4", "P"]
      }
    },

    /* =====================================================================
       7. ДЕН (ВОДА, БИЛАНС) · ВЕЖБИ · ОДМОР (ТАЈМЕР И ДИШЕЊЕ)
       ===================================================================== */
    DAILY: {
      waterGoalCups: 8,
      waterCupMl: 250,
      defaultWeightKg: 75.0,
      defaultEnergy: 4,
      defaultPain: 0
    },

    TIMER: {
      prepTime: "00:00:05",
      setOptions: ["1", "2", "3", "4", "5"],
      addOptions: ["00:00:30", "00:01:00", "00:02:00", "00:05:00", "00:10:00"],
      defaultRest: {
        home: "00:00:30",
        gym: "00:01:00",
        outdoor: "00:00:00",
        relaks: "00:00:15"
      },
      labels: {
        prep: "Старт",
        rest: "Пауза",
        done: "Крај"
      },
      /* Динамични икони на штоперицата: песочен часовник (prep) + пропорционална батерија (rest + 5s зелена) */
      icons: {
        work: "fa-stopwatch",
        done: "fa-bell",
        prep: {
          stepSec: 2,
          icons: ["fa-hourglass-start", "fa-hourglass-half", "fa-hourglass-end"]
        },
        rest: {
          mode: "proportional",
          readySec: 5,
          stepSec: 7,
          icons: ["fa-battery-quarter", "fa-battery-half", "fa-battery-three-quarters", "fa-battery-full"]
        }
      }
    },

    BREATHING_PATTERNS: [
      { id: "478",  label: "Дишење 4-7-8 (Сон)",     phases: [{ cls: "inhale", label: "Вдиши", sec: 4, freq: 396 }, { cls: "hold", label: "Задржи", sec: 7, freq: 440 }, { cls: "exhale", label: "Издиши", sec: 8, freq: 330 }] },
      { id: "4444", label: "Коцка 4-4-4-4 (Фокус)",  phases: [{ cls: "inhale", label: "Вдиши", sec: 4, freq: 396 }, { cls: "hold", label: "Задржи", sec: 4, freq: 440 }, { cls: "exhale", label: "Издиши", sec: 4, freq: 330 }, { cls: "hold", label: "Мир", sec: 4, freq: 330 }] }
    ],

    /* =====================================================================
       8. ЗВУЧЕН МОТОР И ИЗВЕСТУВАЊА (WCAG 2.2.1)
       ===================================================================== */
    SOUND: {
      defaultMode: "normal",             /* "loud" | "normal" | "off" */
      options: ["loud", "normal", "off"],
      labels: {
        loud: "Продорен",
        normal: "Нормален",
        off: "Исклучен"
      },
      events: {
        add:     { enabled: true, normal: false, loud: true },
        remove:  { enabled: true, normal: false, loud: true },
        filter:  { enabled: true, normal: true,  loud: true },
        tab:     { enabled: true, normal: false, loud: true },
        search:  { enabled: true, normal: false, loud: true },
        confirm: { enabled: true, normal: true,  loud: true },
        clear:   { enabled: true, normal: false, loud: true },
        undo:    { enabled: true, normal: false, loud: true },
        success: { enabled: true, normal: false, loud: true },
        error:   { enabled: true, normal: true,  loud: true },
        tick:    { enabled: true, normal: false, loud: true },
        count:   { enabled: true, normal: true,  loud: true },
        phase:   { enabled: true, normal: true,  loud: true },
        alarm:   { enabled: true, normal: true,  loud: true }
      }
    },

    TOAST: {
      defaultMode: "short",              /* "short" | "long" | "click" */
      options: ["short", "long", "click"],
      labels: {
        short: "Краткотрајни",
        long: "Долготрајни",
        click: "Интерактивни",
        close: "Добро",
        undoIcon: "fa-rotate-left"
      },
      durations: {
        shortInfo: 3000,
        shortUndo: 6000,
        shortConfirm: 6000,
        shortAlarm: 6000,
        longAll: 20000,
        clickAlarmMax: 60000
      }
    },

    /* =====================================================================
       9. ЛОКАЛНА МЕМОРИЈА, МИГРАЦИЈА ОД V3 И ИДЕН CLOUD (SUPABASE)
       ===================================================================== */
    STORAGE: {
      stateKey: "dneven_ritam_2028_state_v4",
      legacyKeys: {
        home: "proekt_zdravje_home_v4",
        basket: "proekt_zdravje_market_basket_v4",
        recipes: "proekt_zdravje_recipes_v3",
        exercises: "proekt_zdravje_exercises_ui_v2",
        focus: "proekt_zdravje_focus_plan_v1",
        settings: "proekt_zdravje_settings_v5"
      }
    },

    CLOUD: {
      enabled: false,                    /* Постави true кога ќе додадеш Supabase URL + Anon Key */
      provider: "supabase",
      url: "",
      anonKey: ""
    }
  };

  DR_DATA.CONFIG = CONFIG;
})(window);
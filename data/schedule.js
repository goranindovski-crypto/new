/* =========================================================================
   data/schedule.js — НЕДЕЛЕН РАСПОРЕД, ЦЕЛИ, ДЕН И СОВЕТИ (BioDay)
   • Неделни менија (Пон–Нед × 3 оброци) за сите 4 диети:
       - mediteranska (100% зачуван оригиналниот V3 план)
       - balansirana  (животинско, млечни · Сре/Нед риба · Пет веган)
       - posna        (100% растителна исхрана)
       - slabeenje    (полесни вечери, салати и чист протеин без скроб навечер)
   • Заеднички балансиран 7-дневен план за Вежби + Одмор (home, homeGym, outdoor, gym, rest)
   • Неделни цели (репери) по диета, за Вежби и за Одмор
   • Почетни суплементи и микро-ритуали за цилиндарот „Ден“
   • Практични совети: Готвење (12) · Вежби (8) · Одмор и сон (8)
   ========================================================================= */
(function (global) {
  "use strict";

  var DR_DATA = (global.DR_DATA = global.DR_DATA || {});

  /* =======================================================================
     1. ДЕНОВИ ВО НЕДЕЛАТА (Пон = 0 ... Нед = 6)
     ======================================================================= */
  var DAY_NAMES = [
    { idx: 0, abbr: "Пон", fullName: "Понеделник" },
    { idx: 1, abbr: "Вто", fullName: "Вторник" },
    { idx: 2, abbr: "Сре", fullName: "Среда" },
    { idx: 3, abbr: "Чет", fullName: "Четврток" },
    { idx: 4, abbr: "Пет", fullName: "Петок" },
    { idx: 5, abbr: "Саб", fullName: "Сабота" },
    { idx: 6, abbr: "Нед", fullName: "Недела" }
  ];

  /* =======================================================================
     2. НЕДЕЛНИ МЕНИЈА ПО ДИЕТА (4 ДИЕТИ × 7 ДЕНА × 3 ОБРОЦИ)
     • Секој recipeId е 100% проверен во data/recipes.js
     • theme: "vegan" | "sea" | "egg" | "meat" (ја одредува бојата и иконата на денот)
     ======================================================================= */
  var WEEKLY_MEALS_BY_DIET = {
    /* 2.1 МЕДИТЕРАНСКА (твојот оригинален V3 план 1-на-1) */
    mediteranska: [
      {
        theme: "sea",
        meals: [
          { slot: "Појадок", slotKey: "pojadok", recipeId: "oves-heljda-banana" },
          { slot: "Ручек",   slotKey: "rucek",   recipeId: "morsko-mesunki-parea" },
          { slot: "Вечера",  slotKey: "vecera",  recipeId: "salata-fermentirano" }
        ]
      },
      {
        theme: "egg",
        meals: [
          { slot: "Појадок", slotKey: "pojadok", recipeId: "vareni-jajca" },
          { slot: "Ручек",   slotKey: "rucek",   recipeId: "sardini-leka" },
          { slot: "Вечера",  slotKey: "vecera",  recipeId: "boranija-oriz-ovosje" }
        ]
      },
      {
        theme: "vegan",
        meals: [
          { slot: "Појадок", slotKey: "pojadok", recipeId: "oves-heljda-banana" },
          { slot: "Ручек",   slotKey: "rucek",   recipeId: "grav-leka-parea" },
          { slot: "Вечера",  slotKey: "vecera",  recipeId: "naut-grav-salata" }
        ]
      },
      {
        theme: "egg",
        meals: [
          { slot: "Појадок", slotKey: "pojadok", recipeId: "vareni-jajca" },
          { slot: "Ручек",   slotKey: "rucek",   recipeId: "pecena-skusa-kinoa" },
          { slot: "Вечера",  slotKey: "vecera",  recipeId: "boranija-oriz-ovosje" }
        ]
      },
      {
        theme: "vegan",
        meals: [
          { slot: "Појадок", slotKey: "pojadok", recipeId: "oves-heljda-banana" },
          { slot: "Ручек",   slotKey: "rucek",   recipeId: "leka-naut-brokula" },
          { slot: "Вечера",  slotKey: "vecera",  recipeId: "naut-grav-salata" }
        ]
      },
      {
        theme: "egg",
        meals: [
          { slot: "Појадок", slotKey: "pojadok", recipeId: "vareni-jajca" },
          { slot: "Ручек",   slotKey: "rucek",   recipeId: "pastrmka-losos-oriz" },
          { slot: "Вечера",  slotKey: "vecera",  recipeId: "boranija-oriz-ovosje" }
        ]
      },
      {
        theme: "egg",
        meals: [
          { slot: "Појадок", slotKey: "pojadok", recipeId: "omlet-spanak-pecurki" },
          { slot: "Ручек",   slotKey: "rucek",   recipeId: "pecen-oslik-kompir" },
          { slot: "Вечера",  slotKey: "vecera",  recipeId: "salata-fermentirano" }
        ]
      }
    ],

    /* 2.2 БАЛАНСИРАНА (Пон/Вто/Чет/Саб животинско · Сре/Нед риба · Пет веган) */
    balansirana: [
      /* Пон */
      {
        theme: "meat",
        meals: [
          { slot: "Појадок", slotKey: "pojadok", recipeId: "kajgana-urda-domat" },
          { slot: "Ручек",   slotKey: "rucek",   recipeId: "pileski-stek-oriz-brokula" },
          { slot: "Вечера",  slotKey: "vecera",  recipeId: "kefir-sirenje-salata" }
        ]
      },
      /* Вто */
      {
        theme: "meat",
        meals: [
          { slot: "Појадок", slotKey: "pojadok", recipeId: "tonus-avokado-jajce" },
          { slot: "Ручек",   slotKey: "rucek",   recipeId: "telesko-corba-zelencuk" },
          { slot: "Вечера",  slotKey: "vecera",  recipeId: "salata-fermentirano" }
        ]
      },
      /* Сре (Риба) */
      {
        theme: "sea",
        meals: [
          { slot: "Појадок", slotKey: "pojadok", recipeId: "grcki-jogurt-bobinki" },
          { slot: "Ручек",   slotKey: "rucek",   recipeId: "pecena-skusa-kinoa" },
          { slot: "Вечера",  slotKey: "vecera",  recipeId: "urda-avokado-salata" }
        ]
      },
      {
        theme: "egg",
        meals: [
          { slot: "Појадок", slotKey: "pojadok", recipeId: "omlet-spanak-pecurki" },
          { slot: "Ручек",   slotKey: "rucek",   recipeId: "pileski-batak-grasok" },
          { slot: "Вечера",  slotKey: "vecera",  recipeId: "makedonska-salata-tuna" }
        ]
      },
      {
        theme: "vegan",
        meals: [
          { slot: "Појадок", slotKey: "pojadok", recipeId: "oves-heljda-banana" },
          { slot: "Ручек",   slotKey: "rucek",   recipeId: "corba-leka-grav" },
          { slot: "Вечера",  slotKey: "vecera",  recipeId: "naut-grav-salata" }
        ]
      },
      {
        theme: "meat",
        meals: [
          { slot: "Појадок", slotKey: "pojadok", recipeId: "grcki-jogurt-bobinki" },
          { slot: "Ручек",   slotKey: "rucek",   recipeId: "pileski-stek-batat" },
          { slot: "Вечера",  slotKey: "vecera",  recipeId: "kefir-sirenje-salata" }
        ]
      },
      {
        theme: "sea",
        meals: [
          { slot: "Појадок", slotKey: "pojadok", recipeId: "vareni-jajca" },
          { slot: "Ручек",   slotKey: "rucek",   recipeId: "pastrmka-losos-oriz" },
          { slot: "Вечера",  slotKey: "vecera",  recipeId: "krem-supa-brokula" }
        ]
      }
    ],

    /* 2.3 ПОСНА (100% растителна — 7 разновидни денови) */
    posna: [
      {
        theme: "vegan",
        meals: [
          { slot: "Појадок", slotKey: "pojadok", recipeId: "oves-heljda-banana" },
          { slot: "Ручек",   slotKey: "rucek",   recipeId: "grav-leka-parea" },
          { slot: "Вечера",  slotKey: "vecera",  recipeId: "salata-fermentirano" }
        ]
      },
      {
        theme: "vegan",
        meals: [
          { slot: "Појадок", slotKey: "pojadok", recipeId: "tofu-kajgana-piperki" },
          { slot: "Ручек",   slotKey: "rucek",   recipeId: "corba-leka-grav" },
          { slot: "Вечера",  slotKey: "vecera",  recipeId: "peceni-tikvicki-piperki" }
        ]
      },
      {
        theme: "vegan",
        meals: [
          { slot: "Појадок", slotKey: "pojadok", recipeId: "noken-oves-kivi" },
          { slot: "Ручек",   slotKey: "rucek",   recipeId: "tofu-kinoa-zelencuk" },
          { slot: "Вечера",  slotKey: "vecera",  recipeId: "naut-grav-salata" }
        ]
      },
      {
        theme: "vegan",
        meals: [
          { slot: "Појадок", slotKey: "pojadok", recipeId: "jacmen-jabolko-cimet" },
          { slot: "Ручек",   slotKey: "rucek",   recipeId: "tava-pecurki-oriz" },
          { slot: "Вечера",  slotKey: "vecera",  recipeId: "krem-supa-brokula" }
        ]
      },
      {
        theme: "vegan",
        meals: [
          { slot: "Појадок", slotKey: "pojadok", recipeId: "proso-jabolko-taan" },
          { slot: "Ручек",   slotKey: "rucek",   recipeId: "leka-naut-brokula" },
          { slot: "Вечера",  slotKey: "vecera",  recipeId: "tofu-avokado-salata" }
        ]
      },
      {
        theme: "vegan",
        meals: [
          { slot: "Појадок", slotKey: "pojadok", recipeId: "tofu-kajgana-piperki" },
          { slot: "Ручек",   slotKey: "rucek",   recipeId: "grav-leka-parea" },
          { slot: "Вечера",  slotKey: "vecera",  recipeId: "boranija-oriz-ovosje" }
        ]
      },
      {
        theme: "vegan",
        meals: [
          { slot: "Појадок", slotKey: "pojadok", recipeId: "noken-oves-kivi" },
          { slot: "Ручек",   slotKey: "rucek",   recipeId: "tofu-kinoa-zelencuk" },
          { slot: "Вечера",  slotKey: "vecera",  recipeId: "krem-supa-brokula" }
        ]
      }
    ],

    /* 2.4 СЛАБЕЕЊЕ (Полесни вечери, салати и чист протеин без скроб навечер) */
    slabeenje: [
      {
        theme: "meat",
        meals: [
          { slot: "Појадок", slotKey: "pojadok", recipeId: "kajgana-urda-domat" },
          { slot: "Ручек",   slotKey: "rucek",   recipeId: "pileski-stek-oriz-brokula" },
          { slot: "Вечера",  slotKey: "vecera",  recipeId: "makedonska-salata-tuna" }
        ]
      },
      {
        theme: "sea",
        meals: [
          { slot: "Појадок", slotKey: "pojadok", recipeId: "grcki-jogurt-bobinki" },
          { slot: "Ручек",   slotKey: "rucek",   recipeId: "pastrmka-losos-oriz" },
          { slot: "Вечера",  slotKey: "vecera",  recipeId: "urda-avokado-salata" }
        ]
      },
      {
        theme: "meat",
        meals: [
          { slot: "Појадок", slotKey: "pojadok", recipeId: "omlet-spanak-pecurki" },
          { slot: "Ручек",   slotKey: "rucek",   recipeId: "telesko-kinoa-spanak" },
          { slot: "Вечера",  slotKey: "vecera",  recipeId: "pileska-salata-rukola" }
        ]
      },
      {
        theme: "sea",
        meals: [
          { slot: "Појадок", slotKey: "pojadok", recipeId: "vareni-jajca" },
          { slot: "Ручек",   slotKey: "rucek",   recipeId: "pecena-skusa-kinoa" },
          { slot: "Вечера",  slotKey: "vecera",  recipeId: "tofu-avokado-salata" }
        ]
      },
      {
        theme: "vegan",
        meals: [
          { slot: "Појадок", slotKey: "pojadok", recipeId: "tofu-kajgana-piperki" },
          { slot: "Ручек",   slotKey: "rucek",   recipeId: "tofu-kinoa-zelencuk" },
          { slot: "Вечера",  slotKey: "vecera",  recipeId: "naut-grav-salata" }
        ]
      },
      {
        theme: "sea",
        meals: [
          { slot: "Појадок", slotKey: "pojadok", recipeId: "grcki-jogurt-bobinki" },
          { slot: "Ручек",   slotKey: "rucek",   recipeId: "rakcinja-skolki-heljda" },
          { slot: "Вечера",  slotKey: "vecera",  recipeId: "pileska-salata-rukola" }
        ]
      },
      {
        theme: "meat",
        meals: [
          { slot: "Појадок", slotKey: "pojadok", recipeId: "kajgana-urda-domat" },
          { slot: "Ручек",   slotKey: "rucek",   recipeId: "telesko-corba-zelencuk" },
          { slot: "Вечера",  slotKey: "vecera",  recipeId: "makedonska-salata-tuna" }
        ]
      }
    ]
  };

  /* =======================================================================
     3. ЗАЕДНИЧКИ НЕДЕЛЕН ПЛАН ЗА ВЕЖБИ И ОДМОР (Пон–Нед)
     • home + homeGym + outdoor + gym → цилиндар "workout"
     • rest (physio)                  → цилиндар "rest"
     ======================================================================= */
  var WEEKLY_WORKOUTS = [
    /* Пон */ { home: "doma-krevet-pod",     outdoor: "nadvor-brzo-pesacenje",    gym: "bilding-goren-del",   rest: "fizikalna-ozon-uz-kinezi" },
    /* Вто */ { home: "doma-zid-stol",       outdoor: "nadvor-trcanje-jogging",   gym: "bilding-dolen-del",   rest: "fizikalna-stapala-balans" },
    /* Сре */ { home: "doma-core-stomak",    homeGym: "doma-mobilnost-kolkovi",   outdoor: "nadvor-vozenje-tocak", gym: "bilding-race-ramena", rest: "fizikalna-vrat-ramena" },
    /* Чет */ { home: "doma-krevet-pod",     outdoor: "nadvor-intervalno-odenje", gym: "bilding-grb-drzenje", rest: "fizikalna-dekompresija-rbet" },
    /* Пет */ { home: "doma-zid-stol",       outdoor: "nadvor-ugornica-skali",    gym: "bilding-dolen-del",   rest: "fizikalna-relaks-masaza" },
    /* Саб */ { home: "doma-celo-telo-pod",  homeGym: "doma-mobilnost-kolkovi",   outdoor: "nadvor-brzo-pesacenje", gym: "bilding-goren-del", rest: "fizikalna-dekompresija-rbet" },
    /* Нед */ { home: "doma-krevet-pod",     homeGym: "doma-core-stomak",         outdoor: "nadvor-vozenje-tocak",  gym: "bilding-race-ramena", rest: "fizikalna-veceren-son" }
  ];

  /* =======================================================================
     4. НЕДЕЛНА ЦЕЛ — ХРАНА ПО ДИЕТА (директно кликање → market.html?reper=...)
     ======================================================================= */
  var FOOD_REPER_BY_DIET = {
    mediteranska: [
      { id: "ovosje",   icon: "fa-apple-whole", color: "ic-crimson", title: "ОВОШЈЕ (СВЕЖО)",   qty: "2k"   },
      { id: "zelencuk", icon: "fa-carrot",      color: "ic-green",   title: "ЗЕЛЕНЧУК (СВЕЖ)",  qty: "4k"   },
      { id: "riba",     icon: "fa-fish-fins",   color: "ic-teal",    title: "РИБА (ПЕЧЕНА)",    qty: "1k"   },
      { id: "jajca",    icon: "fa-egg",         color: "ic-amber",   title: "ЈАЈЦА (ВАРЕНИ)",   qty: "10x"  },
      { id: "mesunki",  icon: "fa-seedling",    color: "ic-brown",   title: "МЕШУНКИ (ВАРЕНИ)", qty: "2k"   },
      { id: "zitarki",  icon: "fa-wheat-awn",   color: "ic-wheat",   title: "ЖИТАРКИ (ВАРЕНИ)", qty: "2k"   },
      { id: "jatki",    icon: "fa-bowl-food",   color: "ic-bronze",  title: "ЈАТКИ (СЕМИЊА)",   qty: "1/4k" },
      { id: "tecnosti", icon: "fa-droplet",     color: "ic-sky",     title: "ТЕЧНОСТИ (ВОДА)",  qty: "20l", isRule: true }
    ],

    balansirana: [
      { id: "ovosje",   icon: "fa-apple-whole",    color: "ic-crimson", title: "ОВОШЈЕ (СВЕЖО)",   qty: "2k"   },
      { id: "zelencuk", icon: "fa-carrot",         color: "ic-green",   title: "ЗЕЛЕНЧУК (СВЕЖ)",  qty: "4k"   },
      { id: "meso",     icon: "fa-drumstick-bite", color: "ic-brown",   title: "МЕСО (ПОСНО)",     qty: "1k"   },
      { id: "riba",     icon: "fa-fish-fins",      color: "ic-teal",    title: "РИБА (ПЕЧЕНА)",    qty: "1/2k" },
      { id: "mlecni",   icon: "fa-cheese",         color: "ic-amber",   title: "МЛЕЧНИ (ЈОГУРТ)",  qty: "2l"   },
      { id: "jajca",    icon: "fa-egg",            color: "ic-orange",  title: "ЈАЈЦА (ВАРЕНИ)",   qty: "10x"  },
      { id: "zitarki",  icon: "fa-wheat-awn",      color: "ic-wheat",   title: "ЖИТАРКИ И ЛЕБ",    qty: "1.5k" },
      { id: "tecnosti", icon: "fa-droplet",        color: "ic-sky",     title: "ТЕЧНОСТИ (ВОДА)",  qty: "20l", isRule: true }
    ],

    posna: [
      { id: "ovosje",   icon: "fa-apple-whole", color: "ic-crimson", title: "ОВОШЈЕ (СВЕЖО)",    qty: "2.5k" },
      { id: "zelencuk", icon: "fa-carrot",      color: "ic-green",   title: "ЗЕЛЕНЧУК (СВЕЖ)",   qty: "4.5k" },
      { id: "mesunki",  icon: "fa-seedling",    color: "ic-brown",   title: "МЕШУНКИ И ТОФУ",    qty: "2.5k" },
      { id: "zitarki",  icon: "fa-wheat-awn",   color: "ic-wheat",   title: "ЖИТАРКИ (ВАРЕНИ)",  qty: "2k"   },
      { id: "jatki",    icon: "fa-bowl-food",   color: "ic-bronze",  title: "ЈАТКИ И СЕМИЊА",    qty: "1/2k" },
      { id: "tecnosti", icon: "fa-droplet",     color: "ic-sky",     title: "ТЕЧНОСТИ (ВОДА)",   qty: "20l", isRule: true }
    ],

    slabeenje: [
      { id: "zelencuk", icon: "fa-carrot",         color: "ic-green",   title: "ЗЕЛЕНЧУК (СВЕЖ)",  qty: "5k"   },
      { id: "meso",     icon: "fa-drumstick-bite", color: "ic-brown",   title: "МЕСО (СТЕК/ТЕЛЕ)", qty: "1k"   },
      { id: "riba",     icon: "fa-fish-fins",      color: "ic-teal",    title: "РИБА И ТУНА",      qty: "1k"   },
      { id: "jajca",    icon: "fa-egg",            color: "ic-amber",   title: "ЈАЈЦА (ВАРЕНИ)",   qty: "10x"  },
      { id: "mlecni",   icon: "fa-cheese",         color: "ic-orange",  title: "УРДА И Г. ЈОГУРТ", qty: "1k"   },
      { id: "ovosje",   icon: "fa-apple-whole",    color: "ic-crimson", title: "ОВОШЈЕ (БОБИНКИ)", qty: "1.5k" },
      { id: "zitarki",  icon: "fa-wheat-awn",      color: "ic-wheat",   title: "ОРИЗ, КИНОА, ОВЕС",qty: "1k"   },
      { id: "tecnosti", icon: "fa-droplet",        color: "ic-sky",     title: "ТЕЧНОСТИ (ВОДА)",  qty: "20l", isRule: true }
    ]
  };

  /* =======================================================================
     5. НЕДЕЛНА ЦЕЛ — ВЕЖБИ (АКТИВНО ДВИЖЕЊЕ) И ОДМОР (РЕГЕНЕРАЦИЈА)
     ======================================================================= */
  var WORKOUT_REPER = [
    { cat: "start",   icon: "fa-house",        color: "ic-home",    title: "СТАРТ (ДОМА)",            freq: "7×/w", time: "00:20:00" },
    { cat: "trening", icon: "fa-mountain-sun", color: "ic-outdoor", title: "ТРЕНИНГ (НАДВОР/ВНАТРЕ)", freq: "4×/w", time: "00:40:00" }
  ];

  var REST_REPER = [
    { cat: "relaks", icon: "fa-spa",  color: "ic-physio", title: "РЕЛАКС И НЕГА",      freq: "3×/w", time: "00:20:00" },
    { cat: null,     icon: "fa-wind", color: "ic-sky",    title: "ДИШЕЊЕ 4-7-8",       freq: "7×/w", time: "00:05:00", action: "breathing" },
    {
      cat: null,
      icon: "fa-bed",
      color: "ic-rest",
      title: "СОН (РЕГЕНЕРАЦИЈА)",
      freq: "7×/w",
      time: "08:00:00",
      isRule: true,
      yt: "",
      ytAt: "00:00:00",
      ytSearch: "медитација за длабок сон техники за лесно заспивање 4-7-8"
    }
  ];

  /* =======================================================================
     6. ПОЧЕТНИ СУПЛЕМЕНТИ И ДНЕВНИ РИТУАЛИ (ЗА ЦИЛИНДАРОТ „ДЕН“)
     • PRO корисник може да ги уредува, крие (hiddenIds) или додава нови (+ Ново)
     ======================================================================= */
  var DEFAULT_SUPPLEMENTS = [
    { id: "sup_d3",    name: "Витамин D3", when: "наутро",  icon: "fa-sun" },
    { id: "sup_omega", name: "Омега-3",    when: "ручек",   icon: "fa-capsules" },
    { id: "sup_mg",    name: "Магнезиум",  when: "навечер", icon: "fa-moon" }
  ];

  var DEFAULT_HABITS = [
    { id: "hab_sun",    name: "10 min утринско сонце",     when: "утро",  icon: "fa-sun" },
    { id: "hab_steps",  name: "8.000 чекори",              when: "ден",   icon: "fa-shoe-prints" },
    { id: "hab_screen", name: "Без екран 30 min пред сон", when: "вечер", icon: "fa-moon" }
  ];

  /* =======================================================================
     7. ПРАКТИЧНИ СОВЕТИ (ГОТВЕЊЕ · ВЕЖБИ · ОДМОР И СОН)
     ======================================================================= */
  var HINTS = {
    cooking: [
      { icon: "fa-carrot",         text: "Од целиот зеленчук, барем половина нека е свеж, до 40% варен и 10% туршија." },
      { icon: "fa-bottle-droplet", text: "Ограничи го маслото до 250 ml неделно (2 лажици дневно), вклучувајќи и маслиново." },
      { icon: "fa-mortar-pestle",  text: "За варен зеленчук и мешунки: маслиново, лук, куркума, бибер и црвен пипер или оригано." },
      { icon: "fa-fish",           text: "За печена риба најдобро одат лимон, рузмарин, лук, магдонос и малку морска сол." },
      { icon: "fa-stopwatch",      text: "Брокулата и лукот исечкај ги 30 min порано за да се активира сулфорафанот." },
      { icon: "fa-droplet",        text: "Ладно цеденото маслиново масло додавај го секогаш ладно на крај." },
      { icon: "fa-pepper-hot",     text: "Комбинирај куркума со прстофат црн бибер за 20× подобра апсорпција." },
      { icon: "fa-fire-burner",    text: "Готви на пареа или печи на хартија во рерна (до 180°C) — без пржење." },
      { icon: "fa-wheat-awn",      text: "Лененото семе мели го свежо непосредно пред јадење." },
      { icon: "fa-moon",           text: "Мешунките (грав, леќа, наут) натопи ги преку ноќ пред варење." },
      { icon: "fa-fish-fins",      text: "Сардините јади ги цели со ситните коски — богат извор на калциум." },
      { icon: "fa-jar",            text: "Туршијата служи ја ладна, без загревање." }
    ],
    workout: [
      { icon: "fa-house",                text: "Дома ти требаат само 15 min и под или ѕид — најтежок е првиот чекор." },
      { icon: "fa-lungs",                text: "Не задржувај здив при напор — издишувај при подигање, вдишувај при враќање." },
      { icon: "fa-person-walking",       text: "При пешачење или лесно трчање треба да можеш да зборуваш без задишување." },
      { icon: "fa-shield-halved",        text: "Кај планк и мост држи го стомакот благо стегнат за заштита на долниот грб." },
      { icon: "fa-ruler-combined",       text: "При склекови држи ги лактите под 45° кон телото за заштита на рамената." },
      { icon: "fa-fire",                 text: "Загревањето од 3–5 min пред тренинг ги штити зглобовите и тетивите." },
      { icon: "fa-spa",                  text: "Кај релакс вежби движи се бавно, до пријатно истегнување без болка." },
      { icon: "fa-triangle-exclamation", text: "По терапија за грб избегнувај нагло ладење и тешко кревање барем 2 часа." }
    ],
    rest: [
      { icon: "fa-mug-hot",              text: "Последното кафе или зелен чај испиј го барем 8 часа пред легнување." },
      { icon: "fa-mobile-screen-button", text: "Исклучи силни екрани и известувања 30–45 min пред сон за природен мелатонин." },
      { icon: "fa-wind",                 text: "Четири циклуси дишење 4-7-8 го спуштаат пулсот и го смируваат нервниот систем." },
      { icon: "fa-temperature-low",      text: "Проветрена и благо посвежа соба (18–20°C) носи значително подлабок сон." },
      { icon: "fa-utensils",             text: "Заврши со вечерата барем 3–4 часа пред легнување за мирно варење." },
      { icon: "fa-sun",                  text: "10 min природна утринска светлина веднаш по будење го мести биолошкиот часовник." },
      { icon: "fa-clock",                text: "Одржувај сличен час на будење и за викенд — телото сака предвидлив ритам." },
      { icon: "fa-cloud-rain",           text: "Тивок кафеав шум ги маскира ненадејните звуци од улица и помага за непрекинат сон." }
    ]
  };

  DR_DATA.DAY_NAMES = DAY_NAMES;
  DR_DATA.WEEKLY_MEALS_BY_DIET = WEEKLY_MEALS_BY_DIET;
  DR_DATA.WEEKLY_WORKOUTS = WEEKLY_WORKOUTS;
  DR_DATA.FOOD_REPER_BY_DIET = FOOD_REPER_BY_DIET;
  DR_DATA.WORKOUT_REPER = WORKOUT_REPER;
  DR_DATA.REST_REPER = REST_REPER;
  DR_DATA.DEFAULT_SUPPLEMENTS = DEFAULT_SUPPLEMENTS;
  DR_DATA.DEFAULT_HABITS = DEFAULT_HABITS;
  DR_DATA.HINTS = HINTS;
})(window);
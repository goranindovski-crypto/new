/* =========================================================================
   data/recipes.js — БАЗА НА РЕЦЕПТИ (Дневен ритам · 2028 / V4)
   • 36 рецепти (10 Појадок · 16 Ручек · 10 Вечера) — сите 21 V3 ID-а зачувани 1-на-1
   • Целосна поддршка за 4 диети (balansirana, mediteranska, posna, slabeenje)
   • Секој рецепт има алергени, ориентациони макроа по 1 порција (kcal, p, c, f),
     хронолошки чекори со тајмер (step) и директна врска со marketIds од data/market.js
   ========================================================================= */
(function (global) {
  "use strict";

  var DR_DATA = (global.DR_DATA = global.DR_DATA || {});

  /* Заеднички кратенки за диети (уреден и читлив запис) */
  var D_ALL     = ["balansirana", "mediteranska", "posna", "slabeenje"];
  var D_BMP     = ["balansirana", "mediteranska", "posna"];
  var D_BMF     = ["balansirana", "mediteranska", "slabeenje"];
  var D_BM      = ["balansirana", "mediteranska"];
  var D_BF      = ["balansirana", "slabeenje"];
  var D_MF      = ["mediteranska", "slabeenje"];
  var D_PF      = ["posna", "slabeenje"];
  var D_BAL     = ["balansirana"];

  var RECIPES = [
    /* =====================================================================
       1. ПОЈАДОК (10 РЕЦЕПТИ)
       ===================================================================== */
    {
      id: "vareni-jajca",
      title: "Варени јајца и салата",
      slot: "pojadok",
      theme: "egg",
      diet: "egg",
      diets: D_BMF,
      allergens: ["eggs", "nuts"],
      time: "00:10:00",
      macros: { kcal: 410, p: 24, c: 12, f: 29 },
      yt: "",
      ytAt: "00:00:00",
      ytSearch: "soft boiled eggs 7 minutes healthy salad recipe",
      ingredients: [
        { name: "Јајца",                       qty: "2x",      marketIds: ["jajca_kokoska"], step: 0 },
        { name: "Препеличини јајца",           qty: "5x",      marketIds: ["jajca_prepelica"], step: 1 },
        { name: "Рукола, пиперки, зелка",      qty: "1/8k",    marketIds: ["rukola", "piperki", "zelka"], step: 2 },
        { name: "Таан, бадеми, магдонос, лук", qty: "по вкус", marketIds: ["taan", "bademi", "magdonos", "luk"], step: 2 }
      ],
      steps: [
        { text: "Вари во врела вода за мека жолчка", time: "00:07:00", timerLabel: "Јајца" },
        { text: "Вари кратко, па излади и излупи",   time: "00:03:00", timerLabel: "Препеличини" },
        { text: "Измиј, исечкај и сервирај со таан", time: "00:02:00", timerLabel: "Салата" }
      ]
    },
    {
      id: "oves-heljda-banana",
      title: "Овес со банана и ореви",
      slot: "pojadok",
      theme: "vegan",
      diet: "vegan",
      diets: D_ALL,
      allergens: ["nuts"],
      time: "00:10:00",
      macros: { kcal: 450, p: 13, c: 64, f: 16 },
      yt: "",
      ytAt: "00:00:00",
      ytSearch: "healthy oatmeal buckwheat banana walnuts flax breakfast recipe",
      ingredients: [
        { name: "Овес или хељда",             qty: "1/8k",    marketIds: ["oves", "heljda"], step: 0 },
        { name: "Банана",                     qty: "1x",      marketIds: ["banani"], step: 1 },
        { name: "Бобинки или киви",           qty: "1/8k",    marketIds: ["bobinki", "kivi"], step: 1 },
        { name: "Ореви, ленено, какао, таан", qty: "по вкус", marketIds: ["orevi", "leneno", "kakao", "taan"], step: 2 }
      ],
      steps: [
        { text: "Исплакни и вари во двојно вода",   time: "00:08:00", timerLabel: "Овес" },
        { text: "Измиј, исечкај и додај во чинија", time: "00:02:00", timerLabel: "Овошје" },
        { text: "Сомели ленено, посипи и измешај",  time: "00:01:00", timerLabel: "Сервирање" }
      ]
    },
    {
      id: "omlet-spanak-pecurki",
      title: "Омлет со спанаќ и печурки",
      slot: "pojadok",
      theme: "egg",
      diet: "egg",
      diets: D_BMF,
      allergens: ["eggs"],
      time: "00:12:00",
      macros: { kcal: 340, p: 21, c: 11, f: 23 },
      yt: "",
      ytAt: "00:00:00",
      ytSearch: "oil free steamed baked omelette spinach mushrooms recipe",
      ingredients: [
        { name: "Спанаќ",                         qty: "1/8k",    marketIds: ["spanak"], step: 0 },
        { name: "Печурки",                        qty: "1/8k",    marketIds: ["pecurki"], step: 0 },
        { name: "Јајца",                          qty: "2x",      marketIds: ["jajca_kokoska"], step: 1 },
        { name: "Пиперка, домат, маслиново, сол", qty: "по вкус", marketIds: ["piperki", "domati", "evoo", "sol_morska", "biber"], step: 2 }
      ],
      steps: [
        { text: "Измиј, исечкај и динстај со малку вода", time: "00:05:00", timerLabel: "Печурки и спанаќ" },
        { text: "Изматени прелиј на тивко без пржење",    time: "00:06:00", timerLabel: "Омлет" },
        { text: "Исечкај свежо, посоли и прелиј ладно",   time: "00:01:00", timerLabel: "Сервирање" }
      ]
    },
    {
      id: "jacmen-jabolko-cimet",
      title: "Јачмен со јаболко и ореви",
      slot: "pojadok",
      theme: "vegan",
      diet: "vegan",
      diets: D_BMP,
      allergens: ["gluten", "nuts"],
      time: "00:12:00",
      macros: { kcal: 420, p: 11, c: 62, f: 14 },
      yt: "",
      ytAt: "00:00:00",
      ytSearch: "warm barley polenta porridge apple cinnamon walnuts recipe",
      ingredients: [
        { name: "Јачмен или палента",   qty: "1/8k",    marketIds: ["jacmen", "palenta"], step: 0 },
        { name: "Јаболко",              qty: "1x",      marketIds: ["jabolka"], step: 1 },
        { name: "Ореви, цимет, ленено", qty: "по вкус", marketIds: ["orevi", "cimet", "leneno"], step: 2 }
      ],
      steps: [
        { text: "Вари во вода на тивок оган",       time: "00:10:00", timerLabel: "Јачмен" },
        { text: "Изрендај и вмешај додека е топло", time: "00:01:00", timerLabel: "Јаболко" },
        { text: "Посипи одозгора и измешај",        time: "00:01:00", timerLabel: "Сервирање" }
      ]
    },
    {
      id: "noken-oves-kivi",
      title: "Овес преку ноќ со киви",
      slot: "pojadok",
      theme: "vegan",
      diet: "vegan",
      diets: D_ALL,
      allergens: ["nuts"],
      time: "00:05:00",
      macros: { kcal: 390, p: 12, c: 54, f: 14 },
      yt: "",
      ytAt: "00:00:00",
      ytSearch: "overnight oats chia seeds kiwi almonds healthy recipe",
      ingredients: [
        { name: "Овес",                 qty: "1/8k",    marketIds: ["oves"], step: 0 },
        { name: "Чија и ленено",        qty: "по вкус", marketIds: ["cija", "leneno"], step: 0 },
        { name: "Киви или мандарина",   qty: "1x",      marketIds: ["kivi", "mandarini"], step: 1 },
        { name: "Бадеми, цимет, какао", qty: "по вкус", marketIds: ["bademi", "cimet", "kakao"], step: 2 }
      ],
      steps: [
        { text: "Навечер потопи во топла вода во тегла", time: "00:02:00", timerLabel: "Потопување" },
        { text: "Наутро излупи и исечкај одозгора",      time: "00:02:00", timerLabel: "Овошје" },
        { text: "Посипи и промешај пред јадење",         time: "00:01:00", timerLabel: "Сервирање" }
      ]
    },
    {
      id: "grcki-jogurt-bobinki",
      title: "Грчки јогурт со овес и бобинки",
      slot: "pojadok",
      theme: "egg",
      diet: "egg",
      diets: D_BF,
      allergens: ["lactose", "nuts"],
      time: "00:05:00",
      macros: { kcal: 430, p: 24, c: 46, f: 16 },
      yt: "",
      ytAt: "00:00:00",
      ytSearch: "greek yogurt oats berries chia almonds healthy breakfast",
      ingredients: [
        { name: "Грчки јогурт",             qty: "1/4k",    marketIds: ["jogurt_grcki"], step: 0 },
        { name: "Овес",                     qty: "1/16k",   marketIds: ["oves"], step: 0 },
        { name: "Бобинки или банана",       qty: "1/8k",    marketIds: ["bobinki", "banani"], step: 1 },
        { name: "Чија, бадеми, цимет, мед", qty: "по вкус", marketIds: ["cija", "bademi", "cimet", "med"], step: 1 }
      ],
      steps: [
        { text: "Измешај јогурт со овес и чија во чинија", time: "00:02:00", timerLabel: "Мешање" },
        { text: "Додај свежо овошје, бадеми и цимет",      time: "00:03:00", timerLabel: "Сервирање" }
      ]
    },
    {
      id: "tonus-avokado-jajce",
      title: "Тонус леб со авокадо и јајце",
      slot: "pojadok",
      theme: "egg",
      diet: "egg",
      diets: D_BF,
      allergens: ["gluten", "eggs"],
      time: "00:10:00",
      macros: { kcal: 460, p: 20, c: 34, f: 27 },
      yt: "",
      ytAt: "00:00:00",
      ytSearch: "avocado toast boiled egg cherry tomatoes healthy breakfast",
      ingredients: [
        { name: "Јајца",                       qty: "2x",      marketIds: ["jajca_kokoska"], step: 0 },
        { name: "Авокадо",                     qty: "1/2x",    marketIds: ["avokado"], step: 1 },
        { name: "Tonus леб",                   qty: "2 парч.", marketIds: ["leb_tonus"], step: 1 },
        { name: "Шери домати, лимон, сол, бибер", qty: "по вкус", marketIds: ["seri", "limon", "sol_morska", "biber"], step: 2 }
      ],
      steps: [
        { text: "Вари ги јајцата во врела вода",                time: "00:07:00", timerLabel: "Јајца" },
        { text: "Изгмечи авокадо со лимон и намачкај на лебот", time: "00:02:00", timerLabel: "Авокадо" },
        { text: "Нареди јајца и шери домати одозгора",          time: "00:01:00", timerLabel: "Сервирање" }
      ]
    },
    {
      id: "kajgana-urda-domat",
      title: "Јајца со урда и свежа салата",
      slot: "pojadok",
      theme: "egg",
      diet: "egg",
      diets: D_BF,
      allergens: ["eggs", "lactose"],
      time: "00:10:00",
      macros: { kcal: 420, p: 31, c: 10, f: 28 },
      yt: "",
      ytAt: "00:00:00",
      ytSearch: "scrambled eggs cottage cheese tomato cucumber healthy breakfast",
      ingredients: [
        { name: "Јајца",                     qty: "2x",      marketIds: ["jajca_kokoska"], step: 0 },
        { name: "Урда",                      qty: "1/8k",    marketIds: ["urda"], step: 0 },
        { name: "Домати и краставица",       qty: "1/4k",    marketIds: ["domati", "krastavica"], step: 1 },
        { name: "Маслиново, оригано, бибер", qty: "по вкус", marketIds: ["evoo", "origano", "biber", "sol_morska"], step: 1 }
      ],
      steps: [
        { text: "Загреј на тивок оган јајца со урда без пржење", time: "00:06:00", timerLabel: "Јајца со урда" },
        { text: "Исечкај свежа салата, зачини и прелиј ладно",   time: "00:04:00", timerLabel: "Салата" }
      ]
    },
    {
      id: "proso-jabolko-taan",
      title: "Просо со банана и таан",
      slot: "pojadok",
      theme: "vegan",
      diet: "vegan",
      diets: D_BMP,
      allergens: ["nuts"],
      time: "00:15:00",
      macros: { kcal: 430, p: 11, c: 63, f: 15 },
      yt: "",
      ytAt: "00:00:00",
      ytSearch: "millet porridge banana tahini walnuts cinnamon healthy breakfast",
      ingredients: [
        { name: "Просо",                 qty: "1/8k",    marketIds: ["proso"], step: 0 },
        { name: "Банана или јаболко",    qty: "1x",      marketIds: ["banani", "jabolka"], step: 1 },
        { name: "Таан, ореви, цимет",    qty: "по вкус", marketIds: ["taan", "orevi", "cimet"], step: 2 }
      ],
      steps: [
        { text: "Исплакни добро и вари во двојно вода", time: "00:12:00", timerLabel: "Просо" },
        { text: "Исечкај свежо овошје и вмешај топло",  time: "00:02:00", timerLabel: "Овошје" },
        { text: "Прелиј со таан, посипи ореви и цимет", time: "00:01:00", timerLabel: "Сервирање" }
      ]
    },
    {
      id: "tofu-kajgana-piperki",
      title: "Тофу тава со пиперки и спанаќ",
      slot: "pojadok",
      theme: "vegan",
      diet: "vegan",
      diets: D_PF,
      allergens: [],
      time: "00:12:00",
      macros: { kcal: 360, p: 24, c: 16, f: 22 },
      yt: "",
      ytAt: "00:00:00",
      ytSearch: "tofu scramble spinach peppers turmeric healthy vegan breakfast",
      ingredients: [
        { name: "Пиперки и спанаќ",          qty: "1/4k",    marketIds: ["piperki", "spanak"], step: 0 },
        { name: "Тофу",                      qty: "1/4k",    marketIds: ["tofu"], step: 1 },
        { name: "Куркума, бибер, сол, маслиново", qty: "по вкус", marketIds: ["kurkuma", "biber", "sol_morska", "evoo"], step: 2 }
      ],
      steps: [
        { text: "Исечкај пиперки и динстај со малку вода",  time: "00:05:00", timerLabel: "Пиперки" },
        { text: "Издроби тофу, додај спанаќ и куркума",     time: "00:06:00", timerLabel: "Тофу" },
        { text: "Тргни од оган, посоли и прелиј маслиново", time: "00:01:00", timerLabel: "Сервирање" }
      ]
    },

    /* =====================================================================
       2. РУЧЕК (16 РЕЦЕПТИ)
       ===================================================================== */
    {
      id: "morsko-mesunki-parea",
      title: "Морско и брокула",
      slot: "rucek",
      theme: "sea",
      diet: "sea",
      diets: D_MF,
      allergens: ["fish"],
      time: "00:17:00",
      macros: { kcal: 480, p: 38, c: 42, f: 16 },
      yt: "",
      ytAt: "00:00:00",
      ytSearch: "baked squid octopus steamed broccoli legumes mediterranean recipe",
      ingredients: [
        { name: "Лигњи или октопод",               qty: "1/8k",    marketIds: ["lignji", "oktopod"], step: 0 },
        { name: "Брокула",                         qty: "1/4k",    marketIds: ["brokula"], step: 1 },
        { name: "Грав или леќа",                   qty: "1/4k",    marketIds: ["grav", "leka"], step: 2 },
        { name: "Маслиново, лук, лимон, магдонос", qty: "по вкус", marketIds: ["evoo", "luk", "limon", "magdonos"], step: 2 }
      ],
      steps: [
        { text: "Печи на хартија во рерна со лимон",     time: "00:12:00", timerLabel: "Морско" },
        { text: "Вари кратко на пареа да остане зелена", time: "00:04:00", timerLabel: "Брокула" },
        { text: "Спој сè топло и прелиј ладно",          time: "00:01:00", timerLabel: "Сервирање" }
      ]
    },
    {
      id: "sardini-leka",
      title: "Сардини со леќа и домат",
      slot: "rucek",
      theme: "sea",
      diet: "sea",
      diets: D_BMF,
      allergens: ["fish"],
      time: "00:25:00",
      macros: { kcal: 540, p: 39, c: 44, f: 22 },
      yt: "",
      ytAt: "00:00:00",
      ytSearch: "sardines lentils tomato sauce steamed broccoli healthy recipe",
      ingredients: [
        { name: "Леќа",                      qty: "1/8k",    marketIds: ["leka"], step: 0 },
        { name: "Домати, кромид, лук",       qty: "1/8k",    marketIds: ["domati", "kromid", "luk"], step: 1 },
        { name: "Брокула",                   qty: "1/4k",    marketIds: ["brokula"], step: 2 },
        { name: "Сардина",                   qty: "1x",      marketIds: ["sardina"], step: 3 },
        { name: "Маслиново, лимон, куркума", qty: "по вкус", marketIds: ["evoo", "limon", "kurkuma", "biber"], step: 3 }
      ],
      steps: [
        { text: "Вари со кромид, куркума и бибер",   time: "00:15:00", timerLabel: "Леќа" },
        { text: "Исечкај и кратко динстај на тивко", time: "00:05:00", timerLabel: "Доматен сос" },
        { text: "Вари кратко на пареа",              time: "00:04:00", timerLabel: "Брокула" },
        { text: "Спој со останатото и прелиј ладно", time: "00:01:00", timerLabel: "Сервирање" }
      ]
    },
    {
      id: "grav-leka-parea",
      title: "Грав со карфиол и кељ",
      slot: "rucek",
      theme: "vegan",
      diet: "vegan",
      diets: D_BMP,
      allergens: [],
      time: "00:14:00",
      macros: { kcal: 460, p: 22, c: 62, f: 13 },
      yt: "",
      ytAt: "00:00:00",
      ytSearch: "beans lentils steamed cauliflower kale sauerkraut healthy meal",
      ingredients: [
        { name: "Грав или леќа",             qty: "1/4k",    marketIds: ["grav", "leka"], step: 0 },
        { name: "Карфиол и кељ",             qty: "1/4k",    marketIds: ["karfiol", "kelj"], step: 1 },
        { name: "Туршија",                   qty: "1/8k",    marketIds: ["tursija"], step: 2 },
        { name: "Маслиново, пипер, куркума", qty: "по вкус", marketIds: ["evoo", "c_piper", "kurkuma", "biber", "origano"], step: 2 }
      ],
      steps: [
        { text: "Загреј со пипер, куркума и оригано", time: "00:08:00", timerLabel: "Грав" },
        { text: "Вари кратко на пареа",               time: "00:05:00", timerLabel: "Пареа" },
        { text: "Сервирај ладно од страна и прелиј",  time: "00:01:00", timerLabel: "Сервирање" }
      ]
    },
    {
      id: "pecena-skusa-kinoa",
      title: "Печена скуша со киноа",
      slot: "rucek",
      theme: "sea",
      diet: "sea",
      diets: D_BMF,
      allergens: ["fish"],
      time: "00:25:00",
      macros: { kcal: 590, p: 42, c: 40, f: 28 },
      yt: "",
      ytAt: "00:00:00",
      ytSearch: "baked mackerel sea bream parchment paper quinoa brussels sprouts",
      ingredients: [
        { name: "Скуша или ципура",                qty: "1/4k",    marketIds: ["skusa", "cipura"], step: 0 },
        { name: "Киноа или јачмен",                qty: "1/8k",    marketIds: ["kinoa", "jacmen"], step: 1 },
        { name: "Прокељ и морков",                 qty: "1/4k",    marketIds: ["prokelj", "morkov"], step: 2 },
        { name: "Маслиново, лимон, рузмарин, сол", qty: "по вкус", marketIds: ["evoo", "limon", "ruzmarin", "sol_morska"], step: 3 }
      ],
      steps: [
        { text: "Печи на хартија (180°C) со рузмарин", time: "00:20:00", timerLabel: "Риба" },
        { text: "Исплакни добро и вари во вода",       time: "00:15:00", timerLabel: "Киноа" },
        { text: "Пресечи на половина и вари на пареа", time: "00:06:00", timerLabel: "Зеленчук" },
        { text: "Посоли, прелиј ладно и сервирај",     time: "00:01:00", timerLabel: "Сервирање" }
      ]
    },
    {
      id: "leka-naut-brokula",
      title: "Леќа и наут со домат",
      slot: "rucek",
      theme: "vegan",
      diet: "vegan",
      diets: D_BMP,
      allergens: [],
      time: "00:11:00",
      macros: { kcal: 470, p: 23, c: 64, f: 13 },
      yt: "",
      ytAt: "00:00:00",
      ytSearch: "chickpeas lentils tomato garlic sauce steamed broccoli recipe",
      ingredients: [
        { name: "Домати",                  qty: "1/8k",    marketIds: ["domati"], step: 0 },
        { name: "Леќа или наут",           qty: "1/4k",    marketIds: ["leka", "naut"], step: 0 },
        { name: "Брокула",                 qty: "1/4k",    marketIds: ["brokula"], step: 1 },
        { name: "Туршија",                 qty: "1/8k",    marketIds: ["tursija"], step: 2 },
        { name: "Маслиново, лук, оригано", qty: "по вкус", marketIds: ["evoo", "luk", "origano"], step: 2 }
      ],
      steps: [
        { text: "Динстај домат со лук, па додај мешунки", time: "00:06:00", timerLabel: "Доматен сос" },
        { text: "Вари кратко на пареа",                   time: "00:04:00", timerLabel: "Брокула" },
        { text: "Додај ладно од страна и прелиј",         time: "00:01:00", timerLabel: "Сервирање" }
      ]
    },
    {
      id: "pastrmka-losos-oriz",
      title: "Пастрмка или лосос со ориз",
      slot: "rucek",
      theme: "sea",
      diet: "sea",
      diets: D_BMF,
      allergens: ["fish"],
      time: "00:25:00",
      macros: { kcal: 560, p: 41, c: 45, f: 23 },
      yt: "",
      ytAt: "00:00:00",
      ytSearch: "печена пастрмка во рерна на хартија со лимон рецепт",
      ingredients: [
        { name: "Ориз или леќа",                   qty: "1/8k",    marketIds: ["oriz_integralen", "leka"], step: 0 },
        { name: "Пастрмка или лосос",              qty: "1/4k",    marketIds: ["pastrmka", "losos"], step: 1 },
        { name: "Кељ и брокула",                   qty: "1/4k",    marketIds: ["kelj", "brokula"], step: 2 },
        { name: "Маслиново, лук, магдонос, лимон", qty: "по вкус", marketIds: ["evoo", "luk", "magdonos", "limon"], step: 3 }
      ],
      steps: [
        { text: "Вари во вода на тивок оган",       time: "00:25:00", timerLabel: "Ориз" },
        { text: "Печи на хартија (180°C) со лимон", time: "00:18:00", timerLabel: "Риба" },
        { text: "Вари кратко на пареа",             time: "00:04:00", timerLabel: "Пареа" },
        { text: "Посипи свежо и прелиј ладно",      time: "00:01:00", timerLabel: "Сервирање" }
      ]
    },
    {
      id: "pecen-oslik-kompir",
      title: "Печен ослиќ со компир",
      slot: "rucek",
      theme: "sea",
      diet: "sea",
      diets: D_BM,
      allergens: ["fish"],
      time: "00:20:00",
      macros: { kcal: 470, p: 38, c: 46, f: 14 },
      yt: "",
      ytAt: "00:00:00",
      ytSearch: "печен ослиќ во рерна на хартија со компир салата рецепт",
      ingredients: [
        { name: "Ослиќ или гирици",                 qty: "1/4k",    marketIds: ["oslik", "girici"], step: 0 },
        { name: "Компир, батат или грашок",         qty: "1/4k",    marketIds: ["kompir", "batat", "grasok"], step: 1 },
        { name: "Кромид, магдонос, маслиново, сол", qty: "по вкус", marketIds: ["kromid", "magdonos", "evoo", "limon", "sol_morska"], step: 2 }
      ],
      steps: [
        { text: "Печи на хартија (180°C) со лимон",   time: "00:18:00", timerLabel: "Ослиќ" },
        { text: "Исечкај на коцки и вари на пареа",   time: "00:12:00", timerLabel: "Компир" },
        { text: "Измешај со прилогот и прелиј ладно", time: "00:02:00", timerLabel: "Сервирање" }
      ]
    },
    {
      id: "corba-leka-grav",
      title: "Чорба од леќа со морков",
      slot: "rucek",
      theme: "vegan",
      diet: "vegan",
      diets: D_BMP,
      allergens: [],
      time: "00:25:00",
      macros: { kcal: 420, p: 21, c: 58, f: 11 },
      yt: "",
      ytAt: "00:00:00",
      ytSearch: "посна чорба од леќа без запршка рецепт",
      ingredients: [
        { name: "Леќа или грав",                 qty: "1/4k",    marketIds: ["leka", "grav"], step: 0 },
        { name: "Морков, кромид, лук",           qty: "1/8k",    marketIds: ["morkov", "kromid", "luk"], step: 0 },
        { name: "Пипер, ѓумбир, куркума, бибер", qty: "по вкус", marketIds: ["c_piper", "gjumbir", "kurkuma", "biber"], step: 1 },
        { name: "Маслиново и оригано",           qty: "по вкус", marketIds: ["evoo", "origano"], step: 2 }
      ],
      steps: [
        { text: "Исечкај и вари заедно без запршка", time: "00:20:00", timerLabel: "Чорба" },
        { text: "Додај пред крај со рендан ѓумбир",  time: "00:04:00", timerLabel: "Зачини" },
        { text: "Тргни од оган, прелиј и сервирај",  time: "00:01:00", timerLabel: "Сервирање" }
      ]
    },
    {
      id: "tava-pecurki-oriz",
      title: "Тава печурки, пиперки, ориз",
      slot: "rucek",
      theme: "vegan",
      diet: "vegan",
      diets: D_BMP,
      allergens: [],
      time: "00:25:00",
      macros: { kcal: 440, p: 14, c: 66, f: 13 },
      yt: "",
      ytAt: "00:00:00",
      ytSearch: "тава со печурки пиперки и ориз во рерна посен рецепт",
      ingredients: [
        { name: "Печурки",                    qty: "1/4k",    marketIds: ["pecurki"], step: 0 },
        { name: "Пиперки и домати",           qty: "1/4k",    marketIds: ["piperki", "domati"], step: 0 },
        { name: "Ориз",                       qty: "1/8k",    marketIds: ["oriz_integralen"], step: 1 },
        { name: "Кромид, оригано, маслиново", qty: "по вкус", marketIds: ["kromid", "origano", "biber", "evoo"], step: 2 }
      ],
      steps: [
        { text: "Исечкај во тава со малку вода", time: "00:05:00", timerLabel: "Подготовка" },
        { text: "Додај варен и печи на 180°C",   time: "00:18:00", timerLabel: "Печење" },
        { text: "Извади од рерна и прелиј ладно", time: "00:02:00", timerLabel: "Сервирање" }
      ]
    },
    {
      id: "rakcinja-skolki-heljda",
      title: "Ракчиња со хељда и лимон",
      slot: "rucek",
      theme: "sea",
      diet: "sea",
      diets: D_MF,
      allergens: ["fish"],
      time: "00:15:00",
      macros: { kcal: 470, p: 40, c: 46, f: 14 },
      yt: "",
      ytAt: "00:00:00",
      ytSearch: "steamed garlic lemon shrimp mussels buckwheat healthy recipe",
      ingredients: [
        { name: "Хељда или ориз",                  qty: "1/8k",    marketIds: ["heljda", "oriz_integralen"], step: 0 },
        { name: "Ракчиња или школки",              qty: "1/4k",    marketIds: ["rakcinja", "skolki"], step: 1 },
        { name: "Лук, магдонос, маслиново, лимон", qty: "по вкус", marketIds: ["luk", "magdonos", "evoo", "limon"], step: 2 }
      ],
      steps: [
        { text: "Исплакни и вари во двојно вода", time: "00:08:00", timerLabel: "Хељда" },
        { text: "Динстај кратко со лук и лимон",  time: "00:05:00", timerLabel: "Ракчиња" },
        { text: "Спој сè, посипи свежо и прелиј", time: "00:02:00", timerLabel: "Сервирање" }
      ]
    },
    {
      id: "pileski-stek-oriz-brokula",
      title: "Пилешки стек со ориз и брокула",
      slot: "rucek",
      theme: "meat",
      diet: "meat",
      diets: D_BF,
      allergens: [],
      time: "00:25:00",
      macros: { kcal: 560, p: 48, c: 52, f: 16 },
      yt: "",
      ytAt: "00:00:00",
      ytSearch: "baked chicken breast parchment paper brown rice broccoli healthy meal",
      ingredients: [
        { name: "Ориз",                            qty: "1/8k",    marketIds: ["oriz_integralen"], step: 0 },
        { name: "Пилешки стек",                    qty: "1/4k",    marketIds: ["pileski_stek"], step: 1 },
        { name: "Брокула",                         qty: "1/4k",    marketIds: ["brokula"], step: 2 },
        { name: "Маслиново, лимон, оригано, сол",  qty: "по вкус", marketIds: ["evoo", "limon", "origano", "sol_morska", "biber"], step: 3 }
      ],
      steps: [
        { text: "Вари го оризот на тивок оган",        time: "00:25:00", timerLabel: "Ориз" },
        { text: "Печи стек на хартија (180°C) зачинет", time: "00:18:00", timerLabel: "Пилешки стек" },
        { text: "Вари брокула кратко на пареа",        time: "00:04:00", timerLabel: "Брокула" },
        { text: "Сервирај заедно и прелиј ладно",      time: "00:01:00", timerLabel: "Сервирање" }
      ]
    },
    {
      id: "pileski-stek-batat",
      title: "Печен пилешки стек со батат",
      slot: "rucek",
      theme: "meat",
      diet: "meat",
      diets: D_BF,
      allergens: [],
      time: "00:25:00",
      macros: { kcal: 540, p: 46, c: 48, f: 16 },
      yt: "",
      ytAt: "00:00:00",
      ytSearch: "sheet pan chicken breast sweet potato green salad healthy recipe",
      ingredients: [
        { name: "Батат или компир",               qty: "1/4k",    marketIds: ["batat", "kompir"], step: 0 },
        { name: "Пилешки стек",                   qty: "1/4k",    marketIds: ["pileski_stek"], step: 0 },
        { name: "Марула и краставица",            qty: "1/4k",    marketIds: ["marula", "krastavica"], step: 1 },
        { name: "Рузмарин, лук, маслиново, сол",  qty: "по вкус", marketIds: ["ruzmarin", "luk", "evoo", "sol_morska"], step: 2 }
      ],
      steps: [
        { text: "Исечкај батат и стек, печи на хартија (190°C)", time: "00:22:00", timerLabel: "Печење" },
        { text: "Измиј и исечкај свежа салата",                  time: "00:03:00", timerLabel: "Салата" },
        { text: "Попрскај маслиново и сервирај топло",           time: "00:01:00", timerLabel: "Сервирање" }
      ]
    },
    {
      id: "telesko-corba-zelencuk",
      title: "Телешка чорба со зеленчук",
      slot: "rucek",
      theme: "meat",
      diet: "meat",
      diets: D_BF,
      allergens: [],
      time: "00:45:00",
      macros: { kcal: 510, p: 42, c: 38, f: 19 },
      yt: "",
      ytAt: "00:00:00",
      ytSearch: "телешка чорба со зеленчук без запршка домашен рецепт",
      ingredients: [
        { name: "Телешко месо или кртина",        qty: "1/4k",    marketIds: ["telesko", "meso_krtina"], step: 0 },
        { name: "Морков, компир, кромид",         qty: "1/4k",    marketIds: ["morkov", "kompir", "kromid"], step: 1 },
        { name: "Магдонос, бибер, сол, маслиново", qty: "по вкус", marketIds: ["magdonos", "biber", "sol_morska", "evoo"], step: 2 }
      ],
      steps: [
        { text: "Вари ситно сечкано месо на тивок оган",    time: "00:30:00", timerLabel: "Месо" },
        { text: "Додај сечкан зеленчук и довари без запршка", time: "00:15:00", timerLabel: "Зеленчук" },
        { text: "Посипи свеж магдонос и капка маслиново",   time: "00:01:00", timerLabel: "Сервирање" }
      ]
    },
    {
      id: "telesko-kinoa-spanak",
      title: "Телешко на тава со киноа",
      slot: "rucek",
      theme: "meat",
      diet: "meat",
      diets: D_BF,
      allergens: [],
      time: "00:25:00",
      macros: { kcal: 580, p: 45, c: 44, f: 22 },
      yt: "",
      ytAt: "00:00:00",
      ytSearch: "lean beef strips quinoa spinach bell peppers healthy bowl",
      ingredients: [
        { name: "Киноа",                         qty: "1/8k",    marketIds: ["kinoa"], step: 0 },
        { name: "Телешко месо или кртина",       qty: "1/4k",    marketIds: ["telesko", "meso_krtina"], step: 1 },
        { name: "Спанаќ и пиперки",              qty: "1/4k",    marketIds: ["spanak", "piperki"], step: 2 },
        { name: "Лук, црвен пипер, маслиново",   qty: "по вкус", marketIds: ["luk", "c_piper", "evoo", "sol_morska"], step: 2 }
      ],
      steps: [
        { text: "Исплакни киноа и вари во двојно вода",        time: "00:15:00", timerLabel: "Киноа" },
        { text: "Динстај тенки ленти телешко со малку вода",   time: "00:18:00", timerLabel: "Телешко" },
        { text: "Додај пиперки и спанаќ, спој и прелиј ладно", time: "00:04:00", timerLabel: "Зеленчук" }
      ]
    },
    {
      id: "pileski-batak-grasok",
      title: "Пилешки батак со грашок",
      slot: "rucek",
      theme: "meat",
      diet: "meat",
      diets: D_BAL,
      allergens: [],
      time: "00:30:00",
      macros: { kcal: 530, p: 38, c: 42, f: 21 },
      yt: "",
      ytAt: "00:00:00",
      ytSearch: "грашок со пилешко без запршка здрав рецепт",
      ingredients: [
        { name: "Пилешки батак (без кожа)",      qty: "1/4k",    marketIds: ["pileski_batak"], step: 0 },
        { name: "Грашок и морков",               qty: "1/4k",    marketIds: ["grasok", "morkov"], step: 1 },
        { name: "Кромид, црвен пипер, магдонос, маслиново", qty: "по вкус", marketIds: ["kromid", "c_piper", "magdonos", "evoo", "sol_morska"], step: 2 }
      ],
      steps: [
        { text: "Динстај батак со кромид и малку вода", time: "00:15:00", timerLabel: "Пилешко" },
        { text: "Додај грашок, морков и црвен пипер",   time: "00:14:00", timerLabel: "Грашок" },
        { text: "Посипи магдонос и прелиј маслиново",   time: "00:01:00", timerLabel: "Сервирање" }
      ]
    },
    {
      id: "tofu-kinoa-zelencuk",
      title: "Печено тофу со киноа и брокула",
      slot: "rucek",
      theme: "vegan",
      diet: "vegan",
      diets: D_PF,
      allergens: [],
      time: "00:20:00",
      macros: { kcal: 510, p: 30, c: 50, f: 20 },
      yt: "",
      ytAt: "00:00:00",
      ytSearch: "baked tofu quinoa steamed broccoli sesame lemon bowl",
      ingredients: [
        { name: "Киноа",                           qty: "1/8k",    marketIds: ["kinoa"], step: 0 },
        { name: "Тофу",                            qty: "1/4k",    marketIds: ["tofu"], step: 1 },
        { name: "Брокула и морков",                qty: "1/4k",    marketIds: ["brokula", "morkov"], step: 2 },
        { name: "Сусам, лук, лимон, маслиново",    qty: "по вкус", marketIds: ["susam", "luk", "limon", "evoo", "sol_morska"], step: 3 }
      ],
      steps: [
        { text: "Исплакни и вари киноа на тивок оган",  time: "00:15:00", timerLabel: "Киноа" },
        { text: "Исечи коцки тофу и печи на хартија",   time: "00:16:00", timerLabel: "Тофу" },
        { text: "Вари брокула и морков кратко на пареа", time: "00:05:00", timerLabel: "Пареа" },
        { text: "Спој во чинија, посипи сусам и прелиј", time: "00:01:00", timerLabel: "Сервирање" }
      ]
    },

    /* =====================================================================
       3. ВЕЧЕРА (10 РЕЦЕПТИ)
       ===================================================================== */
    {
      id: "salata-fermentirano",
      title: "Свежа салата и туршија",
      slot: "vecera",
      theme: "vegan",
      diet: "vegan",
      diets: D_BMP,
      allergens: ["nuts"],
      time: "00:07:00",
      macros: { kcal: 330, p: 10, c: 24, f: 23 },
      yt: "",
      ytAt: "00:00:00",
      ytSearch: "cabbage cucumber salad tahini lemon dressing sauerkraut",
      ingredients: [
        { name: "Зелка и краставица",             qty: "1/4k",    marketIds: ["zelka", "krastavica"], step: 0 },
        { name: "Туршија",                        qty: "1/8k",    marketIds: ["tursija"], step: 1 },
        { name: "Таан, бадеми, семки, маслиново", qty: "по вкус", marketIds: ["taan", "bademi", "semki", "evoo", "limon"], step: 2 }
      ],
      steps: [
        { text: "Измиј и исечкај",             time: "00:05:00", timerLabel: "Салата" },
        { text: "Додај ладно и измешај",       time: "00:01:00", timerLabel: "Мешање" },
        { text: "Посипи и попрскај маслиново", time: "00:01:00", timerLabel: "Сервирање" }
      ]
    },
    {
      id: "naut-grav-salata",
      title: "Хумус или грав салата",
      slot: "vecera",
      theme: "vegan",
      diet: "vegan",
      diets: D_ALL,
      allergens: ["nuts"],
      time: "00:06:00",
      macros: { kcal: 390, p: 16, c: 38, f: 19 },
      yt: "",
      ytAt: "00:00:00",
      ytSearch: "домашен хумус од наут и таан брз рецепт",
      ingredients: [
        { name: "Наут или грав",                  qty: "1/8k",    marketIds: ["naut", "grav"], step: 0 },
        { name: "Зелка и рукола",                 qty: "1/4k",    marketIds: ["zelka", "rukola"], step: 1 },
        { name: "Таан, семки, бадеми, маслиново", qty: "по вкус", marketIds: ["taan", "semki", "bademi", "evoo", "limon", "luk"], step: 2 }
      ],
      steps: [
        { text: "Блендирај со таан и лимон (или цел)", time: "00:03:00", timerLabel: "Хумус" },
        { text: "Измиј и исечкај во чинија",           time: "00:02:00", timerLabel: "Салата" },
        { text: "Посипи и прелиј ладно",               time: "00:01:00", timerLabel: "Сервирање" }
      ]
    },
    {
      id: "boranija-oriz-ovosje",
      title: "Боранија, салата и овошје",
      slot: "vecera",
      theme: "vegan",
      diet: "vegan",
      diets: D_BMP,
      allergens: ["nuts"],
      time: "00:15:00",
      macros: { kcal: 370, p: 11, c: 44, f: 18 },
      yt: "",
      ytAt: "00:00:00",
      ytSearch: "steamed green beans garlic olive oil healthy light dinner",
      ingredients: [
        { name: "Боранија или ориз",        qty: "1/8k",    marketIds: ["boranija", "oriz_integralen"], step: 0 },
        { name: "Зелка и маслинки",         qty: "1/4k",    marketIds: ["zelka", "maslinki"], step: 1 },
        { name: "Јаболко, киви, калинка",   qty: "1/8k",    marketIds: ["jabolka", "kivi", "kalinka"], step: 2 },
        { name: "Ореви, бадеми, маслиново", qty: "по вкус", marketIds: ["orevi", "bademi", "evoo"], step: 2 }
      ],
      steps: [
        { text: "Вари кратко на пареа со лук",  time: "00:12:00", timerLabel: "Боранија" },
        { text: "Измиј, исечкај и спој заедно", time: "00:02:00", timerLabel: "Салата" },
        { text: "Додај овошје и јатки на крај", time: "00:01:00", timerLabel: "Сервирање" }
      ]
    },
    {
      id: "krem-supa-brokula",
      title: "Крем супа тиква и морков",
      slot: "vecera",
      theme: "vegan",
      diet: "vegan",
      diets: D_BMP,
      allergens: [],
      time: "00:15:00",
      macros: { kcal: 310, p: 9, c: 42, f: 12 },
      yt: "",
      ytAt: "00:00:00",
      ytSearch: "посна крем супа од тиква и морков рецепт",
      ingredients: [
        { name: "Тиква, батат или брокула", qty: "1/4k",    marketIds: ["tikva", "batat", "brokula"], step: 0 },
        { name: "Морков и компир",          qty: "1/8k",    marketIds: ["morkov", "kompir"], step: 0 },
        { name: "Кромид, куркума, бибер",   qty: "по вкус", marketIds: ["kromid", "kurkuma", "biber"], step: 1 },
        { name: "Семки и маслиново",        qty: "по вкус", marketIds: ["semki", "evoo"], step: 2 }
      ],
      steps: [
        { text: "Исечкај и вари во вода со кромид", time: "00:12:00", timerLabel: "Варење" },
        { text: "Изблендирај во мазна крем супа",   time: "00:02:00", timerLabel: "Блендирање" },
        { text: "Сипи во чинија, посипи и прелиј",  time: "00:01:00", timerLabel: "Сервирање" }
      ]
    },
    {
      id: "peceni-tikvicki-piperki",
      title: "Печени тиквички и пиперки",
      slot: "vecera",
      theme: "vegan",
      diet: "vegan",
      diets: D_BMP,
      allergens: [],
      time: "00:17:00",
      macros: { kcal: 290, p: 7, c: 26, f: 18 },
      yt: "",
      ytAt: "00:00:00",
      ytSearch: "печени тиквички и пиперки во рерна без пржење рецепт",
      ingredients: [
        { name: "Тиквички или патлиџан",    qty: "1/4k",    marketIds: ["tikvicki", "patlidzan"], step: 0 },
        { name: "Пиперки или бабури",       qty: "1/8k",    marketIds: ["piperki", "baburi"], step: 0 },
        { name: "Маслинки",                 qty: "по вкус", marketIds: ["maslinki"], step: 1 },
        { name: "Лук, магдонос, маслиново", qty: "по вкус", marketIds: ["luk", "magdonos", "origano", "evoo"], step: 1 }
      ],
      steps: [
        { text: "Исечкај и печи на хартија (180°C)",  time: "00:15:00", timerLabel: "Печење" },
        { text: "Додај ситно сечкано и прелиј ладно", time: "00:02:00", timerLabel: "Зачинување" }
      ]
    },
    {
      id: "makedonska-salata-tuna",
      title: "Македонска салата и туна",
      slot: "vecera",
      theme: "sea",
      diet: "sea",
      diets: D_BMF,
      allergens: ["fish"],
      time: "00:08:00",
      macros: { kcal: 380, p: 32, c: 16, f: 20 },
      yt: "",
      ytAt: "00:00:00",
      ytSearch: "mediterranean tomato cucumber tuna olive oil salad recipe",
      ingredients: [
        { name: "Домат, краставица, пиперка",         qty: "1/4k",    marketIds: ["domati", "krastavica", "piperki"], step: 0 },
        { name: "Туна или сардина",                   qty: "1x",      marketIds: ["tuna", "sardina"], step: 1 },
        { name: "Кромид, маслинки, маслиново, лимон", qty: "по вкус", marketIds: ["kromid", "maslinki", "evoo", "limon"], step: 2 }
      ],
      steps: [
        { text: "Измиј и исечкај во чинија",    time: "00:05:00", timerLabel: "Салата" },
        { text: "Исцеди и додај одозгора",      time: "00:02:00", timerLabel: "Риба" },
        { text: "Додај, прелиј ладно и измешај", time: "00:01:00", timerLabel: "Сервирање" }
      ]
    },
    {
      id: "urda-avokado-salata",
      title: "Урда со авокадо и краставица",
      slot: "vecera",
      theme: "egg",
      diet: "egg",
      diets: D_BF,
      allergens: ["lactose"],
      time: "00:06:00",
      macros: { kcal: 390, p: 25, c: 14, f: 26 },
      yt: "",
      ytAt: "00:00:00",
      ytSearch: "cottage cheese avocado cucumber seeds healthy light dinner",
      ingredients: [
        { name: "Урда",                       qty: "1/4k",    marketIds: ["urda"], step: 0 },
        { name: "Авокадо",                    qty: "1/2x",    marketIds: ["avokado"], step: 0 },
        { name: "Краставица и домати",        qty: "1/4k",    marketIds: ["krastavica", "domati"], step: 1 },
        { name: "Семки, оригано, маслиново",  qty: "по вкус", marketIds: ["semki", "origano", "evoo", "sol_morska"], step: 1 }
      ],
      steps: [
        { text: "Стави урда во чинија и исечкај авокадо", time: "00:03:00", timerLabel: "Подготовка" },
        { text: "Додај зеленчук, семки и прелиј ладно",   time: "00:03:00", timerLabel: "Сервирање" }
      ]
    },
    {
      id: "kefir-sirenje-salata",
      title: "Кефир, сирење и зелена салата",
      slot: "vecera",
      theme: "egg",
      diet: "egg",
      diets: D_BAL,
      allergens: ["lactose"],
      time: "00:06:00",
      macros: { kcal: 360, p: 20, c: 18, f: 23 },
      yt: "",
      ytAt: "00:00:00",
      ytSearch: "kefir white cheese green salad olives light dinner",
      ingredients: [
        { name: "Марула и краставица",        qty: "1/4k",    marketIds: ["marula", "krastavica"], step: 0 },
        { name: "Сирење",                     qty: "1/16k",   marketIds: ["sirenje"], step: 0 },
        { name: "Кефир или кисело млеко",     qty: "1/4l",    marketIds: ["kefir", "kiselo_mleko"], step: 1 },
        { name: "Маслинки и маслиново",       qty: "по вкус", marketIds: ["maslinki", "evoo"], step: 1 }
      ],
      steps: [
        { text: "Измиј салата, исечкај и додај сирење", time: "00:04:00", timerLabel: "Салата" },
        { text: "Додај маслинки и сервирај со кефир",   time: "00:02:00", timerLabel: "Сервирање" }
      ]
    },
    {
      id: "pileska-salata-rukola",
      title: "Пилешка салата со рукола",
      slot: "vecera",
      theme: "meat",
      diet: "meat",
      diets: D_BF,
      allergens: [],
      time: "00:16:00",
      macros: { kcal: 410, p: 42, c: 12, f: 21 },
      yt: "",
      ytAt: "00:00:00",
      ytSearch: "baked chicken arugula cherry tomato cucumber olive oil salad",
      ingredients: [
        { name: "Пилешки стек",                     qty: "1/4k",    marketIds: ["pileski_stek"], step: 0 },
        { name: "Рукола, шери домати, краставица",  qty: "1/4k",    marketIds: ["rukola", "seri", "krastavica"], step: 1 },
        { name: "Маслинки, лимон, маслиново, сол",  qty: "по вкус", marketIds: ["maslinki", "limon", "evoo", "sol_morska"], step: 2 }
      ],
      steps: [
        { text: "Печи исечен стек на хартија (180°C)", time: "00:12:00", timerLabel: "Пилешки стек" },
        { text: "Измиј рукола и исечкај зеленчук",     time: "00:03:00", timerLabel: "Салата" },
        { text: "Спој со маслинки, лимон и маслиново", time: "00:01:00", timerLabel: "Сервирање" }
      ]
    },
    {
      id: "tofu-avokado-salata",
      title: "Салата со тофу, авокадо и семки",
      slot: "vecera",
      theme: "vegan",
      diet: "vegan",
      diets: D_PF,
      allergens: [],
      time: "00:08:00",
      macros: { kcal: 410, p: 22, c: 18, f: 28 },
      yt: "",
      ytAt: "00:00:00",
      ytSearch: "tofu avocado arugula tomato pumpkin seeds vegan salad",
      ingredients: [
        { name: "Тофу",                        qty: "1/4k",    marketIds: ["tofu"], step: 0 },
        { name: "Авокадо",                     qty: "1/2x",    marketIds: ["avokado"], step: 0 },
        { name: "Рукола и домати",             qty: "1/4k",    marketIds: ["rukola", "domati"], step: 1 },
        { name: "Семки, лимон, маслиново, сол", qty: "по вкус", marketIds: ["semki", "limon", "evoo", "sol_morska"], step: 1 }
      ],
      steps: [
        { text: "Исечи тофу и авокадо на коцки",          time: "00:04:00", timerLabel: "Подготовка" },
        { text: "Спој со рукола, семки, лимон и маслиново", time: "00:04:00", timerLabel: "Сервирање" }
      ]
    }
  ];

  DR_DATA.RECIPES = RECIPES;
})(window);
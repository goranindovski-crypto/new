/* =========================================================================
   lang/en.js — ENGLISH TRANSLATION („SUBTITLE“ PACK · Daily Rhythm 2028)
   • Complete UI + units + days + 12 market groups + all 177 market items
     + 36 recipe titles + 6 exercise groups + 30 workout/rest routines + repers
   • To add another language (de, sr, hr, bg, fr, es, tr), duplicate this file,
     translate the values, change `code` / `nativeName` and include lang/xx.js!
   ========================================================================= */
(function (global) {
  "use strict";

  var PACK = {
    code: "en",
    name: "English",
    nativeName: "English",
    dir: "ltr",

    units: {
      x: "pcs",
      k: "kg",
      l: "L",
      P: "Pack"
    },

    qtyLabels: function (q, unit) {
      if (q === "P") return "Full pack";
      if (unit === "x") {
        return q === "1" ? "1 piece" : (q + " pieces");
      }
      if (unit === "k") {
        if (q === "1/4") return "250 g";
        if (q === "1/2") return "500 g";
        if (q === "1") return "1 kg";
        return q + " kg";
      }
      if (unit === "l") {
        if (q === "1/4") return "250 ml";
        if (q === "1/2") return "0.5 L";
        return q + " L";
      }
      return q + " " + unit;
    },

    days: [
      { abbr: "Mon", fullName: "Monday" },
      { abbr: "Tue", fullName: "Tuesday" },
      { abbr: "Wed", fullName: "Wednesday" },
      { abbr: "Thu", fullName: "Thursday" },
      { abbr: "Fri", fullName: "Friday" },
      { abbr: "Sat", fullName: "Saturday" },
      { abbr: "Sun", fullName: "Sunday" }
    ],

    ui: {
      /* Brand & 4 cylinders */
      "app.name": "Daily Rhythm",
      "app.today": "Today",
      "tab.day": "Day",
      "tab.food": "Food",
      "tab.workout": "Workouts",
      "tab.rest": "Rest",

      /* Header & actions */
      "btn.back": "Back",
      "btn.wake": "Wake",
      "btn.settings": "Settings",
      "btn.contact": "Contact",
      "btn.market": "Market",
      "btn.recipes": "Recipes",
      "btn.exercises": "Workouts",
      "btn.outdoor": "Outdoor",
      "btn.indoor": "Indoor",
      "btn.close": "Close",
      "btn.save": "Save",
      "btn.cancel": "Cancel",
      "btn.confirm": "Confirm",
      "btn.ok": "OK",
      "btn.undo": "Undo",
      "btn.add": "Add",
      "btn.new": "New",
      "btn.edit": "Edit",
      "btn.swap": "Swap",
      "btn.delete": "Delete",
      "btn.print": "Print",
      "btn.share": "Share / Copy",
      "btn.send": "Send",
      "btn.tips": "Tips",
      "btn.video": "Video",
      "btn.expandAll": "Expand",
      "btn.collapseAll": "Collapse",

      /* Cylinder 1: DAY */
      "day.status": "Daily rhythm: {pct}%",
      "day.streak": "{n} days",
      "day.hydration": "Hydration",
      "day.waterTitle": "Water & Tea",
      "day.waterCups": "{done} / {goal} cups",
      "day.supplementsKicker": "Support",
      "day.supplementsTitle": "Supplements",
      "day.habitsKicker": "Micro-habits",
      "day.habitsTitle": "Daily Rituals",
      "day.balanceTitle": "DAILY CHECK-IN (10 sec)",
      "day.weight": "Weight",
      "day.energy": "Energy",
      "day.pain": "Pain (back/neck)",

      /* Cylinder 2: FOOD / MARKET / RECIPES */
      "food.weeklyGoal": "WEEKLY GOAL",
      "food.slot.pojadok": "Breakfast",
      "food.slot.rucek": "Lunch",
      "food.slot.vecera": "Dinner",
      "food.all": "All",
      "food.servingOne": "1 serving",
      "food.servingsMany": "{n} servings",
      "food.byTaste": "to taste",

      "market.title": "MARKET",
      "market.buy": "Buy",
      "market.have": "Home",
      "market.haveAll": "Got all",
      "market.diet": "Diet",
      "market.searchPlaceholder": "Search item...",
      "market.shown": "Shown: {shown}/{total}",
      "market.emptySearch": "No item found.",
      "market.emptyBuy": "You have everything at home.",
      "market.addCustomQuick": "Add \"{name}\" to Buy",
      "market.shareTitle": "Send",
      "market.shareHeadingLabel": "Title",
      "market.shareDefaultHeading": "SHOPPING LIST:",
      "market.shareListLabel": "TO BUY ({n}):",
      "market.viberOver": "Over Viber limit — use Share or trim",
      "market.viberTrim": "Trim",
      "market.qtyPack": "Full pack",
      "market.budgetEst": "Est.: {sum} MKD",

      "recipes.title": "RECIPES",
      "recipes.tipsTitle": "Tips · Cooking",

      /* Cylinder 3: WORKOUTS */
      "workout.title": "WORKOUTS",
      "workout.activeMotion": "Active movement",
      "workout.slot.start": "Start",
      "workout.slot.trening": "Training",
      "workout.slot.relaks": "Relax",
      "workout.nega": "Care",
      "workout.myFocus": "MY FOCUS",
      "workout.viewList": "List",
      "workout.viewDesc": "Details",
      "workout.clear": "Clear",
      "workout.startBtn": "Start",
      "workout.pauseBtn": "Pause",
      "workout.tipsTitle": "Tips · Workouts",
      "workout.bridgeTitle": "Relax, breathing & sleep →",
      "workout.bridgeDesc": "4-7-8 breathing, physio care & sleep noise live in the Rest tab.",

      /* Cylinder 4: REST */
      "rest.sleepTitle": "Sleep Rhythm (8 h)",
      "rest.sleepKicker": "Auto-calculated from Wake",
      "rest.bedBy": "Bedtime by {time}",
      "rest.lastCoffee": "Last coffee",
      "rest.noScreen": "Screen-free",
      "rest.bedTarget": "Sleep by",
      "rest.sleepNoise": "Sleep Noise",
      "rest.stopNoise": "Stop Noise",
      "rest.breathingKicker": "Instant calm",
      "rest.breathingTitle": "4-7-8 Breathing",
      "rest.ready": "Ready",
      "rest.inhale": "Inhale",
      "rest.hold": "Hold",
      "rest.exhale": "Exhale",
      "rest.calm": "Calm",
      "rest.start": "Start",
      "rest.stop": "Stop",
      "rest.cycleOne": "1 cycle",
      "rest.cyclesMany": "{n} cycles",
      "rest.routinesTitle": "RELAX, MASSAGE & CARE",
      "rest.tipsTitle": "Tips · Rest & Sleep",

      /* Timer */
      "timer.prep": "Ready",
      "timer.rest": "Rest",
      "timer.done": "Done",
      "timer.readyDone": "Done",
      "timer.add": "Add",
      "timer.restart": "Restart",
      "timer.next": "Next step",

      /* Settings, Diets, Allergens, Language & PRO */
      "settings.title": "Settings",
      "settings.diet": "Diet",
      "settings.allergens": "Allergens",
      "settings.timeline": "16h Schedule",
      "settings.language": "Language",
      "settings.plan": "Plan / Editing",
      "settings.sound": "Sound",
      "settings.toast": "Notifications",
      "settings.backup": "Backup",
      "settings.backupChoose": "Choose",
      "settings.backupExport": "Export",
      "settings.backupImport": "Import",
      "settings.reset": "Reset",
      "settings.resetBtn": "Reset",

      "sound.loud": "Loud",
      "sound.normal": "Normal",
      "sound.off": "Muted",

      "toastMode.short": "Short",
      "toastMode.long": "Long",
      "toastMode.click": "Interactive",

      "diet.balansirana": "Balanced",
      "diet.slabeenje": "Weight Loss",
      "diet.mediteranska": "Mediterranean",
      "diet.posna": "Plant-Based",
      "diet.fitnes": "Fitness",

      "allergen.gluten": "Gluten-free",
      "allergen.lactose": "Lactose-free",
      "allergen.fish": "Fish-free",
      "allergen.eggs": "Egg-free",
      "allergen.nuts": "Nut-free",

      "preset.eu_16_8": "16:8 Standard",
      "preset.classic": "Classic (Office)",
      "preset.commuter": "Early Workout (Commuter)",

      "plan.free": "Free",
      "plan.pro": "PRO",
      "plan.vip": "VIP",
      "plan.coach": "Coach",
      "plan.unlockBtn": "Unlock PRO (beta test)",
      "plan.lockBtn": "Switch to Free (test)",

      /* Contact */
      "contact.title": "Contact",
      "contact.name": "Name",
      "contact.namePlaceholder": "Your name...",
      "contact.message": "Message",
      "contact.msgPlaceholder": "Question, suggestion or feedback...",

      /* Toasts */
      "toast.saved": "Saved",
      "toast.copied": "Copied",
      "toast.sent": "Message sent",
      "toast.enterMessage": "Enter a message",
      "toast.backupSaved": "Backup exported",
      "toast.backupLoaded": "Backup imported",
      "toast.backupInvalid": "Invalid backup file",
      "toast.resetDone": "App has been reset",
      "toast.buyAdded": "Added to Buy ({n})",
      "toast.buyRemoved": "Removed from Buy ({n})",
      "toast.buyCleared": "Shopping list is empty",
      "toast.buyRestored": "Shopping list restored",
      "toast.focusAdded": "Added to MY FOCUS ({n})",
      "toast.focusRemoved": "Removed from MY FOCUS ({n})",
      "toast.focusCleared": "MY FOCUS is empty",
      "toast.focusRestored": "MY FOCUS restored"
    },

    /* =====================================================================
       ПРЕВОД НА БАЗАТА ПО ID (МАРКЕТ, РЕПЕРИ, РЕЦЕПТИ, ВЕЖБИ, ДЕН)
       ===================================================================== */
    marketGroups: {
      zelencuk_ovosje: "PRODUCE & FRUIT",
      riba:            "FISH & SEAFOOD",
      meso:            "MEAT & DELI",
      mlecni_jajca:    "DAIRY & EGGS",
      pekara:          "BAKERY & PASTA",
      zitarki:         "GRAINS & LEGUMES",
      jatki:           "NUTS & SEEDS",
      masla_zacini:    "OILS & SPICES",
      sosovi_zimnica:  "SAUCES & PICKLES",
      gricki:          "SNACKS & SWEETS",
      pijalaci:        "DRINKS & COFFEE",
      neprehrambeno:   "HOME & PHARMACY"
    },

    market: {
      /* Produce & Fruit */
      krastavica: "Cucumber", domati: "Tomatoes", seri: "Cherry tomatoes", piperki: "Peppers",
      baburi: "Bell peppers", tikvicki: "Zucchini", patlidzan: "Eggplant", morkov: "Carrot",
      cveklo: "Beetroot", karfiol: "Cauliflower", brokula: "Broccoli", zelka: "Cabbage",
      marula: "Lettuce", kelj: "Kale", prokelj: "Brussels sprouts", spanak: "Spinach",
      rukola: "Arugula", grasok: "Peas", boranija: "Green beans", kromid: "Onion",
      luk: "Garlic", magdonos: "Parsley", nane: "Mint", pecurki: "Mushrooms",
      kompir: "Potato", batat: "Sweet potato", tikva: "Pumpkin", avokado: "Avocado",
      banani: "Bananas", kivi: "Kiwi", kalinka: "Pomegranate", jabolka: "Apples",
      limon: "Lemon", mandarini: "Tangerines", ananas: "Pineapple", lubenica: "Watermelon",
      bobinki: "Berries", aronija: "Aronia berries",
      /* Fish & Seafood */
      losos: "Salmon", skusa: "Mackerel", sardina: "Sardines", tuna: "Tuna", cipura: "Sea bream",
      pastrmka: "Trout", belvica: "Lake trout", krap: "Carp", som: "Catfish",
      kostres: "Perch", oslik: "Hake", girici: "Smelt fish",
      lignji: "Squid", oktopod: "Octopus", rakcinja: "Shrimp", skolki: "Mussels",
      /* Meat & Deli */
      pileski_stek: "Chicken breast", pileski_batak: "Chicken thighs", kokoska: "Whole chicken",
      telesko: "Lean beef", meso_krtina: "Lean pork", meso_meleno: "Minced meat",
      argeta: "Chicken pâté", sunka: "Ham", mortadela: "Mortadella", cajna: "Dry salami",
      kulen: "Spicy salami", kolbasi: "Sausages", virsli: "Hot dogs",
      /* Dairy & Eggs */
      jajca_kokoska: "Eggs", jajca_prepelica: "Quail eggs", jogurt_grcki: "Greek yogurt",
      urda: "Cottage cheese", kefir: "Kefir", kiselo_mleko: "Sour milk",
      jogurt_balans: "Probiotic yogurt", sirenje: "White cheese", mleko_svezo: "Fresh milk",
      jogurt_32: "Yogurt 3.2%", kaskaval: "Yellow cheese", puter: "Butter",
      pavlaka: "Sour cream", abc: "Cream cheese", zdenka: "Cheese wedges",
      mleko_coko: "Chocolate milk", puding: "Pudding",
      /* Bakery & Pasta */
      leb_tonus: "Whole-grain bread", leb_bel: "White bread", leb_tost: "Toast bread",
      kvasec: "Yeast", brasno_t400: "White flour", brasno_heljda: "Buckwheat flour",
      brasno_spelta: "Spelt flour", griz: "Semolina", makaroni: "Macaroni", spageti: "Spaghetti",
      /* Grains & Legumes */
      oriz: "White rice", oriz_integralen: "Brown rice", grav: "Beans", leka: "Lentils",
      naut: "Chickpeas", tofu: "Tofu", heljda: "Buckwheat", oves: "Oats",
      jacmen: "Barley", kinoa: "Quinoa", proso: "Millet", palenta: "Polenta",
      /* Nuts & Seeds */
      orevi: "Walnuts", bademi: "Almonds", lesnici: "Hazelnuts", semki: "Pumpkin seeds",
      susam: "Sesame", cija: "Chia seeds", leneno: "Flaxseed", taan: "Tahini",
      soncogled: "Sunflower seeds", kikiriki: "Peanuts",
      /* Oils & Spices */
      evoo: "Olive oil", gjumbir: "Ginger", sol_morska: "Sea salt", origano: "Oregano",
      ruzmarin: "Rosemary", c_piper: "Paprika", biber: "Black pepper", kurkuma: "Turmeric",
      cimet: "Cinnamon", kakao: "Cocoa", med: "Honey", vegeta: "Seasoning mix",
      zejtin: "Sunflower oil", ocet: "Vinegar", seker: "Sugar",
      /* Sauces & Pickles */
      tursija: "Pickled veggies", maslinki: "Olives", ajvar: "Ajvar", lutenica: "Lutenica",
      tomatelo: "Tomato sauce", kecap: "Ketchup", majonez: "Mayonnaise", tarama: "Fish roe spread",
      /* Snacks & Sweets */
      plasma: "Biscuits", oreo: "Oreo", smoki: "Peanut puffs", brusketi: "Bruschetta chips",
      cips: "Chips", pukanki: "Popcorn", cokolado: "Chocolate", bonboniera: "Pralines",
      nutella: "Nutella", dzem: "Jam", sladoled: "Ice cream",
      /* Drinks & Coffee */
      caj: "Tea", voda_gazirana: "Sparkling water", nescafe: "Instant coffee", ice_tea: "Iced tea",
      sok_kids: "Kids juice", sok_natural: "Natural juice", skopsko: "Beer",
      vino_belo: "White wine", vino_crno: "Red wine",
      /* Home & Pharmacy */
      salfeti: "Napkins", wc_papir: "Toilet paper", hartija: "Baking paper", folija: "Foil",
      kesi_sendvic: "Zip bags", kesi_gjubre: "Trash bags", tableti_dishwasher: "Dishwasher tabs",
      prasok: "Laundry detergent", omeknuvac: "Fabric softener", ajax: "Surface cleaner",
      domestos: "Disinfectant", maramici_baby: "Wet wipes", sampon_kids: "Kids shampoo",
      sampon_adults: "Shampoo", zabna_pasta: "Toothpaste", sirup: "Cough syrup",
      kafetin: "Pain relief", hansaplast: "Band-aids"
    },

    reper: {
      ovosje:   "FRUIT (FRESH)",
      zelencuk: "VEGGIES (FRESH)",
      riba:     "FISH (BAKED)",
      meso:     "LEAN MEAT",
      mlecni:   "DAIRY & YOGURT",
      jajca:    "EGGS (BOILED)",
      mesunki:  "LEGUMES & TOFU",
      zitarki:  "WHOLE GRAINS",
      jatki:    "NUTS & SEEDS",
      tecnosti: "FLUIDS (WATER)"
    },

    recipes: {
      /* Breakfast */
      "vareni-jajca":              { title: "Boiled Eggs & Fresh Salad" },
      "oves-heljda-banana":        { title: "Oats with Banana & Walnuts" },
      "omlet-spanak-pecurki":      { title: "Spinach & Mushroom Omelette" },
      "jacmen-jabolko-cimet":      { title: "Barley with Apple & Walnuts" },
      "noken-oves-kivi":           { title: "Overnight Oats with Kiwi" },
      "grcki-jogurt-bobinki":      { title: "Greek Yogurt, Oats & Berries" },
      "tonus-avokado-jajce":       { title: "Avocado & Egg Whole-Grain Toast" },
      "kajgana-urda-domat":        { title: "Eggs, Cottage Cheese & Salad" },
      "proso-jabolko-taan":        { title: "Millet with Banana & Tahini" },
      "tofu-kajgana-piperki":      { title: "Tofu Scramble with Spinach" },
      /* Lunch */
      "morsko-mesunki-parea":      { title: "Seafood & Steamed Broccoli" },
      "sardini-leka":              { title: "Sardines with Lentils & Tomato" },
      "grav-leka-parea":           { title: "Beans with Cauliflower & Kale" },
      "pecena-skusa-kinoa":        { title: "Baked Mackerel with Quinoa" },
      "leka-naut-brokula":         { title: "Lentils & Chickpeas in Tomato" },
      "pastrmka-losos-oriz":       { title: "Baked Trout or Salmon & Rice" },
      "pecen-oslik-kompir":        { title: "Baked Hake with Potatoes" },
      "corba-leka-grav":           { title: "Lentil & Carrot Stew" },
      "tava-pecurki-oriz":         { title: "Baked Mushrooms, Peppers & Rice" },
      "rakcinja-skolki-heljda":    { title: "Garlic Shrimp with Buckwheat" },
      "pileski-stek-oriz-brokula": { title: "Baked Chicken, Rice & Broccoli" },
      "pileski-stek-batat":        { title: "Chicken Breast & Sweet Potato" },
      "telesko-corba-zelencuk":    { title: "Lean Beef & Vegetable Stew" },
      "telesko-kinoa-spanak":      { title: "Beef Strips with Quinoa" },
      "pileski-batak-grasok":      { title: "Chicken Thighs with Peas" },
      "tofu-kinoa-zelencuk":       { title: "Baked Tofu, Quinoa & Broccoli" },
      /* Dinner */
      "salata-fermentirano":       { title: "Fresh Salad & Pickled Veggies" },
      "naut-grav-salata":          { title: "Hummus or Bean Salad" },
      "boranija-oriz-ovosje":      { title: "Green Beans, Salad & Fruit" },
      "krem-supa-brokula":         { title: "Pumpkin & Carrot Cream Soup" },
      "peceni-tikvicki-piperki":   { title: "Roasted Zucchini & Peppers" },
      "makedonska-salata-tuna":    { title: "Mediterranean Tuna Salad" },
      "urda-avokado-salata":       { title: "Cottage Cheese & Avocado Bowl" },
      "kefir-sirenje-salata":      { title: "Kefir, White Cheese & Greens" },
      "pileska-salata-rukola":     { title: "Chicken & Arugula Salad" },
      "tofu-avokado-salata":       { title: "Tofu, Avocado & Seeds Salad" }
    },

    exerciseGroups: {
      grb:    "BACK & NECK",
      telo:   "CORE & ABS",
      race:   "ARMS & CHEST",
      noze:   "LEGS & HIPS",
      kardio: "CARDIO",
      relaks: "RELAX & SLEEP"
    },

    workouts: {
      /* Start (Home) */
      "doma-krevet-pod":             { title: "Morning Floor Start" },
      "doma-zid-stol":               { title: "Wall & Chair (Upper Body)" },
      "doma-celo-telo-pod":          { title: "Full Body on Floor" },
      "doma-core-stomak":            { title: "Core & Abs on Floor" },
      "doma-mobilnost-kolkovi":      { title: "Hips & Knees Mobility" },
      "doma-mcgill-grb":             { title: "McGill Big 3 for Back" },
      "doma-ramena-drzenje":         { title: "Wall Shoulders & Posture" },
      "doma-stomak-nega":            { title: "Gentle Core for Back Care" },
      "doma-noze-bez-skok":          { title: "Low-Impact Home Legs" },
      /* Indoor / Gym */
      "bilding-goren-del":           { title: "Chest, Back & Shoulders" },
      "bilding-dolen-del":           { title: "Legs & Glutes" },
      "bilding-race-ramena":         { title: "Arms & Shoulders (Dumbbells)" },
      "bilding-grb-drzenje":         { title: "Back & Upright Posture" },
      "bilding-core-kabli":          { title: "Core, Grip & Dead Hang" },
      "bilding-celo-telo-krug":      { title: "Full-Body Dumbbell Circuit" },
      /* Outdoor / Cardio */
      "nadvor-brzo-pesacenje":       { title: "Brisk Walking" },
      "nadvor-trcanje-jogging":      { title: "Easy Jogging" },
      "nadvor-vozenje-tocak":        { title: "Cycling" },
      "nadvor-ugornica-skali":       { title: "Uphill & Stairs" },
      "nadvor-intervalno-odenje":    { title: "Interval Walking" },
      "nadvor-plivanje":             { title: "Steady Swimming" },
      /* Rest & Therapy */
      "fizikalna-veceren-son":       { title: "Evening Sleep Wind-Down" },
      "fizikalna-relaks-masaza":     { title: "Relax Massage & Breathing" },
      "fizikalna-ozon-uz-kinezi":    { title: "Back Recovery Therapy" },
      "fizikalna-vrat-ramena":       { title: "Neck & Shoulders Relief" },
      "fizikalna-dekompresija-rbet": { title: "Spine Decompression" },
      "fizikalna-stapala-balans":    { title: "Feet & Balance" },
      "fizikalna-dlan-podlaktica":   { title: "Wrists & Forearms (Desk)" },
      "fizikalna-zadna-loza-kolk":   { title: "Hips & Hamstrings Stretch" },
      "fizikalna-disenje-stomak":    { title: "Belly Breathing & Legs Up" }
    },

    supplements: {
      sup_d3:    { name: "Vitamin D3", when: "morning" },
      sup_omega: { name: "Omega-3",    when: "lunch" },
      sup_mg:    { name: "Magnesium",  when: "evening" }
    },

    habits: {
      hab_sun:    { name: "10 min morning sunlight",       when: "morning" },
      hab_steps:  { name: "8,000 steps",                   when: "day" },
      hab_screen: { name: "No screens 30 min before bed",  when: "evening" }
    }
  };

  if (global.DR_I18N && typeof global.DR_I18N.register === "function") {
    global.DR_I18N.register(PACK);
  } else {
    global.DR_LANG_QUEUE = global.DR_LANG_QUEUE || [];
    global.DR_LANG_QUEUE.push(PACK);
  }
})(window);
/* =========================================================================
   lang/mk.js — МАКЕДОНСКИ ПРЕВОД (ОСНОВЕН „ТИТЛ“ ФАЈЛ · Дневен ритам 2028)
   • Ова е мастер-шаблонот: за нов јазик (de, sr, hr, bg, fr, es, tr),
     копирај го овој фајл или lang/en.js, смени `code` и `name`, и вчитај го!
   • Базата во data/*.js е веќе на македонски, па овде стојат само UI клучевите
     и локализираните единици.
   ========================================================================= */
(function (global) {
  "use strict";

  var PACK = {
    code: "mk",
    name: "Macedonian",
    nativeName: "Македонски",
    dir: "ltr",

    units: {
      x: "x",
      k: "k",
      l: "l",
      P: "P"
    },

    qtyLabels: function (q, unit) {
      if (q === "P") return "Цел пакет";
      if (unit === "x") {
        if (q === "1") return "1 парче";
        return q + " парчиња";
      }
      if (unit === "k") {
        if (q === "1/4") return "250 грама";
        if (q === "1/2") return "500 грама";
        if (q === "1") return "1000 грама";
        if (q === "2") return "2000 грама";
        if (q === "3") return "3000 грама";
        return q + " килограми";
      }
      if (unit === "l") {
        if (q === "1/4") return "250 милилитри";
        if (q === "1/2") return "Пола литар";
        if (q === "1") return "1 литар";
        return q + " литри";
      }
      return q + unit;
    },

    days: [
      { abbr: "Пон", fullName: "Понеделник" },
      { abbr: "Вто", fullName: "Вторник" },
      { abbr: "Сре", fullName: "Среда" },
      { abbr: "Чет", fullName: "Четврток" },
      { abbr: "Пет", fullName: "Петок" },
      { abbr: "Саб", fullName: "Сабота" },
      { abbr: "Нед", fullName: "Недела" }
    ],

    ui: {
      /* Бренд и 4 цилиндри */
      "app.name": "Дневен ритам",
      "app.today": "Денес",
      "tab.day": "Ден",
      "tab.food": "Храна",
      "tab.workout": "Вежби",
      "tab.rest": "Одмор",

      /* Главен хедер и навигација */
      "btn.back": "Назад",
      "btn.wake": "Будење",
      "btn.settings": "Поставки",
      "btn.contact": "Контакт",
      "btn.market": "Маркет",
      "btn.recipes": "Рецепти",
      "btn.exercises": "Вежби",
      "btn.outdoor": "Надвор",
      "btn.indoor": "Внатре",
      "btn.close": "Затвори",
      "btn.save": "Зачувај",
      "btn.cancel": "Откажи",
      "btn.confirm": "Потврди",
      "btn.ok": "Добро",
      "btn.undo": "Врати",
      "btn.add": "Додај",
      "btn.new": "Ново",
      "btn.edit": "Уреди",
      "btn.swap": "Замени",
      "btn.delete": "Избриши",
      "btn.print": "Печати",
      "btn.share": "Сподели / Копирај",
      "btn.send": "Прати",
      "btn.tips": "Совети",
      "btn.video": "Видео",
      "btn.expandAll": "Отвори",
      "btn.collapseAll": "Собери",

      /* Цилиндар 1: ДЕН */
      "day.status": "Дневен ритам: {pct}%",
      "day.streak": "{n} дена",
      "day.hydration": "Хидратација",
      "day.waterTitle": "Вода и чај",
      "day.waterCups": "{done} / {goal} чаши",
      "day.supplementsKicker": "Поддршка",
      "day.supplementsTitle": "Суплементи",
      "day.habitsKicker": "Микро-навики",
      "day.habitsTitle": "Дневни ритуали",
      "day.balanceTitle": "ДНЕВЕН БИЛАНС (10 секунди)",
      "day.weight": "Тежина",
      "day.energy": "Енергија",
      "day.pain": "Болка (грб/врат)",

      /* Цилиндар 2: ХРАНА / МАРКЕТ / РЕЦЕПТИ */
      "food.weeklyGoal": "НЕДЕЛНА ЦЕЛ",
      "food.slot.pojadok": "Појадок",
      "food.slot.rucek": "Ручек",
      "food.slot.vecera": "Вечера",
      "food.all": "Сите",
      "food.servingOne": "1 порција",
      "food.servingsMany": "{n} порции",
      "food.byTaste": "по вкус",

      "market.title": "МАРКЕТ",
      "market.buy": "Купи",
      "market.have": "Има",
      "market.haveAll": "Имам сè",
      "market.diet": "Диета",
      "market.searchPlaceholder": "Барај артикл...",
      "market.shown": "Прикажани: {shown}/{total}",
      "market.emptySearch": "Нема пронајден артикл.",
      "market.emptyBuy": "Сè имаш дома.",
      "market.addCustomQuick": "Додај „{name}“ во Купи",
      "market.shareTitle": "Прати",
      "market.shareHeadingLabel": "Наслов",
      "market.shareDefaultHeading": "КУПИ:",
      "market.shareListLabel": "ЗА КУПУВАЊЕ ({n}):",
      "market.viberOver": "Над Viber лимит — користи Сподели или скрати",
      "market.viberTrim": "Скрати",
      "market.qtyPack": "Цел пакет",
      "market.budgetEst": "Проценка: {sum} ден.",

      "recipes.title": "РЕЦЕПТИ",
      "recipes.tipsTitle": "Совети · Готвење",

      /* Цилиндар 3: ВЕЖБИ */
      "workout.title": "ВЕЖБИ",
      "workout.activeMotion": "Активно движење",
      "workout.slot.start": "Старт",
      "workout.slot.trening": "Тренинг",
      "workout.slot.relaks": "Релакс",
      "workout.nega": "Нега",
      "workout.myFocus": "МОЈ ФОКУС",
      "workout.viewList": "Листа",
      "workout.viewDesc": "Опис",
      "workout.clear": "Исчисти",
      "workout.startBtn": "Почни",
      "workout.pauseBtn": "Пауза",
      "workout.tipsTitle": "Совети · Вежби",
      "workout.bridgeTitle": "Релакс, дишење и сон →",
      "workout.bridgeDesc": "4-7-8 дишење, терапии и звук за сон се во табот Одмор.",

      /* Цилиндар 4: ОДМОР */
      "rest.sleepTitle": "Ритамот на сонот (8 h)",
      "rest.sleepKicker": "Авто-пресметка од Будење",
      "rest.bedBy": "Легни до {time}",
      "rest.lastCoffee": "Последно кафе",
      "rest.noScreen": "Без екран",
      "rest.bedTarget": "Легни до",
      "rest.sleepNoise": "Звук за сон",
      "rest.stopNoise": "Исклучи шум",
      "rest.breathingKicker": "Инстант смирување",
      "rest.breathingTitle": "Дишење 4-7-8",
      "rest.ready": "Подготвен",
      "rest.inhale": "Вдиши",
      "rest.hold": "Задржи",
      "rest.exhale": "Издиши",
      "rest.calm": "Мир",
      "rest.start": "Започни",
      "rest.stop": "Стоп",
      "rest.cycleOne": "1 циклус",
      "rest.cyclesMany": "{n} циклуси",
      "rest.routinesTitle": "РЕЛАКС, МАСАЖА И ТЕРАПИЈА",
      "rest.tipsTitle": "Совети · Одмор и сон",

      /* Тајмер */
      "timer.prep": "Старт",
      "timer.rest": "Пауза",
      "timer.done": "Крај",
      "timer.readyDone": "Готово",
      "timer.add": "Додај",
      "timer.restart": "Одново",
      "timer.next": "Следна фаза",

      /* Поставки, Диети, Алергени, Јазик и PRO */
      "settings.title": "Поставки",
      "settings.diet": "Исхрана",
      "settings.allergens": "Алергени",
      "settings.timeline": "16h Распоред",
      "settings.language": "Јазик",
      "settings.plan": "План / Уредување",
      "settings.sound": "Звук",
      "settings.toast": "Известувања",
      "settings.backup": "Бекап",
      "settings.backupChoose": "Избери",
      "settings.backupExport": "Зачувај",
      "settings.backupImport": "Отвори",
      "settings.reset": "Ресетирање",
      "settings.resetBtn": "Ресетирај",

      "sound.loud": "Продорен",
      "sound.normal": "Нормален",
      "sound.off": "Исклучен",

      "toastMode.short": "Краткотрајни",
      "toastMode.long": "Долготрајни",
      "toastMode.click": "Интерактивни",

      "diet.balansirana": "Балансирана",
      "diet.slabeenje": "Слабеење",
      "diet.mediteranska": "Медитеранска",
      "diet.posna": "Посна",
      "diet.fitnes": "Фитнес",

      "allergen.gluten": "Без глутен",
      "allergen.lactose": "Без лактоза",
      "allergen.fish": "Без риба",
      "allergen.eggs": "Без јајца",
      "allergen.nuts": "Без јатки",

      "preset.eu_16_8": "16:8 Стандард",
      "preset.classic": "Класичен (Канцеларија)",
      "preset.commuter": "Ран тренинг (Долг пат)",

      "plan.free": "Бесплатна",
      "plan.pro": "PRO",
      "plan.vip": "VIP",
      "plan.coach": "Тренер",
      "plan.unlockBtn": "Отклучи PRO (бета тест)",
      "plan.lockBtn": "Врати на Бесплатна (тест)",

      /* Контакт */
      "contact.title": "Контакт",
      "contact.name": "Име",
      "contact.namePlaceholder": "Твоето име...",
      "contact.message": "Порака",
      "contact.msgPlaceholder": "Прашање, предлог или коментар...",

      /* Пораки (Toast) */
      "toast.saved": "Зачувано",
      "toast.copied": "Копирано",
      "toast.sent": "Пораката е испратена",
      "toast.enterMessage": "Внеси порака",
      "toast.backupSaved": "Бекапот е зачуван",
      "toast.backupLoaded": "Бекапот е вчитан",
      "toast.backupInvalid": "Невалиден бекап фајл",
      "toast.resetDone": "Програмот е ресетиран",
      "toast.buyAdded": "Додадено во Купи ({n})",
      "toast.buyRemoved": "Отстрането од Купи ({n})",
      "toast.buyCleared": "Списокот Купи е празен",
      "toast.buyRestored": "Списокот за купување е вратен",
      "toast.focusAdded": "Додадено во МОЈ ФОКУС ({n})",
      "toast.focusRemoved": "Отстрането од МОЈ ФОКУС ({n})",
      "toast.focusCleared": "МОЈ ФОКУС е празен",
      "toast.focusRestored": "МОЈ ФОКУС е вратен"
    }
  };

  if (global.DR_I18N && typeof global.DR_I18N.register === "function") {
    global.DR_I18N.register(PACK);
  } else {
    global.DR_LANG_QUEUE = global.DR_LANG_QUEUE || [];
    global.DR_LANG_QUEUE.push(PACK);
  }
})(window);
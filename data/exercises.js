/* =========================================================================
   data/exercises.js — БАЗА НА ВЕЖБИ И ОДМОР (Дневен ритам · 2028 / V4)
   • 6 фокус-групи · 74 уникатни вежби (100% зачувани V3 ID-а за Мој фокус)
   • 30 рутини чисто поделени на 2 цилиндри:
       - cylinder: "workout" → 21 активна рутина (9 Старт + 6 Внатре + 6 Надвор)
       - cylinder: "rest"    → 9 релакс и терапија рутини (за табот Одмор)
   • Секоја вежба има опрема (equip), ниво (level), физио-ознака (physio),
     совет (tip) и YouTube пребарување / директен линк (yt, ytAt, ytSearch)
   ========================================================================= */
(function (global) {
  "use strict";

  var DR_DATA = (global.DR_DATA = global.DR_DATA || {});

  /* Мета-податоци за слотовите и местата на изведување */
  var WORKOUT_CAT_META = {
    home:    { label: "Старт",   placeLabel: "Дома",   icon: "fa-house",        color: "ic-home",    cylinder: "workout" },
    outdoor: { label: "Тренинг", placeLabel: "Надвор", icon: "fa-mountain-sun", color: "ic-outdoor", cylinder: "workout" },
    gym:     { label: "Тренинг", placeLabel: "Внатре", icon: "fa-dumbbell",     color: "ic-gym",     cylinder: "workout" },
    physio:  { label: "Релакс",  placeLabel: "Нега",   icon: "fa-spa",          color: "ic-physio",  cylinder: "rest" }
  };

  /* =======================================================================
     1. КАТАЛОГ НА ВЕЖБИ (6 ФОКУС-ГРУПИ · 74 УНИКАТНИ ВЕЖБИ)
     Полиња по вежба:
       id        — уникатен клуч (поврзан со steps[].exId и Мој фокус)
       name      — назив на македонски
       sets      — стандарден број серии
       reps      — повторувања (празно = се мери на време)
       time      — времетраење на 1 серија ("HH:MM:SS")
       rest      — опционален специфичен одмор ("HH:MM:SS")
       restLabel — опционален назив за паузата (пр. "бавен чекор")
       physio    — true ако е безбедна за Нега / физио-превенција
       cylinder  — "workout" | "rest"
       level     — "easy" | "medium" | "hard"
       equip     — "none" | "mat" | "wall" | "chair" | "towel" | "ball" | "dumbbells" | "gym" | "outdoor" | "therapy"
       tip       — краток практичен совет (1 ред)
       yt / ytAt / ytSearch — видео референца
     ======================================================================= */
  var EXERCISE_GROUPS = [
    /* 1. ГРБ И ВРАТ (15) */
    {
      id: "grb",
      title: "ГРБ И ВРАТ",
      icon: "fa-child-reaching",
      color: "ic-purple",
      items: [
        { id: "most_kolkovi",           name: "Мост за колкови",          sets: 3, reps: "15", time: "00:00:45",                   physio: true, cylinder: "workout", level: "easy",   equip: "mat",     tip: "Свиткани колена, крени колкови нагоре",          yt: "", ytAt: "00:00:00", ytSearch: "glute bridge exercise proper form" },
        { id: "dijagonala_pod",         name: "Дијагонала на под",        sets: 3, reps: "10", time: "00:00:40",                   physio: true, cylinder: "workout", level: "easy",   equip: "mat",     tip: "Испружи спротивна рака и нога, мирен грб",       yt: "", ytAt: "00:00:00", ytSearch: "bird dog exercise proper form" },
        { id: "mcgill_podiganje",       name: "McGill подигање",          sets: 3, reps: "",   time: "00:00:10", rest: "00:00:15", physio: true, cylinder: "workout", level: "easy",   equip: "mat",     tip: "Дланки под долен грб, благо крени рамена",       yt: "", ytAt: "00:00:00", ytSearch: "McGill curl up exercise proper form" },
        { id: "lat_masina",             name: "Повлекување лат машина",   sets: 3, reps: "12", time: "00:00:45",                   physio: true, cylinder: "workout", level: "medium", equip: "gym",     tip: "Повлечи кон гради и спој ги лопатките",          yt: "", ytAt: "00:00:00", ytSearch: "lat pulldown proper form posture" },
        { id: "sedecko_veslanje",       name: "Седечко веслање",          sets: 3, reps: "12", time: "00:00:45",                   physio: true, cylinder: "workout", level: "medium", equip: "gym",     tip: "Прав грб, влечи лакти тесно покрај тело",        yt: "", ytAt: "00:00:00", ytSearch: "seated cable row proper form" },
        { id: "otvoranje_lopatki",      name: "Отворање лопатки со јаже", sets: 3, reps: "15", time: "00:00:45",                   physio: true, cylinder: "workout", level: "medium", equip: "gym",     tip: "Влечи кон лице со високо кренати лакти",         yt: "", ytAt: "00:00:00", ytSearch: "cable face pull proper form posture" },
        { id: "visenje_vratilo",        name: "Пасивно висење",           sets: 3, reps: "",   time: "00:00:20",                   physio: true, cylinder: "workout", level: "medium", equip: "gym",     tip: "Опушти рамена и виси мирно на вратило",          yt: "", ytAt: "00:00:00", ytSearch: "dead hang shoulder spine decompression form" },
        { id: "povlekuvanje_brada",     name: "Повлекување брада",        sets: 3, reps: "",   time: "00:00:30",                   physio: true, cylinder: "rest",    level: "easy",   equip: "none",    tip: "Повлечи брада рамно назад со кратка задршка",    yt: "", ytAt: "00:00:00", ytSearch: "chin tuck exercise neck posture physical therapy" },
        { id: "staticen_pritisok_vrat", name: "Статичен притисок врат",   sets: 4, reps: "",   time: "00:00:15",                   physio: true, cylinder: "rest",    level: "easy",   equip: "none",    tip: "Лесен отпор со дланка на чело и слепоочница",    yt: "", ytAt: "00:00:00", ytSearch: "isometric neck exercises physical therapy chin tuck" },
        { id: "macka_krava",            name: "Мачка и крава",            sets: 2, reps: "10", time: "00:01:00",                   physio: true, cylinder: "rest",    level: "easy",   equip: "mat",     tip: "Бавно свиткувај и исправај грб со дишење",       yt: "", ytAt: "00:00:00", ytSearch: "cat cow stretch spine mobility proper form" },
        { id: "kolena_gradi",           name: "Колена кон гради",         sets: 3, reps: "",   time: "00:00:30",                   physio: true, cylinder: "rest",    level: "easy",   equip: "mat",     tip: "На грб, нежно повлечи двете колена кон себе",    yt: "", ytAt: "00:00:00", ytSearch: "knees to chest stretch lower back decompression" },
        { id: "rotacija_kolena",        name: "Ротација колена",          sets: 2, reps: "",   time: "00:00:30",                   physio: true, cylinder: "rest",    level: "easy",   equip: "mat",     tip: "Спуштај свиткани колена лево па десно",          yt: "", ytAt: "00:00:00", ytSearch: "supine knee drop lower back rotation stretch" },
        { id: "uz_tretman",             name: "УЗ третман",               sets: 1, reps: "",   time: "00:08:00", rest: "00:00:05", physio: true, cylinder: "rest",    level: "easy",   equip: "therapy", tip: "Бавни кружни движења врз целната зона",          yt: "", ytAt: "00:00:00", ytSearch: "therapeutic ultrasound back physical therapy" },
        { id: "ozon_terapija",          name: "Озон терапија",            sets: 1, reps: "",   time: "00:10:00", rest: "00:00:05", physio: true, cylinder: "rest",    level: "easy",   equip: "therapy", tip: "Мирно лежење без напрегање на мускулот",         yt: "", ytAt: "00:00:00", ytSearch: "ozone therapy recovery relaxation" },
        { id: "kinezi_pod",             name: "Кинези вежби на под",      sets: 1, reps: "",   time: "00:07:00", rest: "00:00:05", physio: true, cylinder: "rest",    level: "easy",   equip: "mat",     tip: "Лесни движења за декомпресија и стабилност",     yt: "", ytAt: "00:00:00", ytSearch: "gentle lower back physical therapy floor exercises" }
      ]
    },

    /* 2. ТЕЛО И СТОМАК (10) */
    {
      id: "telo",
      title: "ТЕЛО И СТОМАК",
      icon: "fa-person",
      color: "ic-amber",
      items: [
        { id: "plank_lakti",            name: "Планк на лакти",           sets: 3, reps: "",   time: "00:00:30",                   physio: false, cylinder: "workout", level: "medium", equip: "mat",       tip: "Тело во права линија, стегнат стомак",          yt: "", ytAt: "00:00:00", ytSearch: "forearm plank proper form" },
        { id: "stranicen_plank",        name: "Страничен планк",          sets: 2, reps: "",   time: "00:00:20",                   physio: false, cylinder: "workout", level: "medium", equip: "mat",       tip: "На лакт, крени колкови на двете страни",        yt: "", ytAt: "00:00:00", ytSearch: "side plank exercise proper form" },
        { id: "stranicen_plank_kolena", name: "Страничен планк колена",   sets: 3, reps: "",   time: "00:00:15", rest: "00:00:15", physio: true,  cylinder: "workout", level: "easy",   equip: "mat",       tip: "Потпрен на лакт и колена, прав труп",           yt: "", ytAt: "00:00:00", ytSearch: "McGill modified side plank knees form" },
        { id: "velosiped_grb",          name: "Велосипед на грб",         sets: 3, reps: "15", time: "00:00:45",                   physio: false, cylinder: "workout", level: "medium", equip: "mat",       tip: "Бавно вртење нозе со залепен долен грб",        yt: "", ytAt: "00:00:00", ytSearch: "slow bicycle crunches proper form" },
        { id: "naizmenicni_noze",       name: "Наизменични нозе",         sets: 3, reps: "12", time: "00:00:45",                   physio: true,  cylinder: "workout", level: "easy",   equip: "mat",       tip: "Спуштај спротивна рака и нога, залепен грб",    yt: "", ytAt: "00:00:00", ytSearch: "dead bug exercise proper form" },
        { id: "pritisok_karlica",       name: "Навалување карлица",       sets: 3, reps: "12", time: "00:00:30",                   physio: true,  cylinder: "workout", level: "easy",   equip: "mat",       tip: "Нежно залепи долен грб кон под при издишување", yt: "", ytAt: "00:00:00", ytSearch: "supine pelvic tilt exercise lower back" },
        { id: "most_cekor",             name: "Мост со чекор",            sets: 3, reps: "",   time: "00:00:30",                   physio: true,  cylinder: "workout", level: "easy",   equip: "mat",       tip: "Колкови горе, кревај стапала наизменично",      yt: "", ytAt: "00:00:00", ytSearch: "glute bridge march exercise proper form" },
        { id: "otpor_sajla",            name: "Отпор на сајла",           sets: 3, reps: "",   time: "00:00:30",                   physio: true,  cylinder: "workout", level: "medium", equip: "gym",       tip: "Испружи рачка пред гради без ротација",         yt: "", ytAt: "00:00:00", ytSearch: "cable pallof press proper form" },
        { id: "odenje_bucici",          name: "Одење со бучици",          sets: 3, reps: "",   time: "00:00:45",                   physio: true,  cylinder: "workout", level: "medium", equip: "dumbbells", tip: "Исправен чекор, спуштени рамена, цврст стисок", yt: "", ytAt: "00:00:00", ytSearch: "dumbbell farmers carry proper form" },
        { id: "klek_potisok",           name: "Клек со потисок",          sets: 3, reps: "10", time: "00:00:45", rest: "00:01:30", physio: false, cylinder: "workout", level: "hard",   equip: "dumbbells", tip: "Клек со бучици па потисок над глава",           yt: "", ytAt: "00:00:00", ytSearch: "dumbbell squat to overhead press thruster form" }
      ]
    },

    /* 3. РАЦЕ И ГРАДИ (18) */
    {
      id: "race",
      title: "РАЦЕ И ГРАДИ",
      icon: "fa-hand-fist",
      color: "ic-orange",
      items: [
        { id: "sklekovi_zid",            name: "Склекови на ѕид",         sets: 3, reps: "15", time: "00:00:45",                   physio: false, cylinder: "workout", level: "easy",   equip: "wall",      tip: "Дланки во ширина на рамена, бавно спуштање",     yt: "", ytAt: "00:00:00", ytSearch: "wall push ups proper form" },
        { id: "sklekovi_pod",            name: "Склекови на под",         sets: 3, reps: "10", time: "00:00:40",                   physio: false, cylinder: "workout", level: "medium", equip: "mat",       tip: "Лакти под 45° кон тело, стегнат стомак",         yt: "", ytAt: "00:00:00", ytSearch: "push ups proper form beginner" },
        { id: "triceps_stol",            name: "Трицепс на стол",         sets: 3, reps: "10", time: "00:00:40",                   physio: false, cylinder: "workout", level: "medium", equip: "chair",     tip: "Спуштај колкови близу до стол, мирни рамена",    yt: "", ytAt: "00:00:00", ytSearch: "chair tricep dips proper form" },
        { id: "otvoranje_gradi_zid",     name: "Отворање гради на ѕид",   sets: 3, reps: "",   time: "00:00:30",                   physio: true,  cylinder: "workout", level: "easy",   equip: "wall",      tip: "Потпри дланки на ѕид и нежно отвори гради",      yt: "", ytAt: "00:00:00", ytSearch: "wall chest shoulder stretch proper form" },
        { id: "lizganje_zid",            name: "Лизгање раце по ѕид",     sets: 3, reps: "10", time: "00:00:45",                   physio: true,  cylinder: "workout", level: "easy",   equip: "wall",      tip: "Грб залепен на ѕид, лизгај раце горе и долу",    yt: "", ytAt: "00:00:00", ytSearch: "wall angels exercise posture proper form" },
        { id: "kruzenje_peskir",         name: "Кружење со пешкир",       sets: 2, reps: "10", time: "00:00:45",                   physio: true,  cylinder: "workout", level: "easy",   equip: "towel",     tip: "Широк фат, префрли прави раце над глава",        yt: "", ytAt: "00:00:00", ytSearch: "towel shoulder pass through mobility stretch" },
        { id: "ytw_lopatki",             name: "Y-T-W лопатки",           sets: 2, reps: "",   time: "00:00:30",                   physio: true,  cylinder: "workout", level: "easy",   equip: "none",      tip: "Благо наведнат, кревај раце и спојувај лопатки", yt: "", ytAt: "00:00:00", ytSearch: "YTW shoulder blades exercise proper form" },
        { id: "potisok_bucici",          name: "Потисок со бучици",       sets: 3, reps: "12", time: "00:00:45",                   physio: false, cylinder: "workout", level: "medium", equip: "dumbbells", tip: "Контролирано спуштање, лакти благо кон тело",    yt: "", ytAt: "00:00:00", ytSearch: "dumbbell chest press proper form" },
        { id: "ednoracno_veslanje",      name: "Еднорачно веслање",       sets: 3, reps: "12", time: "00:00:45",                   physio: false, cylinder: "workout", level: "medium", equip: "dumbbells", tip: "Влечи бучица кон колк со мирен прав грб",        yt: "", ytAt: "00:00:00", ytSearch: "single arm dumbbell row proper form" },
        { id: "veslanje_dve_bucici",     name: "Веслање со две бучици",   sets: 3, reps: "12", time: "00:00:45", rest: "00:01:30", physio: false, cylinder: "workout", level: "hard",   equip: "dumbbells", tip: "Претклон со прав грб, повлечи кон колкови",      yt: "", ytAt: "00:00:00", ytSearch: "bent over dumbbell row proper form" },
        { id: "stranicno_ramena",        name: "Странично подигање",      sets: 3, reps: "15", time: "00:00:45",                   physio: false, cylinder: "workout", level: "medium", equip: "dumbbells", tip: "Лесни бучици до рамена со кратка пауза горе",    yt: "", ytAt: "00:00:00", ytSearch: "dumbbell lateral raise proper form" },
        { id: "biceps_bucici",           name: "Бицепс со бучици",        sets: 3, reps: "12", time: "00:00:45",                   physio: false, cylinder: "workout", level: "medium", equip: "dumbbells", tip: "Без нишање на грбот, бавно спуштање",            yt: "", ytAt: "00:00:00", ytSearch: "dumbbell bicep curl proper form" },
        { id: "triceps_sajla",           name: "Трицепс потисок",         sets: 3, reps: "12", time: "00:00:45",                   physio: false, cylinder: "workout", level: "medium", equip: "gym",       tip: "Мирни лакти, целосно испружување надолу",        yt: "", ytAt: "00:00:00", ytSearch: "cable tricep pushdown overhead extension form" },
        { id: "ramen_potisok",           name: "Рамен потисок",           sets: 3, reps: "12", time: "00:00:45",                   physio: false, cylinder: "workout", level: "medium", equip: "dumbbells", tip: "Седејќи со прав грб, потисни над глава",         yt: "", ytAt: "00:00:00", ytSearch: "seated dumbbell shoulder press proper form" },
        { id: "krugovi_ramena",          name: "Кругови со рамена",       sets: 1, reps: "",   time: "00:03:00", rest: "00:00:05", physio: true,  cylinder: "rest",    level: "easy",   equip: "none",      tip: "Бавни широки кругови наназад и отвори гради",    yt: "", ytAt: "00:00:00", ytSearch: "shoulder rolls chest opening tension relief" },
        { id: "istegnuvanje_podlaktica", name: "Истегнување подлактица",  sets: 3, reps: "",   time: "00:00:30",                   physio: true,  cylinder: "rest",    level: "easy",   equip: "none",      tip: "Испружи рака и повлечи прсти горе па долу",      yt: "", ytAt: "00:00:00", ytSearch: "wrist flexor extensor forearm stretch computer" },
        { id: "krugovi_zglobovi",        name: "Кругови рачни зглобови",  sets: 2, reps: "",   time: "00:00:30",                   physio: true,  cylinder: "rest",    level: "easy",   equip: "none",      tip: "Спој дланки и врти бавно во двете насоки",       yt: "", ytAt: "00:00:00", ytSearch: "wrist mobility circles hand stretches typing" },
        { id: "otvoranje_prsti",         name: "Отворање шаки и прсти",   sets: 3, reps: "15", time: "00:00:30",                   physio: true,  cylinder: "rest",    level: "easy",   equip: "none",      tip: "Стисни лесна тупаница па широко рашири прсти",   yt: "", ytAt: "00:00:00", ytSearch: "finger tendon glides hand stretches relief" }
      ]
    },

    /* 4. НОЗЕ И КОЛКОВИ (15) */
    {
      id: "noze",
      title: "НОЗЕ И КОЛКОВИ",
      icon: "fa-shoe-prints",
      color: "ic-ocean",
      items: [
        { id: "kleknuvanja",          name: "Клекнувања",             sets: 3, reps: "15", time: "00:00:45", physio: false, cylinder: "workout", level: "easy",   equip: "none",      tip: "Прав грб, пети на под, раце напред",             yt: "", ytAt: "00:00:00", ytSearch: "bodyweight squat proper form" },
        { id: "klek_stol",            name: "Клек до стол",           sets: 3, reps: "15", time: "00:00:45", physio: false, cylinder: "workout", level: "easy",   equip: "chair",     tip: "Контролирано спуштање до допир и станување",     yt: "", ytAt: "00:00:00", ytSearch: "chair box squat exercise proper form" },
        { id: "dlabok_klek_potpora",  name: "Длабок клек со потпора", sets: 3, reps: "",   time: "00:00:30", physio: true,  cylinder: "workout", level: "easy",   equip: "chair",     tip: "Држи се за стол и спушти се удобно долу",        yt: "", ytAt: "00:00:00", ytSearch: "assisted deep squat mobility hold" },
        { id: "istegnuvanje_kolk",    name: "Истегнување колк",       sets: 2, reps: "",   time: "00:00:30", physio: true,  cylinder: "workout", level: "easy",   equip: "mat",       tip: "Клекни на колено и благо турни колк напред",     yt: "", ytAt: "00:00:00", ytSearch: "kneeling hip flexor stretch proper form" },
        { id: "krugovi_kolkovi",      name: "Кругови со колкови",     sets: 2, reps: "10", time: "00:00:45", physio: true,  cylinder: "workout", level: "easy",   equip: "none",      tip: "Стоејќи, прави бавни широки кругови",            yt: "", ytAt: "00:00:00", ytSearch: "standing hip circles mobility exercise" },
        { id: "iscekor_nanazad",      name: "Исчекор наназад",        sets: 3, reps: "10", time: "00:00:45", physio: false, cylinder: "workout", level: "medium", equip: "none",      tip: "Чекор наназад со потпора и стабилно колено",     yt: "", ytAt: "00:00:00", ytSearch: "assisted reverse lunge proper form" },
        { id: "podiganje_prsti",      name: "Подигање на прсти",      sets: 3, reps: "20", time: "00:00:45", physio: false, cylinder: "workout", level: "easy",   equip: "wall",      tip: "Високо на прсти со задршка горе и бавно долу",   yt: "", ytAt: "00:00:00", ytSearch: "standing calf raises wall proper form" },
        { id: "klek_so_teg",          name: "Клек со тег пред гради", sets: 3, reps: "12", time: "00:00:45", physio: false, cylinder: "workout", level: "medium", equip: "dumbbells", tip: "Тег близу гради, исправен грб и пети на под",    yt: "", ytAt: "00:00:00", ytSearch: "goblet squat dumbbell proper form" },
        { id: "zadna_loza_bucici",    name: "Задна ложа со бучици",   sets: 3, reps: "12", time: "00:00:45", physio: false, cylinder: "workout", level: "medium", equip: "dumbbells", tip: "Благо свиткани колена, прав грб, колкови назад", yt: "", ytAt: "00:00:00", ytSearch: "dumbbell romanian deadlift proper form" },
        { id: "zadna_loza_krevet",    name: "Задна ложа на кревет",   sets: 2, reps: "",   time: "00:00:30", physio: true,  cylinder: "workout", level: "easy",   equip: "chair",     tip: "Пета на кревет, благо наведнат напред",          yt: "", ytAt: "00:00:00", ytSearch: "standing elevated hamstring stretch proper form" },
        { id: "topce_stapalo",        name: "Топче под стапало",      sets: 2, reps: "",   time: "00:01:00", physio: true,  cylinder: "rest",    level: "easy",   equip: "ball",      tip: "Тркалај топче бавно под целото стапало",         yt: "", ytAt: "00:00:00", ytSearch: "tennis ball foot massage plantar fascia release" },
        { id: "balans_edna_noga",     name: "Баланс на една нога",    sets: 3, reps: "",   time: "00:00:30", physio: true,  cylinder: "rest",    level: "easy",   equip: "wall",      tip: "Стој мирно покрај ѕид со поглед напред",         yt: "", ytAt: "00:00:00", ytSearch: "single leg balance exercise ankle stability" },
        { id: "istegnuvanje_listovi", name: "Истегнување листови",    sets: 2, reps: "",   time: "00:00:30", physio: true,  cylinder: "rest",    level: "easy",   equip: "wall",      tip: "Раце на ѕид, задна пета цврсто на под",          yt: "", ytAt: "00:00:00", ytSearch: "wall calf stretch gastrocnemius soleus form" },
        { id: "cetvorka_kolk",        name: "Истегнување четворка",   sets: 2, reps: "",   time: "00:00:45", physio: true,  cylinder: "rest",    level: "easy",   equip: "mat",       tip: "Глужд врз колено, нежно повлечи бут кон себе",   yt: "", ytAt: "00:00:00", ytSearch: "figure 4 piriformis stretch sciatica relief" },
        { id: "zadna_loza_peskir",    name: "Задна ложа со пешкир",   sets: 2, reps: "",   time: "00:00:45", physio: true,  cylinder: "rest",    level: "easy",   equip: "towel",     tip: "Пешкир околу стапало, испружи нога нагоре",      yt: "", ytAt: "00:00:00", ytSearch: "supine towel hamstring stretch physical therapy" }
      ]
    },

    /* 5. КАРДИО (8) */
    {
      id: "kardio",
      title: "КАРДИО",
      icon: "fa-heart-pulse",
      color: "ic-sky",
      items: [
        { id: "zagrevanje_zglobovi", name: "Загревање зглобови",  sets: 1, reps: "", time: "00:03:00",                                           physio: true,  cylinder: "workout", level: "easy",   equip: "outdoor", tip: "Раздвижи стапала, колена и колкови пред старт", yt: "", ytAt: "00:00:00", ytSearch: "walking warmup ankle hip mobility 3 minutes" },
        { id: "brzo_pesacenje",      name: "Брзо пешачење",       sets: 1, reps: "", time: "00:35:00",                                           physio: true,  cylinder: "workout", level: "easy",   equip: "outdoor", tip: "Активен замав со раце, темпо без задишување",   yt: "", ytAt: "00:00:00", ytSearch: "brisk walking posture technique arm swing" },
        { id: "lesno_trcanje",       name: "Лесно трчање",        sets: 1, reps: "", time: "00:22:00",                                           physio: false, cylinder: "workout", level: "medium", equip: "outdoor", tip: "Мирно рамномерно темпо и лесно дишење",         yt: "", ytAt: "00:00:00", ytSearch: "how to breathe while running easy jogging form" },
        { id: "vozenje_velosiped",   name: "Возење велосипед",    sets: 1, reps: "", time: "00:35:00",                                           physio: true,  cylinder: "workout", level: "medium", equip: "outdoor", tip: "Умерен пренос со стабилно темпо (80 rpm)",      yt: "", ytAt: "00:00:00", ytSearch: "cycling cadence 80 rpm proper posture knees" },
        { id: "ugornica_skali",      name: "Угорница и скали",    sets: 1, reps: "", time: "00:35:00",                                           physio: false, cylinder: "workout", level: "hard",   equip: "outdoor", tip: "Кратки сигурни чекори нагоре без задишување",   yt: "", ytAt: "00:00:00", ytSearch: "uphill hiking stair climbing technique knees" },
        { id: "intervalno_odenje",   name: "Интервално одење",    sets: 5, reps: "", time: "00:03:00", rest: "00:02:00", restLabel: "бавен чекор", physio: true,  cylinder: "workout", level: "medium", equip: "outdoor", tip: "Наизменично многу брз па бавен опуштен чекор",  yt: "", ytAt: "00:00:00", ytSearch: "japanese interval walking 3 minutes fast 2 minutes slow" },
        { id: "plivanje_mirno",      name: "Пливање мирно темпо", sets: 1, reps: "", time: "00:30:00",                                           physio: true,  cylinder: "workout", level: "medium", equip: "outdoor", tip: "Долг мирен замав, грбно или краул",             yt: "", ytAt: "00:00:00", ytSearch: "freestyle swimming smooth breathing technique" },
        { id: "ladenje_smiruvanje",  name: "Ладење и смирување",  sets: 1, reps: "", time: "00:04:00",                                           physio: true,  cylinder: "workout", level: "easy",   equip: "outdoor", tip: "Постепено успори темпо и диши мирно на нос",    yt: "", ytAt: "00:00:00", ytSearch: "post run stretching calves hamstrings 4 minutes" }
      ]
    },

    /* 6. РЕЛАКС И СОН (8) */
    {
      id: "relaks",
      title: "РЕЛАКС И СОН",
      icon: "fa-spa",
      color: "ic-green",
      items: [
        { id: "relaks_masaza",           name: "Релакс масажа",          sets: 1, reps: "", time: "00:20:00", rest: "00:00:05", physio: true, cylinder: "rest", level: "easy", equip: "none", tip: "Опушти грб, рамена и врат со лесен притисок",   yt: "", ytAt: "00:00:00", ytSearch: "self massage neck shoulders upper back relief" },
        { id: "stomacno_disenje",        name: "Стомачно дишење",        sets: 1, reps: "", time: "00:03:00", rest: "00:00:05", physio: true, cylinder: "rest", level: "easy", equip: "mat",  tip: "Вдиши на нос во стомак, долго тивко издишување", yt: "", ytAt: "00:00:00", ytSearch: "deep belly breathing relaxation 3 minutes" },
        { id: "istegnuvanje_noze_vecer", name: "Лесно истегнување нозе", sets: 1, reps: "", time: "00:07:00", rest: "00:00:05", physio: true, cylinder: "rest", level: "easy", equip: "mat",  tip: "Нежно истегни листови, задна ложа и колкови",   yt: "", ytAt: "00:00:00", ytSearch: "gentle evening leg stretching routine 7 minutes" },
        { id: "disenje_478",             name: "Дишење 4-7-8",           sets: 1, reps: "", time: "00:03:00", rest: "00:00:05", physio: true, cylinder: "rest", level: "easy", equip: "none", tip: "Вдиши 4, задржи 7 и тивко издиши 8 на уста",    yt: "", ytAt: "00:00:00", ytSearch: "4-7-8 breathing exercise for sleep guided" },
        { id: "progresivno_opustanje",   name: "Опуштање мускули",       sets: 1, reps: "", time: "00:05:00", rest: "00:00:05", physio: true, cylinder: "rest", level: "easy", equip: "mat",  tip: "Стегни стапала, нозе и рамена па опушти",       yt: "", ytAt: "00:00:00", ytSearch: "progressive muscle relaxation for sleep 5 minutes" },
        { id: "smiruvanje_son",          name: "Смирување за сон",       sets: 1, reps: "", time: "00:02:00", rest: "00:00:05", physio: true, cylinder: "rest", level: "easy", equip: "none", tip: "Затвори очи, опушти вилица и диши на нос",      yt: "", ytAt: "00:00:00", ytSearch: "quiet nasal breathing sleep relaxation" },
        { id: "poza_dete",               name: "Поза дете",              sets: 1, reps: "", time: "00:02:00", rest: "00:00:05", physio: true, cylinder: "rest", level: "easy", equip: "mat",  tip: "Раце напред, длабоко дишење во долниот грб",    yt: "", ytAt: "00:00:00", ytSearch: "childs pose 90 90 hip stretch lower back" },
        { id: "noze_na_zid",             name: "Подигнати нозе на ѕид",  sets: 1, reps: "", time: "00:04:00", rest: "00:00:05", physio: true, cylinder: "rest", level: "easy", equip: "wall", tip: "Опушти нозе потпрени на ѕид за циркулација",    yt: "", ytAt: "00:00:00", ytSearch: "legs up the wall pose viparita karani benefits" }
      ]
    }
  ];

  /* =======================================================================
     2. РУТИНИ (30 УНИКАТНИ РУТИНИ: 21 ЦИЛИНДАР "workout" + 9 ЦИЛИНДАР "rest")
     • Чекорите (steps) се поврзани преку exId → core/helpers.js автоматски ги
       дополнува со name, tip, ytSearch и physio од EXERCISE_GROUPS
     ======================================================================= */
  var WORKOUTS = [
    /* ---------- 1. СТАРТ — ДОМА БЕЗ РЕКВИЗИТИ (9 · cylinder: "workout") ---------- */
    {
      id: "doma-krevet-pod",
      title: "Утрински старт на под",
      cylinder: "workout", slot: "start", place: "home", physio: true, focus: "rbet", level: "easy", time: "00:15:00",
      shortDesc: "Мост за колкови, дијагонала на под, задна ложа",
      steps: [
        { exId: "most_kolkovi",      sets: 3, reps: "15", time: "00:00:45" },
        { exId: "dijagonala_pod",    sets: 3, reps: "10", time: "00:00:40" },
        { exId: "zadna_loza_krevet", sets: 2,             time: "00:00:30" }
      ]
    },
    {
      id: "doma-zid-stol",
      title: "Ѕид и стол (раце и гради)",
      cylinder: "workout", slot: "start", place: "home", physio: false, focus: "goren_del", level: "easy", time: "00:20:00",
      shortDesc: "Склекови на ѕид, трицепс на стол, отворање гради",
      steps: [
        { exId: "sklekovi_zid",        sets: 3, reps: "15", time: "00:00:45" },
        { exId: "triceps_stol",        sets: 3, reps: "10", time: "00:00:40" },
        { exId: "otvoranje_gradi_zid", sets: 3,             time: "00:00:30" }
      ]
    },
    {
      id: "doma-celo-telo-pod",
      title: "Цело тело на под",
      cylinder: "workout", slot: "start", place: "home", physio: false, focus: "celo_telo", level: "medium", time: "00:20:00",
      shortDesc: "Клекнувања, склекови на под, наизменични нозе",
      steps: [
        { exId: "kleknuvanja",      sets: 3, reps: "15", time: "00:00:45" },
        { exId: "sklekovi_pod",     sets: 3, reps: "10", time: "00:00:40" },
        { exId: "naizmenicni_noze", sets: 3, reps: "12", time: "00:00:45" }
      ]
    },
    {
      id: "doma-core-stomak",
      title: "Стомачни на под",
      cylinder: "workout", slot: "start", place: "home", physio: false, focus: "stomak", level: "medium", time: "00:15:00",
      shortDesc: "Планк на лакти, страничен планк, велосипед на грб",
      steps: [
        { exId: "plank_lakti",     sets: 3,             time: "00:00:30" },
        { exId: "stranicen_plank", sets: 2,             time: "00:00:20" },
        { exId: "velosiped_grb",   sets: 3, reps: "15", time: "00:00:45" }
      ]
    },
    {
      id: "doma-mobilnost-kolkovi",
      title: "Колкови и колена",
      cylinder: "workout", slot: "start", place: "home", physio: true, focus: "kolkovi", level: "easy", time: "00:10:00",
      shortDesc: "Длабок клек со потпора, истегнување колк, кругови",
      steps: [
        { exId: "dlabok_klek_potpora", sets: 3,             time: "00:00:30" },
        { exId: "istegnuvanje_kolk",   sets: 2,             time: "00:00:30" },
        { exId: "krugovi_kolkovi",     sets: 2, reps: "10", time: "00:00:45" }
      ]
    },
    {
      id: "doma-mcgill-grb",
      title: "McGill тројка за грб",
      cylinder: "workout", slot: "start", place: "home", physio: true, focus: "rbet", level: "easy", time: "00:15:00",
      shortDesc: "McGill подигање, страничен планк на колена, дијагонала",
      steps: [
        { exId: "mcgill_podiganje",       sets: 3,           time: "00:00:10", rest: "00:00:15" },
        { exId: "stranicen_plank_kolena", sets: 3,           time: "00:00:15", rest: "00:00:15" },
        { exId: "dijagonala_pod",         sets: 3, reps: "", time: "00:00:10", rest: "00:00:15", tip: "Задржи испружена дијагонала со мирен грб" }
      ]
    },
    {
      id: "doma-ramena-drzenje",
      title: "Рамена и лопатки на ѕид",
      cylinder: "workout", slot: "start", place: "home", physio: true, focus: "goren_del", level: "easy", time: "00:12:00",
      shortDesc: "Лизгање раце по ѕид, пешкир за рамена, Y-T-W",
      steps: [
        { exId: "lizganje_zid",    sets: 3, reps: "10", time: "00:00:45" },
        { exId: "kruzenje_peskir", sets: 2, reps: "10", time: "00:00:45" },
        { exId: "ytw_lopatki",     sets: 2,             time: "00:00:30" }
      ]
    },
    {
      id: "doma-stomak-nega",
      title: "Нежен стомак за грб",
      cylinder: "workout", slot: "start", place: "home", physio: true, focus: "stomak", level: "easy", time: "00:12:00",
      shortDesc: "Навалување карлица, бавни наизменични нозе, мост со чекор",
      steps: [
        { exId: "pritisok_karlica", sets: 3, reps: "12", time: "00:00:30" },
        { exId: "naizmenicni_noze", sets: 3, reps: "10", time: "00:00:45", tip: "Бавна смена без одлепување на долниот грб" },
        { exId: "most_cekor",       sets: 3,             time: "00:00:30" }
      ]
    },
    {
      id: "doma-noze-bez-skok",
      title: "Нозе дома без скокање",
      cylinder: "workout", slot: "start", place: "home", physio: false, focus: "noze", level: "easy", time: "00:15:00",
      shortDesc: "Станување од стол, исчекор наназад, подигање на прсти",
      steps: [
        { exId: "klek_stol",       sets: 3, reps: "15", time: "00:00:45" },
        { exId: "iscekor_nanazad", sets: 3, reps: "10", time: "00:00:45" },
        { exId: "podiganje_prsti", sets: 3, reps: "20", time: "00:00:45" }
      ]
    },

    /* ---------- 2. ТРЕНИНГ — ВНАТРЕ / БУЧИЦИ (6 · cylinder: "workout") ---------- */
    {
      id: "bilding-goren-del",
      title: "Гради, грб и рамена",
      cylinder: "workout", slot: "trening", place: "gym", physio: false, focus: "goren_del", level: "medium", time: "00:30:00",
      shortDesc: "Потисок со бучици, веслање, странично подигање",
      steps: [
        { exId: "potisok_bucici",     sets: 3, reps: "12", time: "00:00:45" },
        { exId: "ednoracno_veslanje", sets: 3, reps: "12", time: "00:00:45" },
        { exId: "stranicno_ramena",   sets: 3, reps: "15", time: "00:00:45" }
      ]
    },
    {
      id: "bilding-dolen-del",
      title: "Нозе и задник",
      cylinder: "workout", slot: "trening", place: "gym", physio: false, focus: "noze", level: "medium", time: "00:30:00",
      shortDesc: "Клек со тег, задна ложа со тег, листови на прсти",
      steps: [
        { exId: "klek_so_teg",       sets: 3, reps: "12", time: "00:00:45" },
        { exId: "zadna_loza_bucici", sets: 3, reps: "12", time: "00:00:45" },
        { exId: "podiganje_prsti",   sets: 3, reps: "15", time: "00:00:45", tip: "Со бучици во раце, кратка задршка горе" }
      ]
    },
    {
      id: "bilding-race-ramena",
      title: "Раце и рамена со бучици",
      cylinder: "workout", slot: "trening", place: "gym", physio: false, focus: "goren_del", level: "medium", time: "00:25:00",
      shortDesc: "Бицепс свиткување, трицепс потисок, рамен потисок",
      steps: [
        { exId: "biceps_bucici", sets: 3, reps: "12", time: "00:00:45" },
        { exId: "triceps_sajla", sets: 3, reps: "12", time: "00:00:45" },
        { exId: "ramen_potisok", sets: 3, reps: "12", time: "00:00:45" }
      ]
    },
    {
      id: "bilding-grb-drzenje",
      title: "Грб и исправено држење",
      cylinder: "workout", slot: "trening", place: "gym", physio: true, focus: "rbet", level: "medium", time: "00:25:00",
      shortDesc: "Лат машина, хоризонтално веслање, отворање лопатки",
      steps: [
        { exId: "lat_masina",        sets: 3, reps: "12", time: "00:00:45" },
        { exId: "sedecko_veslanje",  sets: 3, reps: "12", time: "00:00:45" },
        { exId: "otvoranje_lopatki", sets: 3, reps: "15", time: "00:00:45" }
      ]
    },
    {
      id: "bilding-core-kabli",
      title: "Труп, стисок и висење",
      cylinder: "workout", slot: "trening", place: "gym", physio: true, focus: "stomak", level: "medium", time: "00:25:00",
      shortDesc: "Отпор на сајла, одење со бучици, пасивно висење",
      steps: [
        { exId: "otpor_sajla",     sets: 3, time: "00:00:30" },
        { exId: "odenje_bucici",   sets: 3, time: "00:00:45" },
        { exId: "visenje_vratilo", sets: 3, time: "00:00:20" }
      ]
    },
    {
      id: "bilding-celo-telo-krug",
      title: "Кружен тренинг (бучици)",
      cylinder: "workout", slot: "trening", place: "gym", physio: false, focus: "celo_telo", level: "hard", time: "00:30:00",
      shortDesc: "Клек со потисок, веслање со бучици, планк на под",
      steps: [
        { exId: "klek_potisok",        sets: 3, reps: "10", time: "00:00:45", rest: "00:01:30" },
        { exId: "veslanje_dve_bucici", sets: 3, reps: "12", time: "00:00:45", rest: "00:01:30" },
        { exId: "plank_lakti",         sets: 3,             time: "00:00:30", rest: "00:01:30" }
      ]
    },

    /* ---------- 3. ТРЕНИНГ — НАДВОР / КАРДИО (6 · cylinder: "workout") ---------- */
    {
      id: "nadvor-brzo-pesacenje",
      title: "Брзо пешачење",
      cylinder: "workout", slot: "trening", place: "outdoor", physio: true, focus: "kardio", level: "easy", time: "00:40:00",
      shortDesc: "Загревање, брзо пешачење со активни раце, смирување",
      steps: [
        { exId: "zagrevanje_zglobovi", sets: 1, time: "00:03:00" },
        { exId: "brzo_pesacenje",      sets: 1, time: "00:35:00" },
        { exId: "ladenje_smiruvanje",  sets: 1, time: "00:02:00", tip: "Успори чекор и диши тивко на нос" }
      ]
    },
    {
      id: "nadvor-trcanje-jogging",
      title: "Лесно трчање",
      cylinder: "workout", slot: "trening", place: "outdoor", physio: false, focus: "kardio", level: "medium", time: "00:30:00",
      shortDesc: "Загревање, лесно рамномерно трчање, ладење и листови",
      steps: [
        { exId: "zagrevanje_zglobovi", sets: 1, time: "00:04:00", tip: "Брзо одење и лесно загревање зглобови" },
        { exId: "lesno_trcanje",       sets: 1, time: "00:22:00" },
        { exId: "ladenje_smiruvanje",  sets: 1, time: "00:04:00", tip: "Одење и лесно истегнување листови" }
      ]
    },
    {
      id: "nadvor-vozenje-tocak",
      title: "Возење велосипед",
      cylinder: "workout", slot: "trening", place: "outdoor", physio: true, focus: "kardio", level: "medium", time: "00:45:00",
      shortDesc: "Лесен пренос, стабилно умерено темпо, ладење",
      steps: [
        { exId: "zagrevanje_zglobovi", sets: 1, time: "00:05:00", tip: "Лесно вртење во низок пренос" },
        { exId: "vozenje_velosiped",   sets: 1, time: "00:35:00" },
        { exId: "ladenje_smiruvanje",  sets: 1, time: "00:05:00", tip: "Најлесен пренос за постепено ладење" }
      ]
    },
    {
      id: "nadvor-ugornica-skali",
      title: "Угорница и скали",
      cylinder: "workout", slot: "trening", place: "outdoor", physio: false, focus: "kardio", level: "hard", time: "00:45:00",
      shortDesc: "Загревање на рамно, кратки чекори нагоре, лесно спуштање",
      steps: [
        { exId: "zagrevanje_zglobovi", sets: 1, time: "00:05:00", tip: "Одење на рамно пред угорницата" },
        { exId: "ugornica_skali",      sets: 1, time: "00:35:00" },
        { exId: "ladenje_smiruvanje",  sets: 1, time: "00:05:00", tip: "Внимателно спуштање и листови" }
      ]
    },
    {
      id: "nadvor-intervalno-odenje",
      title: "Интервално одење",
      cylinder: "workout", slot: "trening", place: "outdoor", physio: true, focus: "kardio", level: "medium", time: "00:30:00",
      shortDesc: "Загревање, 5 круга брз и бавен чекор, ладење",
      steps: [
        { exId: "zagrevanje_zglobovi", sets: 1, time: "00:03:00", tip: "Нормално одење пред прв интервал" },
        { exId: "intervalno_odenje",   sets: 5, time: "00:03:00", rest: "00:02:00", restLabel: "бавен чекор" },
        { exId: "ladenje_smiruvanje",  sets: 1, time: "00:02:00", tip: "Опуштено одење и смирување пулс" }
      ]
    },
    {
      id: "nadvor-plivanje",
      title: "Пливање (мирно темпо)",
      cylinder: "workout", slot: "trening", place: "outdoor", physio: true, focus: "kardio", level: "medium", time: "00:40:00",
      shortDesc: "Лесно грбно загревање, главно пливање, лесно лебдење",
      steps: [
        { exId: "zagrevanje_zglobovi", sets: 1, time: "00:05:00", tip: "Лесни должини грбно за опуштање" },
        { exId: "plivanje_mirno",      sets: 1, time: "00:30:00" },
        { exId: "ladenje_smiruvanje",  sets: 1, time: "00:05:00", tip: "Споро грбно и лесно лебдење" }
      ]
    },

    /* ---------- 4. ОДМОР, РЕЛАКС И ТЕРАПИЈА (9 · cylinder: "rest") ---------- */
    {
      id: "fizikalna-veceren-son",
      title: "Вечерно опуштање за сон",
      cylinder: "rest", slot: "relaks", place: "home", physio: true, physioCore: true, focus: "relaks", level: "easy", time: "00:10:00",
      shortDesc: "Дишење 4-7-8, опуштање мускули, тивко дишење на нос",
      steps: [
        { exId: "disenje_478",           sets: 1, time: "00:03:00", rest: "00:00:05" },
        { exId: "progresivno_opustanje", sets: 1, time: "00:05:00", rest: "00:00:05" },
        { exId: "smiruvanje_son",        sets: 1, time: "00:02:00", rest: "00:00:05" }
      ]
    },
    {
      id: "fizikalna-relaks-masaza",
      title: "Релакс масажа и дишење",
      cylinder: "rest", slot: "relaks", place: "home", physio: true, physioCore: true, focus: "relaks", level: "easy", time: "00:30:00",
      shortDesc: "Масажа на грб и врат, стомачно дишење, истегнување нозе",
      steps: [
        { exId: "relaks_masaza",           sets: 1, time: "00:20:00", rest: "00:00:05" },
        { exId: "stomacno_disenje",        sets: 1, time: "00:03:00", rest: "00:00:05" },
        { exId: "istegnuvanje_noze_vecer", sets: 1, time: "00:07:00", rest: "00:00:05" }
      ]
    },
    {
      id: "fizikalna-ozon-uz-kinezi",
      title: "Терапија за грб",
      cylinder: "rest", slot: "relaks", place: "home", physio: true, physioCore: true, focus: "rbet", level: "easy", time: "00:25:00",
      shortDesc: "УЗ третман, озон терапија, лесни кинези вежби на под",
      steps: [
        { exId: "uz_tretman",    sets: 1, time: "00:08:00", rest: "00:00:05" },
        { exId: "ozon_terapija", sets: 1, time: "00:10:00", rest: "00:00:05" },
        { exId: "kinezi_pod",    sets: 1, time: "00:07:00", rest: "00:00:05" }
      ]
    },
    {
      id: "fizikalna-vrat-ramena",
      title: "Врат и рамена",
      cylinder: "rest", slot: "relaks", place: "home", physio: true, physioCore: true, focus: "vrat", level: "easy", time: "00:15:00",
      shortDesc: "Повлекување брада, статичен притисок, кругови со рамена",
      steps: [
        { exId: "povlekuvanje_brada",     sets: 3, time: "00:00:30" },
        { exId: "staticen_pritisok_vrat", sets: 4, time: "00:00:15" },
        { exId: "krugovi_ramena",         sets: 1, time: "00:03:00", rest: "00:00:05" }
      ]
    },
    {
      id: "fizikalna-dekompresija-rbet",
      title: "Декомпресија на грб",
      cylinder: "rest", slot: "relaks", place: "home", physio: true, physioCore: true, focus: "rbet", level: "easy", time: "00:12:00",
      shortDesc: "Мачка и крава, колена кон гради, ротација на колкови",
      steps: [
        { exId: "macka_krava",     sets: 2, reps: "10", time: "00:01:00" },
        { exId: "kolena_gradi",    sets: 3,             time: "00:00:30" },
        { exId: "rotacija_kolena", sets: 2,             time: "00:00:30" }
      ]
    },
    {
      id: "fizikalna-stapala-balans",
      title: "Стапала и баланс",
      cylinder: "rest", slot: "relaks", place: "home", physio: true, physioCore: true, focus: "noze", level: "easy", time: "00:12:00",
      shortDesc: "Топче под стапало, баланс на една нога, листови на ѕид",
      steps: [
        { exId: "topce_stapalo",        sets: 2, time: "00:01:00" },
        { exId: "balans_edna_noga",     sets: 3, time: "00:00:30" },
        { exId: "istegnuvanje_listovi", sets: 2, time: "00:00:30" }
      ]
    },
    {
      id: "fizikalna-dlan-podlaktica",
      title: "Дланки и зглобови",
      cylinder: "rest", slot: "relaks", place: "home", physio: true, physioCore: true, focus: "goren_del", level: "easy", time: "00:10:00",
      shortDesc: "Истегнување подлактица, кругови зглобови, ширење прсти",
      steps: [
        { exId: "istegnuvanje_podlaktica", sets: 3,             time: "00:00:30" },
        { exId: "krugovi_zglobovi",        sets: 2,             time: "00:00:30" },
        { exId: "otvoranje_prsti",         sets: 3, reps: "15", time: "00:00:30" }
      ]
    },
    {
      id: "fizikalna-zadna-loza-kolk",
      title: "Колкови и задна ложа",
      cylinder: "rest", slot: "relaks", place: "home", physio: true, physioCore: true, focus: "kolkovi", level: "easy", time: "00:15:00",
      shortDesc: "Истегнување четворка, задна ложа со пешкир, поза дете",
      steps: [
        { exId: "cetvorka_kolk",     sets: 2, time: "00:00:45" },
        { exId: "zadna_loza_peskir", sets: 2, time: "00:00:45" },
        { exId: "poza_dete",         sets: 1, time: "00:02:00", rest: "00:00:05" }
      ]
    },
    {
      id: "fizikalna-disenje-stomak",
      title: "Стомачно дишење и ѕид",
      cylinder: "rest", slot: "relaks", place: "home", physio: true, physioCore: true, focus: "stomak", level: "easy", time: "00:10:00",
      shortDesc: "Стомачно дишење, нозе на ѕид, нежна ротација на труп",
      steps: [
        { exId: "stomacno_disenje", sets: 1, time: "00:04:00", rest: "00:00:05", tip: "Дланка на стомак, градите остануваат мирни" },
        { exId: "noze_na_zid",      sets: 1, time: "00:04:00", rest: "00:00:05" },
        { exId: "rotacija_kolena",  sets: 1, time: "00:02:00", rest: "00:00:05", tip: "Нежна ротација на труп со мирно издишување" }
      ]
    }
  ];

  DR_DATA.WORKOUT_CAT_META = WORKOUT_CAT_META;
  DR_DATA.EXERCISE_GROUPS = EXERCISE_GROUPS;
  DR_DATA.WORKOUTS = WORKOUTS;
})(window);
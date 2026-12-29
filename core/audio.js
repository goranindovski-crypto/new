/* =========================================================================
   core/audio.js — ЦЕНТРАЛЕН WEBAUDIO ЗВУЧЕН МОТОР (Дневен ритам · 2028 / V4)
   • 100% офлајн синтеза (0 KB MP3 фајлови) + iOS "interrupted" auto-resume
   • 2 звучни теми (Продорен / Нормален) + Исклучен, поврзани со DR_STORE
   • Класични акустични тонови (филц-пијано/харфа дух), дрвен тик-ток и аларми
   • Нежни тонови за водено дишење (4-7-8 / 4-4-4-4) во цилиндарот „Одмор“
   • Офлајн генератор на кафеав / розов шум за сон со меко вклучување и тајмер
   ========================================================================= */
(function (global) {
  "use strict";

  var DATA = global.DR_DATA || {};
  var CFG = DATA.CONFIG || {};

  var sharedAudioCtx = null;
  var activeSeqNodes = [];
  var alarmIntervalId = null;
  var alarmStopTimeoutId = null;

  /* Состојба за офлајн шум за сон (Одмор) */
  var noiseState = {
    playing: false,
    type: "brown",
    source: null,
    gain: null,
    filter: null,
    autoStopTimer: null
  };

  /* =======================================================================
     1. ПОВРЗУВАЊЕ СО DR_STORE (ЗВУЧНА ТЕМА, ТРАЕЊЕ НА АЛАРМ И ХАПТИКА)
     ======================================================================= */
  function getSoundMode() {
    if (global.DR_STORE && typeof global.DR_STORE.getSoundMode === "function") {
      return global.DR_STORE.getSoundMode();
    }
    return (CFG.SOUND && CFG.SOUND.defaultMode) || "normal";
  }

  function isSoundMuted() {
    return getSoundMode() === "off";
  }

  function getAlarmDurationMs() {
    if (global.DR_STORE && typeof global.DR_STORE.getAlarmDurationMs === "function") {
      return global.DR_STORE.getAlarmDurationMs();
    }
    return (CFG.TOAST && CFG.TOAST.durations && CFG.TOAST.durations.shortAlarm) || 6000;
  }

  function getSoundModeIcon(mode) {
    var m = mode != null ? String(mode) : getSoundMode();
    if (m === "off") return "fa-volume-xmark";
    if (m === "loud") return "fa-volume-high";
    return "fa-volume-low";
  }

  function vibrateSafe(pattern) {
    try {
      if (isSoundMuted()) return;
      if (typeof navigator !== "undefined" && typeof navigator.vibrate === "function") {
        navigator.vibrate(pattern || 15);
      }
    } catch (err) {}
  }

  function isSoundEventEnabled(eventType, opts) {
    var o = opts || {};
    if (o.silent === true) return false;
    var mode = getSoundMode();
    if (mode === "off") return false;
    var eventsCfg = (CFG.SOUND && CFG.SOUND.events) || {};
    var rule = eventsCfg[eventType];
    if (!rule) return mode === "loud";
    if (rule.enabled === false) return false;
    return Boolean(mode === "loud" ? rule.loud : rule.normal);
  }

  /* =======================================================================
     2. WEBAUDIO КОНТЕКСТ (СО iOS "interrupted" ЗАШТИТА И AUTO-UNLOCK)
     ======================================================================= */
  function unlockAudio() {
    try {
      var AudioCtx = global.AudioContext || global.webkitAudioContext;
      if (!AudioCtx) return null;
      if (!sharedAudioCtx) sharedAudioCtx = new AudioCtx();
      if (sharedAudioCtx.state === "suspended" || sharedAudioCtx.state === "interrupted") {
        sharedAudioCtx.resume().catch(function () {});
      }
      return sharedAudioCtx;
    } catch (err) {
      return null;
    }
  }

  if (typeof global.addEventListener === "function") {
    global.addEventListener("pointerdown", unlockAudio, { once: true, passive: true });
  }

  /* Ако корисникот го исклучи звукот во Поставки или во друг таб → веднаш изгаси аларм */
  if (global.DR_STORE && typeof global.DR_STORE.subscribe === "function") {
    global.DR_STORE.subscribe(function () {
      if (isSoundMuted()) {
        stopAlarm();
      }
    });
  }

  /* =======================================================================
     3. ОСНОВНИ АКУСТИЧНИ СИНТИСАЈЗЕРСКИ БЛОКОВИ
     ======================================================================= */
  function playWave(freq, startOffset, duration, vol, waveType) {
    try {
      var ctx = unlockAudio();
      if (!ctx) return;
      var osc = ctx.createOscillator();
      var gain = ctx.createGain();
      osc.type = waveType || "sine";
      osc.frequency.value = freq;
      var t0 = ctx.currentTime + (startOffset || 0);
      var dur = Math.max(0.015, duration || 0.14);
      var peak = Math.max(0.002, vol || 0.14);
      gain.gain.setValueAtTime(0.0008, t0);
      gain.gain.exponentialRampToValueAtTime(peak, t0 + Math.min(0.012, dur * 0.25));
      gain.gain.exponentialRampToValueAtTime(0.0008, t0 + dur);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t0);
      osc.stop(t0 + dur + 0.02);
    } catch (err) {}
  }

  function playWarmKey(freq, startOffset, duration, vol, warmth) {
    var w = warmth != null ? warmth : 0.25;
    playWave(freq, startOffset, duration, vol, "sine");
    if (w > 0) {
      playWave(freq * 2, startOffset, Math.max(0.018, duration * 0.48), vol * w, "triangle");
    }
  }

  function stopSequence() {
    if (!activeSeqNodes.length) return;
    var ctx = sharedAudioCtx;
    var now = ctx ? ctx.currentTime : 0;
    for (var i = 0; i < activeSeqNodes.length; i++) {
      var node = activeSeqNodes[i];
      try {
        if (node.gain && ctx) {
          node.gain.gain.cancelScheduledValues(now);
          node.gain.gain.setValueAtTime(Math.max(0.0008, node.gain.gain.value || 0.001), now);
          node.gain.gain.exponentialRampToValueAtTime(0.0005, now + 0.035);
        }
        if (node.osc) {
          node.osc.stop(now + 0.045);
        }
      } catch (err) {}
    }
    activeSeqNodes = [];
  }

  /* Природен класичен акустичен тон (мек филц-пијано / харфа дух преку lowpass sweep) */
  function playAcousticTone(freq, startOffset, duration, vol, opts) {
    try {
      var ctx = unlockAudio();
      if (!ctx) return;
      var o = opts || {};
      var t0 = ctx.currentTime + (startOffset || 0);
      var dur = Math.max(0.06, duration || 0.65);
      var peak = Math.max(0.002, vol || 0.075);
      var attack = o.attack != null ? o.attack : 0.018;
      var brightness = o.brightness != null ? o.brightness : 1650;
      var endCutoff = o.endCutoff != null ? o.endCutoff : 380;
      var warmth = o.warmth != null ? o.warmth : 0.20;

      var filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.Q.value = 0.7;
      filter.frequency.setValueAtTime(brightness, t0);
      filter.frequency.exponentialRampToValueAtTime(Math.max(180, endCutoff), t0 + dur * 0.72);

      var master = ctx.createGain();
      master.gain.setValueAtTime(0.0007, t0);
      master.gain.exponentialRampToValueAtTime(peak, t0 + attack);
      master.gain.exponentialRampToValueAtTime(peak * 0.42, t0 + attack + dur * 0.36);
      master.gain.exponentialRampToValueAtTime(0.0005, t0 + dur);

      filter.connect(master);
      master.connect(ctx.destination);

      var osc1 = ctx.createOscillator();
      osc1.type = "sine";
      osc1.frequency.value = freq;
      osc1.connect(filter);

      var entry1 = { osc: osc1, gain: master };
      activeSeqNodes.push(entry1);
      osc1.onended = function () {
        var idx = activeSeqNodes.indexOf(entry1);
        if (idx !== -1) activeSeqNodes.splice(idx, 1);
      };
      osc1.start(t0);
      osc1.stop(t0 + dur + 0.03);

      if (warmth > 0) {
        var osc2 = ctx.createOscillator();
        var g2 = ctx.createGain();
        osc2.type = "triangle";
        osc2.frequency.value = freq * 2;
        g2.gain.setValueAtTime(warmth, t0);
        g2.gain.exponentialRampToValueAtTime(0.001, t0 + dur * 0.55);
        osc2.connect(g2);
        g2.connect(filter);

        var entry2 = { osc: osc2, gain: g2 };
        activeSeqNodes.push(entry2);
        osc2.onended = function () {
          var idx2 = activeSeqNodes.indexOf(entry2);
          if (idx2 !== -1) activeSeqNodes.splice(idx2, 1);
        };
        osc2.start(t0);
        osc2.stop(t0 + dur * 0.62 + 0.02);
      }
    } catch (err) {}
  }

  /* Краток филтриран шум за автентичен механички клик (часовник / корпа) */
  function playFilteredNoise(startOffset, duration, centerFreq, qVal, vol) {
    try {
      var ctx = unlockAudio();
      if (!ctx || typeof ctx.createBuffer !== "function") return;
      var dur = Math.max(0.012, duration || 0.08);
      var sampleRate = ctx.sampleRate || 44100;
      var frameCount = Math.floor(sampleRate * dur);
      var buffer = ctx.createBuffer(1, frameCount, sampleRate);
      var data = buffer.getChannelData(0);
      for (var i = 0; i < frameCount; i++) {
        var env = 1 - i / frameCount;
        data[i] = (Math.random() * 2 - 1) * env * env;
      }
      var src = ctx.createBufferSource();
      src.buffer = buffer;

      var filter = ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.value = centerFreq || 1600;
      filter.Q.value = qVal || 1.6;

      var gain = ctx.createGain();
      var t0 = ctx.currentTime + (startOffset || 0);
      gain.gain.setValueAtTime(Math.max(0.002, vol || 0.05), t0);
      gain.gain.exponentialRampToValueAtTime(0.0008, t0 + dur);

      src.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      src.start(t0);
      src.stop(t0 + dur + 0.01);
    } catch (err) {}
  }

  /* Меко „шуууш“ за Лупа / Пребарување */
  function playSwoosh(isOpen) {
    try {
      var ctx = unlockAudio();
      if (!ctx || typeof ctx.createBuffer !== "function") return;
      var dur = isOpen ? 0.20 : 0.16;
      var sampleRate = ctx.sampleRate || 44100;
      var frameCount = Math.floor(sampleRate * dur);
      var buffer = ctx.createBuffer(1, frameCount, sampleRate);
      var data = buffer.getChannelData(0);
      for (var i = 0; i < frameCount; i++) {
        var p = i / frameCount;
        data[i] = (Math.random() * 2 - 1) * Math.sin(Math.PI * p);
      }

      var src = ctx.createBufferSource();
      src.buffer = buffer;

      var filter = ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.Q.value = 1.9;

      var gain = ctx.createGain();
      var t0 = ctx.currentTime;
      filter.frequency.setValueAtTime(isOpen ? 340 : 1650, t0);
      filter.frequency.exponentialRampToValueAtTime(isOpen ? 1950 : 320, t0 + dur);

      gain.gain.setValueAtTime(0.001, t0);
      gain.gain.exponentialRampToValueAtTime(isOpen ? 0.14 : 0.10, t0 + dur * 0.45);
      gain.gain.exponentialRampToValueAtTime(0.0008, t0 + dur);

      src.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      src.start(t0);
      src.stop(t0 + dur + 0.02);

      if (isOpen) {
        playWarmKey(620, 0.13, 0.036, 0.055, 0.15);
      }
    } catch (err) {}
  }

  /* Автентичен дрвен ѕиден часовник / аналогна штоперица (тик-ток) */
  function playMechanicalTick(isTok, startOffset) {
    var off = startOffset || 0;
    playFilteredNoise(off, 0.016, isTok ? 1120 : 1480, 2.4, 0.14);
    playWave(isTok ? 420 : 540, off, 0.018, 0.085, "sine");
  }

  /* Класична акустична секвенца за силен филтер (Диета / Нега / Надвор↔Внатре) */
  function playFilterSequence(isOn) {
    stopSequence();
    if (isOn) {
      playAcousticTone(261.63, 0.00,  0.80, 0.058, { attack: 0.022, brightness: 1450, endCutoff: 420, warmth: 0.22 });
      playAcousticTone(392.00, 0.095, 0.78, 0.072, { attack: 0.018, brightness: 1750, endCutoff: 450, warmth: 0.22 });
      playAcousticTone(587.33, 0.20,  0.68, 0.064, { attack: 0.016, brightness: 1950, endCutoff: 480, warmth: 0.20 });
      playAcousticTone(392.00, 0.39,  0.38, 0.020, { attack: 0.024, brightness: 900,  endCutoff: 340, warmth: 0.10 });
      playAcousticTone(587.33, 0.50,  0.32, 0.015, { attack: 0.024, brightness: 820,  endCutoff: 320, warmth: 0.08 });
      playAcousticTone(329.63, 0.78,  1.08, 0.075, { attack: 0.026, brightness: 1150, endCutoff: 340, warmth: 0.12 });
      playAcousticTone(523.25, 0.78,  1.18, 0.095, { attack: 0.026, brightness: 1260, endCutoff: 370, warmth: 0.12 });
    } else {
      playAcousticTone(329.63, 0.00,  0.36, 0.052, { attack: 0.022, brightness: 1050, endCutoff: 360, warmth: 0.16 });
      playAcousticTone(440.00, 0.00,  0.36, 0.058, { attack: 0.022, brightness: 1120, endCutoff: 380, warmth: 0.16 });
      playAcousticTone(261.63, 0.20,  0.76, 0.065, { attack: 0.024, brightness: 900,  endCutoff: 300, warmth: 0.14 });
      playAcousticTone(392.00, 0.20,  0.72, 0.052, { attack: 0.024, brightness: 920,  endCutoff: 310, warmth: 0.12 });
    }
  }

  /* =======================================================================
     4. UI НАСТАНИ, ТАЈМЕРИ, ВОДЕНО ДИШЕЊЕ И АЛАРМИ
     ======================================================================= */
  function playEventSound(eventType, opts) {
    var o = opts || {};
    var mode = getSoundMode();
    if (mode === "off") return;

    var isLoud = mode === "loud";
    var canPlay = isSoundEventEnabled(eventType, o);
    var allowVibe = o.vibrate !== false;

    if (eventType === "add") {
      if (allowVibe) vibrateSafe(isLoud ? 16 : 10);
      if (!canPlay) return;
      playFilteredNoise(0.00, 0.012, 1650, 2.0, 0.05);
      playWarmKey(440, 0.00, 0.032, 0.11, 0.22);
      playWarmKey(587, 0.034, 0.048, 0.13, 0.20);
      return;
    }

    if (eventType === "remove") {
      if (allowVibe) vibrateSafe(isLoud ? 12 : 8);
      if (!canPlay) return;
      playFilteredNoise(0.00, 0.012, 1250, 2.0, 0.045);
      playWarmKey(523, 0.00, 0.032, 0.10, 0.20);
      playWarmKey(392, 0.034, 0.048, 0.11, 0.18);
      return;
    }

    if (eventType === "filter") {
      if (allowVibe) vibrateSafe(isLoud ? 16 : 10);
      if (!canPlay) return;
      var isOn = o.active !== false;
      if (isLoud) {
        playFilterSequence(isOn);
      } else {
        playFilteredNoise(0.00, 0.011, isOn ? 1550 : 1120, 2.1, 0.045);
        playWarmKey(isOn ? 523 : 494, 0.00, 0.028, 0.075, 0.18);
        playWarmKey(isOn ? 659 : 370, 0.028, 0.042, 0.080, 0.16);
      }
      return;
    }

    if (eventType === "tab") {
      if (allowVibe) vibrateSafe(8);
      if (!canPlay || o.active === false) return;
      playFilteredNoise(0.00, 0.011, 1420, 2.1, 0.045);
      playWarmKey(523, 0.00, 0.034, 0.095, 0.20);
      playWarmKey(622, 0.036, 0.045, 0.105, 0.18);
      return;
    }

    if (eventType === "search") {
      if (allowVibe) vibrateSafe(isLoud ? 12 : 8);
      if (!canPlay) return;
      playSwoosh(o.active !== false);
      return;
    }

    if (eventType === "confirm") {
      if (allowVibe) vibrateSafe(isLoud ? [25, 35, 25] : 15);
      if (!canPlay) return;
      if (isLoud) {
        playWarmKey(523, 0.00, 0.090, 0.16, 0.30);
        playWarmKey(392, 0.098, 0.140, 0.17, 0.26);
      } else {
        playWarmKey(440, 0.00, 0.095, 0.105, 0.16);
      }
      return;
    }

    if (eventType === "clear") {
      if (allowVibe) vibrateSafe(isLoud ? [30, 40, 30] : 15);
      if (!canPlay) return;
      playFilteredNoise(0.00, 0.125, 1750, 1.3, 0.06);
      playWarmKey(494, 0.00, 0.055, 0.13, 0.28);
      playWarmKey(392, 0.058, 0.060, 0.13, 0.26);
      playWarmKey(294, 0.120, 0.115, 0.14, 0.22);
      return;
    }

    if (eventType === "undo") {
      if (allowVibe) vibrateSafe(isLoud ? 20 : 12);
      if (!canPlay) return;
      playWarmKey(294, 0.00, 0.052, 0.12, 0.24);
      playWarmKey(392, 0.055, 0.055, 0.13, 0.26);
      playWarmKey(494, 0.112, 0.105, 0.14, 0.28);
      return;
    }

    if (eventType === "success") {
      if (allowVibe) vibrateSafe(15);
      if (!canPlay) return;
      playWarmKey(523, 0.00, 0.072, 0.13, 0.24);
      playWarmKey(784, 0.080, 0.145, 0.15, 0.22);
      return;
    }

    if (eventType === "error") {
      if (allowVibe) vibrateSafe(isLoud ? [60, 40, 60] : [30, 35, 30]);
      if (!canPlay) return;
      if (isLoud) {
        playWarmKey(220, 0.00, 0.095, 0.18, 0.42);
        playWarmKey(165, 0.105, 0.145, 0.19, 0.40);
      } else {
        playWarmKey(220, 0.00, 0.080, 0.115, 0.22);
        playWarmKey(175, 0.092, 0.110, 0.125, 0.22);
      }
    }
  }

  function playClockTick(secRemaining, opts) {
    var mode = getSoundMode();
    if (mode === "off") return;
    var o = opts || {};
    var rem = parseInt(secRemaining, 10) || 0;
    if (rem <= 0) return;

    if (mode === "loud") {
      if (o.isPrep || rem <= 5) {
        if (!isSoundEventEnabled("count", o)) return;
        playWarmKey(880, 0, 0.078, 0.20, 0.30);
      } else if (!o.isRest) {
        if (!isSoundEventEnabled("tick", o)) return;
        playMechanicalTick(rem % 2 === 0, 0);
      }
      return;
    }

    if (o.isPrep || (o.isExercise && rem <= 3)) {
      if (!isSoundEventEnabled("count", o)) return;
      playWarmKey(494, 0, 0.072, 0.085, 0.14);
    }
  }

  function playPhaseCue(phaseType, opts) {
    var mode = getSoundMode();
    if (mode === "off") return;
    if (!isSoundEventEnabled("phase", opts)) return;

    if (mode === "loud") {
      if (phaseType === "prep") {
        playWarmKey(880, 0, 0.082, 0.20, 0.30);
      } else if (phaseType === "rest") {
        playWarmKey(523, 0.00, 0.115, 0.18, 0.28);
        playWarmKey(392, 0.125, 0.165, 0.19, 0.26);
        vibrateSafe(25);
      } else {
        playWarmKey(659, 0.00, 0.095, 0.20, 0.34);
        playWarmKey(880, 0.110, 0.155, 0.22, 0.32);
        vibrateSafe([35, 45, 35]);
      }
      return;
    }

    if (phaseType === "prep") {
      playWarmKey(494, 0, 0.072, 0.085, 0.14);
    } else if (phaseType === "rest") {
      playWarmKey(392, 0, 0.18, 0.13, 0.18);
      vibrateSafe(15);
    } else {
      playWarmKey(587, 0, 0.15, 0.14, 0.20);
      vibrateSafe(15);
    }
  }

  /* Нежен, смирен акустичен тон за промена на фаза при 4-7-8 / 4-4-4-4 дишење */
  function playBreathCue(freq) {
    var mode = getSoundMode();
    if (mode === "off") return;
    var vol = mode === "loud" ? 0.09 : 0.055;
    playAcousticTone(freq || 396, 0, 0.55, vol, {
      attack: 0.04,
      brightness: 950,
      endCutoff: 280,
      warmth: 0.10
    });
  }

  function playLoudAlarmBurst() {
    stopSequence();
    playAcousticTone(261.63, 0.00,  0.68, 0.135, { attack: 0.012, brightness: 2250, endCutoff: 580, warmth: 0.30 });
    playAcousticTone(392.00, 0.085, 0.65, 0.155, { attack: 0.010, brightness: 2550, endCutoff: 640, warmth: 0.30 });
    playAcousticTone(587.33, 0.18,  0.58, 0.150, { attack: 0.010, brightness: 2800, endCutoff: 680, warmth: 0.28 });
    playAcousticTone(329.63, 0.56,  1.05, 0.155, { attack: 0.014, brightness: 2300, endCutoff: 540, warmth: 0.26 });
    playAcousticTone(523.25, 0.56,  1.18, 0.180, { attack: 0.012, brightness: 2650, endCutoff: 620, warmth: 0.28 });
    playAcousticTone(659.25, 0.56,  1.00, 0.110, { attack: 0.014, brightness: 2850, endCutoff: 650, warmth: 0.22 });
    vibrateSafe([85, 55, 85, 55, 85]);
  }

  function playNormalAlarmBurst() {
    stopSequence();
    playAcousticTone(261.63, 0.00,  0.72, 0.068, { attack: 0.022, brightness: 1350, endCutoff: 380, warmth: 0.20 });
    playAcousticTone(392.00, 0.095, 0.70, 0.082, { attack: 0.018, brightness: 1600, endCutoff: 420, warmth: 0.20 });
    playAcousticTone(587.33, 0.20,  0.62, 0.072, { attack: 0.016, brightness: 1750, endCutoff: 440, warmth: 0.18 });
    playAcousticTone(329.63, 0.68,  1.08, 0.082, { attack: 0.026, brightness: 1120, endCutoff: 340, warmth: 0.12 });
    playAcousticTone(523.25, 0.68,  1.18, 0.105, { attack: 0.026, brightness: 1220, endCutoff: 360, warmth: 0.12 });
    vibrateSafe([40, 60, 40]);
  }

  function stopAlarm() {
    stopSequence();
    if (alarmIntervalId) {
      clearInterval(alarmIntervalId);
      alarmIntervalId = null;
    }
    if (alarmStopTimeoutId) {
      clearTimeout(alarmStopTimeoutId);
      alarmStopTimeoutId = null;
    }
  }

  function startAlarm(opts) {
    stopAlarm();
    var mode = getSoundMode();
    if (mode === "off") return;
    if (!isSoundEventEnabled("alarm", opts)) return;

    if (mode !== "loud") {
      playNormalAlarmBurst();
      return;
    }

    var totalMs = getAlarmDurationMs();
    var stepMs = 2500;
    playLoudAlarmBurst();

    if (totalMs > stepMs) {
      var elapsedMs = 0;
      alarmIntervalId = setInterval(function () {
        if (getSoundMode() === "off") {
          stopAlarm();
          return;
        }
        elapsedMs += stepMs;
        if (elapsedMs + 1750 >= totalMs) {
          stopAlarm();
          return;
        }
        playLoudAlarmBurst();
      }, stepMs);
    }

    alarmStopTimeoutId = setTimeout(stopAlarm, totalMs + 150);
  }

  function playSoundPreview(mode) {
    stopAlarm();
    var m = mode != null ? String(mode) : getSoundMode();
    if (m === "off") return;
    unlockAudio();
    if (m === "loud") {
      playFilterSequence(true);
      vibrateSafe([35, 35, 35]);
    } else {
      playWarmKey(523, 0.00, 0.095, 0.11, 0.16);
      vibrateSafe(12);
    }
  }

  /* =======================================================================
     5. ОФЛАЈН ШУМ ЗА СОН (КАФЕАВ / РОЗОВ ШУМ · 0 KB MP3 · ЦИЛИНДАР ОДМОР)
     • Smooth fade-in (0.8s) и fade-out (0.35s) без пукање на звучникот
     • Опционален autoStopMin (пр. 30 min) за мирно заспивање
     ======================================================================= */
  function stopSleepNoise() {
    if (noiseState.autoStopTimer) {
      clearTimeout(noiseState.autoStopTimer);
      noiseState.autoStopTimer = null;
    }
    var src = noiseState.source;
    var gain = noiseState.gain;
    noiseState.source = null;
    noiseState.gain = null;
    noiseState.filter = null;
    noiseState.playing = false;

    if (src) {
      try {
        var ctx = sharedAudioCtx;
        if (gain && ctx) {
          var now = ctx.currentTime;
          gain.gain.cancelScheduledValues(now);
          gain.gain.setValueAtTime(Math.max(0.0008, gain.gain.value || 0.05), now);
          gain.gain.exponentialRampToValueAtTime(0.0005, now + 0.35);
          src.stop(now + 0.38);
        } else {
          src.stop();
        }
      } catch (err) {}
    }
  }

  function startSleepNoise(opts) {
    var o = opts || {};
    var type = o.type === "pink" ? "pink" : "brown";
    var volume = typeof o.volume === "number" ? Math.max(0.02, Math.min(0.35, o.volume)) : 0.14;
    var autoStopMin = parseInt(o.autoStopMin, 10) || 0;

    stopSleepNoise();

    try {
      var ctx = unlockAudio();
      if (!ctx || typeof ctx.createBuffer !== "function") return false;

      var sampleRate = ctx.sampleRate || 44100;
      var bufferSize = sampleRate * 3;
      var buffer = ctx.createBuffer(1, bufferSize, sampleRate);
      var out = buffer.getChannelData(0);

      if (type === "pink") {
        /* Пол Келет розов шум (нежен дожд) */
        var b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
        for (var i = 0; i < bufferSize; i++) {
          var w = Math.random() * 2 - 1;
          b0 = 0.99886 * b0 + w * 0.0555179;
          b1 = 0.99332 * b1 + w * 0.0750759;
          b2 = 0.96900 * b2 + w * 0.1538520;
          b3 = 0.86650 * b3 + w * 0.3104856;
          b4 = 0.55000 * b4 + w * 0.5329522;
          b5 = -0.7616 * b5 - w * 0.0168980;
          out[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + w * 0.5362) * 0.05;
          b6 = w * 0.115926;
        }
      } else {
        /* Топол кафеав шум (длабок ветер / океан за сон) */
        var lastOut = 0.0;
        for (var j = 0; j < bufferSize; j++) {
          var white = Math.random() * 2 - 1;
          out[j] = (lastOut + 0.02 * white) / 1.02;
          lastOut = out[j];
          out[j] *= 2.8;
        }
      }

      var src = ctx.createBufferSource();
      src.buffer = buffer;
      src.loop = true;

      var filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.value = type === "pink" ? 900 : 420;

      var gain = ctx.createGain();
      var t0 = ctx.currentTime;
      gain.gain.setValueAtTime(0.0008, t0);
      gain.gain.exponentialRampToValueAtTime(volume, t0 + 0.8);

      src.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      src.start(t0);

      noiseState.playing = true;
      noiseState.type = type;
      noiseState.source = src;
      noiseState.gain = gain;
      noiseState.filter = filter;

      if (autoStopMin > 0) {
        noiseState.autoStopTimer = setTimeout(stopSleepNoise, autoStopMin * 60000);
      }
      return true;
    } catch (err) {
      return false;
    }
  }

  function toggleSleepNoise(opts) {
    if (noiseState.playing) {
      stopSleepNoise();
      return false;
    }
    return startSleepNoise(opts);
  }

  function isSleepNoisePlaying() {
    return Boolean(noiseState.playing);
  }

  function stopAll() {
    stopAlarm();
    stopSleepNoise();
  }

  if (typeof global.addEventListener === "function") {
    global.addEventListener("pagehide", stopAll);
  }

  global.DR_AUDIO = {
    unlockAudio: unlockAudio,
    vibrateSafe: vibrateSafe,
    getSoundModeIcon: getSoundModeIcon,
    isSoundEventEnabled: isSoundEventEnabled,
    playEventSound: playEventSound,
    playClockTick: playClockTick,
    playPhaseCue: playPhaseCue,
    playBreathCue: playBreathCue,
    startAlarm: startAlarm,
    stopAlarm: stopAlarm,
    stopSequence: stopSequence,
    playSoundPreview: playSoundPreview,
    startSleepNoise: startSleepNoise,
    stopSleepNoise: stopSleepNoise,
    toggleSleepNoise: toggleSleepNoise,
    isSleepNoisePlaying: isSleepNoisePlaying,
    stopAll: stopAll
  };
})(window);
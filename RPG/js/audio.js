/* ==========================================================================
   audio.js — Sintetizador procedural Web Audio API (100% offline)
   Gera drone ambiente, cliques, rolagem de d20 e estática de sanidade baixa.
   ========================================================================== */

window.GameAudio = (function () {
  let ctx = null;
  let masterGain = null;
  let droneOsc1 = null;
  let droneOsc2 = null;
  let droneGain = null;
  let staticGain = null;
  let isMuted = false;
  let initialized = false;

  function init() {
    if (initialized) return;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    try {
      ctx = new AudioCtx();
      masterGain = ctx.createGain();
      masterGain.gain.value = isMuted ? 0 : 0.45;
      masterGain.connect(ctx.destination);

      // Drone ambiente grave e sutil
      droneGain = ctx.createGain();
      droneGain.gain.value = 0.08;

      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.value = 180;

      droneOsc1 = ctx.createOscillator();
      droneOsc1.type = "sine";
      droneOsc1.frequency.value = 55; // Lá grave

      droneOsc2 = ctx.createOscillator();
      droneOsc2.type = "triangle";
      droneOsc2.frequency.value = 55.6; // Leve batimento dissonante

      droneOsc1.connect(filter);
      droneOsc2.connect(filter);
      filter.connect(droneGain);
      droneGain.connect(masterGain);

      droneOsc1.start();
      droneOsc2.start();

      // Ruído branco filtrado para sanidade baixa
      const bufferSize = ctx.sampleRate * 2;
      const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const output = noiseBuffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        output[i] = Math.random() * 2 - 1;
      }

      const whiteNoise = ctx.createBufferSource();
      whiteNoise.buffer = noiseBuffer;
      whiteNoise.loop = true;

      const noiseFilter = ctx.createBiquadFilter();
      noiseFilter.type = "bandpass";
      noiseFilter.frequency.value = 1200;
      noiseFilter.Q.value = 1.8;

      staticGain = ctx.createGain();
      staticGain.gain.value = 0;

      whiteNoise.connect(noiseFilter);
      noiseFilter.connect(staticGain);
      staticGain.connect(masterGain);
      whiteNoise.start();

      initialized = true;
    } catch (_) {
      // Silencioso caso o navegador bloqueie Web Audio
    }
  }

  function unlock() {
    if (!initialized) init();
    if (ctx && ctx.state === "suspended") {
      ctx.resume().catch(() => {});
    }
  }

  function toggleMute() {
    unlock();
    isMuted = !isMuted;
    if (masterGain && ctx) {
      masterGain.gain.setTargetAtTime(isMuted ? 0 : 0.45, ctx.currentTime, 0.08);
    }
    return isMuted;
  }

  function getMuted() {
    return isMuted;
  }

  function updateSanity(ratio) {
    if (!initialized || !ctx || !staticGain || !droneOsc2) return;
    const now = ctx.currentTime;
    // Abaixo de 60% de sanidade, a estática e dissonância sobem suavemente
    const stress = Math.max(0, Math.min(1, (0.6 - ratio) / 0.6));
    staticGain.gain.setTargetAtTime(stress * 0.045, now, 0.4);
    droneOsc2.frequency.setTargetAtTime(55.6 + stress * 2.4, now, 0.4);
  }

  function playClick() {
    unlock();
    if (!ctx || isMuted) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();

    osc.type = "triangle";
    osc.frequency.setValueAtTime(320, now);
    osc.frequency.exponentialRampToValueAtTime(110, now + 0.055);

    g.gain.setValueAtTime(0.12, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.06);

    osc.connect(g);
    g.connect(masterGain);
    osc.start(now);
    osc.stop(now + 0.065);
  }

  function playDiceRoll() {
    unlock();
    if (!ctx || isMuted) return;
    const now = ctx.currentTime;
    const clacks = [0, 0.09, 0.19, 0.31, 0.45];

    clacks.forEach((offset, idx) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = "square";
      osc.frequency.setValueAtTime(220 + (idx % 2) * 85, now + offset);
      osc.frequency.exponentialRampToValueAtTime(90, now + offset + 0.04);

      g.gain.setValueAtTime(0.08, now + offset);
      g.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.045);

      osc.connect(g);
      g.connect(masterGain);
      osc.start(now + offset);
      osc.stop(now + offset + 0.05);
    });
  }

  function playOutcome(kind) {
    unlock();
    if (!ctx || isMuted) return;
    const now = ctx.currentTime;

    const freqs =
      kind === "crit"
        ? [293.66, 440, 587.33]
        : kind === "success"
        ? [220, 277.18]
        : [146.83, 155.56]; // Segunda menor tensa para falha

    freqs.forEach((f, i) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = kind === "fail" ? "sawtooth" : "sine";
      osc.frequency.setValueAtTime(f, now + i * 0.04);

      g.gain.setValueAtTime(0.001, now + i * 0.04);
      g.gain.linearRampToValueAtTime(kind === "fail" ? 0.06 : 0.09, now + i * 0.04 + 0.03);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.65);

      osc.connect(g);
      g.connect(masterGain);
      osc.start(now + i * 0.04);
      osc.stop(now + 0.7);
    });
  }

  return {
    unlock,
    toggleMute,
    getMuted,
    updateSanity,
    playClick,
    playDiceRoll,
    playOutcome
  };
})();

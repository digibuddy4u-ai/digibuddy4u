/**
 * Lightweight procedural Festive Audio & Santa Voice Engine
 * Zero external audio files needed — instant playback using Web Audio API + Web Speech API.
 * Gracefully handles browser autoplay restrictions and provides unlock/mute helpers.
 */

let audioCtx = null;
let isMuted = false;

function getAudioContext() {
  if (typeof window === 'undefined') return null;
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) return null;
  if (!audioCtx) {
    audioCtx = new AudioContextClass();
  }
  return audioCtx;
}

export function setFestivalMuted(muted) {
  isMuted = Boolean(muted);
  if (isMuted && typeof window !== 'undefined' && window.speechSynthesis) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // Ignore
    }
  }
}

export function isFestivalAudioRunning() {
  return Boolean(audioCtx && audioCtx.state === 'running' && !isMuted);
}

/**
 * Attempt to resume Web Audio context (succeeds immediately after any user gesture).
 */
export async function unlockFestivalAudio() {
  try {
    const ctx = getAudioContext();
    if (!ctx) return false;
    if (ctx.state === 'suspended') {
      await ctx.resume();
    }
    return ctx.state === 'running';
  } catch {
    return false;
  }
}

/**
 * Pick a warm deep English voice for Santa Claus if available.
 */
function pickSantaVoice() {
  if (typeof window === 'undefined' || !window.speechSynthesis) return null;
  const voices = window.speechSynthesis.getVoices() || [];
  if (!voices.length) return null;

  const preferred = voices.find((v) =>
    /en-(US|GB|IN)/i.test(v.lang) && /(male|david|mark|daniel|george|rishi|james|google uk english male)/i.test(v.name)
  );
  return preferred || voices.find((v) => /^en/i.test(v.lang)) || voices[0];
}

/**
 * Play deep, cheerful Santa Claus laugh & greeting via SpeechSynthesis + low warm chuckle synth.
 */
export function speakSanta(text = 'Ho! Ho! Ho! Happy New Year!') {
  if (isMuted) return;

  // Warm deep synthetic "Ho! Ho! Ho!" bass bounce backing
  playSantaChuckle();

  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    const voice = pickSantaVoice();
    if (voice) utter.voice = voice;
    utter.lang = 'en-US';
    utter.pitch = 0.58; // Deep jolly Santa baritone
    utter.rate = 0.86;
    utter.volume = 1;
    window.speechSynthesis.speak(utter);
  } catch {
    // Speech synthesis blocked or unavailable — synthetic chuckle still plays
  }
}

/**
 * Gentle warm low-end "Ho-Ho-Ho" vocal tone burst backing so Santa always sounds jolly
 */
function playSantaChuckle() {
  if (isMuted) return;
  const ctx = getAudioContext();
  if (!ctx || ctx.state !== 'running') return;
  const now = ctx.currentTime;
  const notes = [146.83, 130.81, 116.54]; // Deep descending warm Ho-Ho-Ho
  notes.forEach((freq, i) => {
    const start = now + i * 0.34;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, start);
    osc.frequency.exponentialRampToValueAtTime(freq * 0.78, start + 0.24);
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.linearRampToValueAtTime(0.11, start + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.26);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(start);
    osc.stop(start + 0.28);
  });
}

/**
 * Metallic shimmering sleigh bells jingle while the horse carriage rides in
 */
export function playSleighBellJingle() {
  if (isMuted) return;
  const ctx = getAudioContext();
  if (!ctx || ctx.state !== 'running') return;
  const now = ctx.currentTime;
  const freqs = [2400, 3120, 4200, 5150];
  freqs.forEach((f, idx) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(f + Math.random() * 140, now + idx * 0.012);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.025, now + 0.018);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.16);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.18);
  });
}

/**
 * Ascending magical sparkle chime when Santa steps down or pulls out the gift box
 */
export function playMagicSparkle() {
  if (isMuted) return;
  const ctx = getAudioContext();
  if (!ctx || ctx.state !== 'running') return;
  const now = ctx.currentTime;
  const chime = [523.25, 659.25, 783.99, 1046.5, 1318.5];
  chime.forEach((freq, i) => {
    const t = now + i * 0.075;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, t);
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.linearRampToValueAtTime(0.06, t + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.42);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(t);
    osc.stop(t + 0.45);
  });
}

/**
 * Celebratory chord + pop burst when the gift box opens
 */
export function playGiftOpenFanfare() {
  if (isMuted) return;
  const ctx = getAudioContext();
  if (!ctx || ctx.state !== 'running') return;
  const now = ctx.currentTime;

  // Pop transient
  const pop = ctx.createOscillator();
  const popGain = ctx.createGain();
  pop.type = 'sine';
  pop.frequency.setValueAtTime(240, now);
  pop.frequency.exponentialRampToValueAtTime(65, now + 0.16);
  popGain.gain.setValueAtTime(0.24, now);
  popGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.2);
  pop.connect(popGain);
  popGain.connect(ctx.destination);
  pop.start(now);
  pop.stop(now + 0.22);

  // Shimmering major-9 chord fanfare
  const chord = [523.25, 659.25, 783.99, 987.77, 1174.66];
  chord.forEach((freq, i) => {
    const t = now + i * 0.045;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, t);
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.linearRampToValueAtTime(0.055, t + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 1.15);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(t);
    osc.stop(t + 1.2);
  });
}

/**
 * Realistic filtered noise firework boom + subtle crackle tail
 */
export function playFireworkBoom(intensity = 1) {
  if (isMuted) return;
  const ctx = getAudioContext();
  if (!ctx || ctx.state !== 'running') return;
  const now = ctx.currentTime;

  // Low thump
  const sub = ctx.createOscillator();
  const subGain = ctx.createGain();
  sub.type = 'sine';
  sub.frequency.setValueAtTime(115, now);
  sub.frequency.exponentialRampToValueAtTime(34, now + 0.28);
  subGain.gain.setValueAtTime(0.16 * intensity, now);
  subGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.34);
  sub.connect(subGain);
  subGain.connect(ctx.destination);
  sub.start(now);
  sub.stop(now + 0.36);

  // Filtered noise burst for spark crackle
  const duration = 0.45;
  const bufferSize = Math.floor(ctx.sampleRate * duration);
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) {
    data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / bufferSize, 2.2);
  }
  const noise = ctx.createBufferSource();
  noise.buffer = buffer;

  const filter = ctx.createBiquadFilter();
  filter.type = 'bandpass';
  filter.frequency.setValueAtTime(1200 + Math.random() * 900, now);
  filter.Q.setValueAtTime(0.9, now);

  const nGain = ctx.createGain();
  nGain.gain.setValueAtTime(0.09 * intensity, now);
  nGain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  noise.connect(filter);
  filter.connect(nGain);
  nGain.connect(ctx.destination);
  noise.start(now);
  noise.stop(now + duration);
}

export function stopAllFestivalAudio() {
  if (typeof window !== 'undefined' && window.speechSynthesis) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // Ignore
    }
  }
}

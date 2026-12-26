// Small synthesized sounds (Web Audio), so the site ships no audio files.
let context: AudioContext | undefined;
let muted = false;

export function setMuted(value: boolean) {
  muted = value;
}

// One note that glides from one pitch to another and fades out.
function note(from: number, to: number, delay = 0, length = 0.14, wave: OscillatorType = "sine", volume = 0.15) {
  const audio = context!;
  const start = audio.currentTime + delay;
  const oscillator = audio.createOscillator();
  const gain = audio.createGain();
  oscillator.type = wave;
  oscillator.frequency.setValueAtTime(from, start);
  oscillator.frequency.exponentialRampToValueAtTime(to, start + length);
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(volume, start + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + length);
  oscillator.connect(gain).connect(audio.destination);
  oscillator.start(start);
  oscillator.stop(start + length);
}

const sounds = {
  click: () => note(220, 660, 0, 0.11),
  loading: () => note(330, 440, 0.1, 0.18),
  success: () => {
    note(523, 540, 0.1, 0.12);
    note(784, 800, 0.2, 0.22);
  },
  error: () => {
    note(220, 180, 0.1, 0.16, "square", 0.07);
    note(165, 120, 0.27, 0.26, "square", 0.07);
  },
  warning: () => {
    note(440, 440, 0.1, 0.1, "triangle");
    note(440, 440, 0.25, 0.1, "triangle");
  },
};

export type Sound = keyof typeof sounds;

export function play(sound: Sound) {
  // Browsers allow audio only after the visitor has clicked or pressed a key.
  if (muted || !navigator.userActivation.hasBeenActive) return;
  context ??= new AudioContext();
  void context.resume();
  sounds[sound]();
}

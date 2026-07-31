import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Original, generated orchestral-style ambient pad (Web Audio API).
 * A slow chord progression with soft string-like detuned voices, so the
 * experience ships with music without bundling third-party audio.
 */
const PROGRESSION = [
  [174.61, 220.0, 261.63, 349.23], // F major
  [130.81, 196.0, 261.63, 329.63], // C major
  [146.83, 220.0, 293.66, 349.23], // D minor add
  [116.54, 174.61, 233.08, 293.66], // Bb major
];

export function useAmbientMusic() {
  const [muted, setMuted] = useState(true);
  const [ready, setReady] = useState(false);
  const ctxRef = useRef<AudioContext | null>(null);
  const masterRef = useRef<GainNode | null>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const playChord = useCallback((index: number) => {
    const ctx = ctxRef.current;
    const master = masterRef.current;
    if (!ctx || !master) return;
    const now = ctx.currentTime;
    const chord = PROGRESSION[index % PROGRESSION.length];

    chord.forEach((freq, i) => {
      [0, 3.5].forEach((detune) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = i === 0 ? "sine" : "triangle";
        osc.frequency.value = freq;
        osc.detune.value = detune;
        const peak = 0.1 / (i + 1.4);
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.exponentialRampToValueAtTime(peak, now + 1.8);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 6);
        osc.connect(gain).connect(master);
        osc.start(now);
        osc.stop(now + 6.2);
      });
    });
  }, []);

  const start = useCallback(() => {
    if (typeof window === "undefined") return;
    if (!ctxRef.current) {
      const Ctx = window.AudioContext ?? (window as any).webkitAudioContext;
      if (!Ctx) return;
      const ctx: AudioContext = new Ctx();
      const master = ctx.createGain();
      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.value = 1400;
      master.gain.value = 0;
      master.connect(filter).connect(ctx.destination);
      ctxRef.current = ctx;
      masterRef.current = master;
      setReady(true);
    }
    const ctx = ctxRef.current!;
    void ctx.resume();
    masterRef.current!.gain.linearRampToValueAtTime(0.5, ctx.currentTime + 2);
    if (timerRef.current) return;
    let step = 0;
    playChord(step);
    timerRef.current = setInterval(() => {
      step += 1;
      playChord(step);
    }, 5200);
  }, [playChord]);

  const toggle = useCallback(() => {
    setMuted((wasMuted) => {
      if (wasMuted) {
        start();
        return false;
      }
      const ctx = ctxRef.current;
      if (ctx && masterRef.current) {
        masterRef.current.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.6);
      }
      return true;
    });
  }, [start]);

  useEffect(
    () => () => {
      if (timerRef.current) clearInterval(timerRef.current);
      void ctxRef.current?.close();
    },
    [],
  );

  return { muted, toggle, start, ready };
}

'use client';

import * as Tone from 'tone';
import { useCallback, useRef, useEffect } from 'react';

export function useSound() {
  const synths = useRef<{
    hover?: Tone.Synth,
    place?: Tone.MembraneSynth,
    win?: Tone.PolySynth,
    lose?: Tone.MetalSynth,
    draw?: Tone.PolySynth
  }>({});

  useEffect(() => {
    // Initialize synths on the client side
    synths.current = {
      hover: new Tone.Synth({ oscillator: { type: 'sine' }, envelope: { attack: 0.01, decay: 0.1, sustain: 0.01, release: 0.1 } }).toDestination(),
      place: new Tone.MembraneSynth({ pitchDecay: 0.01, octaves: 5, oscillator: { type: 'sine' }, envelope: { attack: 0.001, decay: 0.2, sustain: 0.01, release: 0.4 } }).toDestination(),
      win: new Tone.PolySynth(Tone.Synth, { oscillator: { type: 'fmsquare' }, envelope: { attack: 0.01, decay: 0.2, sustain: 0.2, release: 0.1 } }).toDestination(),
      lose: new Tone.MetalSynth({ frequency: 150, envelope: { attack: 0.001, decay: 0.4, release: 0.2 }, harmonicity: 5.1, modulationIndex: 32, resonance: 3000, octaves: 1.5 }).toDestination(),
      draw: new Tone.PolySynth(Tone.Synth, { oscillator: { type: 'fmsquare' }, envelope: { attack: 0.01, decay: 0.2, sustain: 0.2, release: 0.1 } }).toDestination(),
    };

    return () => {
      // Dispose synths on unmount
      Object.values(synths.current).forEach(synth => synth?.dispose());
    }
  }, []);

  const playSound = useCallback(async (synthName: keyof typeof synths.current, note: any, duration: any) => {
    if (Tone.context.state !== 'running') {
      await Tone.start();
    }
    const synth = synths.current[synthName];
    if (synth) {
      if (synthName === 'win' || synthName === 'draw') {
        (synth as Tone.PolySynth).triggerAttackRelease(note, duration, Tone.now());
      } else {
        (synth as any).triggerAttackRelease(note, duration);
      }
    }
  }, []);

  const playHover = useCallback(() => playSound('hover', 'C5', '8n'), [playSound]);
  const playPlace = useCallback(() => playSound('place', 'C3', '8n'), [playSound]);
  const playWin = useCallback(() => {
    if (synths.current.win) {
       const now = Tone.now();
       synths.current.win.triggerAttackRelease(['C4', 'E4', 'G4'], '8n', now);
       synths.current.win.triggerAttackRelease(['C5'], '8n', now + 0.2);
    }
  }, []);
  const playLose = useCallback(() => playSound('lose', 'C2', '4n'), [playSound]);
  const playDraw = useCallback(() => {
    if (synths.current.draw) {
        synths.current.draw.triggerAttackRelease(['C3', 'D#3', 'G3'], '4n');
    }
  }, []);


  return { playHover, playPlace, playWin, playLose, playDraw };
}

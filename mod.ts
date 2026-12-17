/**
 * Musical timing helpers: beat and note lengths at any BPM, tap-tempo
 * estimation, and the speed-to-pitch math behind slowed and sped-up edits.
 *
 * Companion module to the free browser music tools at https://mixbeatly.com/
 *
 * @example
 * ```ts
 * import { beatMs, noteMs, NOTE, speedToSemitones } from "@mixbeatly/tempo";
 *
 * beatMs(120); // 500
 * noteMs(120, NOTE.eighth, { dotted: true }); // 375
 * speedToSemitones(0.85); // about -2.81
 * ```
 *
 * @module
 */

/** Note values expressed as a fraction of a whole note. */
export const NOTE: Readonly<{
  whole: number;
  half: number;
  quarter: number;
  eighth: number;
  sixteenth: number;
}> = Object.freeze({
  whole: 1,
  half: 1 / 2,
  quarter: 1 / 4,
  eighth: 1 / 8,
  sixteenth: 1 / 16,
});

/** Options for {@linkcode noteMs}. */
export interface NoteOptions {
  /** Dotted note: 1.5 times the length. */
  dotted?: boolean;
  /** Triplet: two thirds of the length. */
  triplet?: boolean;
}

/**
 * Length of one quarter-note beat in milliseconds.
 *
 * @param bpm Tempo in beats per minute. Must be greater than zero.
 * @returns The beat length in milliseconds.
 */
export function beatMs(bpm: number): number {
  if (!(bpm > 0)) {
    throw new RangeError("BPM must be greater than zero.");
  }
  return 60000 / bpm;
}

/**
 * Length of a note value in milliseconds. This is the number to enter in a
 * delay effect to keep echoes in time with the song.
 *
 * @param bpm Tempo in beats per minute.
 * @param note A note value such as `NOTE.eighth`.
 * @param options Dotted or triplet.
 * @returns The note length in milliseconds.
 */
export function noteMs(bpm: number, note: number, options: NoteOptions = {}): number {
  let ms = beatMs(bpm) * note * 4;
  if (options.dotted) ms *= 1.5;
  if (options.triplet) ms *= 2 / 3;
  return ms;
}

/**
 * Estimate the tempo in BPM from tap timestamps in milliseconds, for example
 * values collected with `performance.now()` on each key press.
 *
 * @param taps Tap times in milliseconds, in increasing order.
 * @returns The estimated tempo in BPM.
 */
export function fromTaps(taps: readonly number[]): number {
  if (taps.length < 2) {
    throw new RangeError("At least two taps are needed.");
  }
  const span = taps[taps.length - 1] - taps[0];
  if (!(span > 0)) {
    throw new RangeError("Taps must be in increasing order.");
  }
  return 60000 / (span / (taps.length - 1));
}

/**
 * Pitch change in semitones caused by playing audio at `speed` without
 * time-stretching. For example 0.85 (a typical "slowed" edit) gives about -2.81.
 *
 * @param speed Playback speed ratio, where 1 is the original speed.
 * @returns The pitch change in semitones.
 */
export function speedToSemitones(speed: number): number {
  if (!(speed > 0)) {
    throw new RangeError("Speed must be greater than zero.");
  }
  return 12 * Math.log2(speed);
}

/**
 * Playback speed ratio that shifts the pitch by `semitones`.
 *
 * @param semitones Pitch change in semitones (negative is lower).
 * @returns The speed ratio, where 1 is the original speed.
 */
export function semitonesToSpeed(semitones: number): number {
  return 2 ** (semitones / 12);
}

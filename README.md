# @mixbeatly/tempo

[![JSR](https://jsr.io/badges/@mixbeatly/tempo)](https://jsr.io/@mixbeatly/tempo)

Tiny TypeScript helpers for musical timing, with no dependencies:

- beat and note lengths at any BPM, including dotted notes and triplets
- tap-tempo estimation from `performance.now()` timestamps
- conversion between playback speed and pitch change in semitones

Written by the team behind [Mixbeatly](https://mixbeatly.com/), free music and audio tools that run in the browser.

## Install

```sh
npx jsr add @mixbeatly/tempo   # Node, Bun
deno add jsr:@mixbeatly/tempo  # Deno
```

## Example: a tap tempo button

```ts
import { fromTaps } from "@mixbeatly/tempo";

const taps: number[] = [];
document.querySelector("#tap")!.addEventListener("click", () => {
  const now = performance.now();
  // start again after a pause of more than two seconds
  if (taps.length && now - taps[taps.length - 1] > 2000) taps.length = 0;
  taps.push(now);
  if (taps.length >= 4) {
    document.querySelector("#bpm")!.textContent = fromTaps(taps).toFixed(1) + " BPM";
  }
});
```

Waiting for four taps before showing a number avoids the jumpy readings you get from the first two or three presses.

## Other helpers

```ts
import { beatMs, noteMs, NOTE, speedToSemitones, semitonesToSpeed } from "@mixbeatly/tempo";

beatMs(120);                                  // 500
noteMs(120, NOTE.eighth);                     // 250
noteMs(120, NOTE.eighth, { dotted: true });   // 375
noteMs(100, NOTE.quarter, { triplet: true }); // 400
speedToSemitones(0.85);                       // -2.81
semitonesToSpeed(12);                         // 2
```

## Try it without code

- [Tap tempo](https://mixbeatly.com/tap-tempo/): the finished version of the example above
- [Metronome](https://mixbeatly.com/metronome/): a click track at any BPM
- [BPM detector](https://mixbeatly.com/bpm-detector/): find the tempo of an audio file
- [Pitch shifter](https://mixbeatly.com/pitch-shifter/): change key without changing speed

The same helpers are also available for [Go](https://github.com/mixbeatly/tempo) and [PHP](https://github.com/mixbeatly/tempo-php).

## License

MIT

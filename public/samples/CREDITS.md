# Sample credits

Every file is a mono 44.1 kHz 16-bit WAV, trimmed and normalised to about
-1 dBFS. All the recorded sounds are Creative Commons 0 (public domain): no
attribution is required, but the source of each one is listed so it can be
traced or replaced.

## 808

Recorded from a Roland TR-08 into an MPC1000 by **Karman_Lyne**.
Pack: <https://freesound.org/people/Karman_Lyne/packs/29226/>

| Voice | File | Freesound |
| --- | --- | --- |
| Kick | `808/kick.wav` | <https://freesound.org/s/519306/> |
| Snare | `808/snare.wav` | <https://freesound.org/s/520171/> |
| Rim | `808/rim.wav` | <https://freesound.org/s/520172/> |
| Clap | `808/clap.wav` | <https://freesound.org/s/519305/> |
| Cowbell | `808/cowbell.wav` | <https://freesound.org/s/519303/> |
| Closed hat | `808/chh.wav` | <https://freesound.org/s/519308/> |
| Open hat | `808/ohh.wav` | <https://freesound.org/s/519307/> |
| Crash | `808/crash.wav` | <https://freesound.org/s/519302/> |
| Low tom | `808/ltom.wav` | <https://freesound.org/s/520168/> |
| Mid tom | `808/mtom.wav` | <https://freesound.org/s/520174/> |
| High tom | `808/htom.wav` | <https://freesound.org/s/520170/> |
| Shaker | `808/shaker.wav` | <https://freesound.org/s/520173/> |

`808/ride.wav` is generated: the TR-808 has no ride cymbal.

## 909

| Voice | File | Source | Licence |
| --- | --- | --- | --- |
| Kick | `909/kick.wav` | <https://freesound.org/s/414970/> by GRD-music- | CC0 |
| Snare | `909/snare.wav` | <https://freesound.org/s/252761/> by choomaque-crispydinner | CC0 |
| Rim | `909/rim.wav` | <https://freesound.org/s/414959/> by GRD-music- | CC0 |
| Clap | `909/clap.wav` | <https://freesound.org/s/414951/> by GRD-music- | CC0 |
| Closed hat | `909/chh.wav` | <https://freesound.org/s/414967/> by GRD-music- | CC0 |
| Open hat | `909/ohh.wav` | <https://freesound.org/s/414971/> by GRD-music- | CC0 |
| Crash | `909/crash.wav` | <https://freesound.org/s/743638/> by 3nderium | CC0 |

The 909 sounds from GRD-music- were sampled from the Roland JD-Xi. The snare is
not a stock 909 snare. `909/ltom.wav`, `909/mtom.wav`, `909/htom.wav` and
`909/ride.wav` are generated. `909/cowbell.wav` and `909/shaker.wav` reuse the
808 recordings, since the TR-909 has neither voice.

## Generated voices

The remaining files come from `scripts/make-placeholder-kit.mjs`, which
synthesises them with simple DSP. The script skips files that already exist, so
running it cannot overwrite the recorded samples.

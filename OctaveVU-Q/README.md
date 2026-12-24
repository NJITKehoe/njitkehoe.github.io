# OctaveVU-Q Studio

## [Launch OctaveVU-Q Studio](https://njitkehoe.github.io/OctaveVU-Q/)

**Can a stereo mix sound wider while the voice stays centered?** Compare four versions of a synthesized piano trio, then [read what one listener heard on three records with vocals](https://njitkehoe.github.io/OctaveVU-Q/research.html). The browser example contains no vocals. Press **Play** and switch between **Direct**, **Wide**, **Room** and **Adaptive**. The browser loads 21 MB of pre-rendered audio on first play. No installation is required.

[Take the blind test](https://njitkehoe.github.io/OctaveVU-Q/Listening-Test/Compare.html) · [Open the listening guide](https://njitkehoe.github.io/OctaveVU-Q/OctaveVU-Q-Listening-Room.html) · [Explore the research portfolio](https://njitkehoe.github.io/)

[![Launch the listening site. Windows Studio shows two VU meters and an octave spectrum.](images/Monitor.png)](https://njitkehoe.github.io/OctaveVU-Q/)

*Windows Studio 2.2 Alpha 5 in Monitor mode. Select the image to open the browser demonstration.*

## What changed on the records?

**Studio 2.2 Alpha 5 · 23 December 2026** · One listener compared Direct and Adaptive with the controls visible. The measurements below compare offline renders of identical samples from each 20-second passage. Side is half the difference between the channels.

| Recording | Listener’s impression | Change in output Side at 100% versus Direct |
| --- | --- | ---: |
| Misfits · Dig Up Her Bones | Little change. The guitar stayed behind the voice. | +0.42 dB |
| Ramones · My Brain Is Hanging Upside Down (Bonzo Goes to Bitburg) | Wider vocals and upper percussion. A gain in guitar depth was uncertain. | +2.65 dB |
| The Who · Eminence Front | More air and livelier drum attacks. Returning to Direct sounded flatter. | +0.17 dB |

On the Who’s track, the median rise across 59 attacks in the whole mix changed by **−0.13 dB**. The measurements offer little evidence for stronger attacks. The listener’s impression remains unexplained.

[Spatial measurements and methods](https://njitkehoe.github.io/OctaveVU-Q/research.html#measurements) · [Eight listening passages](https://njitkehoe.github.io/OctaveVU-Q/listening-plan.html#references) · [Alpha 6 proposals](https://njitkehoe.github.io/OctaveVU-Q/research.html#next)

## What reaches the speakers?

In **Monitor**, Studio reads a copy of the audio. The meters move while playback stays unchanged. To hear processing on Windows, route the player through Studio in **Process** mode and send its return to the speakers. The [VB-Audio Matrix Coconut walkthrough](https://njitkehoe.github.io/OctaveVU-Q/#signal) shows both routes.

The Windows app fades Spatial over 40 ms in either direction. The full time from a click to the speakers remains unmeasured. [Compare Direct and Adaptive](https://njitkehoe.github.io/OctaveVU-Q/research.html#timing) using the same phrase after each switch.

## Does Adaptive help?

The browser’s blind test compares **Room and Adaptive at 60%**. The three listening reports above compare Adaptive with Direct. They leave the advantage of neural guidance over conventional processing open.

Replacing the trained model’s weights with zeros changed only Adaptive’s audio samples. Can listeners hear the difference? In one recording, the relative level of flute and guitar in the reflections differed by just **0.02 dB** between Room and Adaptive. That difference was negligible. Whether a vocal stays centered and which version listeners prefer are still open questions.

[![Inspect the stereo vectorscope and spectrogram](images/Instruments.png)](https://njitkehoe.github.io/OctaveVU-Q/#instruments) | [![Explore the Adaptive spatial processing controls](images/SpatialAdaptive.png)](https://njitkehoe.github.io/OctaveVU-Q/#research)
:---: | :---:
[Stereo instruments](https://njitkehoe.github.io/OctaveVU-Q/#instruments) | [Adaptive processing and findings](https://njitkehoe.github.io/OctaveVU-Q/#research)

[Read the listening plan](https://njitkehoe.github.io/OctaveVU-Q/listening-plan.html) · [Spatial results](https://njitkehoe.github.io/OctaveVU-Q/research.html#measurements) · [CPU and GPU warmth benchmarks](https://njitkehoe.github.io/OctaveVU-Q/OctaveVU-Q-Listening-Room.html#bench)

This folder contains the listening examples and guides. The Windows application source code and trained model remain private.

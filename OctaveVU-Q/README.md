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

## A note from the author

The research presented here is a work in progress, driven by curiosity, experimentation and a desire to understand what we can accomplish through collaboration between people and artificial intelligence.

Considerable time and effort have gone into developing software, designing experiments, testing hypotheses, collecting measurements and evaluating results. Along the way, we’ve encountered unexpected discoveries, challenged assumptions and documented both successes and failures.

These findings remain preliminary. They have not undergone formal academic peer review or independent validation. The research and accompanying materials are presented as is, without warranties of any kind, express or implied.

One of the broader objectives of this work is to encourage an ongoing conversation about three fundamental questions.

- **How can we use artificial intelligence effectively?**
- **How do we evaluate the quality, accuracy and credibility of its output?**
- **How can we develop practical, repeatable workflows that incorporate human judgment, verification and accountability?**

I welcome collegial and professional scrutiny of this work. I encourage independent experimentation, constructive criticism and alternative interpretations. Understanding where these technologies fail is every bit as valuable as discovering where they succeed.

### Collaboration and acknowledgments

These projects benefit enormously from collaboration.

**Kevin J. Walsh** is a collaborator on [HOOLIGAN](https://njitkehoe.github.io/#hooligan), our exploration of a distributed computing marketplace encompassing everything from individual workstations to data centers.

**John Cays** collaborates with me on life cycle assessment (LCA), the [MCP connector](https://njitkehoe.github.io/#lca-commons-mcp) and [Focused Knowledge Domain AI](https://njitkehoe.github.io/#focused-knowledge-domain-ai).

Five AI collaborators have contributed to the research, software development, experimental design and technical review.

| AI collaborator | Contributions |
| --- | --- |
| **OpenAI Codex (Otis)** | Research coordination, software engineering, neural network development and training, experimental analysis, instrumentation and documentation. |
| **Anthropic Claude Opus 5.5** | Original spectrum analyzer and VU meter development, architectural review, experimental design and critical examination of research assumptions. |
| **Qwen4** | Frequency-dependent spatial processing proposals, alternative technical approaches and critical evaluation of research conclusions. |
| **Gemma 4** | Experimental methodology, listening test design, verification procedures and accessibility of technical explanations. |
| **Ministral 3** | Real-time processing considerations, performance monitoring, failure analysis and independent technical review. |

Their contributions have frequently challenged one another’s recommendations. Those disagreements have led to some of our most productive investigations.

Human judgment remains central to the research. I direct the work, evaluate the listening experience and take responsibility for the conclusions presented here.

### The tools behind the research

Special recognition goes to the developers of several remarkable tools that make this work possible.

- **[LM Studio](https://lmstudio.ai/)** — Local execution of language models for research and technical review.
- **[LM Link](https://lmstudio.ai/link)** — Collaboration with AI models distributed across multiple computers.
- **[AnythingLLM](https://anythingllm.com/)** — Exploring how AI can work with specialized knowledge, reference documents and educational materials.

And a particularly enthusiastic shout-out to **[VB-Audio](https://vb-audio.com/)** for **[VB-Audio Matrix Coconut](https://vb-audio.com/Matrix/coconut.htm)**.

Coconut has become an integral part of the OctaveVU-Q research environment, giving us extraordinary flexibility in routing, monitoring, processing and measuring audio signals.

Quite simply, it’s one hell of a piece of software.

### Licensing and reuse

Unless otherwise indicated, original research text by Mike Kehoe is licensed under [Creative Commons Attribution 4.0 International (CC BY 4.0)](https://creativecommons.org/licenses/by/4.0/).

This license applies only to original research text published on this website and in its accompanying documentation. Separately authored or co-authored manuscripts, academic papers and publications are governed by their respective licensing and publication agreements.

Software, trained models, datasets, recordings, images and third-party materials are excluded from this license. Contributions from other authors remain subject to their respective rights and permissions.

*Mike Kehoe*

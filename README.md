# Research portfolio

**[Open the research portfolio](https://njitkehoe.github.io/)**

Explore seven research topics in audio, distributed computing and applied AI, from a blind listening test to a teaching prototype that helps design students check an AI's answers against course readings.

## OctaveVU-Q Studio

Can a stereo mix sound wider while the voice stays centered? Compare four versions of a piano trio, then [read the listening notes and measurements on three recordings with vocals](https://njitkehoe.github.io/OctaveVU-Q/research.html). A blind comparison on vocals remains open.

[Launch OctaveVU-Q Studio](https://njitkehoe.github.io/OctaveVU-Q/) · [Take the blind test](https://njitkehoe.github.io/OctaveVU-Q/Listening-Test/Compare.html) · [See screenshots and research notes](OctaveVU-Q/README.md) · [Project credits](#octavevu-q-credits)

## The Adaptive Room

Can a neural network give a guitar more presence without moving the singer? Every 10 milliseconds, a small network in OctaveVU-Q Studio adjusts three levels feeding a virtual room. Replacing its predictions with fixed values changed the audio. We’re still testing whether listeners prefer Adaptive to the same room controlled by conventional rules.

[Explore the neural audio study](https://njitkehoe.github.io/Adaptive-Room/) · [Compare two measured passages](https://njitkehoe.github.io/Adaptive-Room/#evidence) · [Read the methods](https://njitkehoe.github.io/Adaptive-Room/#methods)

## HOOLIGAN

Can a single workstation and a data center offer computing time in the same marketplace? **Kevin J. Walsh** and **Mike Kehoe** are collaborating on HOOLIGAN to explore how operators could choose which jobs to accept and how much capacity to share.

## The Brenzyk Test

When an AI system starts without a worked example, can it find a new way to frame a problem? The proposed benchmark asks how to distinguish a shift in perspective from a change in wording.

## lca-commons-mcp

What materials, energy inputs and emissions does a Portland cement inventory report? This private project uses the Model Context Protocol (MCP) to let AI assistants search the U.S. Life Cycle Inventory database through the [Federal LCA Commons](https://www.lcacommons.gov/). It preserves units and source information so a researcher can check the figures. Calculating environmental impacts is a separate step.

**John Cays** and **Mike Kehoe** collaborate on the life cycle assessment research and the MCP connector.

## SCOUT Framework

Should a research team reconsider a grant it ruled out last year? SCOUT began with a search for student scholarships. The framework now uses AI to match research projects with grants, equipment funding and calls for papers. It checks sponsor requirements and institutional rules, then shows reviewers what changed since their last decision and where to verify it.

## Focused Knowledge Domain AI

How can students check an AI's answer against the sources used in their field? The first prototype focuses on life cycle assessment. A design student can ask whether a dataset for Portland cement covers all the materials in a concrete slab. AnythingLLM retrieves passages from course readings, and [lca-commons-mcp](#lca-commons-mcp) retrieves public inventory records. Both run in Docker. LM Studio runs the language model locally.

**John Cays** and **Mike Kehoe** collaborate on Focused Knowledge Domain AI.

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

#### OctaveVU-Q credits

**Mike Kehoe** conceived the project, directed the research and evaluated the sound. The listening impressions are his. The AI collaborators contributed software, analysis and written reviews.

| AI collaborator | Contributions |
| --- | --- |
| **OpenAI Codex (Otis)** | Research coordination, software engineering, neural network development and training, experimental analysis, instrumentation and documentation. Built and tested Studio, trained the Adaptive room controller and created the browser demos and illustrated tour. |
| **Anthropic Claude Opus 5.5** | Original spectrum analyzer and VU meter development, architectural review, experimental design and critical examination of research assumptions. Claude Code helped design the comparison between Room and Adaptive and suggested listening cues for the demos. |
| **Qwen4 35B A3B** | Frequency-dependent spatial processing proposals, alternative technical approaches and critical evaluation of research conclusions. Proposed separate reflection controls for each band and testing on unfamiliar music. |
| **Gemma 4 26B A4B** | Experimental methodology, listening test design, verification procedures and accessibility of technical explanations. Recommended matching loudness and timing for blind comparisons and showing controls before wiring. |
| **Ministral 3 14B** | Real-time processing considerations, performance monitoring, failure analysis and independent technical review. Advised testing late predictions without interrupting playback and grouping screenshots by task. |

Their contributions have frequently challenged one another’s recommendations. Those disagreements have led to some of our most productive investigations.

Human judgment remains central to the research. I direct the work, evaluate the listening experience and take responsibility for the conclusions presented here.

### The tools behind the research

Special recognition goes to the developers of several remarkable tools that make this work possible.

- **[LM Studio](https://lmstudio.ai/)** — Local execution of language models for research and technical review.
- **[LM Link](https://lmstudio.ai/link)** — Collaboration with AI models distributed across multiple computers.
- **[AnythingLLM](https://anythingllm.com/)** — Exploring how AI can work with specialized knowledge, reference documents and educational materials.

LM Studio ran Qwen, Gemma and Ministral for reviews. LM Link let the team send review questions to models running on other computers. During playback, Studio’s own 531-parameter neural network controls three reflection levels in Adaptive mode.

And a particularly enthusiastic shout-out to **[VB-Audio](https://vb-audio.com/)** for **[VB-Audio Matrix Coconut](https://vb-audio.com/Matrix/coconut.htm)**.

Coconut has become an integral part of the OctaveVU-Q research environment, giving us extraordinary flexibility in routing, monitoring, processing and measuring audio signals.

Quite simply, it’s one hell of a piece of software.

### Licensing and reuse

Unless otherwise indicated, original research text by Mike Kehoe is licensed under [Creative Commons Attribution 4.0 International (CC BY 4.0)](https://creativecommons.org/licenses/by/4.0/).

This license applies only to original research text published on this website and in its accompanying documentation. Separately authored or co-authored manuscripts, academic papers and publications are governed by their respective licensing and publication agreements.

Software, trained models, datasets, recordings, images and third-party materials are excluded from this license. Contributions from other authors remain subject to their respective rights and permissions.

*Mike Kehoe*

## Website files

The [portfolio homepage](index.html) and [stylesheet](portfolio.css) live at the root of this repository. The [OctaveVU-Q folder](OctaveVU-Q/) contains its own [homepage](OctaveVU-Q/index.html), listening demonstrations and guides. [The Adaptive Room](Adaptive-Room/) contains the neural audio study and its measurement tables. The desktop application, trained model and MCP server code remain private.

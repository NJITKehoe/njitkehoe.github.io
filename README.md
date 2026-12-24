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

Can a single workstation and a data center offer computing time in the same marketplace? The project explores how operators could choose which jobs to accept and how much capacity to share.

## The Brenzyk Test

When an AI system starts without a worked example, can it find a new way to frame a problem? The proposed benchmark asks how to distinguish a shift in perspective from a change in wording.

## lca-commons-mcp

What materials, energy inputs and emissions does a Portland cement inventory report? This private project uses the Model Context Protocol (MCP) to let AI assistants search the U.S. Life Cycle Inventory database through the [Federal LCA Commons](https://www.lcacommons.gov/). It preserves units and source information so a researcher can check the figures. Calculating environmental impacts is a separate step.

## SCOUT Framework

Should a research team reconsider a grant it ruled out last year? SCOUT began with a search for student scholarships. The framework now uses AI to match research projects with grants, equipment funding and calls for papers. It checks sponsor requirements and institutional rules, then shows reviewers what changed since their last decision and where to verify it.

## Focused Knowledge Domain AI

How can students check an AI's answer against the sources used in their field? The first prototype focuses on life cycle assessment. A design student can ask whether a dataset for Portland cement covers all the materials in a concrete slab. AnythingLLM retrieves passages from course readings, and [lca-commons-mcp](#lca-commons-mcp) retrieves public inventory records. Both run in Docker. LM Studio runs the language model locally.

## OctaveVU-Q credits

**Mike Kehoe** conceived the project, directed the research and evaluated the sound. The listening impressions are his. The five AI collaborators contributed software, analysis and written reviews.

| AI collaborator | Contribution |
| --- | --- |
| **OpenAI Codex (Otis)** | Built and tested the independent Studio application, trained the Adaptive room controller, ran the measurements and created the browser demos and illustrated tour. |
| **Anthropic Claude Opus 5.5** | Built the original OctaveVU spectrum analyzer and VU meters. Claude Code later helped design the comparison between Room and Adaptive and suggested what to listen for in the demos. |
| **Qwen4 35B A3B** | Proposed adjusting reflections separately across frequency bands. Recommended testing on unfamiliar music and stating the limits of the evidence up front. |
| **Gemma 4 26B A4B** | Recommended matching loudness and timing for blind comparisons. Encouraged showing the controls before explaining the wiring. |
| **Ministral 3 14B** | Advised keeping neural calculations separate from playback and testing what happens when they run late. Suggested grouping screenshots by task. |

**LM Studio** ran Qwen, Gemma and Ministral for reviews. **LM Link** let the team send review questions to models running on other computers. During playback, Studio’s own 531-parameter neural network controls three reflection levels in Adaptive mode.

## Website files

The [portfolio homepage](index.html) and [stylesheet](portfolio.css) live at the root of this repository. The [OctaveVU-Q folder](OctaveVU-Q/) contains its own [homepage](OctaveVU-Q/index.html), listening demonstrations and guides. [The Adaptive Room](Adaptive-Room/) contains the neural audio study and its measurement tables. The desktop application, trained model and MCP server code remain private.

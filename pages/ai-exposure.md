---
layout: page
title: "AI exposure & immigrant workers"
description: "A concise overview of an AIOE replication and descriptive comparison of immigrant and native-born workers, with explicit measurement limits."
permalink: /ai-exposure.html
section: /research/
---

[← All research](/research/)

# AI exposure & immigrant workers.

How does occupational AI exposure differ by nativity, and how much can that comparison tell us about labor-market outcomes?
{: .lede}

Data: O*NET · Felten et al. (2021) · IPUMS CPS 2017–2019<br>Overview added 1 November 2026 · Original page labelled July 2025
{: .meta}

> **Reported result.** Average AIOE is 0.011 for immigrant workers and 0.089 for native-born workers in the original analysis.
>
> **Scope.** This is a descriptive exposure comparison. The historical worker-level assignment uses a coarse two-digit mapping, limiting within-group detail.
>
> [Read the original analysis →](https://minjtheninja.github.io/ai_immigrant_labor/) · [Interpretation limits ↓](#limits) · [Related reasoning note →](/notebook.html#note-exposure)

## Locate exposure before interpreting outcomes. {#question}

The project reconstructs the AI Occupational Exposure index and compares exposure across nativity and education groups. It draws on the idea that workers sort into different occupational tasks.

The original page reports an index replication correlation of **0.9949** with the published Felten et al. values across 774 occupations. Its subsequent CPS assignment is coarser than that index replication.

## A descriptive gap in exposure. {#evidence}

| Group | Immigrant | Native-born |
|---|---|---|
| All workers | 0.011 | 0.089 |
| College-educated workers | 0.624 | 0.694 |

Values reported by the original project; these are index scores, not probabilities.
{: .meta}

The gap also appears in the college-educated comparison. These descriptive comparisons do not isolate the effects of education, occupational sorting, or other characteristics.

Evidence: [original project, Data & Method and Results](https://minjtheninja.github.io/ai_immigrant_labor/). This overview summarizes existing outputs; it does not report a new estimation.
{: .meta}

## What the index leaves unresolved. {#limits}

### Substitution and complementarity

AIOE measures overlap between occupational abilities and AI capabilities. A higher score does not by itself identify whether AI replaces tasks, supports workers, changes wages, or changes employment.

### Assignment detail

The original study assigns exposure using a coarse two-digit mapping because of crosswalk constraints. This limits conclusions about differences within the mapped groups.

### Technology vintage

The index predates the diffusion of ChatGPT. These estimates should not be read as a current measure of generative-AI effects.

> **Supported:** a reported exposure difference under this mapping and index vintage.
>
> **Still open:** how that exposure translates into changes in tasks, earnings, or employment.

## From a measure to the next question. {#connections}

- [Measurement note: exposure and labor-market outcomes](/notebook.html#note-exposure)
- [Concept: occupational AI exposure](/notebook.html#concept-aioe)
- [Open question: exposure, complementarity, and observed outcomes](/notebook.html#idea-ai-outcomes)
- [Journal: clarify the public research question](/journal.html#entry-exposure)

## Follow the underlying work. {#sources}

[Original study, figures, methods, limitations, and references](https://minjtheninja.github.io/ai_immigrant_labor/) · [Original project repository](https://github.com/MinJTheNinja/ai_immigrant_labor)

The original bibliography cites Autor, Levy & Murnane (2003), Felten, Raj & Seamans (2021), and Peri & Sparber (2009). This page records how the existing project uses those ideas.

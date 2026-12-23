---
layout: page
title: "Research notebook"
description: "Method notes, six explained concepts, and open research questions connected to published economics analyses."
permalink: /notebook.html
---

# Inside the reasoning.

Short explanations of the measurement decisions behind the analyses, with a route back to the evidence and forward to the next question.
{: .lede}

These are retrospective explanations of published work, with proposed extensions labelled separately.<br>2 method notes · 6 concepts · 2 open questions<br>Compiled 1 November 2026 from the existing public projects
{: .meta}

[Method notes ↓](#notes) · [Concepts ↓](#concepts) · [Open questions ↓](#questions) · [Dated journal →](/journal.html)

## Method notes {#notes}

*Method note · CPS study*
{: .label}

### The denominator changes the question. {#note-denominators}

A larger below-degree share among people who found jobs can coexist with a lower entry risk among all jobseekers.
{: .lede}

> **Core distinction.** Entry risk asks what happens to the full linked unemployment sample. A conditional share asks what kind of job successful entrants obtained.

#### What the existing analysis shows

In the main adjusted models, the below-BA entry slope is −1.47 percentage points for U.S.-born respondents and −1.79 for foreign-born respondents per doubling of 1 + elapsed weeks. Among resolved reemployment events, the corresponding below-BA-share slopes are +0.85 and +0.39 points.

The birth-group interaction for the main entry-risk outcome has p = 0.142. It does not establish different duration slopes at the nominal 5% level.

##### See the probability relationship

If every new job is classified, P(below-BA entry) = P(any job entry) × P(below-BA \| job entry). With unresolved occupations, the exact version for classified events is P(resolved below-BA entry) = P(resolved job entry) × P(below-BA \| resolved job entry).

As jobfinding falls, a conditional below-BA share can rise without increasing the unconditional below-BA entry risk. This relationship does not identify why either component changed.

#### What this changes in interpretation

The observed transition cannot establish that a worker lowered an occupational acceptance threshold. Offer availability, selection into continued unemployment, and selection into reemployment remain possible explanations.

Evidence: [duration patterns](/cps-duration.html#patterns), [adjusted estimates](/cps-duration.html#models), and [interpretation](/cps-duration.html#interpretation). Analysis dated 8 October 2026; note compiled 1 November 2026.
{: .meta}

[Related concept: entry risk](#concept-risk) · [Next question: acceptance vs. offers](#idea-acceptance) · [Journal connection →](/journal.html#entry-denominator)

---

*Measurement note · AIOE study*
{: .label}

### Exposure is only the first measurement. {#note-exposure}

An occupational index locates potential technological relevance. Outcomes and mechanisms require additional observations.
{: .lede}

> **Core distinction.** AIOE measures occupational overlap with AI capabilities. Its score does not determine whether technology substitutes for or complements workers.

#### What the existing analysis establishes

The public study reports lower average exposure among immigrant workers using its historical CPS sample and coarse mapping. The descriptive comparison is a baseline for asking which workers may be affected.

#### What would be needed next

A claim about displacement requires observed employment outcomes and a credible comparison design. A claim about complementarity requires evidence about the relevant tasks, productivity, or earnings; an exposure score alone is insufficient.

##### Why a successful index replication does not settle the worker comparison

The original project reports a 0.9949 replication correlation for the detailed occupation-level index. The CPS merge uses a coarser two-digit assignment. Agreement in the index reconstruction does not remove measurement uncertainty in the later worker mapping.

Evidence: [reported results](/ai-exposure.html#evidence), [measurement limits](/ai-exposure.html#limits), and the [original study](https://minjtheninja.github.io/ai_immigrant_labor/). This is an explanation of the existing project, not a new literature review.
{: .meta}

[Related concept: AIOE](#concept-aioe) · [Next question: realized outcomes](#idea-ai-outcomes) · [Journal connection →](/journal.html#entry-exposure)

---

## Concept library {#concepts}

Each entry explains the term, why it affects interpretation, an example, and its limits.

### Occupational AI exposure {#concept-aioe}

**Definition.** An index of how occupational ability requirements overlap with AI capabilities.

**Why it matters.** A measure of technological relevance is a starting point for a labor-market hypothesis.

**In this portfolio.** The AIOE project compares exposure by nativity in CPS 2017–2019.

**Scope.** Exposure alone does not establish replacement, complementarity, adoption, or job loss.

Source: [AIOE study approach](/ai-exposure.html#question) · [measurement note](#note-exposure) · [related question](#idea-ai-outcomes).
{: .meta}

---

### Entry risk and conditional share {#concept-risk}

**Definition.** Entry risk uses all eligible linked jobseekers as the denominator; a conditional share uses a subset who entered employment.

**Why it matters.** Changing the denominator changes the estimand and the interpretation.

**In this portfolio.** The CPS study separately reports below-BA entry risk and the below-BA share among resolved reemployment events.

**Scope.** A conditional share cannot be substituted for the risk among all jobseekers.

Source: [duration patterns](/cps-duration.html#patterns) · [denominator note](#note-denominators).
{: .meta}

---

### Competing transitions {#concept-competing}

**Definition.** Mutually exclusive outcomes a person can enter from the same baseline state.

**Why it matters.** Employment, continued unemployment, and labor-force exit should be considered together.

**In this portfolio.** The CPS model retains five next-month outcomes, including employment with unresolved occupation classification.

**Scope.** A one-month transition model is not a cumulative-incidence estimate over a complete unemployment spell.

Source: [multinomial model](/cps-duration.html#models) · [related note](#note-denominators).
{: .meta}

---

### Occupation crosswalk {#concept-crosswalk}

**Definition.** A bridge connecting codes from different occupational classification systems.

**Why it matters.** A mapping can connect one source occupation to several destinations with different education thresholds.

**In this portfolio.** The CPS project resolves a BA threshold only when all mapped destinations agree; mixed cases remain unresolved.

**Scope.** A fixed 2025 education classification does not establish each historical job’s actual requirements.

Source: [occupation mapping method](/cps-duration.html#methods) · [published crosswalk CSV](/occupation_crosswalk.csv).
{: .meta}

---

### Selection into observed employment {#concept-selection}

**Definition.** Workers who find jobs can differ systematically from those who remain unemployed or leave the labor force.

**Why it matters.** Patterns among successful jobseekers may reflect who is observed as employed.

**In this portfolio.** The CPS study distinguishes all-jobseeker risks from estimates conditional on resolved reemployment.

**Scope.** Observed duration associations do not isolate changing preferences or offer acceptance.

Source: [interpretation limits](/cps-duration.html#interpretation) · [acceptance vs. offers question](#idea-acceptance).
{: .meta}

---

### Interaction and uncertainty {#concept-interaction}

**Definition.** An interaction estimates how one relationship varies with another characteristic.

**Why it matters.** Two estimated slopes may differ numerically without establishing a precisely measured group difference.

**In this portfolio.** The CPS below-BA entry slope difference is −0.32 points, with 95% interval [−0.75, +0.11] and p = 0.142.

**Scope.** A nonsignificant difference does not prove identical relationships; inference also depends on the model and variance estimator.

Source: [main adjusted estimates](/cps-duration.html#models) · [denominator note](#note-denominators).
{: .meta}

---

## Open research questions {#questions}

These extensions are proposals. They are not established findings or completed analyses.

*Open question · Not tested here*
{: .label}

### Separate changes in acceptance from changes in offers. {#idea-acceptance}

**Question.** When unemployment lasts longer, do workers lower their acceptable job-match threshold, face a different offer distribution, or both?

**Motivation.** Realized transitions alone do not reveal either the offers a worker rejected or their reservation standards.

**Possible approach.** Combine a search model with observations on job offers, rejected offers, search behavior, and prior occupations. State explicitly which mechanism the available observations can distinguish.

**What would count as progress.** Show what additional observations or restrictions separate acceptance behavior from offer arrival and composition.

**Current boundary.** The published CPS analysis does not observe these acceptance thresholds and does not identify this mechanism.

Comes from: [CPS interpretation and next steps](/cps-duration.html#interpretation) · [method note](#note-denominators) · [selection concept](#concept-selection).
{: .meta}

---

*Open question · Not tested here*
{: .label}

### Connect AI exposure to realized labor-market outcomes. {#idea-ai-outcomes}

**Question.** Under what conditions does occupational exposure accompany changes in tasks, earnings, or employment, and do those patterns differ by nativity?

**Motivation.** The historical exposure gap does not reveal the direction of AI’s effect.

**Possible approach.** Improve occupational mapping, consider the index vintage, and relate exposure to observed outcomes using a clearly justified timing and comparison strategy.

**What would count as progress.** Distinguish exposure measurement from evidence of substitution or complementarity, while testing the assumptions required for a causal claim.

**Current boundary.** Neither high exposure nor a favorable wage association alone establishes complementarity or a preferred policy.

Comes from: [AIOE measurement limits](/ai-exposure.html#limits) · [measurement note](#note-exposure) · [exposure concept](#concept-aioe).
{: .meta}

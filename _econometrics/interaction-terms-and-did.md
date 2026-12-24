---
title: "Interaction Terms and Difference-in-Differences"
date: 2026-12-24
topic: causality
summary: "How an interaction term lets an effect vary, and how DiD measures the effect of a policy."
---

## Interaction terms

An interaction term is another way of dealing with data in multiple regression analysis. It allows the effect of one independent variable on the dependent variable to vary depending on another independent variable.

Let's say we have a simple model with a dummy variable for gender (male = 0 and female = 1).

$$
y = \beta_0 + \beta_1 x + \beta_2 female + \beta_3 (x \times female) + u
$$

Mathematically, it represents a partial derivative.

$$
\frac{\partial y}{\partial x} = \beta_1 + \beta_3 female
$$

Each individual variable that makes up the interaction term should be included in the model unless there is a valid reason not to do so.

## Difference-in-differences

Now we look at difference-in-differences (DiD). It's a tool normally used in measuring the effect of a policy by comparing the treatment and control group.

Two categories should be considered:

1. treatment vs control
2. before vs after

An error occurs if you only compare the before and after of a treatment group. There may be factors that affect the dependent variable regardless of the policy (things like economic growth, for example).

| | Control Group | Treatment Group |
|---|---|---|
| **Before** | A | B |
| **After** | C | D |

Let $$a, b, c, d$$ be the averages of the variable we are looking at for groups A, B, C, D, respectively. Then,

$$
\begin{aligned}
d - b &= \text{treatment effect} + \text{treatment group time effect} \\
c - a &= \text{control group time effect}
\end{aligned}
$$

With the parallel trend assumption (assumes a common time effect),

$$
\text{treatment effect} = (d - b) - (c - a)
$$

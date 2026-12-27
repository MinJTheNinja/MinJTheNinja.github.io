---
title: "Day 1 Exercises: Vectors, Missing Values, and Functions"
date: 2026-12-27
summary: "My answers to three R exercises: averaging with a missing value, filtering a vector, and writing a function."
files:
  - name: R script
    path: /assets/r/day-1-exercises.R
---

## Setup

```r
library(tidyverse)
library(AER)
data("CPS1985")
workers <- as_tibble(CPS1985)
```

## Question 1

Make a vector with the scores 70, 85, NA, 92, 60. Get the average, ignoring the missing value.

```r
scores <-c(70,85,NA,92,60)
mean(scores, na.rm =TRUE)
```

```
[1] 76.75
```

## Question 2

From that vector, keep only the scores of 80 or more. Look closely at the result. Is there something you did not want?

```r
print(scores[!is.na(scores) & scores >=80])
```

```
[1] 85 92
```

## Question 3

Write a function `to_monthly(hourly, hours = 160)` that turns an hourly wage into a monthly wage. Use it on the whole wage column at once.

```r
to_monthly<- function(hourly, hours=160){
  hourly *hours
}
```

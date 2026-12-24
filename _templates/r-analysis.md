---
title: "분석 제목"
date: 2026-12-24
summary: "한 줄 요약 (검색 결과와 링크 미리보기용, 목록에는 안 보임)"
lang: ko                 # 영어 글이면 이 줄 삭제
files:                   # 파일은 assets/r/ 폴더에 올리고 이름을 맞춤
  - name: R script
    path: /assets/r/파일이름.R
  - name: Report
    path: /assets/r/파일이름.pdf
---

## 질문

이 분석이 답하는 질문을 씁니다.

## 데이터와 방법

자료 출처, 표본, 추정 방법을 씁니다.

```r
model <- lm(log(wage) ~ educ + female, data = df)
summary(model)
```

## 결과

![그래프 설명](/assets/r/그래프이름.png)

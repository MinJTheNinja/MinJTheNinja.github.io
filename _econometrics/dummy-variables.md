---
title: "더미변수"
date: 2026-08-11
series: "다중회귀분석"
part: 6
topic: specification
summary: "집단 간 평균 차이, 질적 변수, 상호작용항을 더미변수로 표현하는 방법."
lang: ko
exported: true
---

더미변수(Dummy Variable)의 또 다른 이름은 이진 변수(Binary Variable)이다. 이 변수는 0과 1값만을 가진다. 가령 남자면 1 여자면 0을 부여하는 변수가 더미변수이다.

## 집단 간 평균의 차이

예시를 통해 알아보겠다.

집단상담을 받은 집단($$D=1$$)과 받지 않은 집단($$D=0$$) 사이에 평균 우울증 지수 차이가 있는가?

1) 집단 간 평균에 대한($$\overline{x}_1 - \overline{x}_2$$) t-검정을 할 수도 있다.

2) 더미변수를 사용해 회귀분석을 진행할 수도 있다.

$$
y_i = \beta_0 + \beta_1 D_i + u_i
$$

$$
\beta_1 = E(y \mid D=1) - E(y \mid D=0)
$$

집단상담을 받지 않은 사람들의 평균 우울증 지수는

$$
E(y \mid D=0) = \beta_0
$$

집단상담을 받은 사람들의 평균 우울증 지수는

$$
E(y \mid D=1) = \beta_0 + \beta_1
$$

집단 간 평균의 차이를 검정할 때 더미변수를 활용하면 유용하다. 쉽게 변수 통제를 할 수 있기 때문이다.

## 질적 변수

아울러 질적 변수(Categorical Variable)의 구현에도 더미변수가 이용된다. 최종학력처럼 카테고리가 여러 개일 경우를 말한다. $$D_1$$은 중졸 이하일 경우 1을 갖고 나머지는 0을 부여한다. $$D_2$$는 고졸일 경우 1을 부여하고 나머지는 0을 갖는다... 모든 더미변수가 0인 경우도 고려해야 한다. 우리의 예시에는 대학원 졸업일 경우가 해당 가능하다.

## 상호작용항

더미변수에서 상호작용항(interaction term)은 무엇을 의미할까?

상호작용항의 계수는 두 집단 간 기울기의 차이를 나타낸다.

$$
\log(wage_i) = \beta_0 + \beta_1 s_i + \beta_2 D_i + \beta_3 s_i D_i + u_i
$$

- $$s$$: years of schooling
- $$D$$: 0 if working in non-urban area, 1 if working in urban area

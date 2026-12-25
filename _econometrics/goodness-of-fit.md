---
title: "적합도"
date: 2026-08-10
series: "다중회귀분석"
part: 5
topic: diagnostics
summary: "회귀모형이 표본을 얼마나 잘 설명하는지 보는 세 가지 척도: RMSE, R², Adjusted R²."
lang: ko
exported: true
---

적절한 회귀모형을 결정하는 것만큼 중요한 것이 우리가 그은 회귀모형이 표본을 얼마나 잘 설명하는지 알아보는 일이다. 이를 위해 우리는 적합도(Goodness of Fit)를 사용한다.

우리는 세 종류의 적합도에 대해 알아볼 것이다.

## (1) RMSE (Root Mean Squared Error)

$$
\sqrt{\frac{\Sigma \hat{u}_i^2}{n-k-1}}
$$

Standard Error of Regression이라고도 부른다. 잔차제곱합($$\Sigma \hat{u}_i^2$$)이 작은 모형일수록 데이터를 잘 설명하는 모형이다.

자유도 보정이라는 장점이 있지만 단위에 대한 표준화가 되어있지 않아 해석이 어렵다.

## (2) R²

결정계수(Coefficient of Determination)라고 부른다. 결정계수가 정확히 뭔지 알기 위해서는 이해하고 넘어가야 할 용어들이 몇 개 있다.

**SST**(sum squared of total variation), **TSS**(total sum of squares): 종속변수의 총 변동. 즉, 표본 값들의 편차 제곱합을 의미한다.

$$
SST = TSS = \Sigma \left(y_i - \overline{y}\right)^2
$$

**ESS**(explained sum of squares), **SSR**: 회귀함수에 의해 설명되는 종속변수의 변동을 의미한다.

$$
ESS = SSR = \Sigma \left(\hat{y} - \overline{y}\right)^2
$$

**RSS**(residual sum of squares), **SSE**(sum squared of estimated error): 회귀함수에 의해 설명되지 않는 종속변수의 변동.

$$
RSS = SSE = \Sigma \left(y_i - \hat{y}\right)^2 = \Sigma \hat{u}_i^2
$$

다음 식이 항상 성립한다.

$$
TSS = ESS + RSS
$$

결정계수는 다음과 같이 정의된다.

$$
R^2 = \frac{ESS}{TSS} = 1 - \frac{RSS}{TSS}
$$

즉, 종속변수($$y$$)의 총 변동 중 얼마만큼이 회귀함수에 의해 설명되는가를 나타낸다.

0과 1 사이의 값만을 가지는 표준화된 척도이다. 하지만 자유도 보정이 되지 않는다. 설명변수를 추가하면 무조건 결정계수 값은 커지게 된다. 설명변수를 추가하는 경우 모형의 설명력은 높아지지만 자유도가 감소하는 trade-off가 존재한다. 자유도 감소는 곧 회귀계수 추정치의 정확도가 감소한다는 것을 의미한다.

## (3) Adjusted R²

$$
\overline{R}^2 = 1 - \frac{\frac{RSS}{n-k-1}}{\frac{TSS}{n-1}}
$$

RSS와 TSS를 각자의 자유도로 나누어 줌으로써 자유도 보정이 되지 않는 결정계수의 문제점을 해결한다.

RSS는 잔차제곱합이고 잔차 추정을 위해서는 $$b_0 \sim b_k$$를 알아야 하니 자유도는 $$n-k-1$$이 된다. TSS 추정을 위해서는 $$y$$ 평균을 알아야 하니 자유도는 $$n-1$$이 된다.

## 결정계수의 함의는 무엇일까?

결정계수는 자료의 성격에 따라 천차만별로 달라진다. 결정계수는 현재 가진 표본 자료를 어떤 회귀모형이 가장 잘 설명하고 있는지를 보여주는 지표일 뿐이다. 이를 통해 어떻게 모집단 회귀모형을 설정하는 것이 바람직한지에 대한 근거를 얻을 수 있다. 결정계수가 높은 모형이 연구 목적을 달성하기 위해 가장 바람직한 모형인 것은 아니다.

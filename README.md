# Minjong Sung — Economics Research

Public portfolio: https://minjtheninja.github.io/

## 직접 수정하는 법

GitHub에서 파일 열기 → 오른쪽 위 연필(✏️) 아이콘 → 수정 → **Commit changes**. 1~2분 뒤 사이트에 반영됨.

| 바꾸고 싶은 것 | 파일 |
|---|---|
| 홈 자기소개, 사진 | `pages/home.md` |
| 연구 목록 | `pages/research.md` |
| Notes 첫 화면 | `pages/notes.html` (과목별 최신 글을 자동으로 표시) |
| 과목별 글 | `_micro/`, `_macro/`, `_econometrics/`, `_r/` 폴더 (파일 하나 = 글 하나) |
| 과목별 주제 목록 | `_data/topics.yml` |
| Notes 하위 메뉴 | `_data/notes.yml` |
| AI exposure 글 | `pages/ai-exposure.md` |
| 상단 메뉴 | `_data/nav.yml` |
| 이름, 사이트 설명 | `_config.yml` |
| 색, 글꼴, 폭 | `assets/style.css` 맨 위 `:root` |

`_layouts/`, `assets/site.js`는 틀이라서 보통 건드릴 필요 없음.

### 글쓰기 문법 (Markdown)

```markdown
## 큰 제목
### 작은 제목
**굵게**   *기울임*
[링크 글자](https://example.com)
- 목록
> 강조 상자
---          ← 점선 구분선 (위아래에 빈 줄 필요)
```

### 사진 넣기

1. `assets` 폴더 → **Add file → Upload files** 로 `photo.jpg` 올리기
2. `pages/home.md` 의 `photo:` 줄을 `photo: /assets/photo.jpg` 로 바꾸기

### 새 글 올리기

1. `_templates/note.md` 내용을 복사
2. 과목 폴더(`_micro`, `_macro`, `_econometrics`) → **Add file → Create new file** → 파일 이름은 영어로 (`omitted-variable-bias.md` → 주소가 `/notes/econometrics/omitted-variable-bias/`)
3. 붙여넣고 제목, 날짜, 주제, 요약, 본문을 채운 뒤 **Commit changes**

목록, 주제별 글 수, 목차, 이전/다음 글은 자동으로 만들어짐. 글 번호도 자동으로 붙음: 과목마다 오래된 글이 1번이고, 같은 날짜면 `part` 순서, 날짜 없는 글은 맨 앞. `series`가 같은 글끼리 이전/다음 글로 이어지고, `date`를 빼면 날짜가 표시되지 않음. 날짜가 미래면 그날이 지나고 다시 빌드될 때까지 보이지 않음. 한글 블로그에서 옮긴 글에는 `exported: true`를 쓰면 안내문이 나옴.

### 과목 전체를 비공개로 하기

`_config.yml`의 그 과목 줄에 `published: false`를 넣으면 글이 사이트에서 빠지고, 지우면 다시 공개됨. 이 저장소는 공개라서 GitHub의 원본 파일은 그대로 보임.

### R 분석 올리기

1. `assets/r` 폴더에 R 파일, 결과보고서(PDF나 HTML), 그래프를 올리기
2. `_templates/r-analysis.md` 내용을 복사해 `_r` 폴더에 새 파일로 만들기 (예: `_r/wage-gap.md`)
3. `files:` 아래에 올린 파일 이름을 적으면 글 맨 아래에 파일 목록이 나옴

이 저장소는 공개라서 올린 파일은 누구나 받을 수 있음. 재배포가 금지된 원자료는 올리지 않기.

### 새 페이지 만들기

`pages/teaching.md` 파일을 만들고 맨 위에 아래를 붙인 뒤 내용을 쓰고, `_data/nav.yml`에 메뉴를 추가.

```
---
layout: page
title: Teaching
permalink: /teaching/
---
```

### 주의

- 파일 맨 위 `---` 사이의 설정 줄은 지우지 않기.
- `{#limits}` 같은 표시는 다른 곳의 링크가 가리키는 이름표라서 그대로 두기.
- `cps-duration.html`은 `render_chapter.py`가 만드는 파일. 글을 바꾸려면 `chapter.template.html`도 같이 바꿔야 함.
- 저장했는데 반영이 안 되면 저장소의 **Actions** 탭에서 빌드 오류 확인.

## Reproduce the CPS analysis

1. Obtain the official [Basic Monthly CPS files and layouts](https://www.census.gov/data/datasets/time-series/demo/cps/cps-basic.html) for 2011–2025. October 2025 is absent; do not bridge the missing adjacent-month pairs. Use corrected January–July 2020 source files where available.
2. Obtain the [2018 Census occupation workbook](https://www2.census.gov/programs-surveys/demo/guidance/industry-occupation/2018-occupation-code-list-and-crosswalk.xlsx).
3. Install dependencies from `requirements.txt`.
4. Run:

```sh
python build_panel.py --cps-dir /path/to/monthly-zips --crosswalk /path/to/2018-occupation-code-list-and-crosswalk.xlsx
python analyze.py
python render_chapter.py
```

The maintained generator writes `cps-duration.html`, leaving the homepage intact. The downloadable `reproduction.zip` remains the archived 8 October 2026 analysis snapshot; maintained source files are in this repository.

The primary outcome is entry into an unambiguously below-BA occupation among linked baseline jobseekers. The conditional below-BA share among resolved reemployment events has a different denominator. Baseline weights are cross-sectional; person-cluster inference does not reproduce the complete CPS survey design. The 2025 education classification is applied throughout the historical period. No causal duration or occupational-concession effect is identified.

## Verification and changes

1 November 2026: connected the research index, notebook and journal; clarified exposure wording; preserved the existing CPS numerical outputs; separated the report generator from the homepage. Changes to presentation and retrospective explanation do not constitute a new empirical analysis.

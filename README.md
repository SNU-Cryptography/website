# 천정희 교수 연구실 웹사이트

지금 XE 사이트(web.math.snu.ac.kr/~jhcheon/xe2)를 GitHub Pages 정적 사이트로 옮기면 어떻게 되는지 보여 주는 데모입니다. 지금 사이트처럼 교수님 홈페이지 형식이고 메뉴도 같습니다(홈, 약력, 논문, 연구실, 지원 안내, 자료). 내용은 2026-12-19에 지금 사이트에서 그대로 옮겼습니다.

## 디자인 후보

같은 데이터로 두 디자인을 만들 수 있고, 색은 둘 다 SNU Blue(`#0f0f70`)입니다.

| 후보 | 모양 | 빌드 |
|---|---|---|
| A. 클래식 교수 홈페이지 | 흰 바탕, 왼쪽에 사진과 연락처, 오른쪽에 연구 분야와 최근 논문 | `jekyll build` |
| C. 연구 쇼케이스 | SNU Blue 첫 화면에 동형암호 그림, 아래에 연구 분야와 최근 논문 | `jekyll build --config _config.yml,_config_c.yml` |

첫 화면만 `_includes/a-index.html`, `_includes/c-index.html`로 다르고, 나머지 페이지는 같은 틀에 색만(`assets/a.css`, `assets/c.css`) 다릅니다. 제안 내용은 [lab-management의 proposal.md](https://github.com/SNU-Cryptography/lab-management/blob/main/docs/proposal.md#웹사이트)에 있습니다.

## 내용 고치기

HTML을 몰라도 됩니다. 아래 파일 하나만 고치면 해당 페이지가 바뀝니다. GitHub 웹 화면에서 연필 아이콘으로 고칠 수 있습니다.

| 바꿀 것 | 파일 |
|---|---|
| 새 논문 | `_data/publications.yml` 맨 위에 항목 하나 추가 (번호는 자동) |
| 입학, 졸업 | `_data/members.yml` |
| 연구실 소개, 교수님 약력·사진, 지원 안내, CKKS 커리큘럼, 연락처 | `_data/site.yml` (사진 파일은 `assets/`) |
| 강연, 기사, 링크 | `_data/materials.yml` |
| 메뉴 이름 등 짧은 문구 | `_data/i18n.yml` |

한국어 페이지는 `/`, 영어 페이지는 `/en/` 아래에 있고 같은 데이터 파일을 씁니다.

## 확인이 필요한 것

- `(번역)`, `(Translated)` 표시가 붙은 글은 원래 한 언어로만 있던 것을 번역한 초안입니다. 검토한 뒤 표시를 지웁니다.
- `year_inferred: true`인 논문 16편은 원래 사이트에 연도가 없어 앞뒤 논문으로 연도를 추정했습니다.
- 원래 사이트의 링크가 깨진 논문 6편(161, 143, 27, 25, 13, 11번)은 링크를 비워 두었습니다. 27, 25, 13, 11번은 학과 서버에 있던 PDF라 옮겨 와야 합니다.
- 교수님 사진은 지금 사이트의 사진(2017년)을 그대로 썼습니다.

## 미리 보기

```sh
jekyll serve      # A, http://localhost:4000
jekyll serve --config _config.yml,_config_c.yml   # C
```

## 배포

`main`에 push하면 `.github/workflows/pages.yml`이 A와 C를 빌드해 GitHub Pages에 올립니다.

| 주소 | 내용 |
|---|---|
| `/` | 디자인 고르는 페이지 (`_chooser/index.html`) |
| `/a/` | A. 클래식 교수 홈페이지 |
| `/c/` | C. 연구 쇼케이스 |

처음 한 번만 설정이 필요합니다: 저장소를 공개(public)로 바꾸고, Settings → Pages → Source를 "GitHub Actions"로 둡니다. GitHub 무료 플랜의 Pages는 공개 저장소에서만 됩니다.

디자인을 하나로 정하면 워크플로가 그 디자인만 루트(`/`)에 빌드하게 바꾸고, `_config.yml`의 `demo`를 `false`로 바꿉니다.

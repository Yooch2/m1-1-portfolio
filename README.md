# 유창희 포트폴리오

HTML, CSS, JavaScript만으로 만든 반응형 포트폴리오 웹사이트입니다.
프레임워크와 라이브러리는 쓰지 않았습니다.

## 배포 주소

https://Yooch2.github.io/m1-1-portfolio/

## 사용 기술

- HTML5 (시맨틱 태그, 폼 접근성)
- CSS3 (커스텀 속성, Flexbox, Grid, 미디어 쿼리, 모바일 퍼스트)
- JavaScript (ES6+, 화살표 함수, 구조분해 할당, 템플릿 리터럴, fetch, async/await, localStorage, IntersectionObserver)
- GitHub REST API, GitHub Pages

## 폴더 구조

```
portfolio/
├─ index.html
├─ css/style.css
├─ js/main.js
├─ images/profile.jpg
└─ README.md
```

## 구현한 기능

| 구분 | 내용 |
|---|---|
| 구조 | Hero · About · Skills · Projects · Contact · Footer 6개 구역 |
| 내비게이션 | 앵커 링크로 구역 이동, 모바일에서는 햄버거 메뉴로 열고 닫기 |
| 스크롤 | 부드러운 스크롤, 맨 위로 버튼, 스크롤 위치에 따른 헤더 배경 변경 |
| 다크 모드 | CSS 변수 교체 방식, localStorage에 저장해 새로고침 후에도 유지 |
| 애니메이션 | IntersectionObserver로 구역이 화면에 들어오면 나타남 |
| 폼 | 빈 칸·이메일 형식 검사, 칸 아래 에러 문구, 제출 시 성공 문구 |
| API | GitHub 저장소를 카드로 표시, 로딩 · 성공 · 에러 · 빈 상태 4가지 화면 |
| 반응형 | 모바일 퍼스트로 작성하고 768px · 1024px에서 확장 |

### 상태 → 렌더링 흐름 3가지

| 이벤트 | 상태 변경 | 화면 업데이트 |
|---|---|---|
| 테마 버튼 클릭 | `theme` 값 전환 + localStorage 저장 | `<html data-theme>` 변경 → CSS 변수 전체 교체 |
| 페이지 진입 / 다시 시도 | `projectState.status` 변경 | Projects 섹션을 로딩 · 성공 · 에러 · 빈 상태 중 하나로 다시 그림 |
| 폼 입력 / 제출 | 칸별 검증 결과 계산 | 칸 아래 에러 문구와 빨간 테두리 표시 · 제거 |

## 기준값

가이드의 기본값을 그대로 사용했습니다.

- 맨 위로 버튼: 스크롤 300px 이상 (`SCROLL_TOP_POINT`)
- 헤더 배경 변경: 스크롤 60px 이상 (`NAV_CHANGE_POINT`)
- 스크롤 애니메이션 threshold: 0.2 (`REVEAL_THRESHOLD`)

## 스크린샷

### 데스크톱
![데스크톱 화면](images/screenshot-desktop.png)

### 모바일 (햄버거 메뉴 열림)
![모바일 화면](images/screenshot-mobile.png)

### 다크 모드
![다크 모드 화면](images/screenshot-dark.png)

## 참고

- GitHub API는 로그인 없이 사용하면 시간당 60회로 제한됩니다. 한도를 넘으면 에러 화면이 나타나며, 잠시 후 "다시 시도" 버튼을 누르면 정상적으로 불러옵니다.
- 프로젝트 카드는 포크한 저장소와 보관(archived) 처리한 저장소를 제외하고, 최근 커밋이 있었던 순서로 표시됩니다.

# Anki — Personal Portfolio

> HTML, CSS, JavaScript로 직접 제작한 반응형 개인 포트폴리오  
> Codyssey AI/SW 미션 1-1 결과물

<p align="center">
  <strong>
    <a href="https://dksrlgusrnt-design.github.io/codyssey3Anki/">배포 사이트 바로가기</a>
    ·
    <a href="https://github.com/dksrlgusrnt-design/codyssey3Anki">GitHub 저장소</a>
  </strong>
</p>

---

## 1. 프로젝트 소개

Anki Personal Portfolio는 나를 소개하고 학습한 기술과 프로젝트를 보여주기 위해 제작한 개인 포트폴리오 웹사이트다.

이번 미션에서는 외부 프레임워크 없이 순수 HTML, CSS, JavaScript를 사용해 반응형 웹페이지를 구성하고, 사용자 이벤트에 따른 DOM 조작과 화면 업데이트, GitHub API 연동 및 GitHub Pages 배포를 구현했다.

| 항목 | 내용 |
|---|---|
| 프로젝트 | Anki Personal Portfolio |
| 과정 | Codyssey AI/SW 학습 |
| 미션 | 미션 1-1 — 나를 소개하는 웹페이지 처음부터 만들기 |
| 개발 기술 | HTML5, CSS3, Vanilla JavaScript |
| 개발 환경 | Windows 11, WSL Ubuntu, Visual Studio Code |
| 버전 관리 | Git, GitHub |
| 배포 | GitHub Pages |
| 웹사이트 | [배포 사이트 바로가기](https://dksrlgusrnt-design.github.io/codyssey3Anki/) |
| 저장소 | [codyssey3Anki](https://github.com/dksrlgusrnt-design/codyssey3Anki) |

## 2. 미션 목표와 구현 방향

공식 미션의 핵심 목표는 HTML, CSS, JavaScript의 역할을 구분해 이해하고, **사용자 이벤트 → 상태 변경 → DOM 업데이트 → 화면 렌더링**의 흐름을 직접 구현하는 것이다.

**개념 설명자료:** [웹 개발 핵심 개념 정리 문서 열기](docs/web-development-concepts.md)

| 기술 | 역할 | 프로젝트 적용 |
|---|---|---|
| HTML | 웹페이지 구조와 콘텐츠 | Header, Navigation, Main, Section, Footer |
| CSS | 화면 디자인과 배치 | CSS 변수, Flexbox, Grid, 미디어 쿼리 |
| JavaScript | 동작과 상호작용 | DOM 조작, 이벤트, API 호출, 필터, 폼 |

```text
사용자 동작(클릭 / 입력 / 스크롤)
             ↓
       JavaScript 이벤트
             ↓
       상태 또는 데이터 변경
             ↓
          DOM 업데이트
             ↓
        브라우저 화면 반영
```

---

# PART 1. 본미션 수행 내용

## 3. 본미션 구현 항목

### 3.1 프로젝트 기본 구성

HTML, CSS, JavaScript 파일을 역할에 따라 분리하고 외부 파일로 연결했다. VS Code와 Live Server를 이용해 개발 환경을 구성했다.

```text
codyssey3Anki/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── main.js
├── images/
│   └── profile.png
├── docs/
│   ├── web-development-concepts.md
│   └── images/
└── README.md
```

<p align="center">
  <img src="docs/images/vscode-project-workspace.png" alt="VS Code 프로젝트 파일 구조" width="760">
</p>

### 3.2 HTML 구조 및 페이지 구성

시맨틱 태그를 활용해 페이지의 구조를 구분하고, Header와 Footer를 포함한 주요 영역과 Hero, About, Skills, Projects, Contact 섹션을 구성했다.

| 영역 | 주요 내용 |
|---|---|
| Header / Navigation | 로고, 메뉴, 테마 전환 |
| Hero | 인사말 및 주요 소개 |
| About | 자기소개와 프로필 이미지 |
| Skills | 학습 기술 목록 |
| Projects | GitHub 저장소 목록 |
| Contact | 문의 양식 |
| Footer | 저작권 및 소셜 링크 |

<p align="center">
  <img src="docs/images/hero-desktop.png" alt="포트폴리오 첫 화면과 About 영역" width="760">
</p>

### 3.3 CSS 스타일링 및 반응형 디자인

CSS 변수로 색상과 디자인 요소를 관리하고 Flexbox와 Grid로 레이아웃을 구성했다.

- CSS 변수를 이용한 색상 및 디자인 관리
- Flexbox를 활용한 내비게이션과 자기소개 영역 구성
- Grid를 활용한 Skills 및 Projects 카드 배치
- 미디어 쿼리를 활용한 화면 크기별 레이아웃 변경
- 버튼과 카드의 Hover 및 Transition 효과
- 카드에 Box-shadow 적용

현재 CSS에 작성된 브레이크포인트는 768px와 480px이다.
공식 미션 PDF의 예시 기준(768px, 1024px)과는 다르므로,
README에는 실제 코드 기준을 기록했다.

#### 3.3.1 Hero 버튼 Hover 및 Transition

Hero 영역의 버튼에 마우스를 올리면 배경색과 테두리색이
주황색에서 네온 그린으로 변경되도록 구현했다.

`transition: 0.3s`를 적용해 색상 변화가 부드럽게 진행되도록 했다.

| Hover 적용 전 | Hover 적용 후 |
|---|---|
| <img src="docs/images/hero-button-normal.png" width="100%" alt="Hero 버튼 기본 상태"> | <img src="docs/images/hero-button-hover.png" width="100%" alt="Hero 버튼 Hover 상태"> |

#### 3.3.2 Skills 카드 Hover 효과

Skills 영역의 기술 카드에 마우스를 올리면 카드가 위로 8px 이동하고
테두리색이 네온 그린으로 변경되도록 구현했다.

`transition`을 이용해 위치와 테두리색의 변화가 자연스럽게 나타나도록 했다.

| Hover 적용 전 | Hover 적용 후 |
|---|---|
| <img src="docs/images/skills-card-normal.png" width="100%" alt="Skills 카드 기본 상태"> | <img src="docs/images/skills-card-hover.png" width="100%" alt="Skills 카드 Hover 상태"> |

#### 3.3.3 Projects 카드 Hover 및 Box-shadow

Projects 영역의 프로젝트 카드에 마우스를 올리면 카드가 위로 6px 이동하고
테두리색이 네온 그린으로 변경되도록 구현했다.

또한 `box-shadow`를 적용해 카드 주변에 은은한 그림자 효과가 나타나도록 했다.

| Hover 적용 전 | Hover 적용 후 |
|---|---|
| <img src="docs/images/projects-section.png" width="100%" alt="Projects 카드 기본 상태"> | <img src="docs/images/projects-card-hover.png" width="100%" alt="Projects 카드 Hover 및 그림자 효과"> |

이를 통해 버튼과 카드에 사용자 동작에 반응하는 시각적 피드백을 구현했다.

### 3.4 JavaScript DOM 및 이벤트 처리

- `querySelector`, `querySelectorAll`을 이용한 요소 선택
- `addEventListener`를 이용한 이벤트 연결
- `textContent`, `innerHTML`을 이용한 콘텐츠 변경
- `classList.add()`, `remove()`, `toggle()`을 이용한 클래스 조작
- 클릭, 입력, 제출, 스크롤 이벤트 처리

#### 3.4.1 DOM 요소 선택 (querySelector / querySelectorAll)

- `querySelector()`를 사용하여 클래스 선택자와 일치하는 첫 번째 HTML 요소를 선택
- `querySelectorAll()`을 사용하여 여러 HTML 요소를 NodeList 형태로 선택
- 선택한 요소를 이후 이벤트 처리 및 화면 조작에 활용

**실습 및 작동 검증**

- `document.querySelector(".nav-menu")` 실행 결과 `<ul class="nav-menu">` 요소가 정상적으로 선택되는 것을 확인
- `document.querySelectorAll(".section, .hero")` 실행 결과 총 5개의 HTML 요소가 NodeList 형태로 반환되는 것을 확인
- Chrome 개발자 도구(Console)를 이용하여 실제 웹페이지에서 DOM 요소 선택 결과를 검증

**검증 결과**

- `querySelector()`: 메뉴 요소 1개 선택 확인
- `querySelectorAll()`: 페이지 구성 요소 5개 선택 확인
- 두 메서드 모두 정상 작동 확인

<img src="docs/images/dom-element-selection.png" width="100%">

#### 3.4.2 이벤트 연결 (addEventListener)

- `addEventListener()`를 사용하여 HTML 요소에 이벤트 연결
- `"click"` 이벤트를 통해 사용자의 버튼 클릭 감지
- 이벤트 발생 시 지정된 JavaScript 함수 실행
- 다크모드 및 라이트모드 전환 기능에 클릭 이벤트 적용

**실습 및 작동 검증**

- `document.getElementById("theme-toggle").click()` 명령어를 실행하여 테마 버튼의 클릭 이벤트 발생 확인
- 클릭 이벤트 실행 후 라이트모드에서 다크모드로 화면이 변경되는 것을 확인
- 동일한 명령어를 다시 실행하여 반대 테마로 전환되는 것을 확인
- 브라우저 개발자 도구(Console)와 실제 웹페이지 화면을 통해 작동 결과 검증

**이벤트 처리 과정**

```mermaid
flowchart TD
    A["① 사용자 테마 버튼 클릭"] --> B["② addEventListener('click')<br/>클릭 이벤트 감지"]
    B --> C["③ classList.contains()<br/>현재 테마 확인"]
    C --> D["④ applyTheme(newTheme)<br/>반대 테마 결정 및 적용"]
    D --> E["⑤ localStorage.setItem()<br/>선택한 테마 저장"]
```

**검증 결과**

- 클릭 이벤트 정상 실행 확인
- 다크모드 및 라이트모드 전환 확인
- 테마 설정 저장 기능 확인

**실제 작동 증빙**

<img src="docs/images/dom-event-listener-evidence.png" width="100%">

##### 3.4.3 DOM 요소 내용 읽기 및 변경 (textContent)

- `document.querySelector()`를 사용하여 프로젝트 카드의 제목 요소 선택
- `textContent` 속성으로 기존 텍스트 내용 확인
- `textContent`에 새로운 문자열을 할당하여 DOM 요소의 내용 변경
- 개발자 도구(Console)에서 실행한 결과가 실제 웹페이지에 반영되는 것을 확인

**실습 및 작동 검증**

- 기존 프로젝트 제목: `codyssey3Anki`
- 변경 테스트: `textContent 작동 테스트`
- 콘솔 실행 결과와 실제 화면의 변경 결과 확인

![textContent DOM 조작 테스트](docs/images/dom-textcontent-test.png)

##### 3.4.4 DOM 요소 동적 생성 및 추가 (createElement, appendChild)

- `document.createElement()`를 사용하여 새로운 HTML 요소 생성
- `classList.add()`를 이용하여 CSS 클래스 지정
- `textContent`를 활용하여 생성한 요소에 텍스트 입력
- `append()`를 이용하여 부모 요소 내부에 자식 요소 배치
- `appendChild()`를 사용하여 완성된 카드를 프로젝트 목록에 추가

**실습 및 작동 검증**

- 개발자 도구(Console)에서 새로운 프로젝트 카드 생성
- 제목과 설명 요소를 동적으로 구성
- `appendChild()` 실행 후 실제 웹페이지에 카드가 추가되는 것을 확인

![DOM 요소 동적 생성 및 추가 테스트](docs/images/dom-createelement-appendchild.png)

### 3.5 필수 인터랙션 구현

| 기능 | 구현 내용 |
|---|---|
| 햄버거 메뉴 | 모바일 메뉴 열기 및 닫기 |
| 부드러운 스크롤 | 메뉴 클릭 시 해당 섹션으로 이동 |
| 스크롤 탑 버튼 | 페이지 상단으로 이동 |
| 내비게이션 스타일 | 스크롤 위치에 따른 스타일 변경 |
| 다크모드 | 테마 전환 및 설정 저장 |
| 스크롤 애니메이션 | IntersectionObserver 활용 |

### 3.6 Contact 폼 UX 및 유효성 검사

본미션의 폼 요구사항에 맞춰 이름, 이메일, 메시지 입력 필드와 필수값·이메일 형식 검사를 구현했다. 오류 메시지는 입력 필드 근처에 표시하도록 구성했다.

<p align="center">
  <img src="docs/images/contact-form-validation.png" alt="Contact 입력 검증 안내" width="620">
</p>

### 3.7 GitHub API 연동 및 프로젝트 렌더링

GitHub REST API에서 공개 저장소 데이터를 요청하고 Projects 영역에 동적으로 표시했다.

```text
https://api.github.com/users/dksrlgusrnt-design/repos?sort=updated&per_page=6
```

- `fetch()`와 `async/await`를 이용한 비동기 데이터 요청
- `try/catch`를 이용한 오류 처리
- `map()`을 활용한 프로젝트 카드 생성
- 템플릿 리터럴을 이용한 HTML 구성
- 로딩, 성공, 오류, 빈 상태 구분
- 오류 발생 시 재시도 기능 제공

<p align="center">
  <img src="docs/images/projects-section.png" alt="GitHub API로 불러온 프로젝트 목록" width="760">
</p>

---

# PART 2. 보너스 과제 수행 내용

## 4. 보너스 과제 구현

공식 미션 PDF에서 선택 과제로 제시한 네 가지 항목을 구분해 정리했다.

### BONUS 01. 프로젝트 필터링

GitHub API로 가져온 프로젝트 배열에 `filter()`를 적용해 언어별로 프로젝트를 필터링했다.

- 전체 프로젝트 및 언어별 필터 버튼
- 선택한 언어에 해당하는 프로젝트만 렌더링
- 언어 정보가 없는 프로젝트 처리

**핵심 학습:** 배열의 조건 검색과 필터링.
**증빙:** 현재 보유한 Projects 캡처는 프로젝트 카드 표시를 보여주지만, 필터 버튼을 선택한 상태를 직접 증명하지는 않는다. 필터별 화면 캡처는 추가 확보가 필요하다.

### BONUS 02. 타이핑 효과

Hero 영역의 소개 문구가 한 글자씩 나타나도록 구현했다.

- `textContent`를 이용한 텍스트 변경
- `charAt()`을 이용한 문자 추출
- `setTimeout()`을 이용한 반복 실행

<p align="center">
  <img src="docs/images/hero-desktop.png" alt="타이핑 문구가 표시된 Hero 화면" width="760">
</p>

### BONUS 03. 폼 실제 전송

Formspree를 연동해 문의 폼의 메시지를 실제 이메일로 전송했다.

- Formspree 외부 서비스 연동
- 폼 데이터 전송
- 전송 결과 처리
- 실제 이메일 수신 확인

<p align="center">
  <img src="docs/images/formspree-dashboard.png" alt="Formspree 대시보드 제출 내역" width="760">
</p>

<p align="center">
  <img src="docs/images/formspree-email-received.png" alt="테스트 이메일 수신 화면" width="760">
</p>

**검증 결과:** 실제 테스트 이메일 수신을 확인했다.

### BONUS 04. 시스템 다크모드 감지

`window.matchMedia("(prefers-color-scheme: dark)")`를 사용해 운영체제의 색상 테마 설정을 감지하도록 구현했다.

- 사용자가 직접 선택한 테마가 `localStorage`에 저장되어 있으면 저장된 테마를 우선 적용
- 저장된 테마가 없으면 운영체제의 색상 테마 설정을 적용
- 사용자가 직접 테마를 변경하면 선택한 값을 `localStorage`에 저장
- 운영체제 테마 변경 이벤트는 별도 사용자 설정이 없을 때 반영

**동작 확인 결과**

브라우저 개발자 도구에서 다음 항목을 확인했다.

| 확인 항목 | 결과 |
|---|---|
| 운영체제 다크모드 감지 | `false` |
| localStorage 저장값 | `"dark"` |
| 실제 웹페이지 표시 | 다크모드 |

운영체제는 라이트 모드로 감지되었지만, 이전에 사용자가 저장한 다크모드 설정이 우선 적용되어 웹페이지가 다크모드로 표시되는 것을 확인했다.

이는 사용자 설정을 운영체제 설정보다 우선하도록 구현한 결과다.

**검증 범위:** 운영체제 테마 감지 결과와 저장된 사용자 테마의 우선 적용을 확인했다. 운영체제 테마 변경 이벤트 자체의 실시간 동작은 테스트 환경 제약으로 별도 검증하지 못했다.

<p align="center">
  <img src="docs/images/theme-preference-check.png" alt="운영체제 테마 감지 및 localStorage 저장값 확인" width="900">
</p>

---

# PART 3. 검증 및 배포

## 5. 테스트 및 검증

| 항목 | 구현 / 테스트 내용 | 확인 상태 |
|---|---|---|
| 페이지 구성 | Hero, About, Skills, Projects, Contact, Footer | 화면 확인 |
| GitHub API | 저장소 데이터 조회 및 카드 표시 | 확인 |
| 프로젝트 필터 | 전체 및 언어별 필터링 | 동작 확인 기록 있음, 캡처 추가 필요 |
| 타이핑 효과 | Hero 문구 순차 출력 | 동작 확인 |
| 문의 폼 | 필수값 및 이메일 형식 검사 | 확인 |
| 실제 이메일 전송 | Formspree 이메일 수신 | 실제 수신 확인 |
| 테마 전환 | 수동 전환 및 localStorage 저장 | 확인 |
| 시스템 테마 변경 이벤트 | 운영체제 설정 변경에 따른 자동 전환 | 미검증 |
| 반응형 레이아웃 | 미디어 쿼리 적용 | 코드 확인, 모바일 캡처 추가 필요 |
| GitHub Pages | 사이트 배포 및 접근 | 배포 화면 확인 |

## 6. GitHub Pages 배포

GitHub Pages를 이용해 완성한 포트폴리오를 외부에서 접속할 수 있도록 배포했다.

<p align="center">
  <img src="docs/images/github-pages-settings.png" alt="GitHub Pages 설정 화면" width="760">
</p>

<p align="center">
  <img src="docs/images/github-pages-deploy.png" alt="GitHub Pages 배포 화면" width="760">
</p>

**배포 사이트:** [Anki Personal Portfolio 바로가기](https://dksrlgusrnt-design.github.io/codyssey3Anki/)

## 7. 개발 환경 및 사용 기술

| 구분 | 사용 기술 |
|---|---|
| 마크업 | HTML5 |
| 스타일 | CSS3 |
| 프로그래밍 | Vanilla JavaScript (ES6+) |
| 데이터 연동 | GitHub REST API |
| 폼 전송 | Formspree |
| 에디터 | Visual Studio Code |
| 개발 환경 | Windows 11, WSL Ubuntu |
| 버전 관리 | Git, GitHub |
| 배포 | GitHub Pages |

외부 프레임워크(React, Vue, jQuery, Bootstrap, Tailwind CSS 등)를 사용하지 않고 순수 HTML, CSS, JavaScript로 구현했다.

## 8. 개발 작업 화면

<p align="center">
  <img src="docs/images/vscode-project-workspace.png" alt="VS Code 프로젝트 작업 화면" width="760">
</p>

<p align="center">
  <img src="docs/images/vscode-terminal-workspace.png" alt="VS Code 터미널 작업 화면" width="760">
</p>

## 9. 학습 정리

이번 미션을 통해 HTML, CSS, JavaScript의 역할을 구분하고, 브라우저에서 하나의 웹페이지로 연결되는 과정을 직접 구현했다.

- 시맨틱 HTML을 이용한 웹페이지 구조 설계
- Flexbox와 Grid를 활용한 레이아웃 구현
- 미디어 쿼리를 이용한 반응형 화면 구성
- JavaScript 이벤트와 DOM 조작
- 배열 메서드 `map()`, `filter()` 활용
- `fetch()`와 `async/await`를 이용한 비동기 데이터 처리
- 로딩, 성공, 오류, 빈 상태 구분
- `localStorage`를 이용한 사용자 설정 유지
- Git과 GitHub를 이용한 버전 관리 및 GitHub Pages 배포

**개념 설명자료:** [웹 개발 핵심 개념 정리 문서 열기](docs/web-development-concepts.md)

---

## 10. 추가 확보가 필요한 증빙 자료

현재 확보된 캡처는 확인 가능한 기능과 개발·배포 과정을 중심으로 배치했다. 다만 아래 항목은 기존 캡처만으로 기능의 세부 동작을 충분히 입증하지 못하므로, 실제 화면에서 추가 캡처한 뒤 넣는 것이 정확하다.

- 모바일 화면에서 햄버거 메뉴가 열린 상태
- 모바일 너비에서 카드와 섹션이 재배치된 화면
- 다크모드와 라이트모드 각각의 화면
- 언어 필터 버튼을 눌러 결과가 바뀐 화면 (전체 / CSS / HTML)
- 로딩 또는 오류 상태 화면 (실제 발생시킨 경우에 한함)

> 이 문서는 현재 확보된 화면과 확인 기록을 기준으로 작성했다. 확보되지 않은 화면이나 검증하지 못한 동작을 증빙한 것처럼 표시하지 않았다.

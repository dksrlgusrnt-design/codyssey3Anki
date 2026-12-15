# Anki — Personal Portfolio

> HTML, CSS, JavaScript로 직접 제작한 반응형 개인 포트폴리오  
> Codyssey 미션 1-1 결과물

<p align="center">
  <img src="docs/images/hero-desktop.png" alt="Anki 포트폴리오 첫 화면" width="760">
</p>

<p align="center">
  **[배포 사이트 바로가기](https://dksrlgusrnt-design.github.io/codyssey3Anki/)** ·
  **[GitHub 저장소](https://github.com/dksrlgusrnt-design/codyssey3Anki)**
</p>

---

## 1. 프로젝트 소개

Anki Personal Portfolio는 나를 소개하고 학습한 기술과 프로젝트를 보여주기 위해 제작한 개인 포트폴리오 웹사이트다.

이번 작업에서는 HTML로 콘텐츠 구조를 만들고, CSS로 디자인과 반응형 레이아웃을 구성했으며, JavaScript로 사용자 이벤트와 동적인 화면 변화를 구현했다. 기본적인 정적 페이지에 그치지 않고 GitHub API를 이용한 프로젝트 목록 표시, 언어별 필터, 문의 폼 전송, 테마 전환 등 실제 웹사이트에서 사용하는 기능을 추가했다.

| 항목 | 내용 |
|---|---|
| 프로젝트 | Anki Personal Portfolio |
| 과정 | Codyssey AI/SW 학습 |
| 미션 | 미션 1-1 |
| 개발 기술 | HTML5, CSS3, Vanilla JavaScript |
| 개발 환경 | Windows 11, WSL Ubuntu, Visual Studio Code |
| 버전 관리 | Git, GitHub |
| 배포 | GitHub Pages |
| 웹사이트 | [https://dksrlgusrnt-design.github.io/codyssey3Anki/](https://dksrlgusrnt-design.github.io/codyssey3Anki/) |
| 저장소 | [codyssey3Anki](https://github.com/dksrlgusrnt-design/codyssey3Anki) |

## 2. 미션 목표와 구현 방향

이번 미션을 진행하며 웹페이지의 세 가지 핵심 기술이 어떤 역할을 하고, 서로 어떻게 연결되는지 직접 구현하는 데 초점을 맞췄다.

| 기술 | 역할 | 프로젝트 적용 |
|---|---|---|
| HTML | 웹페이지의 구조와 콘텐츠 | Header, Navigation, Main, Section, Footer 구성 |
| CSS | 화면 디자인과 배치 | 색상 변수, Flexbox, Grid, 반응형 디자인 |
| JavaScript | 동작과 상호작용 | 메뉴, 테마 전환, API 호출, 필터, 폼, 스크롤 이벤트 |

웹페이지의 동작은 다음 흐름으로 이해하고 구현했다.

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

<details>
<summary><strong>웹 개발 핵심 개념 설명자료 보기</strong> — 별도 문서로 열기</summary>

이 문서는 미션을 수행하면서 학습한 개념을 설명용으로 정리한 자료다. HTML·CSS·JavaScript의 역할부터 시맨틱 태그, Flexbox와 Grid, DOM, 이벤트, 배열 메서드, API, fetch/async-await, localStorage까지 설명한다.

**[웹 개발 핵심 개념 정리 문서 열기](docs/web-development-concepts.md)**

GitHub에서 새 탭으로 열려면 링크를 마우스 오른쪽 버튼으로 클릭한 뒤 **새 탭에서 링크 열기**를 선택하면 된다.

</details>

## 3. 페이지 구성 및 주요 기능

### 3.1 Header / Navigation

- 상단에 고정되는 내비게이션 구성
- 각 메뉴를 눌러 해당 섹션으로 이동
- 모바일 화면에서는 햄버거 메뉴로 전환
- 테마 전환 버튼 제공

### 3.2 Hero — 첫 화면

사이트의 첫인상과 핵심 소개 문구를 보여주는 영역이다. `Developer in Progress.` 문구에 타이핑 애니메이션을 적용했다.

<p align="center">
  <img src="docs/images/hero-desktop.png" alt="Hero 영역이 보이는 포트폴리오 화면" width="760">
</p>

브라우저에서 실제 페이지를 확인하며 개발자 도구도 함께 활용했다.

<p align="center">
  <img src="docs/images/hero-browser-inspection.png" alt="브라우저에서 포트폴리오와 개발자 도구를 확인하는 화면" width="760">
</p>

### 3.3 About — 자기소개

프로필 이미지와 소개 문구를 배치했다. 데스크톱에서는 이미지와 텍스트를 나란히 배치하고, 좁은 화면에서는 세로로 배치하도록 CSS를 구성했다.

### 3.4 Skills — 기술 및 학습 항목

CSS Grid를 활용해 학습 기술을 카드 형태로 배치했다. 화면 너비에 따라 4열, 2열, 1열로 바뀌도록 미디어 쿼리를 적용했다.

### 3.5 Projects — GitHub API 연동

GitHub REST API에서 공개 저장소 데이터를 요청하고, 응답받은 데이터를 프로젝트 카드로 화면에 표시한다.

- `fetch()`를 이용해 GitHub API 요청
- 응답 데이터의 저장소 이름, 설명, 언어, 주소 활용
- 로딩 / 오류 / 결과 없음 상태 처리
- Bonus 과제로 언어별 필터 기능 추가

<p align="center">
  <img src="docs/images/projects-section.png" alt="GitHub API를 통해 표시된 프로젝트 목록" width="760">
</p>

### 3.6 Contact — 문의 폼

이름, 이메일, 메시지를 입력하는 문의 폼을 만들었다. 입력값을 확인하고 Formspree 서비스와 연동해 실제 메시지를 전송하도록 구현했다.

<p align="center">
  <img src="docs/images/contact-form.png" alt="Contact 문의 폼 화면" width="620">
</p>

입력값이 비어 있는 상태에서 제출했을 때 사용자에게 안내가 표시되는 것도 확인했다.

<p align="center">
  <img src="docs/images/contact-form-validation.png" alt="문의 폼 입력 검증 안내 화면" width="620">
</p>

Formspree 대시보드에서 새 제출 내역을 확인했다.

<p align="center">
  <img src="docs/images/formspree-dashboard.png" alt="Formspree 대시보드의 새 제출 내역" width="760">
</p>

테스트 메시지가 실제 이메일로 수신된 화면이다.

<p align="center">
  <img src="docs/images/formspree-email-received.png" alt="Formspree 테스트 메시지 이메일 수신 화면" width="760">
</p>

### 3.7 Footer 및 편의 기능

- 소셜 링크 및 페이지 하단 정보
- 부드러운 섹션 스크롤
- 스크롤 위치에 따라 나타나는 상단 이동 버튼
- IntersectionObserver를 이용한 요소 노출 애니메이션

## 4. 보너스 과제

기본 포트폴리오에 추가해 구현한 보너스 기능이다.

### Bonus 1 — GitHub 프로젝트 언어 필터

GitHub API로 가져온 프로젝트 배열에 `filter()`를 적용했다. 전체 프로젝트 또는 CSS, HTML 등 언어를 선택해 해당 프로젝트만 다시 표시한다.

**확인한 항목**
- 전체 프로젝트 보기
- CSS 프로젝트 필터
- HTML 프로젝트 필터
- 언어 정보가 없는 프로젝트 표시

### Bonus 2 — Hero 타이핑 애니메이션

`setTimeout()`을 이용해 문구를 한 글자씩 출력한다.

```javascript
const typingText = document.getElementById("typing-text");
const typingMessage = "Developer in Progress.";
let typingIndex = 0;

function typeText() {
    if (typingIndex < typingMessage.length) {
        typingText.textContent += typingMessage.charAt(typingIndex);
        typingIndex++;
        setTimeout(typeText, 100);
    }
}

typeText();
```

### Bonus 3 — Formspree 문의 폼 연동

문의 폼 데이터를 Formspree로 전송하도록 연결했다. 폼 제출 후 실제 이메일이 수신되는 것까지 테스트했다. 위 Contact 영역의 Formspree 대시보드와 이메일 수신 캡처가 해당 기능의 증거다.

### Bonus 4 — 운영체제 테마 자동 감지

`window.matchMedia("(prefers-color-scheme: dark)")`로 운영체제의 다크 모드 설정을 확인한다.

- 사용자가 저장한 테마가 있으면 저장된 값을 우선 적용
- 저장된 값이 없으면 운영체제 테마 적용
- 사용자가 직접 테마를 바꾸면 `localStorage`에 선택 저장
- 운영체제 테마 변경 이벤트는 사용자가 별도 설정을 저장하지 않은 경우에 반영

**검증 범위:** 저장된 테마 우선 적용과 수동 테마 전환은 확인했다. 교육용 PC의 권한 제한으로 운영체제 테마 자체를 변경하는 이벤트 테스트는 수행하지 못했다.

## 5. 반응형 웹 구현

화면 크기에 따라 레이아웃이 달라지도록 CSS 미디어 쿼리를 사용했다.

| 화면 너비 | 적용 내용 |
|---|---|
| 기본(데스크톱) | Skills 4열, Projects 2열, 가로 내비게이션 |
| 768px 이하 | 모바일 메뉴, About 세로 배치, Skills 2열, Projects 1열 |
| 480px 이하 | Skills 1열, Hero 버튼 세로 배치, 프로필 이미지 크기 조정 |

```css
@media (max-width: 768px) {
    .skills-list {
        grid-template-columns: repeat(2, 1fr);
    }

    .project-grid {
        grid-template-columns: 1fr;
    }
}

@media (max-width: 480px) {
    .skills-list {
        grid-template-columns: 1fr;
    }
}
```

## 6. 기술 스택 및 개발 환경

| 구분 | 사용 기술 |
|---|---|
| 마크업 | HTML5 |
| 스타일 | CSS3 |
| 프로그래밍 | Vanilla JavaScript |
| 데이터 연동 | GitHub REST API |
| 폼 전송 | Formspree |
| 에디터 | Visual Studio Code |
| OS / 개발 환경 | Windows 11 + WSL Ubuntu |
| 버전 관리 | Git / GitHub |
| 배포 | GitHub Pages |

## 7. 프로젝트 폴더 구조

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
│   ├── images/
│   │   └── (README 본문에 배치된 실제 작업 캡처)
│   └── web-development-concepts.md
├── .gitignore
└── README.md
```

| 파일 | 역할 |
|---|---|
| `index.html` | 웹페이지 구조와 콘텐츠 |
| `css/style.css` | 색상, 레이아웃, 반응형 및 애니메이션 |
| `js/main.js` | 메뉴, 테마, API, 폼 및 이벤트 처리 |
| `images/profile.png` | 프로필 이미지 |
| `docs/web-development-concepts.md` | 웹 개발 개념 설명자료 |
| `docs/images/` | README 본문에 직접 표시하는 캡처 이미지 |

## 8. 수행 및 검증 내역

아래 표는 구현 내용과 실제로 확인한 범위를 구분해 정리했다.

| 항목 | 구현 / 테스트 내용 | 확인 상태 |
|---|---|---|
| 페이지 구성 | Hero, About, Skills, Projects, Contact, Footer | 구현 화면 확인 |
| GitHub API | 저장소 데이터 조회 및 카드 표시 | 목록 표시 확인 |
| 언어 필터 | All / CSS / HTML / 언어 정보 없음 | 각 필터 동작 확인 |
| 타이핑 효과 | Hero 문구 순차 출력 | 동작 확인 |
| 문의 폼 | Formspree 제출 및 이메일 수신 | 실제 수신 확인 |
| 테마 전환 | 수동 전환 및 localStorage 저장 | 확인 |
| 시스템 테마 감지 | 저장값 우선 적용 | 확인 |
| OS 테마 변경 이벤트 | 운영체제 설정을 바꾸어 이벤트 발생 확인 | 미검증 |
| GitHub Pages | 저장소 배포 설정 및 사이트 접근 | 배포 화면 확인 |
| 반응형 | CSS 미디어 쿼리 적용 | 코드 확인, 기기별 전수 테스트 여부는 별도 확인 필요 |

### GitHub Pages 배포 증거

GitHub 저장소의 Pages 설정 화면이다.

<p align="center">
  <img src="docs/images/github-pages-settings.png" alt="GitHub Pages 설정 화면" width="760">
</p>

배포 관련 화면도 함께 기록했다.

<p align="center">
  <img src="docs/images/github-pages-deploy.png" alt="GitHub Pages 배포 화면" width="760">
</p>

## 9. Git 및 배포

- 저장소: [dksrlgusrnt-design/codyssey3Anki](https://github.com/dksrlgusrnt-design/codyssey3Anki)
- 배포 사이트: [Anki Personal Portfolio](https://dksrlgusrnt-design.github.io/codyssey3Anki/)

일반적인 변경 반영 흐름은 다음과 같다.

```bash
git status
git add .
git commit -m "커밋 메시지"
git push origin main
```

개발 및 Git 작업 당시 사용한 VS Code 화면이다.

<p align="center">
  <img src="docs/images/vscode-project-workspace.png" alt="VS Code에서 프로젝트 파일을 편집하는 화면" width="760">
</p>

터미널 작업 화면도 함께 첨부했다.

<p align="center">
  <img src="docs/images/vscode-terminal-workspace.png" alt="VS Code 터미널 작업 화면" width="760">
</p>

## 10. 학습 정리

이번 미션을 통해 HTML, CSS, JavaScript의 역할을 나누어 이해하고, 각각이 브라우저에서 하나의 웹페이지로 연결되는 과정을 실습했다.

- 시맨틱 HTML로 페이지 구조를 의미에 맞게 구성
- Flexbox와 Grid로 레이아웃 구현
- 미디어 쿼리로 반응형 화면 구성
- JavaScript 이벤트와 DOM 조작으로 인터랙션 구현
- `fetch()`와 GitHub API로 외부 데이터 활용
- 로딩, 성공, 오류, 빈 상태를 구분해 화면에 표시
- `localStorage`로 사용자 테마 설정 유지
- Git과 GitHub를 이용한 버전 관리 및 GitHub Pages 배포

**개념 설명자료:** [웹 개발 핵심 개념 정리 문서](docs/web-development-concepts.md)

---

> 이 README는 구현 및 대화 중 확인된 테스트를 기준으로 작성했다. 직접 확인하지 못한 운영체제 테마 변경 이벤트 등은 미검증으로 명시했으며, 미션의 공식 세부 요구사항과 대조한 최종 체크는 별도로 진행해야 한다.

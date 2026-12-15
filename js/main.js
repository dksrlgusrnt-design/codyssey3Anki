
/* ========================================
   1. 다크모드 / 라이트모드 전환 및 상태 저장
======================================== */

// HTML 요소 가져오기
const themeToggle = document.getElementById("theme-toggle");

// 운영체제의 다크모드 설정 감지
const systemTheme = window.matchMedia(
    "(prefers-color-scheme: dark)"
);

// 저장된 테마 설정 불러오기
const savedTheme = localStorage.getItem("theme");

// 테마 적용 함수
function applyTheme(theme) {

    // 라이트모드 적용 여부 결정
    document.body.classList.toggle(
        "light-mode",
        theme === "light"
    );

    // 버튼 아이콘 변경
    updateThemeIcon();

}

// 현재 테마에 맞게 버튼 아이콘 설정
function updateThemeIcon() {

    const isLightMode =
        document.body.classList.contains("light-mode");

    themeToggle.textContent = isLightMode ? "🌙" : "☀";

}

// 저장된 테마가 있으면 저장된 설정 우선 적용
if (savedTheme === "light" || savedTheme === "dark") {

    applyTheme(savedTheme);

} else {

    // 저장된 설정이 없으면 시스템 설정 적용
    applyTheme(systemTheme.matches ? "dark" : "light");

}

// 테마 전환 버튼 클릭 이벤트
themeToggle.addEventListener("click", () => {

    // 현재 테마 확인
    const isLightMode =
        document.body.classList.contains("light-mode");

    // 반대 테마 적용
    const newTheme = isLightMode ? "dark" : "light";

    applyTheme(newTheme);

    // 사용자 선택을 로컬스토리지에 저장
    localStorage.setItem("theme", newTheme);

});

// 사용자가 직접 테마를 선택하지 않은 경우에만
// 운영체제 테마 변경을 자동으로 반영
systemTheme.addEventListener("change", (event) => {

    const currentSavedTheme = localStorage.getItem("theme");

    if (currentSavedTheme === null) {

        applyTheme(event.matches ? "dark" : "light");

    }

});

/* ========================================
   2. 모바일 메뉴 열기 / 닫기
======================================== */

// HTML 요소 가져오기
const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.querySelector(".nav-menu");

// 메뉴 닫기 함수
function closeMenu() {

    navMenu.classList.remove("active");

    menuToggle.textContent = "☰";

    menuToggle.setAttribute("aria-expanded", "false");

    menuToggle.setAttribute("aria-label", "메뉴 열기");

}

// 햄버거 버튼 클릭 이벤트
menuToggle.addEventListener("click", () => {

    // active 클래스 전환
    const isMenuOpen = navMenu.classList.toggle("active");

    // 접근성 속성 변경
    menuToggle.setAttribute("aria-expanded", isMenuOpen);

    // 버튼 아이콘 변경
    menuToggle.textContent = isMenuOpen ? "✕" : "☰";

    // 버튼 설명 변경
    menuToggle.setAttribute(
        "aria-label",
        isMenuOpen ? "메뉴 닫기" : "메뉴 열기"
    );

});

// 메뉴 항목 클릭 시 메뉴 닫기
navMenu.querySelectorAll("a").forEach((link) => {

    link.addEventListener("click", closeMenu);

});


/* ========================================
   3. GitHub 프로젝트 자동 불러오기 및 언어별 필터링
======================================== */

// HTML 요소 가져오기
const projectStatus = document.getElementById("project-status");
const projectList = document.getElementById("project-list");
const projectFilters = document.getElementById("project-filters");

// GitHub 계정 정보
const githubUsername = "dksrlgusrnt-design";

// 전체 프로젝트 데이터를 저장할 변수
let repositories = [];

// 프로젝트 카드 화면에 표시하는 함수
function renderProjects(selectedLanguage = "all") {

    // 기존 프로젝트 카드 초기화
    projectList.replaceChildren();

    // filter()를 이용해 선택한 언어의 프로젝트만 추출
    const filteredRepositories = repositories.filter((repo) => {

        const language = repo.language || "언어 정보 없음";

        return selectedLanguage === "all" ||
               language === selectedLanguage;

    });

    // 검색 결과가 없는 경우
    if (filteredRepositories.length === 0) {

        projectStatus.textContent =
            "선택한 언어의 프로젝트가 없습니다.";

        return;

    }

    // 필터링된 프로젝트 카드 생성
    filteredRepositories.forEach((repo) => {

        // 카드 요소 생성
        const card = document.createElement("article");
        card.classList.add("project-card");

        // 프로젝트 제목
        const title = document.createElement("h3");
        title.textContent = repo.name;

        // 프로젝트 설명
        const description = document.createElement("p");
        description.textContent =
            repo.description || "프로젝트 설명이 없습니다.";

        // 프로그래밍 언어
        const language = document.createElement("span");
        language.textContent =
            repo.language || "언어 정보 없음";

        // 별 개수
        const stars = document.createElement("span");
        stars.textContent = `⭐ ${repo.stargazers_count}`;

        // GitHub 바로가기
        const link = document.createElement("a");
        link.href = repo.html_url;
        link.textContent = "GitHub 바로가기";
        link.target = "_blank";
        link.rel = "noopener noreferrer";

        // 카드에 요소 추가
        card.append(title, description, language, stars, link);

        // 프로젝트 목록에 카드 추가
        projectList.appendChild(card);

    });

    // 현재 표시된 프로젝트 개수
    projectStatus.textContent =
        `총 ${filteredRepositories.length}개의 프로젝트를 표시하고 있습니다.`;

}

// 언어별 필터 버튼 생성 함수
function createLanguageFilters() {

    // 전체 버튼은 HTML에 이미 있으므로 나머지 버튼만 제거
    projectFilters
        .querySelectorAll('.filter-btn:not([data-language="all"])')
        .forEach((button) => button.remove());

    // 프로젝트에서 사용된 언어 목록 추출
    const languages = [
        ...new Set(
            repositories.map((repo) =>
                repo.language || "언어 정보 없음"
            )
        )
    ];

    // 언어별 버튼 생성
    languages.forEach((language) => {

        const button = document.createElement("button");

        button.type = "button";
        button.classList.add("filter-btn");
        button.dataset.language = language;
        button.textContent = language;
        button.setAttribute("aria-pressed", "false");

        // 버튼 클릭 이벤트
        button.addEventListener("click", () => {

            // 선택된 언어에 해당하는 프로젝트 표시
            renderProjects(language);

            // 선택된 버튼 디자인 변경
            updateActiveFilter(button);

        });

        projectFilters.appendChild(button);

    });

}

// 현재 선택된 필터 버튼 표시 함수
function updateActiveFilter(selectedButton) {

    const filterButtons =
        projectFilters.querySelectorAll(".filter-btn");

    filterButtons.forEach((button) => {

        button.classList.remove("active");
        button.setAttribute("aria-pressed", "false");

    });

    selectedButton.classList.add("active");
    selectedButton.setAttribute("aria-pressed", "true");

}

// 전체 프로젝트 버튼 클릭 이벤트
const allFilterButton =
    projectFilters.querySelector('[data-language="all"]');

allFilterButton.addEventListener("click", () => {

    renderProjects("all");
    updateActiveFilter(allFilterButton);

});

// GitHub 저장소 불러오기 함수
async function loadGitHubProjects() {

    try {

        // 로딩 상태 표시
        projectStatus.textContent =
            "GitHub 프로젝트를 불러오는 중입니다.";

        // GitHub API 요청
        const response = await fetch(
            `https://api.github.com/users/${githubUsername}/repos?sort=updated&per_page=6`
        );

        // 요청 실패 확인
        if (!response.ok) {

            throw new Error(
                "GitHub 데이터를 불러오지 못했습니다."
            );

        }

        // JSON 데이터 저장
        repositories = await response.json();

        // 프로젝트가 없는 경우
        if (repositories.length === 0) {

            projectStatus.textContent =
                "등록된 프로젝트가 없습니다.";

            projectList.replaceChildren();
            return;

        }

        // 언어별 필터 버튼 생성
        createLanguageFilters();

        // 전체 프로젝트 표시
        renderProjects("all");

    } catch (error) {

        console.error("GitHub API 오류:", error);

        projectStatus.textContent =
            "프로젝트를 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.";

    }

}

// 페이지 로딩 후 프로젝트 불러오기
loadGitHubProjects();


/* ========================================
   4. Contact 폼 입력 검증 및 이메일 전송
======================================== */

// HTML 요소 가져오기
const contactForm = document.getElementById("contact-form");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const messageInput = document.getElementById("message");

const nameError = document.getElementById("name-error");
const emailError = document.getElementById("email-error");
const messageError = document.getElementById("message-error");

const formStatus = document.getElementById("form-status");

// 전송 버튼 가져오기
const submitButton = contactForm.querySelector(
    'button[type="submit"]'
);

// Formspree 전송 주소
const formspreeEndpoint = "https://formspree.io/f/mzegeobr";

// 이메일 형식 검사 함수
function isValidEmail(email) {

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    return emailPattern.test(email);

}

// 폼 제출 이벤트
contactForm.addEventListener("submit", async (event) => {

    // 브라우저의 기본 제출 동작 방지
    event.preventDefault();

    // 기존 오류 메시지 초기화
    nameError.textContent = "";
    emailError.textContent = "";
    messageError.textContent = "";
    formStatus.textContent = "";

    // 입력값 가져오기
    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const message = messageInput.value.trim();

    // 입력값 검증
    let isValid = true;

    // 이름 검사
    if (name === "") {
        nameError.textContent = "이름을 입력해 주세요.";
        isValid = false;
    }

    // 이메일 검사
    if (email === "") {
        emailError.textContent = "이메일을 입력해 주세요.";
        isValid = false;
    } else if (!isValidEmail(email)) {
        emailError.textContent = "올바른 이메일 형식이 아닙니다.";
        isValid = false;
    }

    // 메시지 검사
    if (message === "") {
        messageError.textContent = "메시지를 입력해 주세요.";
        isValid = false;
    }

    // 검증 실패
    if (!isValid) {
        formStatus.textContent = "입력 내용을 확인해 주세요.";
        return;
    }

    // 전송 시작
    submitButton.disabled = true;
    submitButton.textContent = "Sending...";

    formStatus.textContent = "메시지를 전송하고 있습니다.";

    try {

        // Formspree로 데이터 전송
        const response = await fetch(formspreeEndpoint, {
            method: "POST",
            body: new FormData(contactForm),
            headers: {
                "Accept": "application/json"
            }
        });

        // 전송 실패 확인
        if (!response.ok) {
            throw new Error("이메일 전송에 실패했습니다.");
        }

        // 전송 성공
        formStatus.textContent =
            "메시지가 성공적으로 전송되었습니다! 감사합니다.";

        // 성공한 경우에만 입력창 초기화
        contactForm.reset();

    } catch (error) {

        // 오류 발생
        console.error("이메일 전송 오류:", error);

        formStatus.textContent =
            "메시지 전송에 실패했습니다. 잠시 후 다시 시도해 주세요.";

    } finally {

        // 전송 버튼 원상 복구
        submitButton.disabled = false;
        submitButton.textContent = "Send Message";

    }

});



/* ========================================
   5. Scroll to Top 기능
======================================== */

// 맨 위로 이동 버튼 가져오기
const scrollTopButton = document.getElementById("scroll-top");

// 버튼 클릭 이벤트
scrollTopButton.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});

// 스크롤 위치 감지
window.addEventListener("scroll", () => {

    if (window.scrollY > 300) {

        scrollTopButton.classList.add("show");

    } else {

        scrollTopButton.classList.remove("show");

    }

});

/* ========================================
   6. 스크롤 애니메이션 (Scroll Reveal)
======================================== */

// 애니메이션을 적용할 요소 선택
const revealElements = document.querySelectorAll(
    ".section, .hero"
);

// 화면에 요소가 나타나는지 감지
const revealObserver = new IntersectionObserver(
    (entries, observer) => {

        entries.forEach((entry) => {

            // 요소가 화면에 들어왔을 때
            if (entry.isIntersecting) {

                // 애니메이션 실행
                entry.target.classList.add("active");

                // 한 번 실행한 요소는 감지 중단
                observer.unobserve(entry.target);

            }

        });

    },
    {
        threshold: 0.15
    }
);

// 선택한 요소들을 감지 대상으로 등록
revealElements.forEach((element) => {

    element.classList.add("reveal");
    revealObserver.observe(element);

});
/* ========================================
   7. Hero 타이핑 효과 (Typing Effect)
======================================== */

// 타이핑 효과를 적용할 HTML 요소
const typingText = document.getElementById("typing-text");

// 화면에 표시할 문장
const typingMessage = "Developer in Progress.";

// 현재 입력된 글자 위치
let typingIndex = 0;

// 한 글자씩 출력하는 함수
function typeText() {

    // 문장의 마지막 글자까지 출력했는지 확인
    if (typingIndex < typingMessage.length) {

        // 현재 글자를 HTML 요소에 추가
        typingText.textContent += typingMessage.charAt(typingIndex);

        // 다음 글자로 이동
        typingIndex++;

        // 100밀리초 후 다음 글자 출력
        setTimeout(typeText, 100);

    }

}

// 타이핑 효과 시작
typeText();
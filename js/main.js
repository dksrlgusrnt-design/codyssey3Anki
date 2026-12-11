/* ========================================
   1. 다크모드 / 라이트모드 전환
======================================== */

const themeToggle = document.getElementById("theme-toggle");

themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("light-mode");

    const isLightMode = document.body.classList.contains("light-mode");

    themeToggle.textContent = isLightMode ? "🌙" : "☀";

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
   3. GitHub 프로젝트 자동 불러오기
======================================== */

// HTML 요소 가져오기
const projectStatus = document.getElementById("project-status");
const projectList = document.getElementById("project-list");

// GitHub 계정 정보
const githubUsername = "dksrlgusrnt-design";

// GitHub 저장소 불러오기 함수
async function loadGitHubProjects() {

    try {

        // 로딩 상태 표시
        projectStatus.textContent = "GitHub 프로젝트를 불러오는 중입니다.";

        // GitHub API 요청
        const response = await fetch(
            `https://api.github.com/users/${githubUsername}/repos?sort=updated&per_page=6`
        );

        // 요청 실패 확인
        if (!response.ok) {
            throw new Error("GitHub 데이터를 불러오지 못했습니다.");
        }

        // JSON 데이터 변환
        const repositories = await response.json();

        // 기존 프로젝트 목록 초기화
        projectList.replaceChildren();

        // 저장소가 없는 경우
        if (repositories.length === 0) {
            projectStatus.textContent = "등록된 프로젝트가 없습니다.";
            return;
        }

        // 프로젝트 카드 생성
        repositories.forEach((repo) => {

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
            language.textContent = repo.language || "언어 정보 없음";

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

        // 로딩 완료 표시
        projectStatus.textContent =
            `총 ${repositories.length}개의 프로젝트를 불러왔습니다.`;

    } catch (error) {

        // 오류 발생 시 메시지 표시
        console.error("GitHub API 오류:", error);
        projectStatus.textContent =
            "프로젝트를 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.";

    }

}

// 페이지 로딩 후 프로젝트 불러오기
loadGitHubProjects();

/* ========================================
   4. Contact 폼 입력 검증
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

// 이메일 형식 검사 함수
function isValidEmail(email) {

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    return emailPattern.test(email);

}

// 폼 제출 이벤트
contactForm.addEventListener("submit", (event) => {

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

    // 검증 성공
    formStatus.textContent =
        "입력이 완료되었습니다. 현재 실제 이메일 전송 기능은 연결되어 있지 않습니다.";

    // 입력창 초기화
    contactForm.reset();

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

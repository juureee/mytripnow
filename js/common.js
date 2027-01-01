document.addEventListener("DOMContentLoaded", () => {

    const searchForm = document.querySelector(".header__search");

    // 현재 페이지 위치 기준으로 list.html 경로 자동 계산 
    const isPagesFolder = window.location.pathname.includes("/pages/");
    const listPageUrl = isPagesFolder ? "./list.html" : "./pages/list.html";

    if (searchForm) {
        searchForm.addEventListener("submit", (e) => {
            e.preventDefault();

            const input = searchForm.querySelector("input");
            const keyword = input.value.trim();

            if (keyword.length === 0) {
                alert("검색어를 입력해주세요.");
                input.focus();
                return;
            }

            window.location.href = `${listPageUrl}?search=${encodeURIComponent(keyword)}`;
        });
    }

    // 메뉴 카테고리 연결 및 active 처리
    const navItems = document.querySelectorAll(".nav__item[data-category]");
    const currentPath = window.location.pathname;
    const categories = ["flight", "stay", "tour-ticket", "package"];
    const requestedCategory = new URLSearchParams(window.location.search).get("category");
    const currentCategory = categories.includes(requestedCategory)
        ? requestedCategory
        : (currentPath.includes("list.html") || currentPath.includes("detail.html") ? "tour-ticket" : null);

    navItems.forEach((navItem) => {
        const category = navItem.dataset.category;
        const categoryUrl = `${listPageUrl}?category=${category}`;
        const mainLink = navItem.querySelector(":scope > a");
        const isActive = category === currentCategory;

        navItem.querySelectorAll('a[href*="list.html"]').forEach((link) => {
            link.href = categoryUrl;
        });

        if (mainLink) {
            mainLink.classList.toggle("is-active", isActive);
            if (isActive) mainLink.setAttribute("aria-current", "page");
            else mainLink.removeAttribute("aria-current");
        }
    });

    // 헤더 스크롤 효과
    const header = document.querySelector(".header");

    if (header) {
        window.addEventListener("scroll", () => {
            header.classList.toggle("header--scroll", window.scrollY > 10);
        });
    }

    // 회원가입 버튼 클릭 시 알림
    const signupLink = document.querySelector(".signup-link");
    if (signupLink) {
        signupLink.addEventListener("click", (e) => {
            e.preventDefault();
            alert("회원가입 기능은 현재 준비 중입니다.");
        });
    }

    // 푸터 언어 선택
    const langBox = document.querySelector(".footer__lang");
    const langBtn = document.querySelector(".footer__lang-btn");
    const langItems = document.querySelectorAll(".footer__lang-list button");
    const langText = langBtn?.querySelector(".text");

    if (langBox && langBtn && langText) {
        langBtn.addEventListener("click", () => {
            langBox.classList.toggle("active");
        });

        langItems.forEach((item) => {
            item.addEventListener("click", () => {
                langText.textContent = item.textContent;
                langBox.classList.remove("active");
            });
        });

        document.addEventListener("click", (e) => {
            if (!langBox.contains(e.target)) {
                langBox.classList.remove("active");
            }
        });
    }

});

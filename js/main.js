// 메인 슬라이더
document.addEventListener("DOMContentLoaded", () => {
    const slides = document.querySelectorAll(".hero__slide");
    const heroSlider = document.querySelector(".hero__slider");

    const paginationDots = document.querySelectorAll(".hero__pagination-dot");

    if (!slides.length || !heroSlider || !paginationDots.length) return;

    let currentIndex = 0;
    let intervalId = null;
    let touchStart = null;

    // 초기 active 슬라이드 찾기
    slides.forEach((slide, index) => {
        if (slide.classList.contains("hero__slide--active")) {
            currentIndex = index;
        }
    });

    function showSlide(index) {
        slides.forEach(slide => slide.classList.remove("hero__slide--active"));
        slides[index].classList.add("hero__slide--active");

        currentIndex = index;
        paginationDots.forEach((dot, dotIndex) => {
            const isActive = dotIndex === index;
            dot.classList.toggle("is-active", isActive);
            if (isActive) dot.setAttribute("aria-current", "true");
            else dot.removeAttribute("aria-current");
        });
    }

    function nextSlide() {
        const nextIndex = (currentIndex + 1) % slides.length;
        showSlide(nextIndex);
    }

    function startAutoSlide() {
        stopAutoSlide();
        if (heroSlider.matches(":hover")) return;
        intervalId = setInterval(nextSlide, 3000);
    }

    function stopAutoSlide() {
        if (intervalId) {
            clearInterval(intervalId);
            intervalId = null;
        }
    }

    paginationDots.forEach((dot, index) => {
        dot.addEventListener("click", () => {
            showSlide(index);
            startAutoSlide();
        });
    });

    // 상호작용 중 자동 재생 멈춤
    heroSlider.addEventListener("mouseenter", stopAutoSlide);
    heroSlider.addEventListener("mouseleave", startAutoSlide);
    heroSlider.addEventListener("touchstart", (event) => {
        touchStart = { x: event.changedTouches[0].clientX, y: event.changedTouches[0].clientY };
        stopAutoSlide();
    }, { passive: true });
    heroSlider.addEventListener("touchend", (event) => {
        if (!touchStart) return;
        const deltaX = event.changedTouches[0].clientX - touchStart.x;
        const deltaY = event.changedTouches[0].clientY - touchStart.y;
        touchStart = null;

        if (Math.abs(deltaX) > 45 && Math.abs(deltaX) > Math.abs(deltaY)) {
            event.preventDefault();
            showSlide((currentIndex + (deltaX < 0 ? 1 : -1) + slides.length) % slides.length);
        }
        startAutoSlide();
    }, { passive: false });
    showSlide(currentIndex);
    startAutoSlide();
});


// 찜하기 버튼
const wishButtons = document.querySelectorAll(".wish__btn");

wishButtons.forEach((btn) => {
    const isActive = btn.classList.contains("is-active");
    btn.setAttribute("aria-pressed", String(isActive));
    btn.setAttribute("aria-label", isActive ? "찜 취소" : "찜하기");

    btn.addEventListener("click", () => {
        const isWished = btn.classList.toggle("is-active");
        btn.setAttribute("aria-pressed", String(isWished));
        btn.setAttribute("aria-label", isWished ? "찜 취소" : "찜하기");
    });
});


// 이벤트 배너 슬라이더
document.addEventListener("DOMContentLoaded", () => {
    const track = document.querySelector(".event-banner-slider__track");
    const slides = document.querySelectorAll(".event-banner-slider__slide");
    const prevBtn = document.querySelector(".event-banner-slider__btn.prev");
    const nextBtn = document.querySelector(".event-banner-slider__btn.next");

    if (!track || slides.length === 0) return;

    const slider = track.closest(".event-banner-slider") || track.parentElement;
    let currentIndex = 0;
    let slideInterval = null;
    const prefersReducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
    let touchStart = null;

    function updateSlider(index) {
        track.style.transform = `translateX(-${index * 100}%)`;
        currentIndex = index;
    }

    function nextSlide() {
        let nextIndex = currentIndex + 1;
        if (nextIndex >= slides.length) nextIndex = 0;
        updateSlider(nextIndex);
    }

    function prevSlide() {
        let prevIndex = currentIndex - 1;
        if (prevIndex < 0) prevIndex = slides.length - 1;
        updateSlider(prevIndex);
    }

    function startAutoSlide() {
        stopAutoSlide();
        if (prefersReducedMotion || document.hidden || slider.matches(":hover") || slider.contains(document.activeElement)) return;
        slideInterval = setInterval(nextSlide, 4000);
    }

    function stopAutoSlide() {
        if (slideInterval) {
            clearInterval(slideInterval);
            slideInterval = null;
        }
    }

    if (nextBtn) {
        nextBtn.addEventListener("click", () => {
            nextSlide();
            startAutoSlide();
        });
    }

    if (prevBtn) {
        prevBtn.addEventListener("click", () => {
            prevSlide();
            startAutoSlide();
        });
    }

    slider.addEventListener("mouseenter", stopAutoSlide);
    slider.addEventListener("mouseleave", startAutoSlide);
    slider.addEventListener("focusin", stopAutoSlide);
    slider.addEventListener("focusout", (event) => {
        if (!slider.contains(event.relatedTarget)) startAutoSlide();
    });
    slider.addEventListener("touchstart", (event) => {
        touchStart = { x: event.changedTouches[0].clientX, y: event.changedTouches[0].clientY };
        stopAutoSlide();
    }, { passive: true });
    slider.addEventListener("touchend", (event) => {
        if (!touchStart) return;
        const deltaX = event.changedTouches[0].clientX - touchStart.x;
        const deltaY = event.changedTouches[0].clientY - touchStart.y;
        touchStart = null;

        if (Math.abs(deltaX) > 45 && Math.abs(deltaX) > Math.abs(deltaY)) {
            event.preventDefault();
            deltaX < 0 ? nextSlide() : prevSlide();
        }
        startAutoSlide();
    }, { passive: false });
    document.addEventListener("visibilitychange", () => {
        if (document.hidden) stopAutoSlide();
        else startAutoSlide();
    });

    updateSlider(0);
    startAutoSlide();
});


// 팝업 모달
const modal = document.querySelector("#welcomeModal");
const modalDialog = modal?.querySelector(".modal__content");
const closeBtn = document.querySelector("#modalCloseBtn");
const dontShowToday = document.querySelector("#dontShowToday");
if (modal && modalDialog && closeBtn && dontShowToday) {
let modalReturnFocus = null;

// 오늘 날짜 저장용 key
const todayParts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Seoul",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
}).formatToParts(new Date());
const todayKey = `${todayParts.find(part => part.type === "year").value}-${todayParts.find(part => part.type === "month").value}-${todayParts.find(part => part.type === "day").value}`;

function openModal() {
    modalReturnFocus = document.activeElement === document.body
        ? document.querySelector(".hero__pagination-dot")
        : document.activeElement;
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    modalDialog.focus();
}

function closeModal() {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    modalReturnFocus?.focus();
}

function trapModalFocus(event) {
    if (event.key === "Escape") {
        closeModal();
        return;
    }

    if (event.key !== "Tab") return;

    const focusable = modal.querySelectorAll(
        'a[href], button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])'
    );
    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (!first || !last) {
        event.preventDefault();
    } else if (event.shiftKey && (document.activeElement === first || document.activeElement === modalDialog)) {
        event.preventDefault();
        last.focus();
    } else if (!event.shiftKey && (document.activeElement === last || document.activeElement === modalDialog)) {
        event.preventDefault();
        first.focus();
    }
}

// 저장된 값 확인 
const savedDate = localStorage.getItem("hideWelcomeModal");

if (savedDate !== todayKey) {
    openModal();
}

// 닫기 버튼
closeBtn.addEventListener("click", () => {
    if (dontShowToday.checked) {
        localStorage.setItem("hideWelcomeModal", todayKey);
    }
    closeModal();
});

// dim 클릭하면 닫기
const modalDim = modal.querySelector(".modal__dim");
if (modalDim) modalDim.addEventListener("click", closeModal);
modal.addEventListener("keydown", trapModalFocus);
}

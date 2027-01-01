document.addEventListener("DOMContentLoaded", () => {

    document.querySelectorAll(".login__pending-btn").forEach((button) => {
        button.addEventListener("click", () => {
            alert(button.dataset.message);
        });
    });

    const form = document.querySelector(".login__form");
    if (!form) return;

    const emailInput = document.querySelector("#email");
    const passwordInput = document.querySelector("#password");
    const emailError = document.querySelector("#emailError");
    const passwordError = document.querySelector("#passwordError");
    const submitBtn = form.querySelector("button[type='submit']");

    if (!emailInput || !passwordInput || !emailError || !passwordError || !submitBtn) return;

    function isValidEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }

    function clearError() {
        [
            [emailInput, emailError],
            [passwordInput, passwordError],
        ].forEach(([input, error]) => {
            error.textContent = "";
            input.classList.remove("is-error");
            input.removeAttribute("aria-invalid");
        });
    }

    function showError(message, targetInput, errorElement) {
        errorElement.textContent = message;
        targetInput.classList.add("is-error");
        targetInput.setAttribute("aria-invalid", "true");
        targetInput.focus();
    }

    form.addEventListener("submit", (e) => {
        e.preventDefault();
        clearError();

        const email = emailInput.value.trim();
        const password = passwordInput.value.trim();

        if (email.length === 0) {
            showError("이메일을 입력해 주세요.", emailInput, emailError);
            return;
        }

        if (!isValidEmail(email)) {
            showError("이메일 형식을 확인해 주세요.", emailInput, emailError);
            return;
        }

        if (password.length === 0) {
            showError("비밀번호를 입력해 주세요.", passwordInput, passwordError);
            return;
        }

        if (password.length < 6) {
            showError("비밀번호는 6자 이상 입력해 주세요.", passwordInput, passwordError);
            return;
        }

        // 데모 로그인: 특정 계정만 성공 처리 
        if (email !== "test@test.com" || password !== "123456") {
            showError("이메일 또는 비밀번호를 확인해 주세요.", passwordInput, passwordError);
            return;
        }

        submitBtn.disabled = true;
        submitBtn.textContent = "로그인 성공";

        setTimeout(() => {
            window.location.href = "../index.html";
        }, 1000);
    });

    emailInput.addEventListener("input", () => {
        emailError.textContent = "";
        emailInput.classList.remove("is-error");
        emailInput.removeAttribute("aria-invalid");
    });

    passwordInput.addEventListener("input", () => {
        passwordError.textContent = "";
        passwordInput.classList.remove("is-error");
        passwordInput.removeAttribute("aria-invalid");
    });

    // 비밀번호 보기/숨기기 기능
    const toggleBtn = document.querySelector(".btn-password-toggle");

    if (toggleBtn) {
        const toggleIcon = toggleBtn.querySelector("i");

        toggleBtn.addEventListener("click", () => {
            const isHidden = passwordInput.type === "password";

            if (isHidden) {
                passwordInput.type = "text";
                toggleBtn.setAttribute("aria-label", "비밀번호 숨기기");
            } else {
                passwordInput.type = "password";
                toggleBtn.setAttribute("aria-label", "비밀번호 보기");
            }

            toggleBtn.setAttribute("aria-pressed", String(isHidden));
            if (toggleIcon) {
                toggleIcon.classList.toggle("fa-eye", isHidden);
                toggleIcon.classList.toggle("fa-eye-slash", !isHidden);
            }
        });
    }
});


// 소셜 로그인 모달
document.addEventListener("DOMContentLoaded", () => {
    const socialBtns = document.querySelectorAll(".login__social .btn--social");

    const modal = document.querySelector("#socialModal");
    if (!modal) return;

    const modalDialog = modal.querySelector(".modal__content");
    const closeBtn = document.querySelector("#socialModalClose");
    if (!modalDialog || !closeBtn) return;
    let returnFocusEl = null;

    function openModal(trigger) {
        returnFocusEl = trigger;
        modal.classList.add("active");
        modal.setAttribute("aria-hidden", "false");
        modalDialog.focus();
    }

    function closeModal() {
        modal.classList.remove("active");
        modal.setAttribute("aria-hidden", "true");
        returnFocusEl?.focus();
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

    socialBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
            openModal(btn);
        });
    });

    closeBtn.addEventListener("click", closeModal);

    // 모달 바깥 클릭하면 닫히기
    modal.addEventListener("click", (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });

    modal.addEventListener("keydown", trapModalFocus);
});

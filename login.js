const loginForm = document.getElementById("login-form");
const signupForm = document.getElementById("signup-form");
const showSignupBtn = document.getElementById("show-signup");
const showLoginBtn = document.getElementById("show-login");
const formMsg = document.getElementById("form-msg");

showSignupBtn.addEventListener("click", () => {
    loginForm.hidden = true;
    signupForm.hidden = false;
    formMsg.style.display = "none";
});

showLoginBtn.addEventListener("click", () => {
    signupForm.hidden = true;
    loginForm.hidden = false;
    formMsg.style.display = "none";
});

// عند إنشاء حساب جديد: نحفظ الاسم الكامل
signupForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const fullName = document.getElementById("signup-name").value.trim();
    if (fullName) {
        localStorage.setItem("userName", fullName);
    }
    formMsg.textContent = "تم إنشاء الحساب بنجاح! جاري تحويلك...";
    formMsg.style.display = "block";
    setTimeout(() => {
        window.location.href = "index.html";
    }, 1000);
});

// عند تسجيل الدخول: نأخذ الجزء الأول من الإيميل كاسم لو مفيش اسم محفوظ
loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = document.getElementById("login-email").value.trim();
    const nameFromEmail = email.split("@")[0];
    if (!localStorage.getItem("userName") && nameFromEmail) {
        localStorage.setItem("userName", nameFromEmail);
    }
    formMsg.textContent = "تم تسجيل الدخول بنجاح! جاري تحويلك...";
    formMsg.style.display = "block";
    setTimeout(() => {
        window.location.href = "index.html";
    }, 1000);
});
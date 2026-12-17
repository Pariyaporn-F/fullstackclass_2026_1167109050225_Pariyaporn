// ===== 1. Light / Dark Mode Toggle =====
const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");
const themeText = document.getElementById("themeText");

function applyTheme(isDark) {
  document.body.classList.toggle("dark", isDark);
  themeIcon.textContent = isDark ? "☀️" : "🌙";
  themeText.textContent = isDark ? "Light Mode" : "Dark Mode";
}

// โหลดค่าธีมเดิมจาก localStorage (ถ้ามี)
const savedTheme = localStorage.getItem("theme");
applyTheme(savedTheme === "dark");

themeToggle.addEventListener("click", () => {
  const isDarkNow = !document.body.classList.contains("dark");
  applyTheme(isDarkNow);
  localStorage.setItem("theme", isDarkNow ? "dark" : "light");
});

// ===== 2. Page Navigation (สลับหน้า Resume / Contact Me) =====
const navButtons = document.querySelectorAll(".nav-btn");
const pages = {
  home: document.getElementById("homePage"),
  contact: document.getElementById("contactPage"),
};

function showPage(pageName) {
  Object.keys(pages).forEach((key) => {
    pages[key].classList.toggle("active", key === pageName);
  });

  navButtons.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.page === pageName);
  });

  window.scrollTo({ top: 0, behavior: "smooth" });
}

navButtons.forEach((btn) => {
  btn.addEventListener("click", () => showPage(btn.dataset.page));
});

document.querySelectorAll("[data-goto]").forEach((btn) => {
  btn.addEventListener("click", () => showPage(btn.dataset.goto));
});

document.querySelector(".logo").addEventListener("click", (e) => {
  e.preventDefault();
  showPage("home");
});

// ===== 3. Contact Form Validation =====
const contactForm = document.getElementById("contactForm");
const fields = [
  { id: "fullName", errId: "nameError", label: "ชื่อ - นามสกุล" },
  { id: "email", errId: "emailError", label: "อีเมล" },
  { id: "subject", errId: "subjectError", label: "หัวข้อที่ติดต่อ" },
  { id: "message", errId: "messageError", label: "ข้อความ" },
];

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();
  let isValid = true;

  fields.forEach(({ id, errId, label }) => {
    const input = document.getElementById(id);
    const errorEl = document.getElementById(errId);
    const value = input.value.trim();

    if (!value) {
      input.classList.add("invalid");
      errorEl.textContent = `กรุณากรอก${label}`;
      isValid = false;
    } else if (id === "email" && !isValidEmail(value)) {
      input.classList.add("invalid");
      errorEl.textContent = "รูปแบบอีเมลไม่ถูกต้อง";
      isValid = false;
    } else {
      input.classList.remove("invalid");
      errorEl.textContent = "";
    }
  });

  if (isValid) {
    alert("ส่งข้อความเสร็จสิ้น ขอบคุณที่ติดต่อครับ!");
    contactForm.reset();
  }
});

// ลบข้อความ Error อัตโนมัติเมื่อผู้ใช้เริ่มพิมพ์แก้ไข
fields.forEach(({ id, errId }) => {
  const input = document.getElementById(id);
  const errorEl = document.getElementById(errId);

  input.addEventListener("input", () => {
    if (input.value.trim()) {
      input.classList.remove("invalid");
      errorEl.textContent = "";
    }
  });
});

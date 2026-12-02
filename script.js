// =========================================================
// Week 3: Interactive JavaScript Features (script.js)
// Author: Boby Kumar Jaiswal | Web Development Winter Internship
// =========================================================

// 1. DARK / LIGHT MODE TOGGLE
const themeToggleBtn = document.getElementById("themeToggle");
const bodyEl = document.body;

// Restore saved theme preference on page load
if (localStorage.getItem("portfolioTheme") === "dark") {
  bodyEl.classList.add("dark-mode");
  themeToggleBtn.textContent = "Light Mode";
}

function toggleTheme() {
  const isDark = bodyEl.classList.toggle("dark-mode");
  themeToggleBtn.textContent = isDark ? "Light Mode" : "Dark Mode";
  localStorage.setItem("portfolioTheme", isDark ? "dark" : "light");
}

themeToggleBtn.addEventListener("click", toggleTheme);

// 2. CONTACT FORM EMAIL VALIDATION
const contactForm = document.getElementById("contactForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const messageInput = document.getElementById("message");
const formFeedback = document.getElementById("formFeedback");

function isValidEmail(email) {
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  return emailPattern.test(email.trim());
}

function handleFormSubmit(event) {
  event.preventDefault();
  const emailValue = emailInput.value.trim();

  if (emailValue === "") {
    formFeedback.textContent = "Error: Email address cannot be empty.";
    formFeedback.className = "form-feedback error";
    emailInput.classList.add("input-error");
    emailInput.focus();
    return;
  }

  if (!isValidEmail(emailValue)) {
    formFeedback.textContent = "Error: Please enter a valid email address (e.g., name@example.com).";
    formFeedback.className = "form-feedback error";
    emailInput.classList.add("input-error");
    emailInput.focus();
    return;
  }

  // Valid submission feedback
  emailInput.classList.remove("input-error");
  formFeedback.textContent = `Thank you, ${nameInput.value.trim() || "Visitor"}! Your message has been validated and sent.`;
  formFeedback.className = "form-feedback success";
  contactForm.reset();
}

contactForm.addEventListener("submit", handleFormSubmit);

// 3. BACK-TO-TOP BUTTON ON SCROLL
const backToTopBtn = document.getElementById("backToTop");

function handleScroll() {
  if (window.scrollY > 250) {
    backToTopBtn.classList.add("visible");
  } else {
    backToTopBtn.classList.remove("visible");
  }
}

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: "smooth" });
}

window.addEventListener("scroll", handleScroll);
backToTopBtn.addEventListener("click", scrollToTop);

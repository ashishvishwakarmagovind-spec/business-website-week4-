const qs = (sel, parent = document) => parent.querySelector(sel);

function setText(el, text) {
  el.textContent = text;
}

function setError(inputEl, errorEl, message) {
  inputEl.style.borderColor = "rgba(255,107,107,0.7)";
  setText(errorEl, message);
}

function clearError(inputEl, errorEl) {
  inputEl.style.borderColor = "";
  setText(errorEl, "");
}

/* 1) Mobile nav toggle */
function initNavToggle() {
  const btn = qs(".nav-toggle");
  const nav = qs("#primary-nav");
  if (!btn || !nav) return;

  btn.addEventListener("click", () => {
    const open = document.body.classList.toggle("nav-open");
    btn.setAttribute("aria-expanded", String(open));
  });
}

/* 2) Highlight active page link */
function initActiveNav() {
  const nav = qs("#primary-nav");
  if (!nav) return;

  const links = [...nav.querySelectorAll("a")].filter(a => a.getAttribute("href"));
  const path = (location.pathname.split("/").pop() || "index.html").toLowerCase();

  links.forEach(a => {
    const href = a.getAttribute("href").toLowerCase();
    if (href === path) {
      a.style.background = "rgba(255,255,255,0.06)";
      a.style.border = "1px solid rgba(255,255,255,0.12)";
    }
  });
}

/* 3) Contact form validation (required) */
function initContactFormValidation() {
  const form = qs("#contactForm");
  if (!form) return; // runs only on contact.html

  const nameEl = qs("#fullName");
  const emailEl = qs("#email");
  const phoneEl = qs("#phone");
  const messageEl = qs("#message");

  const nameErr = qs("#nameError");
  const emailErr = qs("#emailError");
  const phoneErr = qs("#phoneError");
  const msgErr = qs("#messageError");
  const statusEl = qs("#formStatus");

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function validateName() {
    clearError(nameEl, nameErr);
    const v = nameEl.value.trim();
    if (v.length < 2) {
      setError(nameEl, nameErr, "Name must be at least 2 characters.");
      return false;
    }
    return true;
  }

  function validateEmail() {
    clearError(emailEl, emailErr);
    const v = emailEl.value.trim();
    if (!emailRegex.test(v)) {
      setError(emailEl, emailErr, "Please enter a valid email address.");
      return false;
    }
    return true;
  }

  function validatePhone() {
    clearError(phoneEl, phoneErr);
    const v = phoneEl.value.trim();
    if (!v) return true; // optional
    const digits = v.replace(/\D/g, "");
    if (digits.length !== 10) {
      setError(phoneEl, phoneErr, "Phone must be a 10-digit number (optional).");
      return false;
    }
    return true;
  }

  function validateMessage() {
    clearError(messageEl, msgErr);
    const v = messageEl.value.trim();
    if (v.length < 10) {
      setError(messageEl, msgErr, "Message must be at least 10 characters.");
      return false;
    }
    return true;
  }

  // Real-time validation
  nameEl.addEventListener("input", validateName);
  emailEl.addEventListener("input", validateEmail);
  phoneEl.addEventListener("input", validatePhone);
  messageEl.addEventListener("input", validateMessage);

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    setText(statusEl, "");

    const ok = [validateName(), validateEmail(), validatePhone(), validateMessage()].every(Boolean);

    if (!ok) {
      setText(statusEl, "Please correct the errors and try again.");
      return;
    }

    // No backend: show success message
    setText(statusEl, "Message submitted successfully (demo). We will contact you soon.");
    form.reset();
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initNavToggle();
  initActiveNav();
  initContactFormValidation();
});
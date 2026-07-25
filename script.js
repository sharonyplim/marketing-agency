// Submissions are forwarded by FormSubmit.co (https://formsubmit.co) to sharon.lim@hotmail.com —
// no account/API key required, but the first submission triggers a one-time confirmation email
// that must be clicked before FormSubmit starts forwarding messages.
const FORM_ENDPOINT = "https://formsubmit.co/ajax/sharon.lim@hotmail.com";

// ---------- Mobile nav toggle ----------
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");

navToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("is-open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.querySelectorAll(".nav__link").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
  });
});

// ---------- Smooth scroll for anchor links ----------
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", (e) => {
    const targetId = anchor.getAttribute("href").slice(1);
    const target = document.getElementById(targetId);
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

// ---------- Enquiry form ----------
const form = document.getElementById("enquiryForm");
const submitBtn = document.getElementById("submitBtn");
const submitBtnText = document.getElementById("submitBtnText");
const formStatus = document.getElementById("formStatus");

const fields = {
  name: { input: document.getElementById("name"), error: document.getElementById("nameError") },
  email: { input: document.getElementById("email"), error: document.getElementById("emailError") },
  message: { input: document.getElementById("message"), error: document.getElementById("messageError") },
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function setFieldError(field, message) {
  field.input.classList.toggle("is-invalid", Boolean(message));
  field.error.textContent = message || "";
}

function validateForm() {
  let isValid = true;

  if (!fields.name.input.value.trim()) {
    setFieldError(fields.name, "Please enter your name.");
    isValid = false;
  } else {
    setFieldError(fields.name, "");
  }

  const emailValue = fields.email.input.value.trim();
  if (!emailValue) {
    setFieldError(fields.email, "Please enter your email.");
    isValid = false;
  } else if (!EMAIL_RE.test(emailValue)) {
    setFieldError(fields.email, "Please enter a valid email address.");
    isValid = false;
  } else {
    setFieldError(fields.email, "");
  }

  if (!fields.message.input.value.trim()) {
    setFieldError(fields.message, "Please enter a message.");
    isValid = false;
  } else {
    setFieldError(fields.message, "");
  }

  return isValid;
}

function setSubmitting(isSubmitting) {
  submitBtn.disabled = isSubmitting;
  submitBtnText.textContent = isSubmitting ? "Sending…" : "Send Enquiry";
}

function showStatus(message, type) {
  formStatus.textContent = message;
  formStatus.classList.remove("is-success", "is-error");
  if (type) formStatus.classList.add(type === "success" ? "is-success" : "is-error");
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  showStatus("", null);

  if (!validateForm()) {
    showStatus("Please fix the errors above and try again.", "error");
    return;
  }

  const payload = {
    name: fields.name.input.value.trim(),
    email: fields.email.input.value.trim(),
    company: document.getElementById("company").value.trim(),
    message: fields.message.input.value.trim(),
  };

  setSubmitting(true);

  try {
    const response = await fetch(FORM_ENDPOINT, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    if (response.ok) {
      showStatus("Thanks! Your message has been sent — we'll be in touch soon.", "success");
      form.reset();
    } else {
      showStatus("Something went wrong sending your message. Please try again.", "error");
    }
  } catch (err) {
    showStatus("Network error — please check your connection and try again.", "error");
  } finally {
    setSubmitting(false);
  }
});

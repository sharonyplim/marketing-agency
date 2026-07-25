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

// ---------- Scroll-reveal animation ----------
// Classes are added here (not baked into the HTML) so content stays fully
// visible if JavaScript fails to load or IntersectionObserver is unsupported.
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (!prefersReducedMotion && "IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2, rootMargin: "0px 0px -40px 0px" }
  );

  document.querySelectorAll(".reveal").forEach((el) => {
    el.classList.add("reveal-pending");
    revealObserver.observe(el);
  });

  document.querySelectorAll(".section-divider").forEach((el) => {
    el.classList.add("enso--pending");
    revealObserver.observe(el);
  });
}

// ---------- Sticky mobile CTA ----------
const mobileCta = document.getElementById("mobileCta");
const contactSection = document.getElementById("contact");
const heroSection = document.getElementById("home");

if (mobileCta && contactSection && heroSection && "IntersectionObserver" in window) {
  let pastHero = false;
  let atContact = false;

  const updateMobileCta = () => {
    mobileCta.classList.toggle("is-visible", pastHero && !atContact);
  };

  new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        pastHero = !entry.isIntersecting;
        updateMobileCta();
      });
    },
    { threshold: 0 }
  ).observe(heroSection);

  new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        atContact = entry.isIntersecting;
        updateMobileCta();
      });
    },
    { threshold: 0.15 }
  ).observe(contactSection);
}

// ---------- WhatsApp widget ----------
const WHATSAPP_NUMBER = "6591551654";
const whatsappWidget = document.getElementById("whatsappWidget");
const whatsappToggle = document.getElementById("whatsappToggle");
const whatsappPanel = document.getElementById("whatsappPanel");
const whatsappClose = document.getElementById("whatsappClose");

if (whatsappWidget && whatsappToggle && whatsappPanel && whatsappClose) {
  const setWhatsappOpen = (isOpen) => {
    whatsappPanel.classList.toggle("is-open", isOpen);
    whatsappPanel.setAttribute("aria-hidden", String(!isOpen));
    whatsappToggle.setAttribute("aria-expanded", String(isOpen));
  };

  whatsappToggle.addEventListener("click", () => {
    setWhatsappOpen(!whatsappPanel.classList.contains("is-open"));
  });

  whatsappClose.addEventListener("click", () => setWhatsappOpen(false));

  document.addEventListener("click", (e) => {
    if (!whatsappWidget.contains(e.target)) setWhatsappOpen(false);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setWhatsappOpen(false);
  });

  whatsappPanel.querySelectorAll(".whatsapp-widget__query").forEach((btn) => {
    btn.addEventListener("click", () => {
      const message = btn.dataset.message || "";
      const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
      window.open(url, "_blank", "noopener");
      setWhatsappOpen(false);
    });
  });
}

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
  submitBtnText.textContent = isSubmitting ? "Sending…" : "Claim My Free Audit";
}

function showStatus(message, type) {
  formStatus.textContent = message;
  formStatus.classList.remove("is-success", "is-error");
  if (type) formStatus.classList.add(type === "success" ? "is-success" : "is-error");
}

function speakThankYou() {
  if (!("speechSynthesis" in window)) return;
  const utterance = new SpeechSynthesisUtterance(
    "Thank you for your submission. We will get back to you in 3 business days."
  );
  window.speechSynthesis.speak(utterance);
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
      speakThankYou();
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

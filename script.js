/* =========================================================
   SHAYAN — PORTFOLIO SCRIPTS
   Navbar, mobile menu, scroll reveal, skill bars,
   hero typing animation, scroll-to-top, contact form (EmailJS)
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {

  /* ---------- Footer year ---------- */
  document.getElementById("year").textContent = new Date().getFullYear();

  /* ---------- Navbar scroll style + active link ---------- */
  const navbar = document.getElementById("navbar");
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("section[id]");

  const onScroll = () => {
    navbar.classList.toggle("scrolled", window.scrollY > 30);

    let current = "home";
    sections.forEach((section) => {
      const top = section.offsetTop - 120;
      if (window.scrollY >= top) {
        current = section.id;
      }
    });

    navLinks.forEach((link) => {
      link.classList.toggle("active-link", link.getAttribute("href") === `#${current}`);
    });
  };

  window.addEventListener("scroll", onScroll);
  onScroll();

  /* ---------- Mobile nav toggle ---------- */
  const navToggle = document.getElementById("navToggle");
  const navLinksList = document.getElementById("navLinks");

  navToggle.addEventListener("click", () => {
    navToggle.classList.toggle("open");
    navLinksList.classList.toggle("open");
  });

  navLinksList.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navToggle.classList.remove("open");
      navLinksList.classList.remove("open");
    });
  });

  /* ---------- Scroll reveal ---------- */
  const revealTargets = document.querySelectorAll(
    ".section-eyebrow, .section-title, .section-intro, .about-text, .highlight-card, " +
    ".skill-category, .timeline-item, .project-card, .learning-card, .contact-item, .contact-form"
  );

  revealTargets.forEach((el) => el.classList.add("reveal"));

  const skillFills = document.querySelectorAll(".skill-fill");

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");

        // If this is the skills section, animate the bars
        if (entry.target.closest("#skills")) {
          skillFills.forEach((fill) => fill.classList.add("animate"));
        }

        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  revealTargets.forEach((el) => revealObserver.observe(el));

  /* ---------- Scroll to top button ---------- */
  const scrollTopBtn = document.getElementById("scrollTopBtn");

  window.addEventListener("scroll", () => {
    scrollTopBtn.classList.toggle("visible", window.scrollY > 400);
  });

  scrollTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  /* ---------- Hero typing animation ---------- */
  const typedEl = document.getElementById("typedCode");

  const codeLines = [
    "const shayan = {",
    "  role: 'Software Engineering Student',",
    "  goal: 'Full Stack Developer',",
    "  stack: ['HTML', 'CSS', 'JS', 'PHP', 'MySQL'],",
    "  learning: ['MongoDB', 'Express', 'React', 'Node'],",
    "  mindset: 'Keep building, keep learning.',",
    "};"
  ];

  const fullText = codeLines.join("\n");
  let charIndex = 0;

  const typeWriter = () => {
    if (charIndex <= fullText.length) {
      typedEl.textContent = fullText.slice(0, charIndex);
      charIndex++;
      setTimeout(typeWriter, 28);
    } else {
      // brief pause, then restart for a subtle looping effect
      setTimeout(() => {
        charIndex = 0;
        typeWriter();
      }, 4000);
    }
  };

  typeWriter();

  /* ---------- Contact form (EmailJS) ---------- */
  /*
    SETUP INSTRUCTIONS (also in README.md):
    1. Create a free account at https://www.emailjs.com
    2. Add an Email Service (e.g. Gmail) -> copy the SERVICE ID
    3. Create an Email Template with variables: from_name, reply_to, subject, message
       -> copy the TEMPLATE ID
    4. Go to Account > General -> copy your PUBLIC KEY
    5. Replace the three placeholder values below.
  */
  const EMAILJS_PUBLIC_KEY = "0Kwg-lcE_7y3xYPVa";
  const EMAILJS_SERVICE_ID = "service_ip208sz";
  const EMAILJS_TEMPLATE_ID = "template_ki04bc8";

  if (window.emailjs) {
    emailjs.init(EMAILJS_PUBLIC_KEY);
  }

  const contactForm = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");

  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const isConfigured =
      EMAILJS_PUBLIC_KEY !== "YOUR_PUBLIC_KEY" &&
      EMAILJS_SERVICE_ID !== "YOUR_SERVICE_ID" &&
      EMAILJS_TEMPLATE_ID !== "YOUR_TEMPLATE_ID";

    if (!isConfigured) {
      formStatus.textContent =
        "Contact form is not configured yet. Add your EmailJS keys in js/script.js (see README).";
      formStatus.className = "form-status error";
      return;
    }

    const submitBtn = contactForm.querySelector(".form-submit");
    const btnText = submitBtn.querySelector(".btn-text");
    const originalText = btnText.textContent;

    btnText.textContent = "Sending...";
    submitBtn.disabled = true;
    formStatus.textContent = "";
    formStatus.className = "form-status";

    emailjs.sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, contactForm)
      .then(() => {
        formStatus.textContent = "Message sent successfully! I'll get back to you soon.";
        formStatus.className = "form-status success";
        contactForm.reset();
      })
      .catch(() => {
        formStatus.textContent = "Something went wrong. Please try again or email me directly.";
        formStatus.className = "form-status error";
      })
      .finally(() => {
        btnText.textContent = originalText;
        submitBtn.disabled = false;
      });
  });

});

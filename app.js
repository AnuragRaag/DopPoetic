/* =============================================================
   DOP — DopPoetic.com
   Minimal vanilla JS: scroll reveal, mobile nav, waitlist form
   ============================================================= */

document.addEventListener("DOMContentLoaded", () => {

  /* ---- Scroll reveal ---- */
  const revealEls = document.querySelectorAll("[data-reveal]");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -60px 0px" });
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("in"));
  }

  /* ---- Mobile nav ---- */
  const menuToggle = document.getElementById("menuToggle");
  if (menuToggle) {
    menuToggle.addEventListener("click", () => {
      const nav = document.querySelector(".nav");
      const open = nav.style.display === "flex";
      nav.style.display = open ? "none" : "flex";
      nav.style.cssText += open
        ? ""
        : "position:absolute;top:78px;left:0;right:0;flex-direction:column;background:#0b0a08;padding:24px 26px;border-bottom:1px solid rgba(245,240,230,0.14);gap:18px;";
      menuToggle.textContent = open ? "☰" : "✕";
    });
  }

  /* ---- Waitlist form (client-side demo — wire to a real endpoint before launch) ---- */
  const form = document.getElementById("waitlistForm");
  const success = document.getElementById("waitlistSuccess");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const emailInput = document.getElementById("waitlistEmail");
      const email = emailInput.value.trim();
      const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
      if (!isValid) {
        emailInput.style.borderColor = "#c2402f";
        emailInput.focus();
        return;
      }
      emailInput.style.borderColor = "";
      form.style.display = "none";
      success.classList.add("show");
    });
  }

  /* ---- Sticky header shadow on scroll ---- */
  const header = document.querySelector(".site-header");
  window.addEventListener("scroll", () => {
    header.style.boxShadow = window.scrollY > 8 ? "0 8px 24px rgba(0,0,0,0.35)" : "none";
  }, { passive: true });

});

/* =========================================================
   TYPED.JS HERO ROLES, EXPERIENCE TABS & SCROLL REVEAL
   ========================================================= */
function initAnimations() {
  // Typed.js initialization
  const typedTarget = document.querySelector(".multiple-text");
  if (typedTarget && typeof Typed !== "undefined") {
    new Typed(".multiple-text", {
      strings: [
        "Full-Stack MERN Developer",
        "AI & Computer Vision Engineer",
        "IIT Madras Data Science Student",
        "Open-Source & Robotics Builder"
      ],
      typeSpeed: 65,
      backSpeed: 45,
      backDelay: 1200,
      loop: true
    });
  }

  // Experience & Leadership Tab Switcher
  const tabBtns = document.querySelectorAll(".tab-btn");
  const tabContents = document.querySelectorAll(".tab-content");

  tabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetId = btn.getAttribute("data-tab");
      tabBtns.forEach((b) => b.classList.remove("active"));
      tabContents.forEach((c) => c.classList.remove("active"));

      btn.classList.add("active");
      const targetEl = document.getElementById(targetId);
      if (targetEl) targetEl.classList.add("active");
    });
  });

  // IntersectionObserver for smooth scroll reveal
  const revealEls = document.querySelectorAll(".reveal");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
        }
      });
    },
    { threshold: 0.12 }
  );

  revealEls.forEach((el) => observer.observe(el));
}

/* =========================================================
   MOBILE HAMBURGER MENU & ACTIVE SCROLL SPY NAVIGATION
   ========================================================= */
function initNavigation() {
  const menuIcon = document.getElementById("menu-icon");
  const navbar = document.getElementById("navbar");
  const navLinks = document.querySelectorAll(".navbar .nav-link");
  const sections = document.querySelectorAll("section[id]");

  if (menuIcon && navbar) {
    menuIcon.addEventListener("click", () => {
      navbar.classList.toggle("open");
      menuIcon.classList.toggle("bx-x");
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        navbar.classList.remove("open");
        menuIcon.classList.remove("bx-x");
      });
    });
  }

  // Scroll Spy for main portfolio page
  if (sections.length > 0) {
    window.addEventListener("scroll", () => {
      const scrollY = window.scrollY + 180;
      sections.forEach((sec) => {
        const top = sec.offsetTop;
        const height = sec.offsetHeight;
        const id = sec.getAttribute("id");
        if (scrollY >= top && scrollY < top + height) {
          navLinks.forEach((link) => {
            link.classList.remove("active");
            if (link.getAttribute("href") === `#${id}`) {
              link.classList.add("active");
            }
          });
        }
      });
    });
  }
}

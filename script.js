const mobileMenuBtn = document.querySelector(".mobile-menu");
const mobileNav = document.getElementById("mobileNav");
const closeMenuBtn = document.getElementById("closeMenu");
const overlay = document.getElementById("overlay");
const mobileLinks = document.querySelectorAll(".mobile-nav a");

mobileMenuBtn.addEventListener("click", function () {
  mobileNav.classList.add("show");
  overlay.classList.add("show");
  document.body.style.overflow = "hidden";
});

function closeMobileMenu() {
  mobileNav.classList.remove("show");
  overlay.classList.remove("show");
  document.body.style.overflow = "auto";
}

closeMenuBtn.addEventListener("click", closeMobileMenu);

overlay.addEventListener("click", closeMobileMenu);

mobileLinks.forEach((link) => {
  link.addEventListener("click", function (e) {
    e.preventDefault();
    const targetId = this.getAttribute("href");

    closeMobileMenu();

    setTimeout(() => {
      document.querySelector(targetId).scrollIntoView({
        behavior: "smooth",
      });
    }, 300);
  });
});

document.querySelectorAll('nav a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    document.querySelector(this.getAttribute("href")).scrollIntoView({
      behavior: "smooth",
    });
  });
});

window.addEventListener("scroll", function () {
  const sections = document.querySelectorAll("section");
  const navLinks = document.querySelectorAll("nav a");
  const mobileLinks = document.querySelectorAll(".mobile-nav a");

  let current = "";

  sections.forEach((section) => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;
    if (pageYOffset >= sectionTop - 100) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href").includes(current)) {
      link.classList.add("active");
    }
  });

  mobileLinks.forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href").includes(current)) {
      link.classList.add("active");
    }
  });
});

document
  .querySelector(".contact-form form")
  .addEventListener("submit", function (e) {
    e.preventDefault();
    alert("Mensagem enviada com sucesso! Alessia entrará em contato em breve.");
    this.reset();
  });

window.dispatchEvent(new Event("scroll"));

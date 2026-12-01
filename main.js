
// Mobile Menu
const menuToggle = document.getElementById("menu-toggle");
const navbar = document.getElementById("navbar");

menuToggle.addEventListener("click", () => {
    navbar.classList.toggle("active");
});

// Dropdown Menu
const dropdowns = document.querySelectorAll(".dropdown");

dropdowns.forEach((dropdown) => {

    const button = dropdown.querySelector(".dropdown-btn");

    button.addEventListener("click", () => {

        // Close other dropdowns
        dropdowns.forEach((item) => {
            if (item !== dropdown) {
                item.classList.remove("show");
            }
        });

        // Toggle current dropdown
        dropdown.classList.toggle("show");
    });

});
// card section
(() => {
  const cards = document.querySelectorAll('.pc-card');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const i = [...cards].indexOf(entry.target);
        setTimeout(() => entry.target.classList.add('is-visible'), i * 120);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  cards.forEach((card) => observer.observe(card));
})();
// story section
(() => {
  // ---------- 1) Reveal animation on scroll ----------
  const content = document.querySelector('.ab-content');
  const image = document.querySelector('.ab-image');

  if (content && image) {
    const reveal = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          reveal.unobserve(entry.target);   // run only once
        }
      });
    }, { threshold: 0.2 });

    reveal.observe(content);
    reveal.observe(image);
  }

  // ---------- 2) Smooth scroll for the button with navbar offset ----------
  const btn = document.querySelector('.ab-btn');

  if (btn) {
    btn.addEventListener('click', (e) => {
      const target = document.querySelector(btn.getAttribute('href'));
      if (!target) return;

      e.preventDefault();

      const navbar = document.querySelector('header, nav');
      const offset = navbar ? navbar.offsetHeight : 0;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;

      window.scrollTo({ top, behavior: 'smooth' });
    });
  }
})();

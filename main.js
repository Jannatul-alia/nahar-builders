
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

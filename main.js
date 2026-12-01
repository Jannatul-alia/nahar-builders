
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

// contact section
(() => {
  const form = document.getElementById('contactForm');
  const statusEl = document.getElementById('ctStatus');
  if (!form) return;

  // Show or clear an error under a field
  function setError(input, message) {
    const field = input.closest('.ct-field');
    field.classList.toggle('has-error', Boolean(message));
    field.querySelector('.ct-error').textContent = message || '';
  }

  // Validate one field and return true if it is valid
  function validate(input) {
    const value = input.value.trim();

    if (!value) {
      setError(input, 'This field is required.');
      return false;
    }
    if (input.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      setError(input, 'Enter a valid email address.');
      return false;
    }
    if (input.type === 'tel' && !/^[+]?[0-9\s-]{8,15}$/.test(value)) {
      setError(input, 'Enter a valid phone number.');
      return false;
    }
    if (input.tagName === 'TEXTAREA' && value.length < 10) {
      setError(input, 'Please write at least 10 characters.');
      return false;
    }

    setError(input, '');
    return true;
  }

  const fields = form.querySelectorAll('input, select, textarea');

  // Validate when the user leaves a field, and clear the error while typing
  fields.forEach((input) => {
    input.addEventListener('blur', () => validate(input));
    input.addEventListener('input', () => {
      if (input.closest('.ct-field').classList.contains('has-error')) validate(input);
    });
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    statusEl.textContent = '';
    statusEl.className = 'ct-status';

    // Check every field and focus the first invalid one
    let firstInvalid = null;
    fields.forEach((input) => {
      if (!validate(input) && !firstInvalid) firstInvalid = input;
    });
    if (firstInvalid) {
      firstInvalid.focus();
      return;
    }

    const btn = form.querySelector('.ct-btn');
    const btnText = btn.querySelector('.ct-btn-text');
    btn.disabled = true;
    btnText.textContent = 'Sending...';

    try {
      // Replace this URL with your own form endpoint (Formspree, PHP file, etc.)
      const response = await fetch('https://formspree.io/f/YOUR_FORM_ID', {
        method: 'POST',
        headers: { 'Accept': 'application/json' },
        body: new FormData(form)
      });

      if (!response.ok) throw new Error('Request failed');

      form.reset();
      statusEl.textContent = 'Thank you. Your message has been sent. We will contact you soon.';
      statusEl.classList.add('is-success');
    } catch (err) {
      statusEl.textContent = 'Something went wrong. Please try again or call us directly.';
      statusEl.classList.add('is-fail');
    } finally {
      btn.disabled = false;
      btnText.textContent = 'Send message';
    }
  });
})();
// footer section
document.addEventListener('DOMContentLoaded', () => {

  // ===== 1. Auto-update copyright year =====
  const yearEl = document.getElementById('nbYear');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // ===== 2. Back to top button =====
  const topBtn = document.getElementById('nbTopBtn');

  if (topBtn) {
    // Show the button after scrolling down 300px
    window.addEventListener('scroll', () => {
      if (window.scrollY > 300) {
        topBtn.classList.add('show');
      } else {
        topBtn.classList.remove('show');
      }
    });

    // Scroll smoothly to the top on click
    topBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ===== 3. Smooth scroll for all #anchor links (nav + footer) =====
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const targetId = link.getAttribute('href');

      // Ignore empty "#" links (like social icons)
      if (targetId === '#') {
        e.preventDefault();
        return;
      }

      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // ===== 4. Highlight active nav link while scrolling =====
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    let current = '';

    sections.forEach(section => {
      // 120px offset for the fixed header
      if (window.scrollY >= section.offsetTop - 120) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === '#' + current) {
        link.classList.add('active');
      }
    });
  });

});

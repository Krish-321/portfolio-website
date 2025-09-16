// Initialize AOS
AOS.init();

// Typed.js effect
var typed = new Typed('#element', {
  strings: ['Web Developer', 'AI & ML Enthusiast', 'Python Developer'],
  typeSpeed: 50,
  backSpeed: 30,
  loop: true
});

// Hamburger menu toggle
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  navLinks.classList.toggle('active');
});

// Contact form submission
const form = document.querySelector("form");
const status = document.getElementById("form-status");

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  let data = new FormData(form);
  let response = await fetch(form.action, {
    method: form.method,
    body: data,
    headers: { 'Accept': 'application/json' }
  });
  if (response.ok) {
    status.textContent = "✅ Thanks! Your message has been sent.";
    form.reset();
  } else {
    status.textContent = "❌ Oops! There was a problem.";
  }
});

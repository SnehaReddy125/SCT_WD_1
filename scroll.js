const menuToggle = document.getElementById('menuToggle');
const mobileMenu = document.getElementById('mobileMenu');
menuToggle.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
});

// Scroll effect
const siteNav = document.getElementById('siteNav');
window.addEventListener('scroll', () => {
  if (window.scrollY > 10) {
    siteNav.classList.add('scrolled');
  } else {
    siteNav.classList.remove('scrolled');
  }
});

// Highlight active section
const links = document.querySelectorAll('.nav-link');
const sections = [...links].map(link => document.querySelector(link.getAttribute('href')));

window.addEventListener('scroll', () => {
  let index = sections.findIndex(
    sec => sec.getBoundingClientRect().top <= 100 && sec.getBoundingClientRect().bottom > 100
  );
  links.forEach(l => l.classList.remove('active'));
  if (index >= 0) {
    links[index].classList.add('active');
  }
});

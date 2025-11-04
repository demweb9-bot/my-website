import './style.css'

const ctaButton = document.querySelector('.cta-button');
const navLinks = document.querySelectorAll('.nav-link');
const featureCards = document.querySelectorAll('.feature-card');

ctaButton.addEventListener('click', () => {
  ctaButton.style.transform = 'scale(0.95)';
  setTimeout(() => {
    ctaButton.style.transform = 'scale(1)';
  }, 100);
  alert('Welcome! Let\'s get started on your journey.');
});

navLinks.forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.animation = 'fadeIn 1s ease-out';
    }
  });
}, observerOptions);

featureCards.forEach(card => {
  observer.observe(card);
});

document.addEventListener('mousemove', (e) => {
  const shapes = document.querySelectorAll('.shape');
  const x = e.clientX / window.innerWidth;
  const y = e.clientY / window.innerHeight;

  shapes.forEach((shape, index) => {
    const speed = (index + 1) * 20;
    shape.style.transform = `translate(${x * speed}px, ${y * speed}px)`;
  });
});

// script.js
// Efectos JS: navegación suave, animaciones al hacer scroll y hover

// Navegación suave al hacer click en el menú
document.querySelectorAll('.navbar a').forEach(link => {
  link.addEventListener('click', function(e) {
    const targetId = this.getAttribute('href').replace('#', '');
    const targetSection = document.getElementById(targetId);
    if (targetSection) {
      e.preventDefault();
      targetSection.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// Animación de aparición al hacer scroll
function handleAppear() {
  const elements = document.querySelectorAll('.section, .card, .video-card, .gallery-grid img, .fact-card');
  elements.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 60) {
      el.classList.add('visible');
    } else {
      el.classList.remove('visible');
    }
  });
}

// Inicializa animaciones de aparición
window.addEventListener('scroll', handleAppear);
window.addEventListener('load', handleAppear);

// Añade la clase 'appear' a los elementos para animación
document.querySelectorAll('.section, .card, .video-card, .gallery-grid img, .fact-card').forEach(el => {
  el.classList.add('appear');
});

// Efecto hover extra en cards (puedes personalizar más)
document.querySelectorAll('.card, .video-card, .fact-card').forEach(card => {
  card.addEventListener('mouseenter', () => {
    card.style.boxShadow = '0 8px 32px #00eaff99';
  });
  card.addEventListener('mouseleave', () => {
    card.style.boxShadow = '';
  });
});

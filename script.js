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

// MODAL FUNCTIONALITY
const modal = document.getElementById('modal');
const modalBody = document.getElementById('modal-body');
const closeBtn = document.querySelector('.close');

// Close modal
closeBtn.addEventListener('click', () => {
  modal.style.display = 'none';
});

window.addEventListener('click', (e) => {
  if (e.target === modal) {
    modal.style.display = 'none';
  }
});

// Click on cards (images with description)
document.querySelectorAll('.card').forEach(card => {
  card.addEventListener('click', () => {
    const img = card.querySelector('img');
    const title = card.querySelector('h3').textContent;
    const desc = card.querySelector('p').textContent;
    modalBody.innerHTML = `<h2>${title}</h2><img src="${img.src}" alt="${img.alt}"><p>${desc}</p>`;
    modal.style.display = 'block';
  });
});

// Click on intro image
document.querySelector('.intro-content img').addEventListener('click', () => {
  const img = document.querySelector('.intro-content img');
  const desc = document.querySelector('.intro-content p').textContent;
  modalBody.innerHTML = `<img src="${img.src}" alt="${img.alt}"><p>${desc}</p>`;
  modal.style.display = 'block';
});

// Click on gallery images
document.querySelectorAll('.gallery-grid img').forEach(img => {
  img.addEventListener('click', () => {
    const alt = img.alt;
    const desc = `Imagen de ${alt}. Esta imagen ilustra aspectos importantes de la electricidad en el futuro.`;
    modalBody.innerHTML = `<img src="${img.src}" alt="${alt}"><p>${desc}</p>`;
    modal.style.display = 'block';
  });
});

// Click on video cards
document.querySelectorAll('.video-card').forEach(card => {
  card.addEventListener('click', () => {
    const iframe = card.querySelector('iframe');
    const title = iframe.title;
    const desc = `Video sobre ${title}. Este video proporciona información detallada sobre tecnologías energéticas futuras.`;
    modalBody.innerHTML = `<iframe src="${iframe.src}" title="${title}" frameborder="0" allowfullscreen></iframe><p>${desc}</p>`;
    modal.style.display = 'block';
  });
});

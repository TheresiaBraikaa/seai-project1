const menuToggle = document.getElementById('menuToggle');
const navLinks = document.querySelector('.nav-links');
menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  menuToggle.classList.toggle('open');
});
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuToggle.classList.remove('open');
  });
});

document.querySelectorAll('.gallery-item img').forEach(img => {
  img.addEventListener('error', () => {
    img.style.display = 'none';
  });
});

const reserveForm = document.getElementById('reserveForm');
const reserveSuccess = document.getElementById('reserveSuccess');
reserveForm.addEventListener('submit', (e) => {
  e.preventDefault();
  reserveForm.hidden = true;
  reserveSuccess.hidden = false;
});

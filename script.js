// Update tahun otomatis di footer
const yearEl = document.getElementById('year');
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

// Toggle menu mobile
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// Filter proyek berdasarkan kategori
const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    filterButtons.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;
    projectCards.forEach((card) => {
      const match = filter === 'all' || card.dataset.category === filter;
      card.classList.toggle('hidden', !match);
    });
  });
});

// Modal pratinjau CV
const openCvBtn = document.getElementById('open-cv-btn');
const closeCvBtn = document.getElementById('close-cv-btn');
const cvModal = document.getElementById('cv-modal');
const cvBackdrop = document.getElementById('cv-modal-backdrop');

function openCvModal() {
  if (!cvModal) return;
  cvModal.hidden = false;
  document.body.style.overflow = 'hidden';
}

function closeCvModal() {
  if (!cvModal) return;
  cvModal.hidden = true;
  document.body.style.overflow = '';
}

if (openCvBtn) openCvBtn.addEventListener('click', openCvModal);
if (closeCvBtn) closeCvBtn.addEventListener('click', closeCvModal);
if (cvBackdrop) cvBackdrop.addEventListener('click', closeCvModal);

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && cvModal && !cvModal.hidden) {
    closeCvModal();
  }
});

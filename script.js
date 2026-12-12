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

function applyFilter(filter) {
  projectCards.forEach((card) => {
    const match = filter === 'all' || card.dataset.category === filter;
    card.classList.toggle('hidden', !match);
  });
}

filterButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    filterButtons.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    applyFilter(btn.dataset.filter);
  });
});

// Terapkan filter aktif saat halaman pertama kali dibuka
const activeFilterBtn = document.querySelector('.filter-btn.active');
if (activeFilterBtn) {
  applyFilter(activeFilterBtn.dataset.filter);
}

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
  if (e.key === 'Escape' && imageModal && !imageModal.hidden) {
    closeImageModal();
  }
});

// Modal pratinjau foto / sertifikat saat gambar diklik
const imageModal = document.getElementById('image-modal');
const imageModalImg = document.getElementById('image-modal-img');
const imageModalTitle = document.getElementById('image-modal-title');
const closeImageBtn = document.getElementById('close-image-btn');
const imageBackdrop = document.getElementById('image-modal-backdrop');

function openImageModal(src, alt) {
  if (!imageModal || !imageModalImg) return;
  imageModalImg.src = src;
  imageModalImg.alt = alt || 'Pratinjau Gambar';
  if (imageModalTitle) imageModalTitle.textContent = alt || 'Pratinjau Gambar';
  imageModal.hidden = false;
  document.body.style.overflow = 'hidden';
}

function closeImageModal() {
  if (!imageModal) return;
  imageModal.hidden = true;
  document.body.style.overflow = '';
}

document.querySelectorAll('.project-thumb img').forEach((img) => {
  img.addEventListener('click', () => openImageModal(img.src, img.alt));
});

if (closeImageBtn) closeImageBtn.addEventListener('click', closeImageModal);
if (imageBackdrop) imageBackdrop.addEventListener('click', closeImageModal);

// Toggle Dark Mode
const themeToggle = document.getElementById('theme-toggle');
const savedTheme = localStorage.getItem('portfolio-theme');

if (savedTheme === 'dark') {
  document.documentElement.setAttribute('data-theme', 'dark');
  if (themeToggle) themeToggle.textContent = '☀️';
}

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    if (isDark) {
      document.documentElement.removeAttribute('data-theme');
      localStorage.setItem('portfolio-theme', 'light');
      themeToggle.textContent = '🌙';
    } else {
      document.documentElement.setAttribute('data-theme', 'dark');
      localStorage.setItem('portfolio-theme', 'dark');
      themeToggle.textContent = '☀️';
    }
  });
}

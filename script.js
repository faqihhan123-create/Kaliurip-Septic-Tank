// Tandai bahwa JavaScript aktif (dipakai untuk animasi di CSS)
document.documentElement.classList.add('js');

// Tahun otomatis di footer
document.getElementById('year').textContent = new Date().getFullYear();

/* ----------------------------------------------------------
   1. NAVBAR, PROGRESS BAR, TOMBOL KEMBALI KE ATAS
   ---------------------------------------------------------- */
const navbar = document.getElementById('navbar');
const progress = document.getElementById('progress');
const toTop = document.getElementById('toTop');

function handleScroll() {
  const y = window.scrollY;

  navbar.classList.toggle('scrolled', y > 20);

  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = maxScroll > 0 ? (y / maxScroll) * 100 + '%' : '0%';

  toTop.classList.toggle('show', y > 500);
}

window.addEventListener('scroll', handleScroll, { passive: true });
handleScroll();

toTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ----------------------------------------------------------
   2. MENU HAMBURGER (HP)
   ---------------------------------------------------------- */
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

menuToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  menuToggle.classList.toggle('active', isOpen);
  menuToggle.setAttribute('aria-expanded', isOpen);
});

// Tutup menu setelah salah satu link diklik
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuToggle.classList.remove('active');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

/* ----------------------------------------------------------
   3. ANIMASI MUNCUL SAAT SCROLL
   ---------------------------------------------------------- */
const revealElements = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  revealElements.forEach(el => observer.observe(el));
} else {
  // Browser lama: tampilkan semua konten langsung
  revealElements.forEach(el => el.classList.add('is-visible'));
}

/* ----------------------------------------------------------
   4. DETEKSI FOTO YANG BELUM ADA
   Jika file foto belum diunggah, akan tampil kotak placeholder
   ---------------------------------------------------------- */
document.querySelectorAll('.photo-frame img').forEach(img => {
  const frame = img.parentElement;
  const markMissing = () => frame.classList.add('is-missing');

  img.addEventListener('error', markMissing);
  if (img.complete && img.naturalWidth === 0) markMissing();
});

/* ----------------------------------------------------------
   5. LIGHTBOX (klik foto untuk memperbesar)
   ---------------------------------------------------------- */
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxCap = document.getElementById('lightboxCap');
const lbClose = document.getElementById('lbClose');

function openLightbox(img) {
  lightboxImg.src = img.src;
  lightboxImg.alt = img.alt;
  lightboxCap.textContent = img.alt;
  lightbox.classList.add('open');
  lightbox.setAttribute('aria-hidden', 'false');
  document.body.classList.add('no-scroll');
}

function closeLightbox() {
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('no-scroll');
}

document.querySelectorAll('.photo-frame').forEach(frame => {
  frame.addEventListener('click', () => {
    if (frame.classList.contains('is-missing')) return;
    openLightbox(frame.querySelector('img'));
  });
});

lbClose.addEventListener('click', closeLightbox);

lightbox.addEventListener('click', e => {
  if (e.target === lightbox) closeLightbox();
});

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeLightbox();
});

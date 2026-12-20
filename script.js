// Script commun à toutes les pages

// CURSEUR
const cursor = document.getElementById('cursor');
document.addEventListener('mousemove', e => {
  cursor.style.left = e.clientX + 'px';
  cursor.style.top = e.clientY + 'px';
  cursor.classList.add('actif');
  cursor.classList.toggle('hovered', !!e.target.closest('a, button, summary'));
});

// MENU PLEIN ÉCRAN
const menu = document.getElementById('menu');
const menuBtn = document.getElementById('menu-btn');
const menuLabel = menuBtn.querySelector('.nav-menu-label');
function basculerMenu(ouvert) {
  menu.classList.toggle('ouvert', ouvert);
  menu.inert = !ouvert;
  menuBtn.setAttribute('aria-expanded', ouvert);
  menuLabel.textContent = ouvert ? 'Fermer' : 'Menu';
  document.documentElement.classList.toggle('menu-ouvert', ouvert);
}
menuBtn.addEventListener('click', () => basculerMenu(!menu.classList.contains('ouvert')));
menu.addEventListener('click', e => { if (e.target.closest('a')) basculerMenu(false); });
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && menu.classList.contains('ouvert')) { basculerMenu(false); menuBtn.focus(); }
});

// BANDE DE PROJETS : le projet survolé (ou au focus clavier) s'agrandit
const projets = [...document.querySelectorAll('.projet')];
const activer = projet => projets.forEach(p => p.classList.toggle('actif', p === projet));
const empile = matchMedia('(max-width: 800px), (hover: none)');
projets.forEach(p => {
  p.addEventListener('mouseenter', () => { if (!empile.matches) activer(p); });
  p.addEventListener('focusin', () => { if (!empile.matches) activer(p); });
});
// FICHE PROJET : reste entièrement lisible même si elle dépasse la hauteur de l'écran
const info = document.querySelector('.projet-info');
if (info) {
  const caler = () => info.style.setProperty('--info-top', Math.min(0, innerHeight - info.offsetHeight) + 'px');
  new ResizeObserver(caler).observe(info);
  addEventListener('resize', caler);
}

// FORMULAIRE DE CONTACT — Formspree
const form = document.getElementById('contact-form');
if (form) {
  form.addEventListener('submit', async e => {
    e.preventDefault();
    const btn = document.getElementById('submit-btn');
    const status = document.getElementById('form-status');
    btn.textContent = 'Envoi en cours...';
    btn.disabled = true;
    try {
      const res = await fetch('https://formspree.io/f/xbdpzaby', {
        method: 'POST',
        body: new FormData(form),
        headers: { 'Accept': 'application/json' }
      });
      if (!res.ok) throw new Error();
      status.textContent = 'Message envoyé. Je vous réponds bientôt !';
      status.className = 'form-status success';
      form.reset();
    } catch {
      status.textContent = 'Une erreur est survenue. Réessayez ou écrivez-moi directement.';
      status.className = 'form-status error';
    }
    btn.textContent = 'Envoyer →';
    btn.disabled = false;
  });
}

// APPARITION AU SCROLL
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); } });
}, { threshold: 0.1 });
document.querySelectorAll('.reveal').forEach(r => observer.observe(r));

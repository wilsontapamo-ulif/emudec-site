const ideas = {
  '4–6 ans': 'Faites une lecture à deux voix : votre enfant choisit le personnage qui parle, vous lui prêtez votre voix. Arrêtez-vous quand il le demande et inventez la suite ensemble.',
  '7–9 ans': 'Après quelques pages, demandez : « Qu’est-ce que tu aurais fait à sa place ? » Laissez la conversation prendre son propre chemin.',
  '10–12 ans': 'Laissez votre enfant vous recommander un livre ou un passage. Chacun lit un court extrait, puis vous comparez ce que vous avez imaginé.'
};

document.querySelectorAll('.age-option').forEach((button) => {
  button.addEventListener('click', () => {
    document.querySelectorAll('.age-option').forEach((option) => {
      option.classList.remove('active');
      option.setAttribute('aria-pressed', 'false');
    });
    button.classList.add('active');
    button.setAttribute('aria-pressed', 'true');
    document.querySelector('#ritualResult').innerHTML = `<span class="result-icon">✧</span><span>${ideas[button.dataset.age]}</span>`;
  });
  button.setAttribute('aria-pressed', 'false');
});

const menuToggle = document.querySelector('#menuToggle');
const nav = document.querySelector('#nav');
menuToggle.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Fermer le menu' : 'Ouvrir le menu');
});
nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-label', 'Ouvrir le menu');
}));

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach((element) => revealObserver.observe(element));

const progressBar = document.querySelector('#progressBar');
let progressQueued = false;
window.addEventListener('scroll', () => {
  if (!progressQueued) {
    window.requestAnimationFrame(() => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      progressBar.style.width = `${scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0}%`;
      progressQueued = false;
    });
    progressQueued = true;
  }
}, { passive: true });

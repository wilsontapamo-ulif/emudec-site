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

// Carnet de lecture : les entrées restent dans le navigateur de la famille.
const readingForm = document.querySelector('#readingForm');
const readingStoreKey = 'kirex-reading-passport-v1';
const goalStoreKey = 'kirex-reading-goal-v1';
const readingFeedback = document.querySelector('#readingFeedback');
const readingGoal = document.querySelector('#readingGoal');
const readDate = (date) => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
const mondayOf = (date) => {
  const monday = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  monday.setDate(monday.getDate() - ((monday.getDay() + 6) % 7));
  return monday;
};
const readEntries = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(readingStoreKey) || '[]');
    return Array.isArray(saved) ? saved.filter((entry) => entry && /^\d{4}-\d{2}-\d{2}$/.test(entry.date) && Number.isFinite(Number(entry.minutes))) : [];
  } catch { return []; }
};
const storedGoal = Number(localStorage.getItem(goalStoreKey));
readingGoal.value = storedGoal >= 10 && storedGoal <= 600 ? storedGoal : 60;
const renderReadingWeek = () => {
  const today = new Date();
  const monday = mondayOf(today);
  const dates = Array.from({ length: 7 }, (_, index) => {
    const date = new Date(monday);
    date.setDate(monday.getDate() + index);
    return date;
  });
  const week = readEntries().filter((entry) => entry.date >= readDate(dates[0]) && entry.date <= readDate(dates[6]));
  const minutes = week.reduce((total, entry) => total + Number(entry.minutes), 0);
  const goal = Math.max(10, Math.min(600, Number(readingGoal.value) || 60));
  document.querySelector('#weekMinutes').textContent = String(minutes);
  document.querySelector('#weekSessions').textContent = String(week.length);
  document.querySelector('#readingProgressLabel').textContent = `${minutes} / ${goal} min`;
  document.querySelector('#readingProgressFill').style.width = `${Math.min(100, (minutes / goal) * 100)}%`;
  document.querySelector('#weekDays').innerHTML = dates.map((date, index) => {
    const hasRead = week.some((entry) => entry.date === readDate(date));
    const names = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'];
    return `<span class="day-chip${hasRead ? ' has-read' : ''}" aria-label="${names[index]}${hasRead ? ', lecture notée' : ''}"><i>${hasRead ? '✦' : '·'}</i>${names[index]}</span>`;
  }).join('');
};
readingGoal.addEventListener('change', () => {
  const goal = Math.max(10, Math.min(600, Number(readingGoal.value) || 60));
  readingGoal.value = String(goal);
  localStorage.setItem(goalStoreKey, String(goal));
  renderReadingWeek();
});
readingForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const formData = new FormData(readingForm);
  const minutes = Number(formData.get('minutes'));
  if (!Number.isFinite(minutes) || minutes < 1 || minutes > 240) {
    readingFeedback.textContent = 'Entre 1 et 240 minutes pour ajouter ce moment de lecture.';
    return;
  }
  const entries = readEntries();
  entries.push({ date: readDate(new Date()), minutes, book: String(formData.get('book') || '').trim().slice(0, 60) });
  localStorage.setItem(readingStoreKey, JSON.stringify(entries));
  readingForm.reset();
  document.querySelector('#readingMinutes').value = '10';
  readingFeedback.textContent = 'Bravo, une nouvelle page de ton aventure est notée ✦';
  readingFeedback.classList.remove('is-celebrating');
  requestAnimationFrame(() => readingFeedback.classList.add('is-celebrating'));
  renderReadingWeek();
});
renderReadingWeek();

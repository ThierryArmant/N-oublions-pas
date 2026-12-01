const etapes = Array.from(document.querySelectorAll('.carnet article'));
const branches = document.querySelectorAll('.branche');
const preceder = document.querySelector('#precedent');
const suivre = document.querySelector('#suivant');
const lecture = document.querySelector('#lecture');
const progression = document.querySelector('#progression');
const mouvementReduit = matchMedia('(prefers-reduced-motion: reduce)');
let index = 0;
let minuterie;
let lectureActive = false;
let generation = 0;
const optionVoix = document.querySelector('#voix-memo');
const synthese = 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window
  ? window.speechSynthesis : null;
document.querySelector('#option-voix').hidden = !synthese;

function arreter() {
  lectureActive = false;
  generation++;
  synthese?.cancel();
  clearTimeout(minuterie);
  minuterie = undefined;
  lecture.textContent = index === 0 || index === etapes.length - 1 ? 'Lancer le récit' : 'Reprendre le récit';
}

function afficher(position, animer = true) {
  index = position;
  etapes.forEach((etape, numero) => {
    etape.hidden = numero !== index;
    etape.classList.remove('entre');
  });
  const scene = etapes[index];
  if (animer && !mouvementReduit.matches) {
    requestAnimationFrame(() => {
      if (!scene.hidden) scene.classList.add('entre');
    });
  }
  for (const branche of branches) {
    if (Number(branche.dataset.etape) === index) branche.setAttribute('aria-current', 'step');
    else branche.removeAttribute('aria-current');
  }
  preceder.disabled = index === 0;
  suivre.disabled = index === etapes.length - 1;
  progression.textContent = 'Étape ' + (index + 1) + ' sur ' + etapes.length;
}

function programmer() {
  lectureActive = true;
  lecture.textContent = 'Mettre en pause';
  const session = ++generation;
  const scene = etapes[index];
  const texte = [scene.querySelector('h2').textContent, scene.querySelector('.recit').textContent].join('. ');
  const phrases = texte.match(/[^.!?]+[.!?]*/g) || [texte];

  function avancer() {
    if (session !== generation) return;
    if (index === etapes.length - 1) {
      arreter();
      return;
    }
    afficher(index + 1);
    history.replaceState(null, '', '#' + etapes[index].id);
    programmer();
  }

  function attendre() {
    minuterie = setTimeout(avancer, Math.max(14000, texte.trim().split(/\s+/).length * 350));
  }

  function prononcer(position) {
    if (session !== generation) return;
    if (position === phrases.length) {
      minuterie = setTimeout(avancer, 1200);
      return;
    }
    const message = new SpeechSynthesisUtterance(phrases[position].trim());
    message.lang = 'fr-FR';
    message.rate = 0.9;
    const voix = synthese.getVoices();
    const francaise = voix.find(v => v.lang === 'fr-FR' && v.default)
      || voix.find(v => v.lang === 'fr-FR')
      || voix.find(v => v.lang.startsWith('fr'));
    if (francaise) message.voice = francaise;
    const continuer = (action) => {
      if (session !== generation) return;
      clearTimeout(minuterie);
      action();
    };
    message.onend = () => continuer(() => prononcer(position + 1));
    message.onerror = () => continuer(attendre);
    minuterie = setTimeout(() => {
      message.onend = null;
      message.onerror = null;
      synthese.cancel();
      attendre();
    }, 35000);
    synthese.speak(message);
  }

  if (synthese && optionVoix.checked) prononcer(0);
  else attendre();
}

function choisir(position) {
  afficher(position);
  history.replaceState(null, '', '#' + etapes[index].id);
  arreter();
}

function lireAncre() {
  const position = etapes.findIndex(etape => '#' + etape.id === location.hash);
  afficher(Math.max(0, position), false);
  arreter();
}

for (const branche of branches) {
  branche.addEventListener('click', event => {
    event.preventDefault();
    choisir(Number(branche.dataset.etape));
    document.querySelector('.commandes').scrollIntoView({block: 'nearest'});
  });
}
preceder.addEventListener('click', () => choisir(index - 1));
suivre.addEventListener('click', () => choisir(index + 1));
lecture.addEventListener('click', () => {
  if (lectureActive) {
    arreter();
    return;
  }
  if (index === etapes.length - 1) choisir(0);
  else afficher(index);
  programmer();
});
document.querySelector('.carnet').addEventListener('focusin', arreter);
optionVoix.addEventListener('change', () => {
  if (!lectureActive) return;
  arreter();
  programmer();
});
window.addEventListener('hashchange', lireAncre);
window.addEventListener('pagehide', arreter);
document.querySelector('.commandes').hidden = false;
lireAncre();

if (new URLSearchParams(location.search).get('integre') === '1' && window.frameElement) {
  document.body.classList.add('integre');
  const cadre = window.frameElement;
  const contenu = document.querySelector('main');
  const ajuster = () => {
    cadre.style.height = Math.ceil(contenu.getBoundingClientRect().height + 2) + 'px';
  };
  new ResizeObserver(ajuster).observe(contenu);
  ajuster();
}

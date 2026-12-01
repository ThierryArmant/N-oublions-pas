const etapes = Array.from(document.querySelectorAll('.carnet article'));
const branches = document.querySelectorAll('.branche');
const preceder = document.querySelector('#precedent');
const suivre = document.querySelector('#suivant');
const lecture = document.querySelector('#lecture');
const progression = document.querySelector('#progression');
const mouvementReduit = matchMedia('(prefers-reduced-motion: reduce)');
const pistes = [
  [['01-toulouse', 'memo']],
  [['02-evasion', 'memo']],
  [['03-juliette', 'juliette'], ['03-meyer', 'meyer'], ['03-memo', 'memo']],
  [['04-juliette', 'juliette'], ['04-relais', 'memo']],
  [['05-retrouvailles', 'memo']]
];
const noms = {memo: 'Mémo', juliette: 'Juliette Combe · témoignage lu', meyer: 'Meyer Kokine · lettre lue'};
const voixEnCours = document.querySelector('#voix-en-cours');
const optionVoix = document.querySelector('#voix-memo');
const audio = new Audio();
const lecteurs = document.querySelectorAll('.lectures audio');
let index = 0;
let piste = 0;
let lectureActive = false;
let minuterie;
let session = 0;
let termine = false;

function marquerVoix(voix) {
  voixEnCours.textContent = noms[voix] || '';
  for (const carton of document.querySelectorAll('[data-voix]')) {
    carton.toggleAttribute('data-en-lecture', !carton.closest('article').hidden && carton.dataset.voix === voix);
  }
}

function arreter(reinitialiser = false) {
  session++;
  lectureActive = false;
  clearTimeout(minuterie);
  audio.pause();
  marquerVoix();
  if (reinitialiser) {
    piste = 0;
    audio.removeAttribute('src');
    audio.load();
  }
  lecture.textContent = termine ? 'Rejouer le récit' : index || audio.currentTime ? 'Reprendre le récit' : 'Lancer le récit';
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

function actualiserAncre() {
  history.replaceState(null, '', '#' + etapes[index].id);
}

function avancer() {
  if (index === etapes.length - 1) {
    termine = true;
    arreter(true);
    return;
  }
  arreter(true);
  afficher(index + 1);
  actualiserAncre();
  programmer();
}

function programmer() {
  for (const lecteur of lecteurs) lecteur.pause();
  lectureActive = true;
  lecture.textContent = 'Mettre en pause';
  const tour = ++session;
  const [fichier, voix] = pistes[index][piste];

  function sansAudio() {
    if (tour !== session) return;
    if (optionVoix.checked) {
      arreter();
      voixEnCours.textContent = 'Audio indisponible. Relance le récit ou utilise le bouton Suivant.';
      return;
    }
    const mots = etapes[index].innerText.trim().split(/\s+/).length;
    minuterie = setTimeout(avancer, Math.max(14000, mots * 350));
  }

  if (!optionVoix.checked) {
    sansAudio();
    return;
  }

  const source = new URL('assets/kokine/' + fichier + '.mp3', location.href).href;
  if (audio.src !== source) audio.src = source;
  marquerVoix(voix);
  audio.onended = () => {
    if (tour !== session) return;
    if (piste + 1 === pistes[index].length) avancer();
    else {
      piste++;
      programmer();
    }
  };
  audio.onerror = sansAudio;
  audio.play().catch(sansAudio);
}

function choisir(position) {
  termine = false;
  arreter(true);
  for (const lecteur of lecteurs) lecteur.pause();
  afficher(position);
  actualiserAncre();
  arreter();
}

function lireAncre() {
  const position = etapes.findIndex(etape => '#' + etape.id === location.hash);
  termine = false;
  arreter(true);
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
  if (termine) choisir(0);
  programmer();
});
optionVoix.addEventListener('change', () => {
  if (!lectureActive) return;
  arreter();
  programmer();
});
for (const lecteur of lecteurs) {
  lecteur.addEventListener('play', () => {
    arreter();
    for (const autre of lecteurs) if (autre !== lecteur) autre.pause();
  });
}
window.addEventListener('hashchange', lireAncre);
window.addEventListener('pagehide', () => arreter());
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

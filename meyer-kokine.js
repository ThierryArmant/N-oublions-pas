const etapes = Array.from(document.querySelectorAll('.carnet article'));
const branches = document.querySelectorAll('.branche');
const preceder = document.querySelector('#precedent');
const suivre = document.querySelector('#suivant');
const lecture = document.querySelector('#lecture');
const progression = document.querySelector('#progression');
const mouvementReduit = matchMedia('(prefers-reduced-motion: reduce)');
const commentaireUrl = 'assets/kokine/03-memo.mp3';
const voixEnCours = document.querySelector('#voix-en-cours');
const optionVoix = document.querySelector('#voix-memo');
const audio = new Audio();
const documents = document.querySelectorAll('.lectures');
let index = 0;
let commentaireEntame = false;
let lectureActive = false;
let minuterie;
let session = 0;
let termine = false;

function arreter(reinitialiser = false) {
  session++;
  lectureActive = false;
  clearTimeout(minuterie);
  audio.pause();
  voixEnCours.textContent = '';
  if (reinitialiser) {
    commentaireEntame = false;
    audio.removeAttribute('src');
    audio.load();
  }
  lecture.textContent = termine ? 'Rejouer le parcours' : index || audio.currentTime ? 'Reprendre le défilement' : 'Lancer le défilement';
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
  lectureActive = true;
  lecture.textContent = 'Mettre en pause';
  const tour = ++session;
  const scene = etapes[index];
  const commentaire = scene.id === 'ferme' && optionVoix.checked;

  function continuer() {
    if (tour !== session) return;
    avancer();
  }

  function expliquer() {
    if (tour !== session) return;
    commentaireEntame = true;
    voixEnCours.textContent = 'Mémo · Ce que le croisement des témoignages nous apprend';
    const source = new URL(commentaireUrl, location.href).href;
    if (audio.src !== source) audio.src = source;
    audio.onended = continuer;
    audio.onerror = continuer;
    audio.play().catch(continuer);
  }

  if (commentaire && commentaireEntame) {
    expliquer();
    return;
  }
  voixEnCours.textContent = 'Temps de lecture';
  const mots = scene.innerText.trim().split(/\s+/).length;
  minuterie = setTimeout(commentaire ? expliquer : continuer, Math.max(16000, mots * 420));
}

function choisir(position) {
  termine = false;
  arreter(true);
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
for (const documentSource of documents) {
  documentSource.addEventListener('toggle', () => {
    if (documentSource.open && lectureActive) arreter();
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

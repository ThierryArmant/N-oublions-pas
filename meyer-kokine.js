const etapes = Array.from(document.querySelectorAll('.carnet article'));
const branches = document.querySelectorAll('.branche');
const preceder = document.querySelector('#precedent');
const suivre = document.querySelector('#suivant');
const lecture = document.querySelector('#lecture');
const progression = document.querySelector('#progression');
const mouvementReduit = matchMedia('(prefers-reduced-motion: reduce)');
let index = 0;
let minuterie;

function arreter() {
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
  lecture.textContent = 'Mettre en pause';
  const mots = etapes[index].innerText.trim().split(/\s+/).length;
  minuterie = setTimeout(() => {
    if (index === etapes.length - 1) arreter();
    else {
      afficher(index + 1);
      history.replaceState(null, '', '#' + etapes[index].id);
      programmer();
    }
  }, Math.max(14000, mots * 350));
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
  if (minuterie) {
    arreter();
    return;
  }
  if (index === etapes.length - 1) choisir(0);
  else afficher(index);
  programmer();
});
document.querySelector('.carnet').addEventListener('focusin', arreter);
window.addEventListener('hashchange', lireAncre);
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

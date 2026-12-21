/* Fonctionnement du site. Les textes à modifier sont dans reglages.js */

// Monogramme : l'image remplace les lettres si elle est renseignée et se charge bien
if (REGLAGES.imageMonogramme) {
  document.querySelectorAll('[data-monogramme]').forEach((zone) => {
    const image = new Image();
    image.alt = 'François et Perrine';
    image.onload = () => zone.replaceChildren(image);
    image.src = REGLAGES.imageMonogramme;
  });
}

// Bouton Google Form
if (REGLAGES.lienGoogleForm) {
  const bouton = document.createElement('a');
  bouton.className = 'bouton bouton-nuit';
  bouton.href = REGLAGES.lienGoogleForm;
  bouton.target = '_blank';
  bouton.rel = 'noopener';
  bouton.textContent = 'Répondre au formulaire';
  document.getElementById('rsvp-action').replaceChildren(bouton);
}

// Déroulé
const creer = (balise, texte, classe) => {
  const element = document.createElement(balise);
  if (texte) element.textContent = texte;
  if (classe) element.className = classe;
  return element;
};

document.getElementById('programme').replaceChildren(
  ...REGLAGES.deroule.map(({ ville, etapes }) => {
    const bloc = creer('div', '', 'etape-ville');
    const liste = creer('ol');
    etapes.forEach(({ heure, titre, detail }) => {
      const ligne = creer('li');
      const texte = creer('div');
      texte.append(creer('h4', titre));
      if (detail) texte.append(creer('p', detail));
      ligne.append(creer('span', heure, 'heure'), texte);
      liste.append(ligne);
    });
    bloc.append(creer('h3', ville), liste);
    return bloc;
  }),
);
document.getElementById('provisoire').hidden = !REGLAGES.horairesProvisoires;

// Compte à rebours
const cible = new Date(REGLAGES.dateMariage).getTime();
const compteur = document.getElementById('compteur');
const cases = Object.fromEntries(
  ['jours', 'heures', 'minutes', 'secondes'].map((nom) => [
    nom,
    compteur.querySelector(`[data-${nom}]`),
  ]),
);
let minuterie;

function actualiser() {
  const reste = Math.floor((cible - Date.now()) / 1000);
  if (reste <= 0) {
    clearInterval(minuterie);
    const memeJour = reste > -86400;
    compteur.replaceChildren(
      creer('p', memeJour ? "C'est aujourd'hui !" : 'Nous sommes mariés !', 'jour-j'),
    );
    return;
  }
  const deuxChiffres = (n) => String(n).padStart(2, '0');
  cases.jours.textContent = Math.floor(reste / 86400);
  cases.heures.textContent = deuxChiffres(Math.floor(reste / 3600) % 24);
  cases.minutes.textContent = deuxChiffres(Math.floor(reste / 60) % 60);
  cases.secondes.textContent = deuxChiffres(reste % 60);
}
minuterie = setInterval(actualiser, 1000);
actualiser();

// Bouton pour remonter, visible après le premier écran
const remonter = document.getElementById('remonter');
const afficherRemonter = () =>
  remonter.classList.toggle('visible', window.scrollY > window.innerHeight * 0.8);
window.addEventListener('scroll', afficherRemonter, { passive: true });
afficherRemonter();

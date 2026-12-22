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

const creer = (balise, texte, classe) => {
  const element = document.createElement(balise);
  if (texte) element.textContent = texte;
  if (classe) element.className = classe;
  return element;
};

const creerLien = (texte, adresse, classe) => {
  const lien = creer('a', texte, classe);
  lien.href = adresse;
  lien.target = '_blank';
  lien.rel = 'noopener';
  return lien;
};

// Espace insécable avant la ponctuation double, pour ne pas l'isoler en début de ligne
const insecable = (texte) => texte.replace(/ ([?!:;])/g, '\u00a0$1');

// Contenus qui dépendent du mot de passe saisi (« complet » ou « soiree »)
function afficherContenus() {
  const version = document.documentElement.dataset.acces || 'complet';
  const visible = ({ pour }) => !pour || pour === version;

  // Déroulé
  document.getElementById('programme').replaceChildren(
    ...REGLAGES.deroule.map(({ ville, etapes }) => {
      const bloc = creer('div', '', 'etape-ville');
      const liste = creer('ol');
      etapes.filter(visible).forEach(({ heure, titre, detail }) => {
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

  // Restaurants conseillés
  document.getElementById('restaurants').replaceChildren(
    ...REGLAGES.restaurants.map(({ nom, cuisine, service, adresse, telephone }) => {
      const bloc = creer('li');
      const appel = creer('a', telephone, 'lien');
      appel.href = `tel:${telephone.replace(/\s/g, '')}`;
      const plan = creerLien(
        'Voir sur la carte',
        `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${nom}, ${adresse}, 55100 Verdun`)}`,
        'lien',
      );
      const liens = creer('div', '', 'liens');
      liens.append(appel, plan);
      bloc.append(
        creer('h3', nom),
        creer('p', insecable(cuisine)),
        creer('p', insecable(`Samedi soir : ${service}`), 'service'),
        creer('p', adresse),
        liens,
      );
      return bloc;
    }),
  );

  // Foire aux questions : seules les questions qui ont une réponse s'affichent
  document.getElementById('questions').replaceChildren(
    ...REGLAGES.questions
      .filter((element) => visible(element) && element.reponse.trim())
      .map(({ question, reponse }) => {
        const bloc = creer('details');
        bloc.append(creer('summary', insecable(question)), creer('p', insecable(reponse)));
        return bloc;
      }),
  );
}
afficherContenus();
document.addEventListener('acces-ouvert', afficherContenus);

// Formulaire de réponse : envoyé au script Google, qui l'ajoute au tableau
const reponse = document.getElementById('reponse');
const merci = document.getElementById('reponse-merci');

function afficherChamps() {
  const montrer = (id, oui) => {
    const groupe = document.getElementById(id);
    groupe.hidden = !oui;
    groupe.disabled = !oui; // un champ masqué n'est ni obligatoire ni envoyé
  };
  montrer('r-details', reponse.elements.presence.value === 'oui');
  montrer('r-repas', document.documentElement.dataset.acces !== 'soiree');
}

document.getElementById('rsvp-attente').hidden = Boolean(REGLAGES.adresseFormulaire);
reponse.hidden = !REGLAGES.adresseFormulaire;
reponse.addEventListener('change', afficherChamps);
document.addEventListener('acces-ouvert', afficherChamps);
afficherChamps();

reponse.addEventListener('submit', async (evenement) => {
  evenement.preventDefault();
  const bouton = reponse.querySelector('[type=submit]');
  const erreur = document.getElementById('reponse-erreur');
  if (bouton.disabled) return;
  const donnees = Object.fromEntries(new FormData(reponse));
  donnees.version = document.documentElement.dataset.acces || 'complet';
  bouton.disabled = true;
  bouton.textContent = 'Envoi en cours…';
  erreur.textContent = '';
  try {
    // Sans en-tête particulier : le script Google refuserait la requête sinon
    const retour = await fetch(REGLAGES.adresseFormulaire, {
      method: 'POST',
      body: JSON.stringify(donnees),
    });
    if (!(await retour.json()).ok) throw new Error('Réponse refusée');
    document.getElementById('reponse-merci-texte').textContent =
      donnees.presence === 'oui'
        ? 'Votre réponse est bien enregistrée. Nous avons hâte de vous voir !'
        : 'Votre réponse est bien enregistrée. Vous nous manquerez !';
    reponse.hidden = true;
    merci.hidden = false;
    merci.focus();
  } catch {
    erreur.textContent =
      "L'envoi n'a pas pu être confirmé. Vérifiez votre connexion, puis réessayez. Vos réponses sont toujours dans le formulaire.";
  } finally {
    bouton.disabled = false;
    bouton.textContent = 'Envoyer ma réponse';
  }
});

document.getElementById('reponse-autre').addEventListener('click', () => {
  reponse.reset();
  afficherChamps();
  merci.hidden = true;
  reponse.hidden = false;
  reponse.elements.nom.focus();
});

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

// Bouton pour remonter, visible après le premier écran.
// Sur téléphone il recouvrirait le texte : il n'apparaît que lorsqu'on remonte la page.
const remonter = document.getElementById('remonter');
const petitEcran = window.matchMedia('(max-width: 940px)');
let positionPrecedente = window.scrollY;
let versLeHaut = false;
function afficherRemonter() {
  const position = window.scrollY;
  if (Math.abs(position - positionPrecedente) > 6) {
    versLeHaut = position < positionPrecedente;
    positionPrecedente = position;
  }
  remonter.classList.toggle(
    'visible',
    position > window.innerHeight * 0.8 && (versLeHaut || !petitEcran.matches),
  );
}
window.addEventListener('scroll', afficherRemonter, { passive: true });
afficherRemonter();

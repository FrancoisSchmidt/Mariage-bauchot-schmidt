/* Fonctionnement du site. Les textes à modifier sont dans reglages.js */

// Menu dépliant sur petit écran : il se referme quand on choisit une rubrique ou avec Échap
const boutonMenu = document.querySelector('.menu-bouton');
const ouvrirMenu = (ouvert) => {
  boutonMenu.setAttribute('aria-expanded', String(ouvert));
  boutonMenu.querySelector('span').textContent = ouvert ? 'Fermer' : 'Menu';
  boutonMenu.querySelector('path').setAttribute('d', ouvert ? 'M3,1l14,14M17,1l-14,14' : 'M1,2h18M1,8h18M1,14h18');
};
const menuOuvert = () => boutonMenu.getAttribute('aria-expanded') === 'true';
boutonMenu.addEventListener('click', () => ouvrirMenu(!menuOuvert()));
document.querySelector('.entete nav').addEventListener('click', (e) => {
  if (e.target.closest('a')) ouvrirMenu(false);
});
document.querySelector('.entete').addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && menuOuvert()) {
    ouvrirMenu(false);
    boutonMenu.focus();
  }
});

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

// Section « Tenue » et son lien dans le menu
document.querySelectorAll('[data-tenue]').forEach((element) => {
  element.hidden = !REGLAGES.afficherTenue;
});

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
      .filter(({ siTenueMasquee }) => !siTenueMasquee || !REGLAGES.afficherTenue)
      .map(({ question, reponse }) => {
        const bloc = creer('details');
        bloc.append(creer('summary', insecable(question)), creer('p', insecable(reponse)));
        return bloc;
      }),
  );
}
afficherContenus();
document.addEventListener('acces-ouvert', afficherContenus);

// Formulaire de réponse, en deux étapes. La liste des invités reste chez Google :
// le site ne reçoit que les personnes du foyer trouvé.
const recherche = document.getElementById('recherche');
const reponse = document.getElementById('reponse');
const merci = document.getElementById('reponse-merci');
const zonePersonnes = document.getElementById('personnes');
let foyer = [];

const NON_TROUVE =
  "Nous n'avons pas trouvé ce nom dans la liste des invités. Vérifiez l'orthographe, avec le prénom et le nom. Si cela ne marche toujours pas, contactez-nous directement (bauchot-schmidt@outlook.com).";

// Date limite : le formulaire reste ouvert jusqu'à la fin de ce jour, heure de Paris
const dateLimite =
  /^\d{4}-\d{2}-\d{2}$/.test(REGLAGES.dateLimiteReponse) && Date.parse(REGLAGES.dateLimiteReponse)
    ? REGLAGES.dateLimiteReponse
    : '';
if (REGLAGES.dateLimiteReponse && !dateLimite) {
  console.error('dateLimiteReponse doit être au format année-mois-jour, par exemple 2027-06-01');
}

const reponsesCloses = () =>
  Boolean(dateLimite) &&
  new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Paris' }).format(new Date()) > dateLimite;

function afficherDisponibilite() {
  const closes = reponsesCloses();
  const ouvert = REGLAGES.adresseFormulaire && !closes;
  document.getElementById('rsvp-attente').hidden = Boolean(ouvert || closes);
  document.getElementById('rsvp-intro').hidden = closes;
  recherche.hidden = !ouvert;
  if (closes) reponse.hidden = true;
  if (!dateLimite) return;
  const jour = new Intl.DateTimeFormat('fr-FR', { dateStyle: 'long', timeZone: 'UTC' })
    .format(new Date(dateLimite))
    .replace(/^1 /, '1er ');
  const ligne = document.getElementById('rsvp-limite');
  ligne.textContent = closes
    ? `Les réponses étaient attendues avant le ${jour}. Le formulaire est maintenant fermé : contactez-nous directement sur bauchot-schmidt@outlook.com.`.replace(' :', '\u00a0:')
    : `Merci de répondre avant le ${jour}.`;
  ligne.hidden = false;
}
afficherDisponibilite();

function montrerEtape(etape) {
  [recherche, reponse, merci].forEach((bloc) => {
    bloc.hidden = bloc !== etape;
  });
  const cible = etape === recherche ? recherche.elements.nom : etape;
  cible.focus({ preventScroll: true });
  document.getElementById('rsvp').scrollIntoView();
}

async function interroger(donnees) {
  // Sans en-tête particulier : le script Google refuserait la requête sinon
  const retour = await fetch(REGLAGES.adresseFormulaire, {
    method: 'POST',
    body: JSON.stringify(donnees),
  });
  const resultat = await retour.json();
  if (!resultat.ok) throw new Error('Demande refusée');
  return resultat;
}

// Bloque le bouton et affiche les erreurs pendant l'échange avec Google
async function envoyer(formulaire, attente, echec, action) {
  const bouton = formulaire.querySelector('[type=submit]');
  if (bouton.disabled) return;
  if (reponsesCloses()) return afficherDisponibilite(); // page restée ouverte après la date
  const erreur = formulaire.querySelector('.reponse-erreur');
  const libelle = bouton.textContent;
  bouton.disabled = true;
  bouton.textContent = attente;
  erreur.textContent = '';
  try {
    erreur.textContent = (await action()) || '';
  } catch {
    erreur.textContent = echec;
  } finally {
    bouton.disabled = false;
    bouton.textContent = libelle;
  }
}

// Une question à choix unique. « choix » associe la valeur envoyée et le texte affiché.
function creerQuestion(intitule, nom, choix) {
  const groupe = creer('fieldset', '', 'champ');
  groupe.append(creer('legend', insecable(intitule)));
  Object.entries(choix).forEach(([valeur, texte]) => {
    const ligne = creer('label', '', 'choix');
    const bouton = creer('input');
    Object.assign(bouton, { type: 'radio', name: nom, value: valeur, required: true });
    ligne.append(bouton, ` ${texte}`);
    groupe.append(ligne);
  });
  return groupe;
}

function creerChampTexte(intitule, nom, longueur, facultatif) {
  const champ = creer('div', '', 'champ');
  const etiquette = creer('label', `${intitule} `);
  if (facultatif) etiquette.append(creer('span', '(facultatif)'));
  const saisie = creer('input');
  Object.assign(saisie, { id: `r-${nom}`, name: nom, maxLength: longueur, autocomplete: 'off' });
  etiquette.htmlFor = saisie.id;
  champ.append(etiquette, saisie);
  return champ;
}

// Un bloc masqué n'est ni obligatoire ni envoyé
function basculer(bloc, visible) {
  bloc.hidden = !visible;
  bloc.disabled = !visible;
}

function creerPersonne(personne, i) {
  const bloc = creer('div', '', 'personne');
  bloc.setAttribute('role', 'group');
  bloc.setAttribute('aria-label', personne.nom);
  const presence = creerQuestion('Présence', `vient-${i}`, {
    oui: 'Vient avec plaisir',
    non: 'Ne pourra pas venir',
  });
  const details = creer('fieldset');
  if (personne.aPreciser) details.append(creerChampTexte('Son prénom et son nom', `nom-${i}`, 150, true));
  let repas;
  if (personne.diner) {
    repas = creer('fieldset');
    repas.append(creerChampTexte('Allergies alimentaires ou autre régime', `allergies-${i}`, 1000, true));
    const diner = creerQuestion('Dîner', `diner-${i}`, {
      oui: 'Dîner',
      vegetarien: 'Dîner végétarien',
      non: 'Pas de dîner',
    });
    details.append(diner, repas);
  }
  details.append(
    creerQuestion('Brunch du dimanche matin', `brunch-${i}`, {
      oui: 'Reste pour le brunch',
      non: 'Ne reste pas pour le brunch',
    }),
  );
  const actualiserBloc = () => {
    const choisi = (nom) => bloc.querySelector(`[name="${nom}-${i}"]:checked`)?.value;
    basculer(details, choisi('vient') === 'oui');
    if (repas) basculer(repas, ['oui', 'vegetarien'].includes(choisi('diner')));
  };
  bloc.append(creer('h3', personne.nom), presence, details);
  bloc.addEventListener('change', actualiserBloc);
  actualiserBloc();
  return bloc;
}

// L'hébergement est demandé une fois par foyer, dès qu'une personne vient
function actualiserHebergement() {
  const quelquUnVient = Boolean(reponse.querySelector('[name^="vient-"][value="oui"]:checked'));
  basculer(document.getElementById('hebergement'), quelquUnVient);
}
reponse.addEventListener('change', actualiserHebergement);

recherche.addEventListener('submit', (evenement) => {
  evenement.preventDefault();
  envoyer(
    recherche,
    'Recherche en cours…',
    "La recherche n'a pas fonctionné. Vérifiez votre connexion, puis réessayez.",
    async () => {
      const donnees = Object.fromEntries(new FormData(recherche));
      const resultat = await interroger({ action: 'chercher', ...donnees });
      if (!resultat.trouve) return NON_TROUVE;
      foyer = resultat.personnes;
      reponse.reset();
      reponse.querySelector('.reponse-erreur').textContent = '';
      zonePersonnes.replaceChildren(...foyer.map(creerPersonne));
      actualiserHebergement();
      document.getElementById('deja-repondu').hidden = !resultat.dejaRepondu;
      montrerEtape(reponse);
    },
  );
});

reponse.addEventListener('submit', (evenement) => {
  evenement.preventDefault();
  envoyer(
    reponse,
    'Envoi en cours…',
    "L'envoi n'a pas pu être confirmé. Vérifiez votre connexion, puis réessayez. Vos réponses sont toujours dans le formulaire.",
    async () => {
      const champs = new FormData(reponse);
      const personnes = foyer.map(({ id }, i) => ({
        id,
        vient: champs.get(`vient-${i}`),
        diner: champs.get(`diner-${i}`),
        allergies: champs.get(`allergies-${i}`),
        brunch: champs.get(`brunch-${i}`),
        nomPrecise: champs.get(`nom-${i}`),
      }));
      const resultat = await interroger({
        action: 'repondre',
        nom: recherche.elements.nom.value,
        site: recherche.elements.site.value,
        hebergement: champs.get('hebergement'),
        contact: champs.get('contact'),
        message: champs.get('message'),
        personnes,
      });
      if (!resultat.trouve) return NON_TROUVE;
      document.getElementById('reponse-merci-texte').textContent = personnes.some(
        ({ vient }) => vient === 'oui',
      )
        ? 'Votre réponse est bien enregistrée. Nous avons hâte de vous voir !'
        : 'Votre réponse est bien enregistrée. Vous nous manquerez !';
      montrerEtape(merci);
    },
  );
});

document.querySelectorAll('[data-recommencer]').forEach((bouton) => {
  bouton.addEventListener('click', () => {
    if (reponsesCloses()) {
      merci.hidden = true;
      afficherDisponibilite();
      return;
    }
    recherche.reset();
    montrerEtape(recherche);
  });
});

// Logements : la liste, et un repère numéroté par logement sur le plan
const creerSvg = (balise, attributs, texte) => {
  const element = document.createElementNS('http://www.w3.org/2000/svg', balise);
  Object.entries(attributs).forEach(([nom, valeur]) => element.setAttribute(nom, valeur));
  if (texte) element.textContent = texte;
  return element;
};

REGLAGES.logements.forEach(({ nom, type, minutes, adresse, telephone, site, position }, i) => {
  const numero = i + 1;
  const bloc = creer('li');
  bloc.id = `logement-${numero}`;
  const texte = creer('div');
  const appel = creer('a', telephone, 'lien');
  appel.href = `tel:${telephone.replace(/\s/g, '')}`;
  const liens = creer('div', '', 'liens');
  liens.append(appel, creerLien('Voir le site', site, 'lien'));
  texte.append(
    creer('h3', nom),
    creer('p', `${minutes} min à pied`, 'temps'),
    creer('p', type),
    creer('p', adresse),
    liens,
  );
  const pastille = creer('span', String(numero), 'pastille');
  pastille.setAttribute('aria-hidden', 'true');
  bloc.append(pastille, texte);
  document.getElementById('logements').append(bloc);

  // Le plan commence en haut à gauche à 49.1656, 5.3780, et compte 1 unité par mètre
  const x = Math.round((position[1] - 5.378) * 72790);
  const y = Math.round((49.1656 - position[0]) * 111200);
  const repere = creerSvg('a', {
    href: `#${bloc.id}`,
    class: 'repere',
    transform: `translate(${x} ${y})`,
    'aria-label': `${nom}, ${minutes} minutes à pied`,
  });
  repere.append(
    creerSvg('circle', { r: 23 }),
    creerSvg('text', { y: 10, 'text-anchor': 'middle' }, String(numero)),
  );
  document.getElementById('logements-reperes').append(repere);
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

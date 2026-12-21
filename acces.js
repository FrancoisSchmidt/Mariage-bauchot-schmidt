/* Page de mot de passe.
   Seule une empreinte (PBKDF2-SHA256, avec sel) est enregistrée ici, jamais le mot de passe.
   Les majuscules et les espaces autour du mot de passe sont ignorés.

   Pour changer de mot de passe : ouvrez le site, appuyez sur F12, onglet Console,
   tapez  await empreinte("nouveau mot de passe")  puis collez le résultat dans EMPREINTE.
   Les invités devront alors saisir le nouveau mot de passe. */

const SEL = '9b9be77b17e986cd898e6cce9ebb8e5b';
const EMPREINTE = '77d9e391feb6b8827c29bdc878985a5ed44660036de8690f265d3f0e0c121e04';
const CLE_MEMOIRE = 'mariage-acces';

async function empreinte(motDePasse) {
  const texte = new TextEncoder().encode(motDePasse.trim().toLowerCase());
  const cle = await crypto.subtle.importKey('raw', texte, 'PBKDF2', false, ['deriveBits']);
  const sel = Uint8Array.from(SEL.match(/../g), (octet) => parseInt(octet, 16));
  const bits = await crypto.subtle.deriveBits(
    { name: 'PBKDF2', hash: 'SHA-256', salt: sel, iterations: 600000 },
    cle,
    256,
  );
  return Array.from(new Uint8Array(bits), (o) => o.toString(16).padStart(2, '0')).join('');
}

function ouvrirLeSite() {
  document.documentElement.classList.remove('verrouille');
}

// Ce script est chargé dans l'en-tête : un invité déjà passé ne revoit pas la page d'accès
try {
  if (localStorage.getItem(CLE_MEMOIRE) === EMPREINTE) ouvrirLeSite();
} catch {
  // Mémoire du navigateur indisponible : le mot de passe sera redemandé
}

document.addEventListener('DOMContentLoaded', () => {
  const formulaire = document.getElementById('acces');
  const champ = document.getElementById('mot-de-passe');
  const message = document.getElementById('acces-message');
  const bouton = formulaire.querySelector('button');

  formulaire.addEventListener('submit', async (evenement) => {
    evenement.preventDefault();
    bouton.disabled = true;
    message.textContent = '';
    try {
      if ((await empreinte(champ.value)) === EMPREINTE) {
        try {
          localStorage.setItem(CLE_MEMOIRE, EMPREINTE);
        } catch {
          // Sans mémoire, l'accès vaut pour cette visite seulement
        }
        ouvrirLeSite();
        const cible = location.hash && document.getElementById(location.hash.slice(1));
        if (cible) cible.scrollIntoView();
        else window.scrollTo(0, 0);
      } else {
        message.textContent = "Ce n'est pas le bon mot de passe. Vérifiez-le et réessayez.";
        champ.setAttribute('aria-invalid', 'true');
        champ.select();
      }
    } catch {
      message.textContent = "La vérification n'a pas fonctionné. Ouvrez le site avec une adresse en https, dans un navigateur à jour.";
    } finally {
      bouton.disabled = false;
    }
  });
});
/* ==========================================================
   LES RÉGLAGES DU SITE
   C'est le seul fichier à modifier au quotidien.
   Gardez bien les guillemets " " et les virgules.
   ========================================================== */

const REGLAGES = {
  // Lien du Google Form, à coller entre les guillemets.
  // Exemple : "https://forms.gle/abc123"
  // Tant que c'est vide, le bouton indique que le formulaire arrive bientôt.
  lienGoogleForm: "",

  // Image du monogramme : déposez-la dans le dossier "images",
  // puis indiquez son nom. Exemple : "images/monogramme.png"
  // Tant que c'est vide, le site affiche « F & P ».
  imageMonogramme: "",

  // Date et heure visées par le compte à rebours.
  dateMariage: "2027-08-21T14:30:00+02:00",

  // Mettez false quand les horaires sont définitifs :
  // la mention « horaires provisoires » disparaît.
  horairesProvisoires: true,

  // Le déroulé. Ajoutez, retirez ou modifiez des lignes librement.
  deroule: [
    {
      ville: "Étain",
      etapes: [
        { heure: "14h00", titre: "Accueil des invités", detail: "Le temps de se retrouver." },
        { heure: "14h30", titre: "Cérémonie civile", detail: "Le moment où nous nous dirons oui devant l'Etat." },
        { heure: "15h15", titre: "Cérémonie religieuse", detail: "Le moment où nous nous dirons oui devant Dieu." },
        { heure: "16h30", titre: "Photos, puis route vers Verdun", detail: "Une vingtaine de kilomètres." },
      ],
    },
    {
      ville: "Verdun",
      etapes: [
        { heure: "17h30", titre: "Vin d'honneur", detail: "Au Centre mondial de la Paix." },
        { heure: "20h00", titre: "Dîner", detail: "Repas faits à partir de produits locaux de Meuse." },
        { heure: "22h30", titre: "Dessert et ouverture du bal", detail: "Miam." },
        { heure: "00h30", titre: "Soirée dansante", detail: "Jusqu'au bout de la nuit." },
      ],
    },
  ],
};

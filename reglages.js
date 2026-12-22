/* ==========================================================
   LES RÉGLAGES DU SITE
   C'est le seul fichier à modifier au quotidien.
   Gardez bien les guillemets " " et les virgules.
   ========================================================== */

const REGLAGES = {
  // Adresse du script Google qui reçoit les réponses, à coller entre les guillemets.
  // Elle commence par https://script.google.com/macros/s/ et finit par /exec
  // Tant que c'est vide, le site indique que le formulaire arrive bientôt.
  adresseFormulaire: "https://script.google.com/macros/s/AKfycbxEB7zrkxfFfpmVqT2nAVY3Y4rl7qISnDHZl1b9Fph6dh98qlQk1SFNG30Sl08ABxsYUQ/exec",

  // Dernier jour pour répondre, au format année-mois-jour. Exemple : "2027-06-01"
  // Le site affiche « Merci de répondre avant le 1er juin 2027. » et le formulaire
  // se ferme tout seul à la fin de cette journée, à minuit (heure française).
  // Laissez vide pour ne pas mettre de date limite.
  dateLimiteReponse: "2027-03-15",

  // Le site a deux versions, selon le mot de passe saisi :
  //   "complet" : les invités de toute la journée ;
  //   "soiree"  : les invités de la cérémonie, du vin d'honneur et de la soirée.
  // Plus bas, une ligne avec  pour: "complet"  ou  pour: "soiree"  ne s'affiche
  // que dans cette version. Sans  pour , elle s'affiche dans les deux.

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
        { heure: "17h30", titre: "Vin d'honneur", detail: "Dans les jardins du centre mondial de la Paix." },
        { heure: "20h00", titre: "Dîner", detail: "Repas faits à partir de produits locaux de Meuse.", pour: "complet" },
        { heure: "20h00", titre: "Pause dîner", detail: "Le temps de goûter une bonne table de Verdun.", pour: "soiree" },
        { heure: "22h30", titre: "Dessert et ouverture du bal", detail: "Miam.", pour: "complet" },
        { heure: "22h30", titre: "Retour à la fête et ouverture du bal", detail: "On vous attend au Centre mondial de la Paix.", pour: "soiree" },
        { heure: "00h30", titre: "Soirée dansante", detail: "Jusqu'au bout de la nuit." },
      ],
    },
  ],

  // Les restaurants conseillés, affichés seulement dans la version « soiree ».
  // Horaires du samedi soir relevés en 2026 : à revérifier en 2027.
  restaurants: [
    {
      nom: "Brasserie LN",
      cuisine: "Brasserie traditionnelle, produits frais et locaux",
      service: "18h45 à 21h45",
      adresse: "2 avenue du Général Mangin",
      telephone: "03 29 80 71 36",
    },
    {
      nom: "The Sherlock Pub",
      cuisine: "Pub et brasserie : burgers, welshs, pâtes et pizzas",
      service: "en continu jusqu'à 22h",
      adresse: "Rue du 61e Régiment d'Artillerie",
      telephone: "03 29 86 55 55",
    },
    {
      nom: "Le Bistro d'Élo",
      cuisine: "Bistronomique, sur le quai de Londres",
      service: "19h à 20h30",
      adresse: "55 quai de Londres",
      telephone: "03 29 83 05 68",
    },
    {
      nom: "Chez Mamie",
      cuisine: "Cuisine française traditionnelle",
      service: "19h à 20h30",
      adresse: "52 avenue de la 42e Division",
      telephone: "06 31 85 42 38",
    },
  ],

  // La foire aux questions. Une question dont la réponse est vide ("")
  // n'apparaît pas sur le site : complétez-la pour l'afficher.
  questions: [
    {
      question: "À quelle heure revenir pour la soirée ?",
      reponse: "Après le repas, à l'heure indiquée dans le déroulé. Vous arriverez pour l'ouverture du bal.",
      pour: "soiree",
    },
    {
      question: "Où dîner entre le vin d'honneur et la soirée ?",
      reponse: "Nous avons listé quelques restaurants de Verdun plus haut sur cette page. Un samedi d'août, pensez à réserver.",
      pour: "soiree",
    },
    {
      question: "Y a-t-il une option végétarienne pour le repas ?",
      reponse: "Oui. Il suffit de l'indiquer dans le formulaire de réponse.",
      pour: "complet",
    },
    {
      question: "J'ai une allergie ou un régime particulier, que faire ?",
      reponse: "Précisez-le aussi dans le formulaire, avec le plus de détails possible. Nous préviendrons le traiteur.",
      pour: "complet",
    },
    {
      question: "Faut-il être véhiculé pour aller d'Étain à Verdun ?",
      reponse: "Oui, une voiture est vraiment préférable : la cérémonie et la réception sont à une vingtaine de kilomètres l'une de l'autre, soit environ 25 minutes de route.",
    },
    {
      question: "Je viens sans voiture, comment faire ?",
      reponse: "Le plus simple est de covoiturer avec d'autres invités. Dites-le-nous à l'avance, nous essaierons de vous mettre en contact.",
    },
    {
      question: "Où et quand faut-il arriver ?",
      reponse: "À Étain, à l'heure d'accueil indiquée dans le déroulé. Prévoyez un peu de marge pour vous garer et saluer tout le monde.",
    },
    {
      question: "Où dormir ?",
      reponse: "Verdun est le plus pratique, puisque la soirée s'y termine. Réservez assez tôt : le mois d'août attire du monde dans la région.",
    },
    {
      question: "Comment rentrer après la soirée ?",
      reponse: "Si vous buvez, ne prenez pas le volant : désignez un conducteur, dormez à Verdun ou réservez un taxi à l'avance, car ils sont peu nombreux la nuit.",
    },
    {
      question: "Quel temps fait-il fin août en Meuse ?",
      reponse: "Il fait souvent beau en journée, mais les soirées peuvent être fraîches. Prenez une veste ou un châle, et un parapluie au cas où.",
    },

    // À compléter par vos soins, puis à publier
    { question: "Les enfants sont-ils les bienvenus ?", reponse: "" },
    { question: "Puis-je venir accompagné ?", reponse: "" },
    { question: "Y a-t-il une tenue conseillée ?", reponse: "" },
    { question: "Avez-vous une liste de mariage ?", reponse: "" },
    { question: "Jusqu'à quand peut-on répondre ?", reponse: "" },
    { question: "Peut-on prendre des photos pendant la cérémonie ?", reponse: "" },
  ],
};

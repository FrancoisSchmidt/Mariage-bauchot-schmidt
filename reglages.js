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

  // Date et heure visées par le compte à rebours.
  dateMariage: "2027-08-21T14:30:00+02:00",

  // Mettez false quand les horaires sont définitifs :
  // la mention « horaires provisoires » disparaît.
  horairesProvisoires: true,

  // La section « Tenue » et son lien dans le menu : true pour les afficher, false pour les masquer.
  // Son texte se trouve dans index.html (cherchez « Pour les militaires »).
  afficherTenue: true,

  // Le déroulé. Ajoutez, retirez ou modifiez des lignes librement.
  deroule: [
    {
      ville: "Étain",
      etapes: [
        { heure: "14h00", titre: "Accueil des invités", detail: "Le temps de se retrouver avant la cérémonie." },
        { heure: "14h30", titre: "Cérémonie civile", detail: "RDV à la mairie d'Etain." },
        { heure: "15h15", titre: "Cérémonie religieuse", detail: "RDV à l'église située juste à côté de la mairie." },
        { heure: "16h30", titre: "Photos, puis route vers Verdun", detail: "Une vingtaine de kilomètres à faire en voiture." },
      ],
    },
    {
      ville: "Verdun",
      etapes: [
        { heure: "17h30", titre: "Vin d'honneur", detail: "Dans les jardins du centre mondial de la Paix." },
        { heure: "20h00", titre: "Dîner", detail: "Repas faits à partir de produits locaux de Meuse.", pour: "complet" },
        { heure: "20h00", titre: "Pause dîner", detail: "Le temps de goûter une bonne table de Verdun.", pour: "soiree" },
        { heure: "22h30", titre: "Ouverture du bal", detail: "Pour mettre le feu au dancefloor.", pour: "complet" },
        { heure: "22h30", titre: "Retour à la fête et ouverture du bal", detail: "On vous attend au Centre mondial de la Paix.", pour: "soiree" },
        { heure: "00h30", titre: "Soirée dansante", detail: "Jusqu'au bout de la nuit." },
      ],
    },
    {
      ville: "Le lendemain, à Verdun",
      etapes: [
        { heure: "Matin", titre: "Brunch du dimanche", detail: "Au Centre mondial de la Paix, pour prolonger la fête avant de reprendre la route." },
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

  // Les logements, dans l'ordre de la liste et des numéros sur le plan.
  // « minutes » : temps de marche jusqu'au Centre mondial de la Paix.
  // « position » : latitude, longitude (clic droit sur Google Maps pour les copier).
  // Informations relevées en décembre 2026 : à revérifier en 2027.
  logements: [
    {
      nom: "Gîte Cathédrale",
      type: "Appartement pour 2 personnes",
      minutes: 4,
      adresse: "11 place Monseigneur Ginisty",
      telephone: "06 42 39 50 46",
      site: "https://www.gites-de-france.com/fr/grand-est/meuse/gite-cathedrale-h55g029717",
      position: [49.160067, 5.383063],
    },
    {
      nom: "Chez Thomas et John",
      type: "Plusieurs appartements de 2 à 4 personnes",
      minutes: 4,
      adresse: "10 rue des Gros Degrés et 25 rue Châtel",
      telephone: "07 82 50 80 51",
      site: "https://www.gitethomasetjohn.fr",
      position: [49.159651, 5.383408],
    },
    {
      nom: "Gîte La Magdeleine",
      type: "Maison à deux niveaux, pour une famille ou des amis",
      minutes: 5,
      adresse: "Impasse de la Magdeleine",
      telephone: "07 69 73 65 03",
      site: "https://en.tourisme-verdun.com/sejour/post/la-magdeleine-holiday-cottage",
      position: [49.16092, 5.382836],
    },
    {
      nom: "Hôtel de Montaulbain",
      type: "Hôtel 3 étoiles, 10 chambres",
      minutes: 6,
      adresse: "4 rue de la Vieille Prison",
      telephone: "06 13 56 47 08",
      site: "https://hoteldemontaulbain.fr",
      position: [49.159931, 5.383973],
    },
    {
      nom: "La Cloche d'Or",
      type: "Hôtel 2 étoiles, 12 chambres. Réception jusqu'à 22h",
      minutes: 10,
      adresse: "10 place Saint-Paul",
      telephone: "09 74 56 97 72",
      site: "https://www.laclochedor.fr",
      position: [49.163127, 5.384559],
    },
    {
      nom: "Hôtel Saint-Paul",
      type: "Hôtel 2 étoiles, 24 chambres. Arrivée tardive possible",
      minutes: 11,
      adresse: "12 rue du Général Sarrail",
      telephone: "03 29 86 02 16",
      site: "https://saint-paul.amenitiz.io",
      position: [49.163539, 5.384888],
    },
    {
      nom: "Les Jardins du Mess",
      type: "Hôtel 4 étoiles, 40 chambres. Accueil 24h/24",
      minutes: 11,
      adresse: "22 quai de la République",
      telephone: "03 29 80 14 18",
      site: "https://www.lesjardinsdumess.fr",
      position: [49.160982, 5.387405],
    },
    {
      nom: "Auberge de jeunesse",
      type: "74 lits, chambres de 1 à 4. Accueil jusqu'à 21h",
      minutes: 13,
      adresse: "9 avenue Garibaldi",
      telephone: "03 72 65 00 79",
      site: "https://www.hifrance.org/auberges-de-jeunesse/verdun/",
      position: [49.16457, 5.382976],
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
    {
      question: "Puis-je venir accompagné ?",
      reponse: "Quand vous renseignez votre nom dans le formulaire, toutes les personnes de votre foyer sont affichées. Si votre +1 n'y figure pas, c'est que nous ne le connaissons pas et qu'il n'est pas invité."
    },
    {
      question: "Avez-vous une liste de mariage ?",
      reponse: "Non, mais nous mettrons sur place à disposition une urne pour participer au financement de notre lune de miel."
    },
    {
      question: "Peut-on prendre des photos pendant la cérémonie ?",
      reponse: "Une photographe sera présente pour immortaliser les moments au cours de la journée, vous pouvez malgré tout prendre des photos si vous ne la gênez pas dans son travail."
    },
    {
      // N'apparaît que si la section « Tenue », qui donne la réponse, est masquée
      question: "Je suis militaire, dois-je venir en uniforme ?",
      reponse: "J'hésite encore, je réponds ASAP.",
      siTenueMasquee: true,
    },
  ],
};

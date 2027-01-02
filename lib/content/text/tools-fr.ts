import type { SectionContent } from "./types";

// Free online tools for owners (v3.39.0), under /frameworks.
export const toolsFr: SectionContent = {
  "selling-price-calculator": {
    navLabel: "Calculateur de prix de vente",
    seoTitle: "Calculateur de prix de vente en ligne : coût et marge · PRIONATION",
    metaDescription:
      "Calculateur de prix de vente gratuit : matières, temps de travail et frais généraux. Voyez le coût de revient, le prix à demander et les produits vendus à perte.",
    badge: "Outil gratuit · Prix",
    tldr: "Tapez les matières et les minutes de cinq produits au plus, avec votre coût horaire et vos frais généraux. Le calculateur donne le coût de revient, le prix qui laisse la marge voulue, et dit si le prix actuel rapporte. Il est gratuit, sans e-mail, et n'enregistre rien.",
    h1: "Calculateur de prix de vente : ce que chaque produit vous coûte, et quel prix demander",
    intro: ["Doubler le coût des matières oublie la plus grosse dépense de beaucoup de petites entreprises : le temps. Ce calculateur y remet le temps et le loyer."],
    sections: [
      {
        h2: "Comment le prix est calculé",
        body: [
          "D'abord, une heure de travail reçoit sa part de frais généraux. Avec 3 200 de frais et 320 heures productives, chaque heure porte 10 de plus. Une heure payée 22 coûte en réalité 32.",
          "Ensuite, le coût de revient : les matières, plus les minutes de travail à ce coût horaire. Dans l'exemple, un cadre photo demande 6 de matières et 25 minutes. Il coûte 19,33 et se vend 18.",
          "Enfin, le prix : coût de revient divisé par (1 - marge). Une marge de 35 % représente 35 % du prix, pas 35 % ajoutés au coût.",
        ],
      },
      {
        h2: "Les deux chiffres qu'on se trompe à estimer",
        body: [
          "Les heures productives. Comptez les heures vendues ou passées à fabriquer, pas les heures payées. Le ménage, les appels et les trajets existent, mais aucun client ne les paie directement.",
          "Les minutes par produit. Chronométrez une fois, du début au rangement. On estime presque toujours trop court.",
        ],
      },
      {
        h2: "Que faire d'une ligne rouge",
        body: [
          "Augmenter le prix, gagner du temps, acheter mieux ou arrêter. Si un produit à perte attire des clients, gardez-le en connaissance de cause et faites la marge ailleurs.",
          "N'augmentez pas tout d'un coup. Commencez par le produit qui fait perdre le plus en un mois : perte par unité, multipliée par les ventes.",
        ],
      },
      {
        h2: "Quand cinq produits ne suffisent pas",
        body: [
          "Notre calcul du prix de vente sur Excel, gratuit, accepte 100 produits, ajoute la TVA et la commission de carte, et imprime une liste de prix. Si vous assemblez des composants, calculez d'abord les matières avec notre nomenclature produit sur Excel.",
          "Si chaque commande a sa taille, ses options ou sa quantité, le prix se calcule pendant que le client attend. C'est le travail d'un petit outil de chiffrage, fait pour vous.",
        ],
      },
    ],
    faq: [
      { q: "Quelle différence entre taux de marge et taux de marque ?", a: "Le taux de marge se calcule sur le coût, le taux de marque sur le prix de vente. Un coût de 60 vendu 100 donne un taux de marque de 40 % et un taux de marge de 67 %. Ce calculateur raisonne sur le prix de vente." },
      { q: "Faut-il saisir les prix HT ou TTC ?", a: "HT si vous récupérez la TVA. Gardez la même base partout, sinon la marge sera fausse." },
      { q: "Fonctionne-t-il pour une prestation ?", a: "Oui. Laissez les matières à zéro et tapez les minutes, trajet compris." },
    ],
  },

  "manual-work-cost-calculator": {
    navLabel: "Calculateur du coût du travail manuel",
    seoTitle: "Coût des tâches manuelles : calculateur gratuit par an · PRIONATION",
    metaDescription:
      "Calculateur gratuit : additionnez les tâches faites à la main chaque semaine, voyez les heures et le coût par an, et en combien de temps un système se rembourse.",
    badge: "Outil gratuit · Temps",
    tldr: "Listez jusqu'à cinq tâches faites à la main chaque semaine, avec les personnes et les heures. Le calculateur donne les heures et le coût par an, la part qu'un système supprimerait selon votre estimation, et le nombre de mois pour rembourser un devis. Gratuit, sans e-mail, rien n'est enregistré.",
    h1: "Coût des tâches manuelles : ce que la ressaisie et les relances vous coûtent par an",
    intro: ["Quatre heures par semaine, cela semble peu. Sur un an et pour deux personnes, c'est plus de deux mois de travail d'une personne. Cet outil le montre avant de demander un devis."],
    sections: [
      {
        h2: "Comment le remplir",
        body: [
          "Choisissez des tâches qui reviennent chaque semaine : recopier des commandes, relancer des impayés, refaire le même rapport, répondre à « où en est ma commande ? ».",
          "Demandez leur durée à ceux qui les font, et observez une fois si possible. Les responsables estiment souvent trop bas, car ils ne voient que le résultat.",
          "Pour le coût horaire, prenez ce que la personne coûte à l'entreprise, cotisations comprises, pas le salaire net.",
        ],
      },
      {
        h2: "Lire le résultat",
        body: [
          "Dans l'exemple, trois tâches prennent 13 heures par semaine. Sur 46 semaines, cela fait 598 heures, soit 14 950 par an à 25 de l'heure.",
          "La part qu'un système supprimerait est votre estimation. Partez de 50 %. Quelqu'un devra toujours vérifier, décider et traiter les exceptions : 100 % n'est jamais juste.",
          "Le remboursement compare un devis au gain annuel. Il ne compte ni l'hébergement ni la maintenance : ajoutez-les pour comparer de vraies offres.",
        ],
      },
      {
        h2: "Quand automatiser ne vaut pas la peine",
        body: [
          "Si toute la liste coûte moins de quelques milliers par an, améliorez d'abord la méthode. Un seul fichier partagé avec des règles claires supprime souvent la moitié du travail, gratuitement.",
          "Si la tâche va bientôt changer, attendez. Automatiser une méthode abandonnée dans six mois, c'est de l'argent perdu.",
          "Si un logiciel du marché fait le travail, achetez-le. Notre guide sur le prix d'un logiciel sur mesure explique où se situe en général la limite.",
        ],
      },
      {
        h2: "Et ensuite",
        body: [
          "Prenez la ligne la plus chère et écrivez ses étapes, une par ligne. Cette page est le meilleur cahier des charges à donner à un développeur, et elle suffit pour un premier appel avec nous.",
          "Si vous doutez des heures, relevez deux semaines normales avec notre fichier de suivi des heures Excel avant de décider.",
        ],
      },
    ],
    faq: [
      { q: "Quel coût horaire utiliser ?", a: "Le coût annuel de la personne, cotisations comprises, divisé par les heures vraiment travaillées. Si vous ne le connaissez pas, demandez à votre comptable." },
      { q: "Une économie de temps est-elle un bénéfice ?", a: "Non. Vous ne gagnez de l'argent que si ce temps sert à autre chose d'utile, ou s'il évite une embauche. Voyez-y d'abord du temps disponible." },
      { q: "Gardez-vous mes chiffres ?", a: "Non. Le calcul se fait dans votre navigateur. Nous comptons seulement que l'outil a été utilisé, pas ce que vous tapez." },
    ],
  },

  "software-comparison-tool": {
    navLabel: "Comparateur de logiciels",
    seoTitle: "Comparer 3 logiciels en ligne : grille de notation gratuite · PRIONATION",
    metaDescription:
      "Comparateur de logiciels gratuit : notez trois logiciels sur les besoins de votre entreprise, marquez l'indispensable, et voyez lequel gagne et lesquels éliminer.",
    badge: "Outil gratuit · Choix",
    tldr: "Nommez trois logiciels, listez jusqu'à huit choses qu'ils doivent faire et notez chacun de 0 à 5. Un indispensable noté sous 3 élimine le logiciel. L'outil montre qui gagne et pourquoi. Il est gratuit, sans e-mail, et aucun éditeur ne paie pour y figurer.",
    h1: "Comparateur de logiciels : notez trois produits sur vos vrais besoins",
    intro: ["Les sites comparatifs classent les logiciels pour tout le monde. Votre entreprise a trois ou quatre besoins qui décident de tout, et vous seul les connaissez."],
    sections: [
      {
        h2: "Comment l'utiliser",
        body: [
          "Écrivez les besoins avant de regarder un seul produit. Décrivez le travail, pas la fonction : « prépare les livraisons du samedi en une liste » en dit plus que « module logistique ».",
          "Gardez deux ou trois indispensables. Notez ensuite pendant chaque démonstration, sur une vraie commande de chez vous. Une fonction annoncée mais pas montrée vaut 2 au maximum.",
        ],
      },
      {
        h2: "Comment se calcule la note",
        body: [
          "Chaque note est multipliée par son importance : 1, 2 ou 3. Le total est divisé par le maximum possible.",
          "Un indispensable sous 3 élimine le logiciel, quel que soit son total. Dans l'exemple, le logiciel B a de bonnes notes mais n'exporte pas vos données. Il est éliminé : en sortir plus tard coûterait plus que la licence.",
        ],
      },
      {
        h2: "Ce que la note ne dit pas",
        body: [
          "Le prix. Demandez à chaque éditeur le coût complet sur trois ans : licences, mise en place, reprise des données, formation et évolutions. Notre guide sur le prix d'un ERP liste les lignes que les devis oublient.",
          "Les personnes. Appelez l'assistance une fois avec une vraie question avant de signer, et notez le temps de réponse.",
        ],
      },
      {
        h2: "Si tous sont éliminés",
        body: [
          "Vérifiez d'abord l'indispensable. C'est parfois une habitude que vous pourriez changer en une semaine.",
          "S'il est réel, comparez une option de plus : un système construit pour ce seul besoin, à côté des outils que vous gardez. Notre tableau comparatif de fournisseurs accepte quatre fournisseurs, 40 critères et les coûts, pour tout voir côte à côte.",
        ],
      },
    ],
    faq: [
      { q: "Peut-on comparer des ERP ou des CRM ?", a: "Oui. Tous les logiciels conviennent, puisque vous écrivez vous-même les critères." },
      { q: "Recommandez-vous des logiciels ici ?", a: "Non. L'outil ne connaît que ce que vous tapez, et personne ne nous paie pour y figurer. Nous construisons des systèmes sur mesure, nous avons donc un intérêt : c'est pourquoi l'outil vous dit d'acheter quand un logiciel convient." },
      { q: "Combien de critères faut-il ?", a: "Cinq à huit. Au-delà, les petits noient les deux ou trois qui comptent." },
    ],
  },

  // v3.40.0
  "safety-stock-calculator": {
    navLabel: "Calcul du stock de sécurité",
    seoTitle: "Calcul du stock de sécurité et du point de commande · PRIONATION",
    metaDescription: "Calcul gratuit du stock de sécurité : ventes par jour, meilleur jour et délais de livraison donnent le stock de sécurité, le point de commande et la date.",
    badge: "Outil gratuit · Stock",
    tldr: "Tapez vos ventes par jour, votre meilleur jour, le délai de livraison habituel et le plus long. Le calculateur donne le stock de sécurité, le niveau auquel commander et les jours qu'il vous reste. Il accepte cinq produits, sans e-mail et sans rien enregistrer.",
    h1: "Calcul du stock de sécurité et du point de commande",
    intro: [
      "Commander trop tard vide le rayon. Commander trop tôt bloque votre argent dans des cartons. Deux chiffres par produit règlent la question : le stock de sécurité et le point de commande."
    ],
    sections: [
      {
        h2: "Les deux formules",
        body: [
          "Stock de sécurité = (meilleur jour × délai le plus long) − (jour moyen × délai habituel). Il couvre la mauvaise semaine, quand les ventes montent et que le fournisseur est en retard.",
          "Point de commande = (jour moyen × délai habituel) + stock de sécurité. Quand le stock descend à ce chiffre, commandez.",
          "L'exemple : le café se vend à 12 paquets par jour, 20 le meilleur jour. La livraison prend 5 jours, 8 au pire. Le stock de sécurité est de 160 − 60 = 100 paquets, et le point de commande de 160. Avec 140 en stock, la commande est déjà en retard."
        ]
      },
      {
        h2: "Quand utiliser la loi normale",
        body: [
          "Si vous avez quelques mois de ventes par jour, la deuxième méthode immobilise moins de stock. Elle multiplie trois valeurs : un coefficient pour le taux de service, l'écart type des ventes par jour et la racine carrée du délai.",
          "Le coefficient est de 1,28 pour 90 %, 1,65 pour 95 %, 2,05 pour 98 % et 2,33 pour 99 %. Dans Excel, la fonction ECARTYPE donne l'écart type.",
          "Elle suppose des ventes réparties autour de la moyenne et un délai stable. Pour un produit de saison ou un fournisseur souvent en retard, gardez la méthode simple."
        ]
      },
      {
        h2: "Les erreurs qui faussent le résultat",
        body: [
          "Compter les jours de rupture comme des jours sans vente. Ils font baisser la moyenne, et la rupture revient.",
          "Prendre une commande exceptionnelle comme meilleur jour. Écartez-la et traitez ces commandes à part.",
          "Utiliser le délai promis par le fournisseur. Mesurez de la commande au rayon sur vos cinq dernières livraisons."
        ]
      },
      {
        h2: "Quand cinq produits ne suffisent plus",
        body: [
          "Notre modèle de stock gratuit dans Excel contient la liste complète, avec les mouvements et une alerte par produit.",
          "La limite d'un fichier : quelqu'un doit saisir chaque vente. Quand une caisse, une boutique et un entrepôt modifient le même stock, un logiciel de stock sur mesure les lit et recalcule le point de commande chaque jour."
        ]
      }
    ],
    faq: [
      {
        q: "Quel est un bon stock de sécurité ?",
        a: "Il n'y a pas de chiffre unique. Il dépend de la variation de vos ventes et du retard possible du fournisseur. Un produit régulier et livré à l'heure n'en demande presque pas."
      },
      {
        q: "À quelle fréquence refaire le calcul ?",
        a: "Tous les trois mois, et avant chaque saison. Aussi quand un fournisseur change son délai."
      },
      {
        q: "Est-ce valable pour des matières premières ?",
        a: "Oui. Utilisez la quantité consommée par jour à la place de la quantité vendue."
      }
    ]
  },
  "sku-generator": {
    navLabel: "Générateur de SKU",
    seoTitle: "Générateur de SKU gratuit : références produits · PRIONATION",
    metaDescription: "Générateur de SKU gratuit : tapez produits, couleurs et tailles, et obtenez une référence courte et unique pour chaque variante, à copier dans Excel.",
    badge: "Outil gratuit · Stock",
    tldr: "Tapez une catégorie, vos produits et jusqu'à deux options, comme la couleur et la taille. Le générateur crée une référence courte par combinaison et l'allonge quand deux seraient identiques. Il en affiche 50, à copier dans Excel. Gratuit et sans e-mail.",
    h1: "Générateur de SKU : une référence claire par produit et par option",
    intro: [
      "Une bonne référence dit ce qu'il y a dans le carton, sans ordinateur. Voici un générateur pour les créer, et les règles qui les gardent utiles pendant des années."
    ],
    sections: [
      {
        h2: "Comment les références sont construites",
        body: [
          "Chaque partie garde les trois premières lettres, sans accent : Chemises, Oxford, Bleu, M devient CHE-OXF-BLE-M.",
          "Quand deux mots commencent pareil, le code s'allonge jusqu'à les distinguer. Vert et Verveine deviennent VERT et VERV, jamais deux fois VER.",
          "L'ordre va du général au précis : catégorie, produit, première option, deuxième option. Triés dans un tableur, les mêmes produits restent ensemble."
        ]
      },
      {
        h2: "Cinq règles pour des références qui durent",
        body: [
          "Restez court : moins de 16 caractères, pour tenir sur une étiquette et se lire à voix haute.",
          "Utilisez des lettres, des chiffres et un seul séparateur. Pas d'espace, de barre oblique ni d'accent.",
          "Ne commencez pas par zéro. Excel le supprime quand il lit le code comme un nombre.",
          "Laissez de côté ce qui change : prix, fournisseur, rayon ou année.",
          "Ne réutilisez jamais la référence d'un produit arrêté. Les anciennes factures y renvoient encore."
        ]
      },
      {
        h2: "SKU, code-barres et numéro de série",
        body: [
          "Le SKU est à vous : vous le choisissez, pour votre propre stock. Le numéro du code-barres (EAN) identifie le produit dans tous les magasins et s'obtient auprès de GS1. Le numéro de série identifie un seul exemplaire.",
          "Vous pouvez imprimer votre SKU en code-barres pour un usage interne. Pour vendre chez la plupart des distributeurs ou places de marché, il vous faut aussi un numéro GS1."
        ]
      },
      {
        h2: "Où garder la liste",
        body: [
          "Collez les références dans notre modèle de stock gratuit, une ligne par code, avec la quantité et le seuil de commande.",
          "Si plusieurs personnes ajoutent des produits chaque semaine, deux d'entre elles créeront un jour le même code. Un logiciel de stock sur mesure l'évite en créant le code lui-même, et peut imprimer l'étiquette en même temps."
        ]
      }
    ],
    faq: [
      {
        q: "Existe-t-il un format officiel de SKU ?",
        a: "Non. Chaque entreprise choisit le sien. L'important est que chaque code soit unique et construit de la même façon."
      },
      {
        q: "Puis-je utiliser ces références sur Shopify ?",
        a: "Oui. Elles ne contiennent que des lettres, des chiffres et le séparateur choisi. Collez-les dans le champ SKU de chaque variante."
      },
      {
        q: "Et si j'ai plus de 50 combinaisons ?",
        a: "La page affiche les 50 premières. Créez-les une catégorie ou un produit à la fois."
      }
    ]
  },
  "invoice-generator": {
    navLabel: "Générateur de facture",
    seoTitle: "Générateur de facture gratuit : PDF, sans compte · PRIONATION",
    metaDescription: "Générateur de facture et de devis gratuit : remplissez les lignes et la TVA, puis enregistrez en PDF. Sans compte ni filigrane, rien ne quitte votre navigateur.",
    badge: "Outil gratuit · Factures",
    tldr: "Remplissez votre entreprise, votre client et jusqu'à dix lignes avec leur taux de TVA. La page calcule le total, et vous imprimez ou enregistrez en PDF. Elle fait aussi les devis. Sans compte ni filigrane, et ce que vous tapez ne quitte pas votre navigateur.",
    h1: "Générateur de facture et de devis gratuit, en PDF",
    intro: [
      "Il vous faut une facture propre aujourd'hui, pas un abonnement. Remplissez la page, enregistrez le PDF et envoyez-le."
    ],
    sections: [
      {
        h2: "Ce qu'une facture doit contenir",
        body: [
          "La base : un numéro unique, la date, vos coordonnées et votre SIRET, celles du client, la désignation, la quantité, le prix unitaire hors taxe, la TVA par taux et le total.",
          "D'autres mentions sont obligatoires selon votre cas : numéro de TVA, date de la vente, date de paiement, pénalités de retard, indemnité de 40 € entre professionnels, ou mention de franchise de TVA. La liste à jour est sur Service-Public Entreprendre. Écrivez-les dans la case « Paiement et mentions »."
        ]
      },
      {
        h2: "Comment le total est calculé",
        body: [
          "Chaque ligne est d'abord arrondie au centime. La TVA est ensuite calculée une fois par taux, sur la somme des lignes, et non ligne par ligne.",
          "L'exemple : 180 plus 3 heures à 45 font 315 hors taxe. Avec 20 % de TVA, on ajoute 63, soit 378 au total."
        ]
      },
      {
        h2: "Numéroter sans erreur",
        body: [
          "Utilisez une seule suite, sans trou ni doublon : 2027-001, 2027-002. Cette page ne retient pas le dernier numéro : notez-le.",
          "Ne modifiez jamais une facture envoyée. Annulez-la par un avoir et faites-en une nouvelle."
        ]
      },
      {
        h2: "Quand une page comme celle-ci ne suffit plus",
        body: [
          "Au-delà de quelques factures par semaine, le temps part ailleurs : retrouver le dernier numéro, voir qui a payé, relancer. Notre suivi des factures gratuit dans Excel s'en charge pour une personne.",
          "Quand les factures viennent de commandes, de livraisons ou d'heures, un outil à vous peut les créer à partir de ces données, les envoyer et relancer les retards. Lisez aussi notre guide sur la facture électronique en 2027 : entre entreprises françaises, un PDF envoyé par e-mail ne remplacera pas une facture électronique."
        ]
      }
    ],
    faq: [
      {
        q: "Est-ce vraiment gratuit ?",
        a: "Oui. Sans compte, sans essai et sans filigrane. Nous créons des logiciels de gestion sur mesure, et c'est ainsi que certains dirigeants nous découvrent."
      },
      {
        q: "Voyez-vous mes clients ou mes montants ?",
        a: "Non. Le document est créé et imprimé par votre navigateur. Nous comptons seulement que l'outil a été utilisé."
      },
      {
        q: "Puis-je revenir modifier une facture ?",
        a: "Non. Rien n'est enregistré : les cases sont vides quand vous rouvrez la page. Gardez le PDF, ou prenez le modèle de facture Excel gratuit si vous voulez un fichier modifiable."
      }
    ]
  },
};

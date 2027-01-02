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
};

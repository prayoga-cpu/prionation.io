import type { SectionContent } from "./types";

// Templates added in v3.39.0. Same shape and rules as templates-fr.ts.
export const templates2027Fr: SectionContent = {
  "project-tracker-template": {
    navLabel: "Suivi de projet Excel",
    seoTitle: "Suivi de projet Excel gratuit : tâches, retards, équipe · PRIONATION",
    metaDescription:
      "Modèle Excel gratuit de suivi de projet : chaque tâche avec son responsable et son échéance, l'avancement par projet et les retards en rouge. Sans e-mail.",
    badge: "Modèle · Projets",
    tldr: "Ce fichier gratuit suit jusqu'à 40 projets et 500 tâches. Vous notez chaque tâche, qui la fait et pour quand. Le fichier montre l'avancement de chaque projet, ceux qui sont à surveiller, et qui a le plus de tâches ouvertes. Il s'ouvre dans Excel, Google Sheets et LibreOffice.",
    h1: "Suivi de projet Excel gratuit, pour plusieurs projets à la fois",
    intro: ["La plupart des listes de projets sont abandonnées parce que personne ne sait quelle ligne regarder. Celle-ci répond à trois questions dès l'ouverture : qu'est-ce qui est en retard, quel projet est en danger, et qui est surchargé."],
    sections: [
      {
        h2: "Ce que contient le suivi de projet",
        body: [
          "Trois feuilles de travail et une page d'aide.",
        ],
        table: {
          head: ["Feuille", "Ce que vous saisissez", "Ce qui se calcule"],
          rows: [
            ["Projets", "Projet, responsable, échéance", "Tâches, terminées, en retard, avancement, statut"],
            ["Tâches", "Projet, tâche, personne, priorité, échéance, avancement", "Jours restants et statut"],
            ["Équipe", "Les prénoms", "Tâches ouvertes, en retard, à finir sous 7 jours"],
          ],
        },
      },
      {
        h2: "Le mettre en place en quinze minutes",
        body: [
          "Commencez par les projets et l'équipe : la feuille des tâches y prend ses listes, et un nom s'écrit toujours de la même façon.",
          "Ajoutez ensuite les tâches. Gardez-les assez petites pour être finies en une semaine. « Refaire le site » est un projet, « écrire la page contact » est une tâche.",
          "L'avancement est approximatif : 0 %, 50 % ou 100 % suffisent. Dans l'exemple, le projet de site affiche 50 % avec une tâche en retard. Son statut est « À surveiller », alors que l'échéance est encore à un mois.",
        ],
      },
      {
        h2: "La revue du lundi, en dix minutes",
        body: [
          "Ouvrez Projets et ne lisez que les lignes rouges et orange. Une question par ligne : qu'est-ce qui bloque ?",
          "Ouvrez ensuite Équipe. Si une personne a la plupart des retards, le problème est la charge, pas la personne. Déplacez une tâche ou une date.",
          "Une date repoussée trois fois cache souvent une décision que personne n'a prise. Écrivez cette décision comme une tâche, avec un nom.",
        ],
      },
      {
        h2: "Quand le fichier partagé ne suffit plus",
        body: [
          "Le fichier convient à une personne qui le tient à jour. Les ennuis commencent quand plusieurs le modifient, ou quand les clients appellent pour savoir où en est leur projet.",
          "Si vous suivez des chantiers avec un budget, prenez notre suivi de chantier. Si les tâches dépendent les unes des autres, le diagramme de Gantt déplace les dates à votre place.",
        ],
      },
    ],
    faq: [
      { q: "Peut-on l'utiliser à plusieurs ?", a: "Oui, dans Google Sheets ou OneDrive. Fixez une règle : chacun ne modifie que ses tâches. Personne n'est prévenu d'un changement, gardez donc la revue du lundi." },
      { q: "Comment se calcule l'avancement d'un projet ?", a: "C'est la moyenne de l'avancement de ses tâches. Une tâche finie et une tâche non commencée donnent 50 %." },
      { q: "Y a-t-il un diagramme de Gantt ?", a: "Non. Ce fichier est une liste de tâches par projet. Notre modèle de Gantt, séparé, dessine le planning et relie les tâches." },
    ],
  },

  "production-schedule-template": {
    navLabel: "Planning de production Excel",
    seoTitle: "Planning de production Excel gratuit, avec plan de charge · PRIONATION",
    metaDescription:
      "Planning de production Excel gratuit avec plan de charge : ordres par poste et par jour, heures restantes, et jours surchargés en rouge avant de promettre une date.",
    badge: "Modèle · Production",
    tldr: "Ce fichier gratuit planifie ce que vous fabriquez, sur quel poste et quel jour. Il transforme les quantités en heures, avec votre cadence et votre temps de réglage, et affiche 14 jours de charge pour 10 postes au plus. Un jour rouge contient plus de travail que d'heures. Il accepte 500 ordres et 100 produits.",
    h1: "Planning de production Excel gratuit, avec plan de charge par poste",
    intro: ["Un planning de production échoue quand il liste des quantités sans les heures. Dix tables et dix étagères ne font pas la même journée, et le client l'apprend une fois la date passée."],
    sections: [
      {
        h2: "Ce que contient le planning de production",
        body: [
          "Une liste d'ordres, une liste de produits et un plan de charge.",
        ],
        table: {
          head: ["Feuille", "Ce que vous saisissez", "Ce qui se calcule"],
          rows: [
            ["Ordres", "Ordre, produit, quantité, poste, jour, quantité fabriquée", "Heures restantes, avancement, statut"],
            ["Charge", "Les postes et leurs heures par jour, le premier jour à afficher", "Heures prévues par poste, sur 14 jours"],
            ["Produits", "Unités par heure, réglage en minutes", "Rien : ces chiffres servent aux autres feuilles"],
          ],
        },
      },
      {
        h2: "Transformer les ordres en heures",
        body: [
          "Chronométrez une vraie série de chaque produit : le temps de préparer la machine ou le four, puis le nombre d'unités en une heure. Les estimations sont presque toujours trop optimistes.",
          "Dans l'exemple, 24 chaises à 2 par heure demandent 12 heures, plus 30 minutes de réglage. Le poste de montage travaille 8 heures par jour. Ce jour passe en rouge : 12,5 heures n'y tiennent pas.",
          "Si un produit passe par trois postes, ajoutez trois lignes avec le même numéro. Chaque poste a alors son jour.",
        ],
      },
      {
        h2: "Lire le plan de charge avant de promettre une date",
        body: [
          "Tapez un jour de départ en B3 et lisez la ligne. Vert, cela tient. Orange, plus de 80 % de la journée est prise. Rouge, c'est trop.",
          "Gardez exprès de la place certains jours. Les pannes, les absences et les urgences la prendront.",
          "En fin de journée, tapez ce qui a vraiment été fabriqué. Les heures restantes baissent, et les retards apparaissent en rouge le lendemain.",
        ],
      },
      {
        h2: "Boulangerie, atelier, imprimerie",
        body: [
          "Un poste peut être une machine, un four, un établi ou une personne. Une boulangerie écrira « four à sole » et « façonnage », avec des pains par heure comme cadence.",
          "Si le planning dépend du stock, utilisez-le avec notre nomenclature produit. Elle signale les composants manquants avant que l'ordre n'arrive à l'atelier.",
        ],
      },
    ],
    faq: [
      { q: "Le fichier déplace-t-il les ordres tout seul ?", a: "Non. Il montre la surcharge et vous choisissez quoi déplacer. Une planification automatique demande des règles de priorité, d'outillage et de personnel qu'une formule ne devine pas." },
      { q: "Convient-il à une boulangerie ?", a: "Oui. Prenez les fours et les plans de travail comme postes, et les pains ou les plaques par heure comme cadence. Une ligne par produit et par jour." },
      { q: "Qu'est-ce qu'un plan de charge ?", a: "C'est la comparaison entre les heures prévues sur un poste et les heures dont il dispose. La feuille Charge l'affiche sur 14 jours." },
    ],
  },

  "vendor-comparison-template": {
    navLabel: "Comparatif fournisseurs Excel",
    seoTitle: "Tableau comparatif fournisseurs Excel : note et coût sur 3 ans · PRIONATION",
    metaDescription:
      "Tableau comparatif fournisseurs Excel gratuit : notez quatre fournisseurs sur vos critères, éliminez ceux à qui il manque l'indispensable, comparez sur 3 ans.",
    badge: "Modèle · Achats",
    tldr: "Ce fichier gratuit compare jusqu'à quatre fournisseurs sur 40 critères. Vous donnez un poids à chaque critère, une note de 0 à 5 à chacun, et vous marquez l'indispensable. Le fichier donne une note, le coût sur trois ans et un verdict. Dix critères pour choisir un logiciel de gestion sont déjà écrits.",
    h1: "Tableau comparatif fournisseurs Excel gratuit, avec notes pondérées et coût réel",
    intro: ["C'est souvent la meilleure démonstration qui gagne, pas le meilleur choix. Écrire ses critères avant de voir quoi que ce soit est la protection la moins chère."],
    sections: [
      {
        h2: "Ce que contient le comparatif",
        body: [
          "Vous remplissez deux feuilles et lisez la réponse dans la troisième.",
        ],
        table: {
          head: ["Feuille", "Ce que vous saisissez", "Ce qui se calcule"],
          rows: [
            ["Résultat", "Les noms, quatre fournisseurs au plus", "Note, indispensables manquants, coût sur trois ans, rang, verdict"],
            ["Notes", "Critères, indispensable ou non, poids, note de 0 à 5", "En rouge, un indispensable non tenu"],
            ["Coûts", "Chaque coût : une fois, par mois ou par an", "Le total sur trois ans"],
          ],
        },
      },
      {
        h2: "Écrire les critères avant la première démonstration",
        body: [
          "Partez des dix critères du fichier, écrits pour choisir un logiciel. Supprimez ceux qui ne comptent pas et ajoutez les vôtres. Pour un fournisseur de marchandises, pensez au délai, au minimum de commande et aux retours.",
          "Limitez les indispensables. Au-delà de quatre, tous les fournisseurs échouent et vous finirez par ignorer la règle.",
          "Demandez une démonstration sur votre exemple : une vraie commande, avec ses exceptions. Notez pendant la démonstration, pas le lendemain.",
        ],
      },
      {
        h2: "Pourquoi le moins cher peut perdre",
        body: [
          "Dans l'exemple, le fournisseur B coûte 9 140 sur trois ans, le plus bas des trois. Il est éliminé, car il ne permet pas d'exporter toutes vos données.",
          "Le fournisseur C obtient 79 % et coûte 14 040. Le fournisseur A obtient 74 % et coûte 13 240. Les 800 d'écart sont le prix de cinq points : à vous de dire s'ils les valent.",
          "Une ligne de coût vide est une question à envoyer, pas un zéro. La mise en place, la reprise des données et les évolutions manquent le plus souvent dans un devis.",
        ],
      },
      {
        h2: "Quand aucun fournisseur ne convient",
        body: [
          "Si tous échouent sur le même indispensable, le problème ne vient peut-être pas d'eux. Votre façon de travailler n'existe peut-être pas en produit standard.",
          "Comparez alors une quatrième colonne : un système développé pour ce seul besoin. Notre guide sur l'ERP ou le logiciel sur mesure explique quand cela vaut la peine, et quand non.",
          "Pour un premier tri entre trois produits, commencez par notre comparateur de logiciels.",
        ],
      },
    ],
    faq: [
      { q: "Comment fonctionne une note pondérée ?", a: "Chaque note est multipliée par le poids du critère. Le total est divisé par le maximum possible : des 5 partout donnent 100 %." },
      { q: "Peut-on comparer des ERP ou des CRM ?", a: "Oui, les dix critères du fichier sont écrits pour des logiciels de gestion. Ajoutez les tâches que le logiciel doit faire chez vous, une par ligne." },
      { q: "Combien de fournisseurs comparer ?", a: "Trois suffisent souvent, quatre au plus. Au-delà, écartez ceux à qui il manque un indispensable avant de demander une démonstration." },
    ],
  },

  "kpi-dashboard-template": {
    navLabel: "Tableau de bord KPI Excel",
    seoTitle: "Tableau de bord KPI Excel gratuit : objectifs et tendance · PRIONATION",
    metaDescription:
      "Tableau de bord KPI Excel gratuit : un chiffre par mois et par indicateur, l'écart avec l'objectif en couleur, l'évolution et la moyenne. Sans macro ni e-mail.",
    badge: "Modèle · Pilotage",
    tldr: "Ce fichier gratuit suit jusqu'à 30 indicateurs sur 12 mois. Vous tapez un objectif, puis un chiffre par mois. Choisissez un mois : chaque indicateur s'affiche avec son objectif, son évolution, sa moyenne et une couleur. Il ne contient pas de macro et se télécharge sans e-mail.",
    h1: "Tableau de bord KPI Excel gratuit, à remplir en dix minutes par mois",
    intro: ["Un tableau de bord est utile s'il change ce que vous faites le lundi. La plupart échouent parce qu'ils affichent quarante chiffres et aucun objectif."],
    sections: [
      {
        h2: "Ce que contient le tableau de bord",
        body: [
          "Une feuille à remplir, une feuille à lire.",
        ],
        table: {
          head: ["Feuille", "Ce que vous saisissez", "Ce qui se calcule"],
          rows: [
            ["Tableau de bord", "Le mois, de 1 à 12", "Objectif, mois en cours, évolution, moyenne, statut"],
            ["Chiffres", "Indicateurs, sens, objectif, un chiffre par mois", "Rien : cette feuille sert au tableau de bord"],
          ],
        },
      },
      {
        h2: "Cinq à huit indicateurs, pas trente",
        body: [
          "Pour chaque chiffre, demandez-vous : s'il est mauvais, qui fait quoi ? Si la réponse est « personne », supprimez-le.",
          "Mélangez résultats et causes. Le chiffre d'affaires raconte le mois passé. Les commandes livrées à l'heure et le délai de réponse aux devis annoncent le prochain.",
          "Le fichier propose six exemples pour une petite entreprise : chiffre d'affaires, nouveaux clients, commandes à l'heure, réclamations, factures impayées et jours d'absence.",
        ],
      },
      {
        h2: "Lire les couleurs",
        body: [
          "Vert : objectif atteint. Orange : à moins de 10 %. Rouge : plus loin. Pour les réclamations ou les impayés, plus bas est mieux, et le fichier inverse la règle.",
          "Dans l'exemple, le chiffre d'affaires de mars dépasse l'objectif. Pourtant, les livraisons à l'heure tombent à 84 % pour un objectif de 95 %, et les impayés montent à 8 200. Les ventes vont bien pendant que les ennuis s'accumulent.",
          "Un mois rouge est une question. Trois de suite sont un problème à inscrire dans un plan d'action.",
        ],
      },
      {
        h2: "D'où viennent les chiffres",
        body: [
          "La partie lente n'est jamais le tableau de bord. C'est la collecte, dans la caisse, la comptabilité et trois autres fichiers.",
          "Si elle prend plus d'une heure par mois, ou si deux personnes trouvent deux résultats, un tableau de bord relié à vos outils commence à se justifier.",
        ],
      },
    ],
    faq: [
      { q: "Quels KPI pour une petite entreprise ?", a: "Chiffre d'affaires, marge, commandes à l'heure, impayés et nouveaux clients couvrent l'essentiel. Ajoutez-en un propre à votre métier, comme les pertes en boulangerie." },
      { q: "Le tableau de bord se met-il à jour tout seul ?", a: "Non. Vous tapez un chiffre par mois. Une mise à jour automatique demande une connexion à la caisse, à la comptabilité ou aux commandes." },
      { q: "Y a-t-il des graphiques ?", a: "Non. Chaque ligne montre l'objectif, l'évolution et une couleur, sur une page. Sélectionnez une ligne de la feuille Chiffres pour insérer un graphique." },
    ],
  },

  "work-order-template": {
    navLabel: "Bon de travail Excel",
    seoTitle: "Bon de travail Excel gratuit, avec registre des interventions · PRIONATION",
    metaDescription:
      "Modèle de bon de travail Excel gratuit : une fiche à imprimer et à faire signer, et un registre des interventions avec retards, heures et coût des pièces.",
    badge: "Modèle · Interventions",
    tldr: "Ce fichier gratuit imprime un bon de travail à partir d'une liste d'interventions. Choisissez un numéro et la fiche se remplit : client, adresse, travail, technicien, date limite, avec la place pour les pièces, les heures et les signatures. Le registre suit 500 interventions et montre les retards par technicien.",
    h1: "Bon de travail Excel gratuit, avec le registre des interventions",
    intro: ["Un bon de travail papier rend service sur place, puis disparaît dans un fourgon. C'est le registre qui évite de perdre avec lui les heures, les pièces et la facture."],
    sections: [
      {
        h2: "Ce que contient le bon de travail",
        body: [
          "Une page à imprimer et deux feuilles de suivi.",
        ],
        table: {
          head: ["Feuille", "Ce que vous saisissez", "Ce qui se calcule"],
          rows: [
            ["Bon de travail", "Le numéro de l'intervention", "Client, adresse, travail, technicien, date limite"],
            ["Registre", "Une ligne par intervention, puis heures et pièces une fois faite", "Terminé, en retard, aujourd'hui ou à faire"],
            ["Techniciens", "Les noms", "Interventions à faire, en retard, terminées, heures, pièces"],
          ],
        },
      },
      {
        h2: "De l'appel à la fiche signée",
        body: [
          "Notez chaque demande dans le registre tout de suite, même sans date. Une intervention qui n'existe que dans une mémoire est celle qu'on oublie.",
          "Choisissez le numéro dans Bon de travail, puis imprimez la fiche ou enregistrez-la en PDF.",
          "Sur place, le technicien note les pièces, les heures et le résultat. Le client signe. Cette signature règle la plupart des discussions sur une facture.",
        ],
      },
      {
        h2: "Bien remplir « Travail à faire »",
        body: [
          "Décrivez le problème et le résultat attendu, pas la réparation : « la porte du four ferme mal, doit tenir 250 degrés ». Le technicien choisit la méthode.",
          "Ajoutez ce qui évitera un second déplacement : le modèle, l'étage, le code d'accès, la personne à demander.",
          "Dans l'exemple, le contrôle annuel de la chaudière était prévu le 28 décembre et n'a pas de date de fin. Il apparaît en retard, ici et sur la ligne de Nina dans Techniciens.",
        ],
      },
      {
        h2: "Du bon de travail à la facture",
        body: [
          "Une fois par semaine, filtrez le registre sur « Terminé » et comparez avec vos factures. Quand le papier circule lentement, des interventions faites ne sont jamais facturées.",
          "Pour le matériel à entretenir régulièrement, prenez notre suivi de maintenance : il indique la date du prochain entretien.",
        ],
      },
    ],
    faq: [
      { q: "Que doit contenir un bon de travail ?", a: "Un numéro, le client et l'adresse, le travail à faire, la personne, la date limite, les pièces, les heures et une signature. Ce modèle contient tout cela." },
      { q: "Les techniciens peuvent-ils le remplir sur téléphone ?", a: "Difficilement. Envoyez un PDF à lire sur place, puis saisissez le résultat dans le registre. Le remplir sur téléphone demande une application." },
      { q: "Quelle différence avec un devis ?", a: "Le devis annonce le prix au client avant son accord. Le bon de travail dit à votre équipe quoi faire après." },
    ],
  },

  "action-plan-template": {
    navLabel: "Plan d'action Excel",
    seoTitle: "Plan d'action Excel gratuit : objectifs, actions, responsables · PRIONATION",
    metaDescription:
      "Modèle de plan d'action Excel gratuit : trois à cinq objectifs mesurables, les actions de chacun, qui les fait et pour quand, avec les retards en rouge.",
    badge: "Modèle · Pilotage",
    tldr: "Ce fichier gratuit relie chaque objectif aux actions qui doivent l'atteindre. Un objectif a un chiffre de départ, une cible et une échéance. Une action a une personne et une date. Le fichier montre la part atteinte de chaque objectif et les actions en retard. Il accepte 20 objectifs et 300 actions.",
    h1: "Plan d'action Excel gratuit : objectifs, actions, noms et dates",
    intro: ["Les plans de janvier échouent rarement parce que les objectifs sont mauvais. Ils échouent parce qu'en mars, personne ne sait plus qui devait faire quoi."],
    sections: [
      {
        h2: "Ce que contient le plan d'action",
        body: [
          "Deux feuilles, pour que le plan reste lisible.",
        ],
        table: {
          head: ["Feuille", "Ce que vous saisissez", "Ce qui se calcule"],
          rows: [
            ["Objectifs", "Objectif, mesure, départ, cible, chiffre actuel, échéance", "Part atteinte, nombre d'actions, terminées, en retard, statut"],
            ["Actions", "Objectif, action, personne, début, échéance, date de fin", "Jours restants et statut"],
          ],
        },
      },
      {
        h2: "Écrire des objectifs mesurables",
        body: [
          "« Améliorer le service client » ne se vérifie pas. « Répondre aux devis en 2 jours au lieu de 5 » se vérifie. Tapez le chiffre d'aujourd'hui : sans lui, impossible de savoir si vous avez avancé.",
          "Trois à cinq objectifs suffisent à une petite entreprise. Le fichier en accepte 20, mais ce n'est pas un conseil.",
          "Dans l'exemple, le délai de réponse est passé de 5 jours à 4, pour une cible de 2. L'objectif est atteint à 33 %.",
        ],
      },
      {
        h2: "Une action, un nom, une date",
        body: [
          "Une action confiée à deux personnes n'est à personne. Choisissez-en une ; les autres l'aident.",
          "Commencez par un verbe et décrivez un résultat visible : « écrire une grille de prix », pas « travailler sur les prix ».",
          "Si toutes les actions sont faites et que le chiffre n'a pas bougé, ce n'étaient pas les bonnes. Mieux vaut l'apprendre en mars qu'en décembre.",
        ],
      },
      {
        h2: "Quinze minutes par semaine",
        body: [
          "Ne regardez que les lignes rouges et orange. Une action en retard a trois issues : la faire cette semaine, changer la date, ou l'abandonner. Écrivez laquelle.",
          "Mettez à jour la colonne « Maintenant » une fois par mois. Pour suivre les mêmes chiffres toute l'année, prenez notre tableau de bord KPI.",
        ],
      },
    ],
    faq: [
      { q: "Quelle différence entre un plan d'action et un suivi de projet ?", a: "Le plan d'action part d'un objectif et d'un chiffre à faire bouger. Le suivi de projet part d'un travail à livrer. Le premier sert à décider, le second à suivre les gros travaux." },
      { q: "Comment bien écrire une action ?", a: "Un verbe, un résultat visible, un nom et une date. Si elle prend plus d'un mois, découpez-la." },
      { q: "Peut-on l'imprimer ?", a: "Oui. Les deux feuilles s'impriment en paysage, sur la largeur d'une page A4." },
    ],
  },

  "price-calculator-template": {
    navLabel: "Calcul de prix de vente Excel",
    seoTitle: "Calcul du prix de vente Excel gratuit : coût de revient, marge · PRIONATION",
    metaDescription:
      "Fichier Excel gratuit de calcul du prix de vente et du prix de revient : matières, temps, frais généraux, marge, TVA. Repère les produits vendus à perte.",
    badge: "Modèle · Finances",
    tldr: "Ce fichier gratuit calcule le prix de vente de 100 produits ou services au plus. Il additionne les matières, le temps de travail et une part des frais généraux, puis applique votre marge et la commission de carte. Il compare avec votre prix actuel, met en rouge les produits vendus à perte et imprime une liste de prix.",
    h1: "Calcul du prix de vente sur Excel, gratuit : du coût de revient à la marge réelle",
    intro: ["Beaucoup de petites entreprises fixent leurs prix en doublant le coût des matières. Cela marche jusqu'au produit qui demande une heure de travail."],
    sections: [
      {
        h2: "Ce que contient le calcul de prix",
        body: [
          "Vous saisissez vos coûts une fois, puis une ligne par produit.",
        ],
        table: {
          head: ["Feuille", "Ce que vous saisissez", "Ce qui se calcule"],
          rows: [
            ["Prix", "Matières, minutes de travail, marge voulue, prix actuel", "Coût complet, prix conseillé, marge réelle, statut"],
            ["Liste de prix", "Rien", "Une liste TTC propre, prête à imprimer"],
            ["Réglages", "Coût d'une heure, frais généraux, heures productives, TVA, commission", "Frais généraux par heure de travail"],
          ],
        },
      },
      {
        h2: "Comment se calcule le prix de vente",
        body: [
          "Coût de revient = matières + temps de travail + part des frais généraux. Ces frais sont le loyer, l'énergie, les assurances, les logiciels. Divisez-les par les heures réellement vendues ou produites, pas par les heures payées.",
          "Prix HT = coût de revient divisé par (1 - marge - commission). Une marge de 35 % représente 35 % du prix, pas 35 % ajoutés au coût. Confondre les deux est l'erreur la plus courante.",
          "Dans l'exemple, 3 200 de frais généraux pour 320 heures ajoutent 10 à chaque heure de travail.",
        ],
      },
      {
        h2: "Le produit qui fait perdre de l'argent",
        body: [
          "Le cadre photo de l'exemple utilise 6 de matières et se vend 18 : tout semble aller. Avec 25 minutes de travail et sa part de loyer, il coûte 19,33. Chaque vente fait perdre de l'argent.",
          "Un produit en rouge a quatre issues : un prix plus haut, moins de temps, des matières moins chères, ou l'arrêt. Certains méritent de rester parce qu'ils attirent des clients, mais c'est alors un choix.",
          "Chronométrez le travail une fois, avec un téléphone. Presque tout le monde estime trop bas.",
        ],
      },
      {
        h2: "Ce que le calcul ne sait pas",
        body: [
          "Il donne le prix dont vous avez besoin, pas celui que les clients accepteront. Comparez avec trois concurrents avant d'imprimer la liste.",
          "Si vos prix changent à chaque commande selon la taille, les options ou la quantité, une liste fixe ne suffit pas. C'est le moment où les entreprises demandent leur propre outil de chiffrage.",
          "Pour tester un prix sans ouvrir de fichier, prenez notre calculateur de prix de vente.",
        ],
      },
    ],
    faq: [
      { q: "Quelle différence entre taux de marge et taux de marque ?", a: "Le taux de marge se calcule sur le coût, le taux de marque sur le prix de vente. Un produit qui coûte 60 et se vend 100 a un taux de marque de 40 % et un taux de marge de 67 %. Ce fichier raisonne sur le prix de vente." },
      { q: "Comment fixer le prix d'une prestation ?", a: "Laissez les matières à zéro et tapez les minutes, trajet compris. Le coût horaire et les frais généraux font le reste." },
      { q: "Convient-il à la revente ?", a: "Oui. Mettez le prix d'achat dans les matières, et les minutes passées à recevoir, ranger et vendre un article." },
    ],
  },

  "business-budget-template": {
    navLabel: "Budget entreprise Excel",
    seoTitle: "Budget entreprise Excel gratuit : prévu, réel et écarts · PRIONATION",
    metaDescription:
      "Modèle de budget d'entreprise Excel gratuit sur 12 mois : recettes et dépenses prévues, chiffres réels en face, écart depuis janvier et résultat de chaque mois.",
    badge: "Modèle · Finances",
    tldr: "Ce fichier gratuit contient un budget annuel de 50 lignes au plus. Vous tapez vos prévisions, puis le chiffre réel à la clôture de chaque mois. Choisissez un mois : il montre l'écart du mois et depuis janvier, avec en rouge les lignes à plus de 5 %, ainsi que le résultat mois par mois.",
    h1: "Budget d'entreprise Excel gratuit : le prévu, le réel et l'écart",
    intro: ["Un budget écrit en janvier et rouvert en décembre est un souvenir. Ce qui sert, c'est la comparaison chaque mois, tant qu'on peut encore changer quelque chose."],
    sections: [
      {
        h2: "Ce que contient le budget",
        body: [
          "Quatre feuilles : deux à remplir, deux à lire.",
        ],
        table: {
          head: ["Feuille", "Ce que vous saisissez", "Ce qui se calcule"],
          rows: [
            ["Comparaison", "Le mois, de 1 à 12", "Budget, réel et écart, du mois et depuis janvier"],
            ["Budget", "Les postes de recettes et de dépenses, un montant par mois", "Le total de l'année"],
            ["Réel", "Un chiffre réel par poste et par mois", "Le total de l'année"],
            ["Année", "Rien", "Recettes, dépenses et résultat, mois par mois"],
          ],
        },
      },
      {
        h2: "Construire le budget",
        body: [
          "Partez des comptes de l'an dernier. Recopiez chaque poste, puis corrigez ce qui va changer : une hausse de loyer, une embauche, un client parti.",
          "Placez chaque dépense dans le mois où vous la payez. Une assurance réglée en mars va en mars, pas en douze parts égales.",
          "Soyez prudent sur les recettes. Si une vente n'est pas sûre, ne la comptez pas : une bonne surprise se gère mieux qu'un manque.",
        ],
      },
      {
        h2: "Lire les écarts",
        body: [
          "Regardez l'écart depuis janvier, pas seulement celui du mois. Une facture en retard embellit un mois et assombrit le suivant.",
          "Dans l'exemple, les achats atteignent 24 000 après deux mois pour un budget de 22 000, et les ventes en ligne dépassent les prévisions de 2 200. Plus de ventes, plus d'achats : la ligne rouge n'est pas une faute, mais le budget est à revoir.",
          "L'énergie dépasse de 17 %, et aucune vente ne l'explique. C'est là qu'il faut agir.",
        ],
      },
      {
        h2: "Budget, trésorerie et comptabilité",
        body: [
          "Le budget dit si vous gagnerez de l'argent. Il ne dit pas si l'argent sera là le jour des salaires : prenez pour cela notre plan de trésorerie.",
          "Ces chiffres servent à piloter. Ils ne remplacent pas les comptes préparés par votre expert-comptable.",
        ],
      },
    ],
    faq: [
      { q: "Faut-il saisir les montants HT ou TTC ?", a: "HT si vous récupérez la TVA. En franchise de TVA, tapez ce que vous payez réellement." },
      { q: "Quel écart est acceptable ?", a: "Le fichier passe en orange jusqu'à 5 % et en rouge au-delà. Sur un petit poste, 5 % ne veulent rien dire : regardez aussi le montant." },
      { q: "Quand faut-il le mettre à jour ?", a: "Tapez le réel une fois par mois. Révisez le budget chaque trimestre, en gardant une copie de la première version." },
    ],
  },

  "attendance-sheet-template": {
    navLabel: "Feuille de présence Excel",
    seoTitle: "Feuille de présence Excel gratuite : pointage et retards · PRIONATION",
    metaDescription:
      "Feuille de présence et de pointage Excel gratuite : arrivée, départ, heures, retards, absences et congés par personne et par mois, avec une page à signer.",
    badge: "Modèle · Équipe",
    tldr: "Ce fichier gratuit note qui est venu, l'heure d'arrivée et l'heure de départ. Il calcule les heures moins la pause et les minutes de retard, puis additionne les jours présents, les absences, les maladies et les congés par personne et par mois. Il contient une page à signer. Il accepte 50 personnes et 1 500 lignes.",
    h1: "Feuille de présence Excel gratuite, avec pointage, retards et page à signer",
    intro: ["Compter les présences à partir d'un cahier en fin de mois prend une soirée, et finit toujours par une discussion sur un certain mardi. Saisies chaque jour, elles prennent deux minutes."],
    sections: [
      {
        h2: "Ce que contient la feuille de présence",
        body: [
          "Un pointage quotidien, un résumé du mois et une page à imprimer.",
        ],
        table: {
          head: ["Feuille", "Ce que vous saisissez", "Ce qui se calcule"],
          rows: [
            ["Pointages", "Date, nom, statut, arrivée, départ, pause", "Heures travaillées et minutes de retard"],
            ["Mois", "Premier jour du mois, noms, arrivée prévue", "Jours présents, retards, absences, maladies, congés, heures"],
            ["Feuille à signer", "La date", "La liste des noms, avec la place pour signer"],
          ],
        },
      },
      {
        h2: "La mettre en place",
        body: [
          "Dans Mois, tapez votre équipe et l'heure d'arrivée prévue de chacun. Le retard se mesure par rapport à cette heure.",
          "Dans Pointages, ajoutez une ligne par personne et par jour. Tapez les heures sous la forme 8:30. Pour une absence, choisissez le statut et laissez les heures vides.",
          "Le travail de nuit est prévu : de 22:00 à 6:00 avec 30 minutes de pause, le fichier compte 7,5 heures.",
        ],
      },
      {
        h2: "Ce que le mois vous apprend",
        body: [
          "Cherchez les habitudes plutôt que les jours isolés. Une personne en retard chaque lundi a peut-être un problème de transport, réglé en décalant son horaire.",
          "Dans l'exemple, Nina arrive à 8:12 pour 8:00 : la ligne affiche 12 minutes de retard en rouge, et le mois les additionne.",
          "En France, une sanction pécuniaire est interdite. Ne pas payer un temps non travaillé est autre chose : demandez conseil avant toute retenue.",
        ],
      },
      {
        h2: "Présence, feuille d'heures ou planning ?",
        body: [
          "Ce fichier répond à « qui était là ? ». Pour savoir sur quel projet passent les heures, prenez la feuille d'heures. Pour prévoir les semaines à venir, prenez le planning du personnel.",
          "Un fichier que tout le monde peut modifier est une preuve fragile. Gardez les pages signées, et vérifiez la durée de conservation qui s'applique à vous.",
        ],
      },
    ],
    faq: [
      { q: "Comment calculer les heures dans Excel ?", a: "Heure de départ moins heure d'arrivée, moins la pause. Le fichier gère aussi les journées qui finissent après minuit." },
      { q: "Les salariés peuvent-ils pointer eux-mêmes ?", a: "Seulement sur la page imprimée. Un fichier ne vérifie ni qui écrit, ni à quelle heure." },
      { q: "Combien de salariés peut-on suivre ?", a: "Cinquante personnes et 1 500 lignes. Avec 20 personnes et 22 jours par mois, cela fait environ trois mois : commencez une copie chaque trimestre." },
    ],
  },

  "packing-list-template": {
    navLabel: "Liste de colisage Excel",
    seoTitle: "Liste de colisage Excel gratuite : poids, volume, colis · PRIONATION",
    metaDescription:
      "Modèle de liste de colisage (packing list) Excel gratuit : colis, pièces, poids net et brut, volume en m³ et poids volumétrique du transporteur. Prêt à imprimer.",
    badge: "Modèle · Expédition",
    tldr: "Ce fichier gratuit prépare la liste de colisage d'une expédition de 100 lignes au plus. Tapez le contenu de chaque type de colis, son poids et ses dimensions. Il additionne les colis, les pièces, les poids net et brut et le volume, et calcule le poids volumétrique souvent facturé. Les deux pages s'impriment.",
    h1: "Liste de colisage Excel gratuite, avec poids et volume calculés",
    intro: ["Un envoi bloqué en douane, ou une facture de transport deux fois plus haute que prévu, commence souvent par une liste de colisage remplie à la dernière minute."],
    sections: [
      {
        h2: "Ce que contient la liste de colisage",
        body: [
          "Une feuille pour la marchandise, une pour l'envoi.",
        ],
        table: {
          head: ["Feuille", "Ce que vous saisissez", "Ce qui se calcule"],
          rows: [
            ["Liste de colisage", "Article, référence, colis, pièces, poids, dimensions", "Total des pièces, poids net et brut, mètres cubes"],
            ["Expédition", "Expéditeur, destinataire, commande, transporteur, diviseur", "Totaux, poids volumétrique, poids probablement facturé"],
          ],
        },
      },
      {
        h2: "Poids net, brut et volumétrique",
        body: [
          "Le poids net est celui de la marchandise seule. Le poids brut ajoute le carton, le calage et la palette. Un brut inférieur au net passe en rouge : c'est une erreur de saisie fréquente.",
          "Le poids volumétrique transforme la taille en kilos : volume en centimètres cubes, divisé par un chiffre fixé par le transporteur. 5000 et 6000 sont courants. Demandez le vôtre.",
          "Dans l'exemple, les colis pèsent 157 kg mais occupent 2,18 m³. Divisé par 5000, cela fait 436 kg, et le transporteur facture en général le plus élevé des deux. Démonter les chaises ferait gagner plus qu'une remise.",
        ],
      },
      {
        h2: "Ce qu'une liste de colisage doit contenir",
        body: [
          "Numéro et date, expéditeur, destinataire, numéro de commande ou de facture, nombre de colis, contenu, poids et dimensions. Numérotez les colis et reportez les mêmes marques dessus.",
          "À l'export, les quantités et les désignations doivent correspondre exactement à la facture commerciale. Votre transitaire vous dira ce que demande en plus le pays de destination.",
          "Mettez un exemplaire dans un colis marqué, donnez-en un au chauffeur et envoyez-en un au client.",
        ],
      },
      {
        h2: "Liste de colisage ou bon de livraison ?",
        body: [
          "Le bon de livraison prouve ce qui a été remis, et le client le signe. La liste de colisage dit au transporteur et à la douane ce que contient chaque colis. Beaucoup d'envois demandent les deux, et nous avons un modèle pour chacun.",
        ],
      },
    ],
    faq: [
      { q: "La liste de colisage remplace-t-elle la facture ?", a: "Non. La facture indique les prix et demande le paiement. La liste de colisage indique les colis, les poids et les dimensions, sans prix." },
      { q: "Comment calculer le volume d'un envoi ?", a: "Longueur x largeur x hauteur en centimètres, divisé par 1 000 000, donne les mètres cubes d'un colis. Le fichier multiplie par le nombre de colis." },
      { q: "Peut-on l'imprimer en A4 ?", a: "Oui. Les deux feuilles s'impriment en paysage, sur la largeur de la page." },
    ],
  },

  "bill-of-materials-template": {
    navLabel: "Nomenclature produit Excel",
    seoTitle: "Nomenclature produit Excel gratuite : coût et achats · PRIONATION",
    metaDescription:
      "Modèle de nomenclature produit Excel gratuit : composants et pertes par produit, coût d'une unité, quantité possible avec le stock et composants à acheter.",
    badge: "Modèle · Production",
    tldr: "Ce fichier gratuit liste les composants de chaque produit que vous fabriquez, pertes comprises. Il donne le coût des composants d'une unité, le nombre d'unités que permet le stock et ce qu'il faut acheter pour votre programme. Il accepte 100 produits, 300 composants et 1 000 lignes.",
    h1: "Nomenclature produit Excel gratuite : coût par produit et composants à acheter",
    intro: ["On découvre qu'il manque une vis quand la table est à moitié montée. Une nomenclature avance cette découverte au jour où l'on prévoit le travail."],
    sections: [
      {
        h2: "Ce que contient la nomenclature",
        body: [
          "Trois feuilles reliées par le code du composant.",
        ],
        table: {
          head: ["Feuille", "Ce que vous saisissez", "Ce qui se calcule"],
          rows: [
            ["Produits", "Produit, quantité à fabriquer", "Coût des composants, quantité possible, statut"],
            ["Composition", "Produit, composant, quantité pour un, perte", "Coût, besoin du programme, unités possibles"],
            ["Composants", "Code, composant, fournisseur, prix, stock", "Besoin, à acheter, coût des achats"],
          ],
        },
      },
      {
        h2: "Construire sa première nomenclature",
        body: [
          "Prenez un produit fini et notez tout ce qu'il contient, y compris la colle, l'emballage et l'étiquette. Les petits composants arrêtent la production aussi sûrement que les grands.",
          "Tapez la quantité pour une unité et la perte. Un panneau découpé avec 10 % de chutes coûte 10 % de plus, et la marge part souvent là.",
          "Dans l'exemple, une table en chêne demande 1,2 m² de panneau plus 10 % de perte, quatre pieds, des vis et du vernis. Ses composants coûtent 98,67, avant tout travail.",
        ],
      },
      {
        h2: "Que peut-on fabriquer aujourd'hui ?",
        body: [
          "Pour chaque composant, le fichier divise le stock par la quantité nécessaire à une unité. Le plus petit résultat décide.",
          "L'exemple prévoit 10 tables. Le panneau en permettrait 15, le vernis 19, mais les 30 pieds en stock n'en permettent que 7. Composants le dit clairement : acheter 10 pieds.",
          "Chaque produit est comparé au stock entier. Si deux produits partagent un composant, fiez-vous à la colonne À acheter, qui additionne les deux.",
        ],
      },
      {
        h2: "Un seul niveau, et ses limites",
        body: [
          "Cette nomenclature a un seul niveau : un produit est fait de composants. Si un composant est lui-même assemblé, tapez ses pièces directement dans le produit.",
          "Pour ajouter le travail et les frais généraux, reportez le coût des composants dans notre calcul de prix de vente. Pour les dates et les machines, prenez le planning de production.",
        ],
      },
    ],
    faq: [
      { q: "Qu'est-ce qu'une nomenclature de production ?", a: "La liste complète des composants et des quantités nécessaires pour fabriquer une unité d'un produit. En anglais, on parle de BOM, pour « bill of materials »." },
      { q: "Comment compter les pertes ?", a: "Tapez un pourcentage à côté de la quantité. 10 % sur 1,2 m² font compter 1,32 m² dans le coût et dans les achats." },
      { q: "Met-elle mon stock à jour ?", a: "Non. Tapez le stock dans la feuille Composants. Notre modèle de gestion de stock suit les entrées et les sorties." },
    ],
  },

  "bank-reconciliation-template": {
    navLabel: "Rapprochement bancaire Excel",
    seoTitle: "Rapprochement bancaire Excel gratuit : lignes manquantes · PRIONATION",
    metaDescription:
      "Modèle de rapprochement bancaire Excel gratuit : collez le relevé et vos écritures, voyez les lignes rapprochées, celles qui manquent et l'origine de l'écart.",
    badge: "Modèle · Finances",
    tldr: "Ce fichier gratuit compare un relevé bancaire avec votre comptabilité, jusqu'à 500 lignes de chaque côté. Il rapproche les lignes qui ont la même référence et le même montant, montre ce qui manque de chaque côté et explique l'écart entre les deux soldes. Quand l'écart est nul, le mois est clos.",
    h1: "Rapprochement bancaire Excel gratuit, qui trouve les lignes manquantes",
    intro: ["La banque affiche un solde, votre comptabilité un autre, et les deux sont justes. L'écart tient à quelques lignes, et tout le travail est de les trouver."],
    sections: [
      {
        h2: "Ce que contient le rapprochement bancaire",
        body: [
          "Deux listes et une page de réponses.",
        ],
        table: {
          head: ["Feuille", "Ce que vous saisissez", "Ce qui se calcule"],
          rows: [
            ["Résultat", "Les deux soldes de fin", "Soldes corrigés, écart, lignes à vérifier"],
            ["Banque", "Les lignes du relevé", "Rapproché, ou absent de la comptabilité"],
            ["Comptabilité", "Vos écritures", "Rapproché, ou pas encore en banque"],
          ],
        },
      },
      {
        h2: "Rapprocher un mois, pas à pas",
        body: [
          "Téléchargez le relevé et collez ses lignes dans Banque. Faites de même avec vos écritures dans Comptabilité. Les sorties d'argent sont négatives des deux côtés.",
          "Donnez à chaque ligne une référence présente des deux côtés : numéro de facture, de chèque ou de remise. Sans elle, le fichier ne peut que vous la demander.",
          "Tapez les deux soldes de fin dans Résultat. Le fichier corrige chacun avec les lignes qui lui manquent, puis les compare.",
        ],
      },
      {
        h2: "Lire l'exemple",
        body: [
          "La banque affiche 5 641,90 et la comptabilité 5 980,40. Deux écritures ne sont pas encore passées : un paiement de 460 à la scierie et une facture de 780. Des frais bancaires de 18,50 manquent en comptabilité.",
          "Une fois corrigés, les deux côtés donnent 5 961,90 et l'écart est nul. Il reste à enregistrer les frais.",
          "Deux paiements identiques ne sont pas confondus : si la banque en a un et votre comptabilité deux, le second est signalé.",
        ],
      },
      {
        h2: "Quand l'écart ne disparaît pas",
        body: [
          "Un écart divisible par 9 vient souvent de deux chiffres inversés. Cherchez aussi la moitié de l'écart, signe d'un montant saisi dans le mauvais sens. Vérifiez ensuite le solde de départ.",
          "Les remises de carte sont le piège habituel : la banque reçoit les ventes moins la commission. Enregistrez les ventes et la commission sur deux lignes, et la remise en un seul montant.",
          "Si le rapprochement prend plus d'une demi-journée par mois, il peut être automatisé.",
        ],
      },
    ],
    faq: [
      { q: "À quelle fréquence faire un rapprochement ?", a: "Au moins une fois par mois. Chaque semaine si vous avez beaucoup de paiements : une erreur se trouve mieux parmi 50 lignes que parmi 500." },
      { q: "Pourquoi une ligne visible des deux côtés n'est-elle pas rapprochée ?", a: "La référence ou le montant diffère. Cherchez une espace, un zéro manquant ou des centimes. Les deux doivent être identiques." },
      { q: "Remplace-t-il un logiciel de comptabilité ?", a: "Non. Il contrôle le compte bancaire. Votre expert-comptable aura toujours besoin de la comptabilité elle-même." },
    ],
  },

  "skills-matrix-template": {
    navLabel: "Matrice de compétences Excel",
    seoTitle: "Matrice de compétences Excel gratuite : équipe et formations · PRIONATION",
    metaDescription:
      "Matrice de compétences Excel gratuite : qui sait faire quoi, les compétences qui reposent sur une seule personne et les habilitations à renouveler bientôt.",
    badge: "Modèle · Équipe",
    tldr: "Ce fichier gratuit montre qui sait faire quoi, de 0 (non) à 4 (peut former), pour 40 personnes et 12 compétences. Vous indiquez combien de personnes chaque compétence demande ; il montre ce qui est couvert et ce qui est à risque. Une feuille suit les formations et prévient 60 jours avant la fin d'une habilitation.",
    h1: "Matrice de compétences Excel gratuite : où une seule absence vous bloquerait",
    intro: ["Chaque petite entreprise a une tâche qu'une seule personne sait faire. On découvre en général laquelle le jour où cette personne est malade."],
    sections: [
      {
        h2: "Ce que contient la matrice",
        body: [
          "Trois feuilles, remplies une fois et revues deux fois par an.",
        ],
        table: {
          head: ["Feuille", "Ce que vous saisissez", "Ce qui se calcule"],
          rows: [
            ["Compétences", "Compétence, nombre de personnes nécessaires", "Autonomes, en apprentissage, statut"],
            ["Matrice", "Noms, postes, un niveau de 0 à 4", "Nombre de compétences maîtrisées par personne"],
            ["Formations", "Formation, date prévue, date faite, validité", "Prévue, en retard, valable, à renouveler, expirée"],
          ],
        },
      },
      {
        h2: "Choisir les douze compétences",
        body: [
          "Listez ce qui arrêterait l'entreprise si personne ne savait le faire demain : ouvrir le magasin, lancer la paie, conduire le fourgon, relancer le serveur. Laissez de côté ce qui s'apprend en une heure.",
          "Indiquez combien de personnes il faut. Deux est une bonne règle pour une tâche quotidienne : l'une peut être en congé pendant que l'autre est malade.",
        ],
      },
      {
        h2: "Fixer les niveaux sans vexer personne",
        body: [
          "Expliquez que la matrice décrit des tâches, pas la valeur des gens. 0 : non. 1 : en apprentissage. 2 : avec aide. 3 : seul. 4 : peut former.",
          "Demandez à chacun de se situer, puis mettez-vous d'accord. Des niveaux décidés seul dans un bureau sont souvent faux, et toujours mal vécus.",
          "Dans l'exemple, seul Alex conduit le fourgon sans aide, et il faut deux personnes. Sam est au niveau 2 : quelques heures avec Alex coûtent moins cher qu'une embauche.",
        ],
      },
      {
        h2: "Les habilitations qui expirent",
        body: [
          "Secourisme, hygiène alimentaire, habilitation électrique, CACES : certaines formations ont une durée de validité. Tapez la date de fin et la ligne passe en orange 60 jours avant.",
          "Vérifiez la durée exacte pour votre métier. Le fichier vous rappelle la date, mais ne connaît pas la loi.",
        ],
      },
    ],
    faq: [
      { q: "Qu'est-ce qu'une matrice de compétences ?", a: "Un tableau avec les personnes en lignes et les compétences en colonnes. Il montre qui sait faire quoi, et où l'entreprise dépend d'une seule personne." },
      { q: "Quand faut-il la mettre à jour ?", a: "Deux fois par an, et à chaque arrivée, départ ou fin de formation." },
      { q: "Peut-on dépasser 12 compétences ?", a: "Pas dans ce fichier. Faites une copie par équipe ou par site : une matrice de 40 colonnes n'est plus lue." },
    ],
  },

  "booking-schedule-template": {
    navLabel: "Planning de réservation Excel",
    seoTitle: "Planning de réservation Excel gratuit, sans double réservation · PRIONATION",
    metaDescription:
      "Planning de réservation Excel gratuit pour salles, véhicules et matériel : doubles réservations en rouge, vue du jour heure par heure, totaux du mois.",
    badge: "Modèle · Planning",
    tldr: "Ce fichier gratuit note les réservations de salles, de véhicules, de machines ou de tables. Quand deux réservations se chevauchent, les deux lignes passent en rouge. Une vue du jour montre ce qui est libre heure par heure, de 8 h à 21 h, et chaque mois additionne heures et montants. Il accepte 15 ressources et 1 000 réservations.",
    h1: "Planning de réservation Excel gratuit, qui repère les doubles réservations",
    intro: ["Deux personnes, un fourgon, lundi à dix heures. Un agenda partagé montre le conflit si quelqu'un le regarde. Ce fichier le montre même si personne ne regarde."],
    sections: [
      {
        h2: "Ce que contient le planning",
        body: [
          "Une liste à remplir et deux vues.",
        ],
        table: {
          head: ["Feuille", "Ce que vous saisissez", "Ce qui se calcule"],
          rows: [
            ["Réservations", "Date, début, fin, ressource, client, téléphone", "Heures, montant, doubles réservations"],
            ["Journée", "La date à regarder", "Ce qui est pris, heure par heure"],
            ["Ressources", "Les noms, et un prix à l'heure si vous en avez un", "Heures et montant du mois"],
          ],
        },
      },
      {
        h2: "Comment se repère une double réservation",
        body: [
          "Chaque ligne est comparée aux autres réservations de la même ressource, le même jour. Si les horaires se chevauchent, les deux lignes passent en rouge.",
          "Deux réservations qui se suivent ne posent pas de problème : dans l'exemple, la salle change de client à 11:00 sans alerte. Le fourgon, lui, est pris de 8:00 à 12:00 et de 10:00 à 14:00, et les deux lignes sont rouges.",
          "S'il faut du temps pour nettoyer ou faire le plein, comptez-le dans l'heure de fin.",
        ],
      },
      {
        h2: "Répondre « c'est libre ? » au téléphone",
        body: [
          "Gardez la feuille Journée ouverte et tapez la date. Un carré veut dire occupé. Les heures libres se voient tout de suite, pour toutes les ressources.",
          "Notez le téléphone dans la liste. En cas de changement, il faudra rappeler.",
        ],
      },
      {
        h2: "Quand les clients veulent réserver seuls",
        body: [
          "Le fichier fonctionne tant qu'une personne répond aux demandes. Il ne peut ni être en ligne, ni prendre un acompte, ni envoyer une confirmation.",
          "Pour de simples rendez-vous, essayez d'abord un outil standard : plusieurs ont une offre gratuite. Votre propre système se justifie quand les règles sont les vôtres, comme du matériel avec un chauffeur, ou des prix par saison.",
        ],
      },
    ],
    faq: [
      { q: "Convient-il à un restaurant ou à un hôtel ?", a: "Pour quelques tables ou une salle, oui. Un hôtel compte en nuits et un restaurant en services : prenez un outil fait pour eux." },
      { q: "Peut-on réserver à plusieurs ?", a: "Oui, dans Google Sheets ou OneDrive. Chacun voit les lignes rouges, mais rien n'empêche deux personnes d'écrire au même moment." },
      { q: "Et pour une réservation de véhicule sur plusieurs jours ?", a: "Ajoutez une ligne par jour. Une réservation qui dépasse minuit demande deux lignes : jusqu'à 23:59, puis à partir de 0:00." },
    ],
  },
};

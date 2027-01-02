import type { SectionContent } from "./types";

// Voir templates-en.ts. Mêmes fichiers, textes écrits pour les recherches en français.
export const templatesFr: SectionContent = {
  "stock-inventory-template": {
    navLabel: "Gestion de stock Excel",
    seoTitle: "Tableau de gestion de stock Excel gratuit, entrées et sorties · PRIONATION",
    metaDescription:
      "Téléchargez un tableau de gestion de stock Excel gratuit avec formules : entrées, sorties, quantité restante et articles à commander. Sans e-mail.",
    badge: "Modèle · Stock",
    tldr: "Ce fichier gratuit sépare vos articles et vos mouvements de stock. La quantité restante et les articles à commander se calculent tout seuls. Il contient 300 articles et 2 000 mouvements, et s'ouvre dans Excel, Google Sheets et LibreOffice.",
    h1: "Tableau de gestion de stock Excel gratuit : entrées, sorties et alertes",
    intro: ["La plupart des fichiers de stock deviennent faux pour une seule raison : on écrit par-dessus la quantité. Ici, personne ne touche à la quantité. Vous notez ce qui entre et ce qui sort, et le fichier fait le calcul."],
    sections: [
      {
        h2: "Ce que contient le modèle de gestion de stock",
        body: ["Trois feuilles, avec trois articles d'exemple à effacer."],
        table: {
          head: ["Feuille", "Ce que vous saisissez", "Ce qui se calcule"],
          rows: [
            ["Articles", "Code, nom, unité, stock de départ, seuil de commande", "Entrées, sorties, corrections, quantité en stock, à faire"],
            ["Mouvements", "Date, code article, type, quantité, note", "Rien : c'est votre historique"],
            ["Dix questions", "Oui ou non", "Si un tableur vous suffit encore"],
          ],
        },
      },
      {
        h2: "Le mettre en place en 20 minutes",
        body: [
          "Donnez un code court à chaque article, par exemple A001, et n'utilisez jamais deux fois le même. Comptez ce qui est en rayon aujourd'hui : c'est votre stock de départ.",
          "Fixez le seuil de commande : ce que vous consommez en attendant la livraison, plus une marge. Si vous vendez 5 sacs par semaine et que le fournisseur livre en une semaine, 5 est trop bas, 8 est plus prudent.",
          "Ensuite, ne touchez plus qu'à la feuille Mouvements : une ligne par livraison, vente, perte ou correction. Si l'inventaire ne tombe pas juste, ajoutez une correction au lieu de modifier les anciennes lignes. Vous garderez la trace de ce qui s'est passé.",
        ],
      },
      {
        h2: "La formule Excel qui calcule le stock",
        body: [
          "Stock = stock de départ + livraisons − ventes − pertes + corrections. Chaque total utilise SOMME.SI.ENS sur la feuille Mouvements, par exemple : =SOMME.SI.ENS(Mouvements!D:D;Mouvements!B:B;A5;Mouvements!C:C;\"Livraison\").",
          "La colonne À faire compare le résultat au seuil. Un stock négatif affiche « Compte à vérifier » : une livraison n'a sans doute jamais été notée.",
        ],
      },
      {
        h2: "Quand un fichier de stock Excel ne suffit plus",
        body: [
          "Un fichier convient à une personne, un lieu et quelques centaines d'articles. Il fatigue quand deux personnes le modifient le même jour, quand une vente consomme plusieurs ingrédients ou pièces, ou quand la même vente se saisit à la caisse puis dans le fichier.",
          "Comparez d'abord les logiciels de stock du marché. Si aucun ne suit votre façon de travailler, regardez ce que fait un système de stock sur mesure, et son prix, avant de demander des devis.",
          "Quand un article atteint son minimum, passez la commande avec notre modèle de bon de commande Excel : il imprime la page et suit ce qui est arrivé.",
          "Si vous fabriquez ce que vous vendez, notre nomenclature produit sur Excel transforme une commande en liste de composants à acheter.",
        ],
      },
    ],
    faq: [
      { q: "Le tableau fonctionne-t-il dans Google Sheets ?", a: "Oui. Déposez le fichier .xlsx dans Google Drive et ouvrez-le avec Google Sheets. Les formules du fichier de stock existent dans les deux." },
      { q: "Peut-on dépasser 300 articles ?", a: "Oui. Recopiez la dernière ligne de la feuille Articles vers le bas pour que les formules grises suivent. Au-delà de 2 000 mouvements par an, ouvrez un nouveau fichier chaque année avec le stock de fin comme stock de départ." },
      { q: "Peut-on gérer plusieurs dépôts ?", a: "Mal. Vous pouvez garder un fichier par lieu, mais un transfert demande alors deux lignes dans deux fichiers. C'est un des signes qu'il vous faut un vrai logiciel de stock." },
      { q: "Le modèle est-il vraiment gratuit ?", a: "Oui. Sans e-mail, sans compte, sans cellule verrouillée. Modifiez-le comme vous voulez." },
    ],
  },

  "customer-list-template": {
    navLabel: "Fichier client Excel",
    seoTitle: "Fichier client Excel gratuit : suivi, relances, historique · PRIONATION",
    metaDescription:
      "Modèle de fichier client Excel gratuit : statut, prochaine action avec sa date, historique des appels et relances en retard. À télécharger sans e-mail.",
    badge: "Modèle · Clients",
    tldr: "Ce fichier gratuit est un CRM simple dans Excel : 500 clients, un statut pour chacun, une prochaine action datée, et un historique de 2 000 appels, e-mails et rendez-vous. Une colonne grise vous dit chaque matin qui relancer.",
    h1: "Fichier client Excel gratuit : suivi des clients et des relances",
    intro: ["Une liste de noms et de téléphones ne fait pas vendre. Ce qui aide, c'est de savoir qui appeler aujourd'hui et ce qui s'est dit la dernière fois. Ce fichier est construit autour de cela."],
    sections: [
      {
        h2: "Ce que contient le tableau de suivi client",
        body: ["Trois feuilles de travail et une courte page d'aide."],
        table: {
          head: ["Feuille", "Ce que vous saisissez", "Ce qui se calcule"],
          rows: [
            ["Clients", "Entreprise, contact, statut, montant attendu, prochaine action et date", "Date du dernier échange, et À faire : en retard, aujourd'hui, cette semaine, plus tard"],
            ["Échanges", "Date, code client, téléphone, e-mail ou rendez-vous, ce qui a été dit", "Rien : c'est votre historique"],
            ["Synthèse", "Rien", "Nombre de clients et montant attendu par statut, relances en retard"],
          ],
        },
      },
      {
        h2: "L'utiliser tous les jours",
        body: [
          "Commencez par les clients à qui vous avez parlé ce mois-ci, pas par tout votre carnet d'adresses. Choisissez un statut pour chacun : Prospect, Devis envoyé, Client ou Perdu.",
          "Écrivez toujours une prochaine action et une date, même « rappeler en mars ». Un client sans date est un client oublié.",
          "Chaque matin, filtrez la colonne À faire sur En retard et Aujourd'hui. Après chaque appel, ajoutez une ligne dans Échanges et repoussez la date.",
        ],
      },
      {
        h2: "Trois erreurs qui abîment un fichier client",
        body: [
          "La même entreprise saisie deux fois. Cherchez le nom avant d'ajouter une ligne, et gardez un code par entreprise.",
          "Du texte libre dans le statut. La liste se limite à quatre choix exprès : avec quinze statuts, plus personne ne lit la synthèse.",
          "Une copie sur chaque ordinateur. Gardez un seul fichier dans un dossier partagé et décidez qui le met à jour.",
          "Ce fichier contient des données personnelles, donc le RGPD s'applique : limitez l'accès à votre équipe et effacez les personnes qui le demandent.",
        ],
      },
      {
        h2: "Quand Excel ne suffit plus comme CRM",
        body: [
          "Changez d'outil quand plusieurs commerciaux ont besoin du fichier en même temps, quand plus personne ne note ses appels, ou quand le devis, le chantier et la facture vivent dans trois autres fichiers.",
          "Un CRM du marché est souvent l'étape suivante. Si votre vente déclenche directement un chantier, une livraison ou une sortie de stock, lisez quel est le prix d'un CRM sur mesure et quand il se justifie.",
          "Quand un contact demande un prix, notre modèle de devis Excel imprime l'offre et vous indique quand relancer.",
          "Pour suivre les montants et comparer les ventes à un objectif, utilisez notre tableau de bord commercial Excel.",
        ],
      },
    ],
    faq: [
      { q: "Peut-on utiliser Excel comme CRM ?", a: "Oui, pour une ou deux personnes et quelques centaines de clients. Excel tient bien la liste et les dates. Il n'envoie pas de rappels, n'enregistre pas les e-mails et gère moins bien la saisie à plusieurs qu'un CRM." },
      { q: "Quelle version d'Excel faut-il ?", a: "Excel 2019, Microsoft 365 ou plus récent, car la date du dernier échange utilise la fonction MAX.SI.ENS. Google Sheets et LibreOffice conviennent aussi." },
      { q: "Comment importer mes clients depuis un autre fichier ?", a: "Copiez chaque colonne et collez-la en « valeurs » dans la colonne blanche qui correspond. Donnez ensuite un code à chaque entreprise." },
      { q: "Peut-on changer les statuts ?", a: "Oui, dans Données, puis Validation des données, sur la colonne Statut. Si vous renommez « Perdu », changez-le aussi dans la formule À faire, car le fichier ignore les clients perdus." },
    ],
  },

  "invoice-tracker-template": {
    navLabel: "Suivi de factures Excel",
    seoTitle: "Tableau de suivi des factures et paiements clients, Excel gratuit · PRIONATION",
    metaDescription:
      "Tableau Excel gratuit pour suivre factures et paiements clients : échéances, acomptes, reste dû, jours de retard et synthèse. À télécharger sans e-mail.",
    badge: "Modèle · Paiements",
    tldr: "Ce fichier gratuit suit vos factures jusqu'au paiement. Notez la facture une fois, puis chaque règlement. Le reste dû, l'échéance et les jours de retard se calculent, et la synthèse classe les impayés par ancienneté. Il contient 1 000 factures et 1 500 paiements.",
    h1: "Tableau de suivi des factures clients : payé, à échoir, en retard",
    intro: ["Les retards de paiement ne sont souvent le travail de personne. Quinze minutes par semaine avec une liste claire suffisent à changer cela, et ce fichier vous donne la liste."],
    sections: [
      {
        h2: "Ce que contient le tableau de suivi des paiements",
        body: ["Factures et paiements sont sur deux feuilles différentes : un client peut régler en plusieurs fois sans rien casser."],
        table: {
          head: ["Feuille", "Ce que vous saisissez", "Ce qui se calcule"],
          rows: [
            ["Factures", "Numéro, client, date, délai de paiement, montant", "Payé, reste dû, échéance, jours de retard, statut"],
            ["Paiements", "Date, numéro de facture, montant, moyen", "Rien : c'est votre historique"],
            ["Synthèse", "Le nom d'un client, pour voir son solde", "Facturé, encaissé, reste dû, et retards à 30, 60 et plus de 60 jours"],
          ],
        },
      },
      {
        h2: "Une routine hebdomadaire pour les impayés",
        body: [
          "Choisissez un moment fixe, par exemple le lundi à 9 h. Ajoutez les paiements reçus, puis triez la feuille Factures par jours de retard.",
          "Appelez d'abord les plus anciennes. Posez une seule question : « Quel jour sera-t-elle payée ? » Notez la réponse dans votre agenda.",
          "Regardez la Synthèse. Si le montant à plus de 60 jours grandit chaque mois, le problème n'est pas un client : ce sont vos délais, ou vos relances qui partent trop tard.",
        ],
      },
      {
        h2: "Comment se calculent les jours de retard",
        body: [
          "L'échéance est la date de facture plus le délai en jours. Le retard est la date du jour moins l'échéance, seulement s'il reste quelque chose à payer : =SI(ET(G5>0;AUJOURDHUI()>H5);AUJOURDHUI()-H5;0).",
          "Comme la formule utilise la date du jour, le fichier se met à jour à chaque ouverture. Si vos délais sont « 30 jours fin de mois », saisissez le nombre de jours réel jusqu'à l'échéance.",
        ],
      },
      {
        h2: "Ce que ce fichier ne fait pas",
        body: [
          "Il ne crée pas de factures et ne remplace pas votre logiciel de comptabilité. Avec la facturation électronique en 2027, un tableur ne suffira pas pour émettre vos factures entre entreprises en France : il reste utile pour suivre qui a payé.",
          "Si vos clients demandent sans cesse « avez-vous reçu mon virement ? » ou « pouvez-vous me renvoyer la facture ? », il ne manque pas un meilleur tableau. Il manque un endroit où ils regardent eux-mêmes, comme un espace client sur mesure.",
          "S'il vous faut aussi créer la facture, notre modèle de facture Excel l'imprime et tient le même genre de registre.",
        ],
      },
    ],
    faq: [
      { q: "Peut-on noter un acompte ou un paiement partiel ?", a: "Oui. Ajoutez une ligne par paiement avec le même numéro de facture. Le statut affiche « Payée en partie » jusqu'au solde, ou « En retard » une fois l'échéance passée." },
      { q: "Comment traiter un avoir ?", a: "Notez-le dans Paiements, avec « avoir » dans la note. Le reste dû baisse de la même façon." },
      { q: "Le tableau gère-t-il plusieurs devises ?", a: "Non. Gardez un fichier par devise, sinon les totaux les mélangent." },
      { q: "Peut-il servir pour les factures fournisseurs ?", a: "Oui. Enregistrez une seconde copie et écrivez les fournisseurs dans la colonne Client. Ne mélangez pas les deux dans le même fichier." },
    ],
  },

  "order-tracker-template": {
    navLabel: "Suivi de commandes Excel",
    seoTitle: "Tableau de suivi des commandes clients, modèle Excel gratuit · PRIONATION",
    metaDescription:
      "Suivez vos commandes clients avec un modèle Excel gratuit : statut, total, date promise, jours restants et alerte de retard, avec une synthèse par mois.",
    badge: "Modèle · Commandes",
    tldr: "Ce fichier gratuit liste chaque commande client avec son statut et la date promise. Il affiche les jours restants, passe au rouge en cas de retard, et additionne les commandes par statut et par mois. Il contient 1 500 lignes.",
    h1: "Tableau de suivi des commandes clients : statuts, dates et alertes",
    intro: ["Les commandes se perdent entre le téléphone, la boîte mail et l'atelier. Une seule liste, avec une date par commande, règle l'essentiel, si tout le monde utilise la même."],
    sections: [
      {
        h2: "Ce que contient le tableau de suivi des commandes",
        body: ["Une feuille à remplir et une feuille à lire."],
        table: {
          head: ["Feuille", "Ce que vous saisissez", "Ce qui se calcule"],
          rows: [
            ["Commandes", "Numéro, date, client, article, quantité, prix, date promise, statut", "Total, jours restants, alerte : en retard, bientôt due, dans les temps, terminée"],
            ["Synthèse", "L'année", "Commandes et montants par statut, retards, commandes et montants mois par mois"],
          ],
        },
      },
      {
        h2: "Bien utiliser les statuts",
        body: [
          "Cinq statuts suffisent : Nouvelle, En cours, Prête, Livrée, Annulée. Mettez-vous d'accord sur leur sens. « Prête » veut dire prête à partir, pas « presque finie ».",
          "Notez la date promise au client, pas celle que vous espérez. L'alerte vaut ce que vaut cette date.",
          "Pour une commande de trois articles, faites trois lignes avec le même numéro. Chaque article peut alors être prêt un jour différent.",
        ],
      },
      {
        h2: "Deux minutes de lecture chaque matin",
        body: [
          "Filtrez la colonne Alerte sur En retard, puis sur Bientôt due, c'est-à-dire trois jours ou moins. Appelez le client avant la date : un client prévenu est rarement un client fâché.",
          "Une fois par mois, regardez la Synthèse. Si les commandes En cours augmentent alors que les ventes restent stables, le travail se bloque quelque part.",
        ],
      },
      {
        h2: "Quand le fichier de commandes devient le problème",
        body: [
          "Le fichier est trop petit quand on y recopie des commandes reçues par e-mail ou par le site, quand l'atelier l'imprime faute de pouvoir l'ouvrir, ou quand les clients appellent pour savoir où en est leur commande.",
          "Ces trois problèmes ont la même cause : la commande vit à plusieurs endroits. Un système où elle se saisit une fois, et où le client la suit dans un espace client sur mesure, supprime la recopie et la plupart des appels.",
          "Au départ d'une commande, imprimez notre modèle de bon de livraison Excel et faites-le signer.",
          "Si vous fabriquez vous-même, vérifiez la date promise dans notre planning de production Excel avant de la donner.",
        ],
      },
    ],
    faq: [
      { q: "Peut-on l'utiliser à plusieurs en même temps ?", a: "Oui, dans Google Sheets, ou dans OneDrive avec Microsoft 365. Avec un simple fichier sur un disque partagé, une seule personne peut enregistrer à la fois." },
      { q: "Comment changer l'alerte de trois jours ?", a: "Dans la colonne Alerte, remplacez le 3 de la formule par le nombre de jours voulu, puis recopiez la cellule vers le bas." },
      { q: "Peut-il suivre les commandes fournisseurs ?", a: "Oui. Enregistrez une seconde copie et écrivez les fournisseurs dans la colonne Client. Gardez deux fichiers séparés, sinon les totaux ne veulent plus rien dire." },
      { q: "Le stock baisse-t-il quand une commande est livrée ?", a: "Non. Utilisez pour cela notre tableau de gestion de stock. Les deux fichiers ne communiquent pas : une vente se note dans les deux." },
    ],
  },

  "staff-roster-template": {
    navLabel: "Planning équipe Excel",
    seoTitle: "Planning équipe Excel gratuit : 4 semaines, heures calculées · PRIONATION",
    metaDescription:
      "Planning du personnel Excel gratuit pour 30 salariés et 4 semaines : saisissez les horaires, les heures, les pauses, l'écart au contrat et le coût se calculent.",
    badge: "Modèle · Équipe",
    tldr: "Ce fichier gratuit planifie jusqu'à 30 personnes sur quatre semaines. Saisissez les heures de début et de fin, même après minuit. Les heures, les pauses, l'écart avec le contrat et le coût se calculent pour chaque salarié.",
    h1: "Planning équipe Excel gratuit : quatre semaines et heures calculées",
    intro: ["Faire un planning est facile. Savoir dès le jeudi qu'une personne dépasse son contrat de six heures l'est moins. Ce fichier compte pendant que vous planifiez."],
    sections: [
      {
        h2: "Ce que contient le planning Excel",
        body: ["Les noms se saisissent une fois, dans la feuille Équipe. Chaque semaine les reprend."],
        table: {
          head: ["Feuille", "Ce que vous saisissez", "Ce qui se calcule"],
          rows: [
            ["Équipe", "Nom, poste, heures au contrat, coût horaire", "Rien"],
            ["Semaine 1 à Semaine 4", "Heures de début et de fin, pause par service", "Dates, heures par personne, écart au contrat, personnes présentes chaque jour"],
            ["Totaux", "Rien", "Heures sur quatre semaines, écart au contrat, coût"],
          ],
        },
      },
      {
        h2: "Remplir une semaine",
        body: [
          "Dans Semaine 1, saisissez la date du lundi. Les trois autres semaines suivent toutes seules.",
          "Écrivez les heures ainsi : 8:00 et 16:30, pas « 8h-16h30 ». Excel ne sait compter que de vraies heures. Laissez les repos vides. Un service de 17:00 à 1:00 compte huit heures, moins la pause.",
          "Regardez la dernière ligne avant d'afficher le planning. Elle compte les personnes présentes chaque jour : un samedi où il manque quelqu'un se voit tout de suite.",
        ],
      },
      {
        h2: "Comment Excel calcule les heures de travail",
        body: [
          "Excel enregistre une heure comme une fraction de journée : 12:00 vaut 0,5. Le fichier soustrait le début de la fin, ajoute un jour si le service finit après minuit, multiplie par 24 et retire la pause.",
          "La pause est en minutes et se déduit de chaque service de la personne. Si les pauses sont payées chez vous, écrivez 0.",
        ],
      },
      {
        h2: "Ce que vous devez vérifier, et quand changer d'outil",
        body: [
          "Le fichier ne connaît pas le droit du travail ni votre convention collective. Il ne signale ni le repos entre deux services, ni la durée maximale, ni les majorations. Vérifiez-les avant d'afficher le planning.",
          "Changez d'outil quand les échanges se font par message sans revenir dans le fichier, quand l'équipe travaille sur plusieurs sites, ou quand les heures se ressaisissent pour la paie. Les logiciels du marché couvrent la plupart des cas. Un logiciel de planning sur mesure se justifie quand les chantiers, les véhicules ou les qualifications décident de qui va où.",
          "Le planning dit ce qui était prévu. Pour noter les heures réellement faites, utilisez notre fichier de suivi des heures Excel.",
          "Avant de publier le planning, vérifiez les absences dans notre planning des congés Excel.",
          "Pour savoir qui peut remplacer qui avant de remplir la semaine, prenez notre matrice de compétences sur Excel.",
        ],
      },
    ],
    faq: [
      { q: "Peut-on planifier plus de 30 salariés ?", a: "Oui. Recopiez la dernière ligne vers le bas dans Équipe, dans chaque semaine et dans Totaux. Au-delà de 50 personnes, un logiciel de planning vous fera gagner plus de temps qu'un fichier plus grand." },
      { q: "Comment passer au mois suivant ?", a: "Enregistrez une copie, effacez les horaires des quatre semaines et saisissez le nouveau lundi dans Semaine 1. Les noms et les contrats restent." },
      { q: "L'équipe peut-elle voir le planning sur son téléphone ?", a: "Oui, si vous ouvrez le fichier dans Google Sheets et le partagez en lecture seule. Retirez d'abord les coûts horaires, qui montrent ce que coûte chaque personne." },
      { q: "Peut-on l'imprimer ?", a: "Oui. Chaque semaine tient en largeur sur une page A4 en paysage." },
    ],
  },

  "cash-book-template": {
    navLabel: "Livre de caisse Excel",
    seoTitle: "Livre de caisse Excel gratuit : recettes, dépenses et solde · PRIONATION",
    metaDescription:
      "Livre de caisse Excel gratuit à télécharger : tableau recettes et dépenses, solde après chaque ligne, totaux par mois et par catégorie. Sans e-mail.",
    badge: "Modèle · Caisse",
    tldr: "Ce fichier gratuit enregistre vos recettes et vos dépenses ligne par ligne et tient le solde à jour. Il additionne chaque mois et chaque catégorie. Il contient 1 500 écritures, soit environ quatre par jour pendant un an.",
    h1: "Livre de caisse Excel gratuit : tableau des recettes et dépenses",
    intro: ["Pas besoin d'être comptable pour savoir où part l'argent. Il faut une ligne par mouvement, écrite le jour même, et des totaux fiables."],
    sections: [
      {
        h2: "Ce que contient le livre de caisse",
        body: ["Une feuille à remplir, deux qui additionnent."],
        table: {
          head: ["Feuille", "Ce que vous saisissez", "Ce qui se calcule"],
          rows: [
            ["Écritures", "Date, libellé, catégorie, moyen de paiement, recette ou dépense", "Le solde après chaque ligne"],
            ["Mois", "Solde de départ et année", "Recettes, dépenses et résultat par mois et sur l'année"],
            ["Catégories", "Vos propres catégories, jusqu'à 20", "Les totaux de chaque catégorie sur l'année"],
          ],
        },
      },
      {
        h2: "Le tenir juste",
        body: [
          "Saisissez d'abord le solde de départ dans la feuille Mois : ce que vous avez aujourd'hui, en caisse ou à la banque.",
          "Écrivez ensuite une ligne par mouvement, le jour même. Remplissez Recettes ou Dépenses, jamais les deux. Pour un commerce, une ligne par jour et par moyen de paiement suffit pour les ventes.",
          "Si vous suivez les espèces, comptez la caisse à la fermeture. En cas d'écart, cherchez la ligne manquante le soir même. Après une semaine, plus personne ne s'en souvient.",
        ],
      },
      {
        h2: "Choisir des catégories utiles",
        body: [
          "Dix catégories suffisent : ventes, achats, salaires, loyer, énergie, transport, frais bancaires, impôts et taxes, autres recettes, divers. Si « Divers » fait partie de vos trois plus gros postes, divisez-le.",
          "Lisez la feuille Catégories une fois par mois avec une question : quel poste a augmenté plus vite que les ventes ? C'est là qu'il faut regarder.",
        ],
      },
      {
        h2: "Ce qu'un livre de caisse Excel ne peut pas faire",
        body: [
          "Un fichier Excel se modifie sans laisser de trace : il peut donc être refusé comme pièce comptable officielle. Demandez à votre expert-comptable ce que vous devez tenir, et sous quelle forme. Il ne remplace pas non plus un logiciel de caisse pour encaisser vos clients.",
          "Il ne dit rien de votre marge sur chaque produit. Pour voir ventes, stock et coûts ensemble, il faut une caisse reliée au stock : notre guide pour choisir un logiciel pour un café ou un restaurant explique comment l'ensemble fonctionne.",
          "Le livre de caisse montre ce qui s'est passé. Pour voir les douze prochains mois, utilisez notre plan de trésorerie Excel.",
          "Quand un salarié avance l'argent, rassemblez les tickets dans notre modèle de note de frais Excel plutôt que dans le livre de caisse.",
          "En fin de mois, comparez le livre de caisse et la banque avec notre modèle de rapprochement bancaire Excel.",
        ],
      },
    ],
    faq: [
      { q: "Quelle différence entre livre de caisse et relevé bancaire ?", a: "Le relevé montre ce qui passe par la banque. Le livre de caisse est ce que vous notez vous-même, espèces comprises, avec une catégorie et un motif. Comparer les deux une fois par mois révèle les erreurs." },
      { q: "Un auto-entrepreneur peut-il utiliser ce fichier ?", a: "Il aide à suivre l'argent au quotidien. Pour le livre des recettes demandé aux micro-entrepreneurs, vérifiez la forme et les mentions exigées sur le site officiel de l'administration ou auprès d'un comptable." },
      { q: "Comment commencer une nouvelle année ?", a: "Enregistrez une copie, effacez les écritures, changez l'année dans la feuille Mois et reportez le solde de fin comme solde de départ." },
      { q: "Peut-on ajouter la TVA ?", a: "Pas dans cette version. Vous pouvez ajouter une colonne, mais pour vos déclarations utilisez un logiciel de comptabilité ou votre comptable." },
    ],
  },

  // batch 3.34.0
  "purchase-order-template": {
    navLabel: "Bon de commande Excel",
    seoTitle: "Bon de commande Excel gratuit avec suivi des livraisons · PRIONATION",
    metaDescription:
      "Modèle de bon de commande Excel gratuit : une page à imprimer ou en PDF, vos fournisseurs, et un suivi des livraisons en retard ou partielles. Sans e-mail.",
    badge: "Modèle · Achats",
    tldr: "Ce fichier gratuit imprime vos bons de commande et les suit ensuite. Vous écrivez chaque commande une seule fois : la page à imprimer se remplit à partir du numéro, et le registre montre ce qui est arrivé, ce qui est en retard et le total commandé par fournisseur. Il contient 300 commandes et 900 lignes.",
    h1: "Modèle de bon de commande Excel gratuit, avec suivi des livraisons",
    intro: ["La plupart des modèles s'arrêtent à la jolie page. Une semaine plus tard, plus personne ne sait quelle commande est arrivée complète. Ici, la page et le suivi sont dans le même fichier."],
    sections: [
      {
        h2: "Ce que contient le bon de commande",
        body: [
          "Quatre feuilles reliées par le même numéro.",
        ],
        table: {
          head: ["Feuille", "Ce que vous saisissez", "Ce qui se calcule"],
          rows: [
            ["Bon à imprimer", "Le numéro de la commande", "Fournisseur, adresse, jusqu'à 20 lignes, TVA et total"],
            ["Commandes", "Numéro, fournisseur, date, livraison prévue, TVA", "Totaux, part reçue et statut"],
            ["Lignes", "Article, quantité, prix unitaire, quantité reçue", "Le total de chaque ligne"],
            ["Fournisseurs", "Nom, adresse, e-mail", "Le montant commandé à chacun"],
          ],
        },
      },
      {
        h2: "Faire un bon de commande sur Excel",
        body: [
          "Ajoutez le fournisseur une fois. Dans Commandes, prenez le numéro suivant, choisissez le fournisseur et tapez la date de livraison attendue.",
          "Dans Lignes, écrivez une ligne par article avec ce numéro : désignation, quantité, prix hors taxe. Ouvrez ensuite Bon à imprimer, choisissez le numéro en B4 et enregistrez la page en PDF.",
          "Envoyez-le par e-mail et demandez au fournisseur de confirmer le prix et la date par écrit. Un bon de commande ne vous protège que si les deux parties sont d'accord.",
        ],
      },
      {
        h2: "Suivre ce qui arrive",
        body: [
          "À la livraison, comptez avant de signer, puis tapez la quantité reçue dans Lignes. Dans l'exemple, 12 paquets de café sur 20 sont arrivés : la commande PO-002 affiche « Reçue en partie ».",
          "Une commande passe « En retard » quand la date est dépassée et que rien n'est arrivé. Triez par statut chaque lundi et appelez d'abord ces fournisseurs.",
          "Comparez la facture au bon, pas à votre mémoire. Trois choses doivent correspondre : la quantité commandée, la quantité reçue, le prix convenu.",
        ],
      },
      {
        h2: "Quand le tableur ne suffit plus",
        body: [
          "Le fichier convient quand une seule personne achète. Il devient risqué quand plusieurs commandent sans se voir, quand quelqu'un doit valider au-delà d'un montant, ou quand le stock doit monter dès la livraison.",
          "Regardez alors un outil où la commande, la livraison et le stock forment une seule fiche. Notre page sur les logiciels de stock sur mesure commence par les applications prêtes à l'emploi et leurs prix.",
          "Pour les machines et véhicules que vous possédez déjà, notre fichier de suivi de maintenance Excel montre lequel doit être révisé ensuite.",
          "Pour choisir entre plusieurs fournisseurs avant de commander, prenez notre tableau comparatif de fournisseurs.",
        ],
      },
    ],
    faq: [
      { q: "Que doit contenir un bon de commande ?", a: "Un numéro unique, la date, votre entreprise et le fournisseur, les articles avec quantités et prix convenus, la TVA, le total, l'adresse et la date de livraison, et le nom de la personne qui valide." },
      { q: "Quelle différence avec une facture ?", a: "Le bon de commande dit ce que vous voulez acheter. La facture, envoyée par le fournisseur, demande le paiement. Garder le même numéro sur les deux aide à voir les erreurs." },
      { q: "Puis-je ajouter mon logo ?", a: "Oui. Dans Excel, choisissez Insertion puis Images, et placez-le en haut de la feuille Bon à imprimer." },
      { q: "Fonctionne-t-il dans Google Sheets ?", a: "Oui. Importez le fichier dans Google Drive et ouvrez-le avec Google Sheets. Pour le PDF, passez par Fichier puis Télécharger." },
    ],
  },

  "quote-template": {
    navLabel: "Modèle de devis Excel",
    seoTitle: "Modèle de devis Excel gratuit avec relances clients · PRIONATION",
    metaDescription:
      "Modèle de devis Excel gratuit : devis à imprimer ou en PDF, TVA et total calculés, et la liste des clients à relancer. Pour artisans et indépendants.",
    badge: "Modèle · Devis",
    tldr: "Ce fichier gratuit crée vos devis et vous rappelle de les relancer. Écrivez les lignes une fois, choisissez le numéro, et la page à imprimer se remplit avec la TVA et le total. Après sept jours sans réponse, le devis passe « À relancer ». Une synthèse montre combien vous en gagnez.",
    h1: "Modèle de devis Excel gratuit, avec les relances à faire",
    intro: ["Écrire le devis, c'est la moitié du travail. L'autre moitié, c'est rappeler au bon moment. C'est là que beaucoup de petites entreprises perdent des chantiers qu'elles auraient pu avoir."],
    sections: [
      {
        h2: "Ce que contient le modèle de devis",
        body: [
          "Cinq feuilles reliées par le numéro du devis.",
        ],
        table: {
          head: ["Feuille", "Ce que vous saisissez", "Ce qui se calcule"],
          rows: [
            ["Devis à imprimer", "Le numéro du devis, vos conditions", "Client, lignes, TVA, total et date de fin de validité"],
            ["Devis", "Numéro, client, date, validité, TVA, réponse", "Totaux et statut"],
            ["Lignes", "Désignation, quantité, prix unitaire", "Le total de chaque ligne"],
            ["Clients", "Nom, adresse, e-mail", "Le montant proposé à chacun"],
            ["Synthèse", "Rien", "Nombre et montant par statut, part des devis acceptés"],
          ],
        },
      },
      {
        h2: "Faire un devis sur Excel",
        body: [
          "Tapez une fois les informations de votre entreprise, à droite de la page à imprimer. Ajoutez le client, prenez le numéro suivant et fixez la durée de validité : 30 jours est courant.",
          "Écrivez une ligne par tâche ou par produit. « Pose, demi-journée » est plus clair que « Main-d'œuvre », et un client qui comprend une ligne la discute rarement.",
          "Choisissez le numéro dans Devis à imprimer, ajoutez vos conditions de paiement et l'acompte, puis enregistrez en PDF. Envoyez le PDF, jamais le fichier Excel : personne ne pourra modifier un montant.",
        ],
      },
      {
        h2: "Relancer sans agacer",
        body: [
          "Le statut change tout seul : Envoyé, puis À relancer après sept jours, puis Expiré. Quand le client répond, choisissez Accepté ou Refusé.",
          "Téléphonez plutôt que d'écrire. Posez une question ouverte : « Que vous manque-t-il pour décider ? » Un prix trop haut, une date qui ne convient pas et un détail oublié demandent trois réponses différentes.",
          "Notez pourquoi vous perdez. Après vingt devis refusés, une raison revient, et ce n'est pas toujours le prix.",
        ],
      },
      {
        h2: "Les mentions à vérifier",
        body: [
          "Certaines mentions sont obligatoires sur un devis, et elles changent selon le métier : assurance décennale dans le bâtiment, par exemple. Un micro-entrepreneur en franchise de TVA tape 0 % et ajoute la mention correspondante. Vérifiez la liste à jour sur le site officiel entreprendre.service-public.fr avant votre premier envoi.",
        ],
      },
      {
        h2: "Quand les devis demandent un vrai outil",
        body: [
          "Un fichier suffit pour une personne et quelques devis par semaine. Il ne suffit plus quand plusieurs personnes chiffrent avec des prix différents, quand le client veut accepter en ligne, ou quand un devis accepté est ressaisi en chantier, en commande puis en facture.",
          "Comparez d'abord les logiciels de devis et les CRM existants. Si aucun ne suit vos règles de prix, notre page sur le CRM sur mesure explique ce que représente un développement.",
          "Si vous hésitez sur le prix lui-même, commencez par notre calcul du prix de vente sur Excel.",
        ],
      },
    ],
    faq: [
      { q: "Un devis signé engage-t-il ?", a: "En général oui : signé avec la mention « bon pour accord », il vaut contrat entre vous et le client. Écrivez la durée de validité, les conditions et ce qui n'est pas compris." },
      { q: "Ce modèle convient-il à un auto-entrepreneur ?", a: "Oui. Tapez 0 % de TVA si vous êtes en franchise, et ajoutez la mention légale dans la zone des conditions." },
      { q: "Comment numéroter les devis ?", a: "Avec une suite simple et sans doublon, par exemple D-2027-001. Le numéro relie toutes les feuilles : ne le changez plus après l'envoi." },
      { q: "Combien de lignes peut contenir un devis ?", a: "La page à imprimer en affiche 20. Au-delà, regroupez les petites fournitures sur une ligne, ou faites deux devis." },
    ],
  },

  "timesheet-template": {
    navLabel: "Suivi des heures Excel",
    seoTitle: "Suivi des heures Excel gratuit par salarié et projet · PRIONATION",
    metaDescription:
      "Tableau de suivi des heures de travail Excel gratuit : début, fin, pause, total par salarié, par mois et par projet, comparé aux heures prévues.",
    badge: "Modèle · Heures",
    tldr: "Ce fichier gratuit enregistre les heures travaillées et les additionne de trois façons : par personne, par mois et par projet. Tapez le début, la fin et la pause : le calcul est fait, même après minuit. Un projet passe en orange à 80 % des heures prévues. Il contient 2 500 lignes pour 40 personnes.",
    h1: "Suivi des heures de travail Excel gratuit : par salarié, mois et projet",
    intro: ["Des heures notées de mémoire le vendredi sont déjà fausses. Un bon relevé est assez court pour être rempli le jour même, et il vous apprend quelque chose en retour."],
    sections: [
      {
        h2: "Ce que contient le suivi des heures",
        body: [
          "Une feuille à remplir chaque jour, trois qui additionnent.",
        ],
        table: {
          head: ["Feuille", "Ce que vous saisissez", "Ce qui se calcule"],
          rows: [
            ["Heures", "Date, nom, projet, début, fin, pause", "Les heures de chaque ligne"],
            ["Projets", "Projet et heures prévues", "Heures passées, restantes et pourcentage"],
            ["Équipe", "Nom et coût d'une heure", "Total des heures et coût"],
            ["Mois", "L'année", "Les heures de chacun, mois par mois"],
          ],
        },
      },
      {
        h2: "Bien le remplir",
        body: [
          "Commencez par l'équipe et les projets. Les noms viennent ensuite d'une liste : « Rue du Pont » et « r. du Pont » ne deviennent pas deux chantiers.",
          "Écrivez une ligne par période. Quelqu'un qui change de projet après le déjeuner a deux lignes. Une intervention de 20 h à 2 h avec 30 minutes de pause compte pour 5,5 heures.",
          "Créez un projet « Bureau » pour les devis, la route et le rangement. Sans lui, les heures non facturées restent invisibles, et ce sont souvent elles qui expliquent un mois chargé sans bénéfice.",
        ],
      },
      {
        h2: "Ce que les totaux vous apprennent",
        body: [
          "Dans l'exemple, la boutique du Pont a consommé 16 heures sur 40. Si le travail est à moitié fait, tout va bien. S'il est au quart, parlez au client maintenant, pas à la fin.",
          "Dans Équipe, tapez le vrai coût d'une heure, charges comprises. Le fichier montre alors ce que les heures de chacun ont coûté depuis le début.",
          "Le premier de chaque mois, lisez la feuille Mois avec une question : qui a travaillé beaucoup plus que les autres, et pourquoi ?",
        ],
      },
      {
        h2: "Les limites d'un relevé sur Excel",
        body: [
          "Le fichier ne calcule ni les majorations d'heures supplémentaires, ni les jours fériés, ni les repos obligatoires, et une ligne ancienne peut être modifiée. Vérifiez avec votre comptable ce que vous devez conserver comme décompte du temps de travail.",
          "Quand l'équipe travaille sur plusieurs sites, oublie de le remplir ou doit pointer sur son téléphone, une application de pointage coûte quelques euros par personne. Si les heures doivent alimenter le planning, le chantier et la facture, regardez un système construit autour de ce trajet.",
          "S'il vous faut aussi les matériaux, la sous-traitance et la marge par projet, prenez notre fichier de suivi de chantier Excel.",
          "Pour transformer ces heures en coût annuel, prenez notre calculateur du coût du travail manuel.",
        ],
      },
    ],
    faq: [
      { q: "Comment calculer des heures de travail sur Excel ?", a: "Soustrayez le début de la fin, multipliez par 24 et retirez la pause. Après minuit, ajoutez d'abord un jour à l'heure de fin. Le modèle fait les deux." },
      { q: "Faut-il une feuille par salarié ?", a: "Mieux vaut une seule liste. Vous filtrez par nom, et les totaux mensuels se font sans rien copier." },
      { q: "Peut-on s'en servir pour la paie ?", a: "Comme base, oui : il donne les heures par personne et par mois. Les majorations et les congés restent à calculer par vous ou votre cabinet de paie." },
      { q: "Comment passer à une nouvelle année ?", a: "Enregistrez une copie, effacez les lignes de Heures et changez l'année dans la feuille Mois. L'équipe et les projets restent." },
    ],
  },

  "job-cost-tracker-template": {
    navLabel: "Suivi de chantier Excel",
    seoTitle: "Suivi de chantier Excel gratuit : coûts, marge, planning · PRIONATION",
    metaDescription:
      "Tableau de suivi de chantier Excel gratuit : coût prévu, dépensé, avancement, marge estimée et planning des tâches par semaine. Pour artisans et PME.",
    badge: "Modèle · Chantiers",
    tldr: "Ce fichier gratuit suit chaque chantier, du prix à la marge finale. Vous notez les dépenses et l'avancement ; il estime le coût final et vous prévient avant que le budget soit épuisé, pas après. Un planning dessine vos tâches semaine par semaine. Il contient 60 chantiers, 1 500 dépenses et 400 tâches.",
    h1: "Suivi de chantier Excel gratuit : budget, avancement, marge et planning",
    intro: ["Beaucoup d'entreprises découvrent si un chantier a gagné de l'argent quand la dernière facture est payée. Il est trop tard. Ce fichier pose la question pendant les travaux : à ce rythme, où va-t-on finir ?"],
    sections: [
      {
        h2: "Ce que contient le suivi de chantier",
        body: [
          "Quatre feuilles reliées par le code du chantier.",
        ],
        table: {
          head: ["Feuille", "Ce que vous saisissez", "Ce qui se calcule"],
          rows: [
            ["Chantiers", "Code, client, prix, coût prévu", "Dépensé, avancement, coût final estimé, marge, statut"],
            ["Dépenses", "Date, chantier, catégorie, fournisseur, montant", "Rien : c'est votre historique"],
            ["Tâches", "Tâche, qui, début, jours ouvrés, avancement", "Date de fin, jours faits, statut"],
            ["Planning", "Le premier lundi", "Une barre par tâche sur 20 semaines"],
          ],
        },
      },
      {
        h2: "Le chiffre qui alerte à temps",
        body: [
          "Prenez l'exemple. La devanture était prévue à 9 500 € et 6 400 € sont dépensés : tout semble aller. Mais le travail n'est fait qu'à 65 %. À ce rythme, elle coûtera 6 400 ÷ 0,65, soit environ 9 850 €. Le budget sera dépassé, et il reste du temps pour agir.",
          "Le statut affiche « Va dépasser » en orange bien avant « Budget dépassé » en rouge.",
          "C'est un voyant, pas une prévision au centime. Des matériaux achetés le premier jour noircissent les premières semaines.",
        ],
      },
      {
        h2: "Lancer votre premier chantier",
        body: [
          "Commencez par un chantier en cours. Tapez le prix hors taxe et ce que vous comptiez dépenser, main-d'œuvre comprise.",
          "Découpez-le en cinq à dix tâches. Pour chacune, tapez une date de début et un nombre de jours ouvrés. La date de fin saute les week-ends, mais pas les jours fériés : ajoutez un jour quand il y en a un.",
          "Chaque vendredi, entrez les factures de la semaine, les journées travaillées et l'avancement de chaque tâche. Un quart d'heure suffit si vous le faites toutes les semaines.",
        ],
      },
      {
        h2: "Quand Excel ne suffit plus",
        body: [
          "Une personne peut suivre quelques chantiers dans ce fichier. Cela se complique quand les équipes veulent le planning sur leur téléphone, quand les achats se font sur place, ou quand les mêmes heures sont saisies pour le planning, la paie et la facture.",
          "Essayez d'abord un logiciel de suivi de chantier existant. Si votre façon de travailler n'y entre pas, voyez ce que ferait un outil de planification conçu pour votre entreprise, et son prix.",
          "Si une tâche doit en attendre une autre, notre diagramme de Gantt Excel les relie et décale les dates pour vous.",
          "Si la marge baisse sur plusieurs chantiers de suite, notez ce qui va changer dans notre modèle de plan d'action Excel.",
        ],
      },
    ],
    faq: [
      { q: "Comment calculer la rentabilité d'un chantier ?", a: "Additionnez matériaux, main-d'œuvre, sous-traitance, location et divers, puis retirez ce total du prix hors taxe. Le résultat est la marge du chantier, avant vos frais généraux." },
      { q: "Dois-je compter mes propres heures ?", a: "Oui, au prix d'un salarié qui vous remplacerait. Sinon, un chantier peut sembler rentable seulement parce que vous avez travaillé gratuitement." },
      { q: "Le planning est-il un diagramme de Gantt ?", a: "Oui, dans une version simple : une ligne par tâche, une colonne par semaine. Les tâches ne sont pas liées entre elles : si l'une glisse, déplacez vous-même la suivante." },
      { q: "Peut-on l'utiliser hors du bâtiment ?", a: "Oui. Renommez les catégories de dépenses. Il convient à un événement, une installation, une réparation ou un projet informatique." },
    ],
  },

  "maintenance-log-template": {
    navLabel: "Suivi de maintenance Excel",
    seoTitle: "Suivi de maintenance Excel gratuit : machines, véhicules · PRIONATION",
    metaDescription:
      "Tableau de suivi de maintenance préventive Excel gratuit : prochain entretien par date ou par km, alertes de retard, historique et coût par machine.",
    badge: "Modèle · Maintenance",
    tldr: "Ce fichier gratuit vous dit quelle machine ou quel véhicule a besoin d'un entretien. Vous notez chaque intervention avec sa date et, s'il y en a un, le relevé du compteur. Il calcule la prochaine date, la distance restante et le coût de l'année. Il contient 150 équipements et 1 500 interventions.",
    h1: "Suivi de maintenance Excel gratuit pour machines et véhicules",
    intro: ["Une machine tombe rarement en panne au bon moment. Un simple journal n'évite pas toutes les pannes, mais il évite celles d'un entretien que tout le monde avait oublié."],
    sections: [
      {
        h2: "Ce que contient le suivi de maintenance",
        body: [
          "Deux feuilles : ce que vous possédez, et ce qui a été fait dessus.",
        ],
        table: {
          head: ["Feuille", "Ce que vous saisissez", "Ce qui se calcule"],
          rows: [
            ["Équipements", "Code, nom, lieu, entretien tous les tant de jours ou de km", "Dernier et prochain entretien, distance restante, statut, coût de l'année"],
            ["Journal", "Date, code, type, relevé, travail, coût", "Rien : c'est votre historique"],
          ],
        },
      },
      {
        h2: "Comment le prochain entretien est calculé",
        body: [
          "La prochaine date est celle du dernier entretien plus l'intervalle que vous avez tapé. Pour un véhicule ou une machine à compteur, le fichier utilise aussi les kilomètres ou les heures de marche. La première limite atteinte décide.",
          "Dans l'exemple, le fourgon a été entretenu le 9 mars à 48 200 km, avec un entretien tous les 15 000 km. Une réparation plus récente note 61 900 km. Il reste 1 300 km : le fourgon affiche « Bientôt », alors que sa date est encore loin.",
          "Orange : dans les 30 jours, ou moins de 10 % de la distance. Rouge : en retard.",
        ],
      },
      {
        h2: "Le mettre en place en un après-midi",
        body: [
          "Faites le tour avec un téléphone et photographiez chaque plaque. Donnez un code court à chaque équipement, comme V-01 ou M-02, et écrivez-le dessus au feutre.",
          "Reprenez les intervalles de la notice du fabricant. Si elle est perdue, elle se trouve souvent sur le site de la marque. Ajoutez les contrôles obligatoires comme des lignes à part, par exemple « V-01 contrôle technique », avec leur propre fréquence.",
          "Notez chaque passage, même une réparation de cinq minutes. Au bout d'un an, la colonne des coûts montre la machine qu'il faut arrêter de réparer.",
        ],
      },
      {
        h2: "Quand le tableur ne suffit plus",
        body: [
          "Un journal Excel dépend de quelqu'un qui l'ouvre. Il n'envoie pas de message le jour venu, et un technicien sur place ne peut pas facilement y ajouter une photo.",
          "Si vous entretenez le matériel de vos clients ou si vous avez plusieurs techniciens, regardez un logiciel de GMAO. Si pièces, stock et interventions doivent fonctionner ensemble, lisez notre page sur la gestion de stock sur mesure.",
          "Pour savoir ce qu'a coûté chaque machine et qui l'a, gardez notre inventaire de matériel Excel à côté de ce suivi.",
          "Pour confier une réparation à un technicien et obtenir une signature, prenez notre bon de travail Excel.",
        ],
      },
    ],
    faq: [
      { q: "Que noter dans un suivi de maintenance ?", a: "La date, la machine, le type d'intervention, le travail effectué, la personne, le coût et le relevé du compteur. Ajoutez les heures d'arrêt quand une panne bloque la production." },
      { q: "Convient-il à un parc de véhicules ?", a: "Oui, pour un petit parc. Faites une ligne par véhicule et notez le kilométrage à chaque plein ou réparation : le prochain entretien suit l'usage réel." },
      { q: "Qu'est-ce que la maintenance préventive ?", a: "Entretenir une machine à intervalles prévus, avant la panne. L'inverse, attendre la panne, coûte souvent plus cher parce que tout le reste s'arrête aussi." },
      { q: "Le fichier envoie-t-il des rappels ?", a: "Non, Excel ne le fait pas seul. Mettez un rappel hebdomadaire dans votre agenda pour l'ouvrir et trier par statut." },
    ],
  },

  "cash-flow-forecast-template": {
    navLabel: "Plan de trésorerie Excel",
    seoTitle: "Plan de trésorerie Excel gratuit sur 12 mois · PRIONATION",
    metaDescription:
      "Plan de trésorerie Excel gratuit sur 12 mois : délais de paiement des clients, solde le plus bas, mois d'alerte et test avec des ventes en baisse.",
    badge: "Modèle · Trésorerie",
    tldr: "Ce fichier gratuit montre l'argent qu'il vous restera à la fin de chacun des douze prochains mois. Il tient compte des clients qui paient en retard, signale le mois où l'argent manque, et refait le calcul avec des ventes plus basses. Vous pouvez agir avant l'appel de la banque.",
    h1: "Plan de trésorerie Excel gratuit : prévisionnel sur 12 mois",
    intro: ["Une entreprise rentable peut manquer d'argent. Cela arrive quand les clients paient à 60 jours et que les salaires partent à 30. Un plan de trésorerie montre le trou tant qu'on peut encore agir."],
    sections: [
      {
        h2: "Ce que contient le plan de trésorerie",
        body: [
          "Deux feuilles : vos hypothèses et les douze mois.",
        ],
        table: {
          head: ["Feuille", "Ce que vous saisissez", "Ce qui se calcule"],
          rows: [
            ["Réglages", "Premier mois, solde bancaire, vitesse de paiement, solde minimum accepté", "Solde le plus bas de l'année, son mois et l'argent à trouver"],
            ["Prévisionnel", "Ventes, autres entrées, dix types de dépenses", "Encaissements, totaux, solde et alertes"],
          ],
        },
      },
      {
        h2: "Construire votre prévisionnel de trésorerie",
        body: [
          "Partez du solde bancaire du premier du mois. Regardez ensuite les factures de l'an dernier : quelle part a été payée le mois même, un mois après, deux mois après ? Tapez ces pourcentages dans Réglages.",
          "Tapez les ventes au mois de la facture. Le fichier déplace l'argent au mois où il arrive.",
          "Tapez les dépenses au mois où l'argent part, TVA comprise. L'assurance annuelle va dans un seul mois, la TVA dans le mois où vous la payez. Le remboursement d'emprunt compte en entier, capital compris.",
        ],
      },
      {
        h2: "Lire le résultat",
        body: [
          "Dans l'exemple, l'année commence avec 9 000 € en banque et un minimum de 5 000 €. Le solde tient jusqu'en avril, puis tombe à 3 750 € en mai, quand un matériel est payé. Décaler cet achat de quelques mois, ou le financer, règle le problème.",
          "La dernière ligne refait l'année avec 20 % de ventes en moins et les mêmes dépenses. Dans l'exemple, elle passe sous zéro en mars. Aucune entreprise ne garderait toutes ses dépenses à l'identique, mais cette ligne dit combien de temps vous avez pour réagir.",
          "L'argent à trouver, dans Réglages, est le montant à évoquer avec votre banque. Le bon moment pour en parler, c'est avant d'en avoir besoin.",
        ],
      },
      {
        h2: "Le garder vivant",
        body: [
          "Une fois par mois, remplacez la prévision par les vrais chiffres et relisez les trois mois suivants. Dix minutes par mois valent mieux qu'un fichier parfait fait une seule fois.",
          "Si rassembler les chiffres prend plus de temps que les lire, le problème n'est plus le modèle. Factures, commandes et paiements sont à des endroits différents, et les relier fait gagner ce temps chaque mois.",
          "Vous pensez emprunter ? Notre tableau d'amortissement Excel donne la mensualité à reporter ici, et notre calcul du seuil de rentabilité sur Excel montre les ventes nécessaires pour la payer.",
          "Pour comparer le prévu et le réel, prenez notre modèle de budget d'entreprise Excel.",
        ],
      },
    ],
    faq: [
      { q: "Quelle différence entre bénéfice et trésorerie ?", a: "Le bénéfice compare ventes et dépenses, quelle que soit la date de paiement. La trésorerie suit l'argent qui entre et sort de la banque. On peut faire un bénéfice et ne pas pouvoir payer les salaires." },
      { q: "Sur combien de mois prévoir ?", a: "Douze mois pour la vue d'ensemble, trois mois dans le détail. Au-delà, les suppositions pèsent plus que les faits." },
      { q: "Faut-il saisir hors taxe ou toutes taxes comprises ?", a: "Toutes taxes comprises : vos clients vous paient TTC et vous payez vos fournisseurs TTC. Ajoutez ensuite la TVA à payer comme une dépense." },
      { q: "Puis-je le montrer à ma banque ?", a: "Oui, et cela aide. Joignez une page qui explique vos hypothèses : comment vous avez estimé les ventes et pourquoi les clients paient à ce rythme." },
    ],
  },

  // batch 3.35.0
  "invoice-template": {
    navLabel: "Modèle de facture",
    seoTitle: "Modèle de facture Excel gratuit avec suivi des paiements · PRIONATION",
    metaDescription:
      "Modèle de facture Excel gratuit : choisissez le numéro, enregistrez en PDF, et voyez quelles factures sont payées ou en retard. Mentions à prévoir incluses.",
    badge: "Modèle · Facturation",
    tldr: "Ce classeur gratuit crée vos factures et les garde en mémoire. Vous écrivez les lignes une fois, vous choisissez le numéro, et la page à imprimer se remplit avec la TVA, le total et le reste à payer. Le registre indique ce qui est payé, payé en partie ou en retard. Il contient 300 factures et 1 200 lignes.",
    h1: "Modèle de facture Excel gratuit, avec le suivi de qui a payé",
    intro: ["La plupart des modèles de facture tiennent sur une page que l'on écrase à chaque fois. Au bout de quelques mois, vous avez quarante fichiers et aucune idée de qui vous doit de l'argent. Ici, toutes les factures restent dans une seule liste."],
    sections: [
      {
        h2: "Que contient le modèle de facture ?",
        body: [
          "Quatre feuilles de travail, reliées par le numéro de facture.",
        ],
        table: {
          head: ["Feuille", "Ce que vous tapez", "Ce qui se calcule"],
          rows: [
            ["Facture à imprimer", "Le numéro, votre IBAN, vos mentions", "Client, 20 lignes au plus, TVA, total, reste à payer"],
            ["Factures", "Numéro, client, dates, taux de TVA, montant reçu", "Totaux et statut"],
            ["Lignes", "Désignation, quantité, prix unitaire", "Le total de chaque ligne"],
            ["Clients", "Nom, adresse, e-mail", "Ce que vous avez facturé à chacun"],
          ],
        },
      },
      {
        h2: "Comment faire une facture sur Excel ?",
        body: [
          "Tapez une fois les coordonnées de votre entreprise, à droite de la page à imprimer. Ajoutez le client, puis donnez à la facture le numéro suivant, sa date et son échéance.",
          "Écrivez une ligne par produit ou prestation. Dans Facture à imprimer, choisissez le numéro en B4 et enregistrez la page en PDF. Envoyez le PDF, jamais le fichier Excel.",
          "Les numéros se suivent sans trou. Une erreur sur une facture déjà envoyée ? Ne la modifiez pas : faites un avoir, avec une quantité négative.",
        ],
      },
      {
        h2: "Les mentions à ne pas oublier",
        body: [
          "Service Public liste les mentions obligatoires : numéro et date, identité et Siren du vendeur, identité du client, détail des produits ou services, prix hors taxe, TVA, total et date de paiement. Le modèle prévoit une place pour chacune.",
          "Pour un client professionnel, ajoutez le taux des pénalités de retard et l'indemnité forfaitaire de 40 € pour frais de recouvrement. Si vous ne facturez pas la TVA, écrivez « TVA non applicable, art. 293 B du code général des impôts » et mettez 0 % comme taux.",
          "Certains métiers ont leurs propres mentions, l'assurance décennale dans le bâtiment par exemple. Relisez la fiche officielle citée en bas de page avant votre première facture.",
        ],
      },
      {
        h2: "Facture Excel et facturation électronique",
        body: [
          "Entre entreprises françaises, une facture PDF envoyée par e-mail ne suffira plus. Depuis le 1er septembre 2026, vous devez pouvoir recevoir des factures électroniques. À partir du 1er septembre 2027, les petites entreprises devront aussi les émettre par une plateforme agréée.",
          "Ce modèle reste utile pour vos clients particuliers, pour l'étranger et pour préparer vos chiffres. Pour le reste, choisissez une plateforme cette année : notre guide sur la facturation électronique en 2027 explique qui est concerné et comment s'y prendre.",
          "Un logiciel de facturation suffit à la plupart des petites entreprises. Un outil sur mesure ne se justifie que si vos factures doivent sortir de vos propres commandes ou chantiers.",
        ],
      },
    ],
    faq: [
      { q: "Peut-on encore faire ses factures sur Excel ?", a: "Oui pour les particuliers et les clients étrangers. Entre entreprises établies en France, l'émission par une plateforme agréée devient obligatoire au 1er septembre 2027 pour les petites et moyennes entreprises." },
      { q: "Le numéro de facture est-il automatique ?", a: "Non, vous le tapez. Vous gardez ainsi la main sur la suite. Une série par année, comme F-2027-001, est simple à suivre." },
      { q: "Comment faire une facture sans TVA ?", a: "Mettez 0 % comme taux et ajoutez la mention de la franchise en base en bas de page. Demandez à votre comptable si vous avez un doute sur votre régime." },
      { q: "Le modèle marche-t-il dans Google Sheets ou LibreOffice ?", a: "Oui. Importez le fichier dans Google Drive, ou ouvrez-le avec LibreOffice Calc. L'export PDF existe dans les deux." },
    ],
  },

  "delivery-note-template": {
    navLabel: "Bon de livraison",
    seoTitle: "Modèle de bon de livraison Excel gratuit à imprimer · PRIONATION",
    metaDescription:
      "Modèle de bon de livraison Excel gratuit : à imprimer et faire signer, avec les quantités commandées et livrées, le reste à livrer et les bons non signés.",
    badge: "Modèle · Livraisons",
    tldr: "Ce classeur gratuit imprime vos bons de livraison et en garde la trace. Tapez la quantité commandée et la quantité chargée : le bon indique ce qui reste à livrer. Au retour du bon signé, tapez la date. Les bons jamais signés restent en orange. Il contient 300 livraisons et 1 200 lignes.",
    h1: "Modèle de bon de livraison Excel gratuit, avec le reste à livrer",
    intro: ["Un bon de livraison sert à une chose : prouver ce qui est arrivé, et quand. Il ne vaut que s'il est signé, et si quelqu'un le retrouve six semaines plus tard, quand le client conteste la facture."],
    sections: [
      {
        h2: "Que contient le modèle de bon de livraison ?",
        body: [
          "Quatre feuilles qui partagent le numéro de livraison.",
        ],
        table: {
          head: ["Feuille", "Ce que vous tapez", "Ce qui se calcule"],
          rows: [
            ["Bon à imprimer", "Le numéro de livraison", "Client, adresse, articles livrés et restants"],
            ["Livraisons", "Numéro, client, date, n° de commande, colis, date de signature", "Quantités et statut"],
            ["Lignes", "Article, quantité commandée, quantité livrée", "Ce qui reste à livrer"],
            ["Clients", "Nom, adresse, e-mail", "Articles livrés à chacun"],
          ],
        },
      },
      {
        h2: "Comment préparer un bon de livraison ?",
        body: [
          "Faites le bon pendant le chargement, pas à partir de la commande. Tapez la quantité commandée et celle que vous mettez vraiment dans le véhicule. S'il manque quelque chose, le bon le dit avant le client.",
          "Imprimez deux exemplaires. L'un reste chez le client, l'autre revient avec un nom, une date et une signature.",
          "N'indiquez pas les prix : la personne qui signe n'est souvent pas celle qui achète.",
        ],
      },
      {
        h2: "Que faire du bon signé ?",
        body: [
          "Tapez la date dans Signé le et photographiez le papier le jour même. Nommez la photo avec le numéro du bon : vous la retrouverez en quelques secondes.",
          "Dans l'exemple, le bon BL-002 porte sur deux étagères, une seule a été livrée. Il affiche Livré, reste à livrer, en rouge, jusqu'à l'envoi de la seconde.",
          "Si le client note un carton abîmé, recopiez sa remarque et répondez dans la journée. Des réserves précises, écrites à l'arrivée, valent mieux que « sous réserve de déballage ».",
        ],
      },
      {
        h2: "Quand le papier vous ralentit",
        body: [
          "Le papier convient pour quelques livraisons par jour. Il devient lourd avec plusieurs chauffeurs, quand le bureau attend le soir pour savoir ce qui est livré, ou quand une facture part en retard parce qu'il manque un bon.",
          "Des applications font signer sur téléphone et envoient la preuve aussitôt. Si la livraison doit aussi mettre à jour le stock et les commandes, lisez notre page sur la gestion de stock sur mesure : elle compare d'abord les outils existants.",
          "Pour un export, ou un transporteur qui demande poids et dimensions, ajoutez notre liste de colisage Excel.",
        ],
      },
    ],
    faq: [
      { q: "Quelle différence entre bon de livraison et facture ?", a: "Le bon liste ce qui est remis et se signe à l'arrivée. La facture demande le paiement. Le même numéro de commande sur les deux permet de les rapprocher." },
      { q: "Que doit contenir un bon de livraison ?", a: "Un numéro, la date, les deux adresses, le numéro de commande, chaque article avec sa quantité, le nombre de colis, et une place pour les réserves, le nom et la signature." },
      { q: "Un bon de livraison signé fait-il preuve ?", a: "C'est un élément solide pour montrer que la marchandise a été remise. Notez lisiblement le nom de la personne qui signe : une signature seule est difficile à attribuer." },
      { q: "Peut-on s'en servir comme bon de préparation ?", a: "Oui. Imprimez le bon avant le chargement, cochez les articles, puis corrigez les quantités dans le fichier avant d'imprimer la version finale." },
    ],
  },

  "expense-report-template": {
    navLabel: "Note de frais",
    seoTitle: "Note de frais Excel gratuite avec kilomètres et TVA · PRIONATION",
    metaDescription:
      "Modèle de note de frais Excel gratuit : justificatifs, TVA et kilomètres dans un fichier, totaux par catégorie et par personne, page prête à signer.",
    badge: "Modèle · Frais",
    tldr: "Ce classeur gratuit rassemble les frais de l'équipe et les transforme en note à signer. Un justificatif égale une ligne ; la TVA et le montant HT se calculent. Choisissez un nom et deux dates : la note additionne les catégories, les kilomètres et ce qui reste à rembourser. Il contient 1 000 justificatifs et 500 trajets.",
    h1: "Modèle de note de frais Excel gratuit : justificatifs, TVA, kilomètres",
    intro: ["Les notes de frais se passent mal pour des raisons banales : un ticket perdu, un trajet que personne n'a noté, un montant remboursé deux fois. Ce fichier a été construit autour de ces trois problèmes."],
    sections: [
      {
        h2: "Que contient le modèle de note de frais ?",
        body: [
          "Deux feuilles à remplir, une page à imprimer, une liste de réglages.",
        ],
        table: {
          head: ["Feuille", "Ce que vous tapez", "Ce qui se calcule"],
          rows: [
            ["Dépenses", "Date, nom, catégorie, motif, montant TTC, taux de TVA", "TVA et montant HT"],
            ["Kilomètres", "Date, nom, trajet, distance", "Le montant selon le barème de la personne"],
            ["Note à imprimer", "Un nom et deux dates", "Totaux par catégorie, kilomètres, reste à rembourser"],
            ["Listes", "Équipe, catégories, barème par km", "Rien : elle alimente les menus"],
          ],
        },
      },
      {
        h2: "Comment remplir une note de frais ?",
        body: [
          "Notez chaque dépense le jour même. Tapez le montant TTC et le taux de TVA imprimé sur le ticket : un repas et une fourniture n'ont pas toujours le même.",
          "Écrivez le numéro de la ligne sur le justificatif, puis photographiez-le. Une case orange signifie que le numéro manque.",
          "Pour votre voiture, notez le trajet et sa raison. « Visite client, du bureau à Villeurbanne et retour » répond à la question avant qu'on la pose.",
        ],
      },
      {
        h2: "Vérifier et rembourser",
        body: [
          "Dans Note à imprimer, choisissez la personne et le mois. Dans l'exemple, Alex a dépensé 255,20 € et roulé 84 km à 0,50 € : il faut rembourser 297,20 €.",
          "Le salarié signe, le responsable signe, et les tickets sont agrafés derrière. Après le virement, choisissez Oui dans la dernière colonne. La note retire alors ce montant, et personne n'est remboursé deux fois.",
          "Le barème de l'exemple est fictif. L'administration publie chaque année le barème kilométrique, qui dépend de la puissance du véhicule et de la distance : reprenez celui de l'année en cours.",
        ],
      },
      {
        h2: "Quand passer à autre chose qu'Excel ?",
        body: [
          "Le fichier convient à une petite équipe et à quelques notes par mois. Une application de notes de frais lit le ticket en photo, applique vos plafonds et transmet le total à la comptabilité. Elle vaut son prix dès que quelqu'un passe une demi-journée par mois à recopier.",
          "Cherchez d'abord un outil prêt à l'emploi : le problème est bien résolu. Le sur-mesure sert surtout à refacturer les frais à un client ou à les rattacher à un chantier.",
        ],
      },
    ],
    faq: [
      { q: "Quels frais peut-on se faire rembourser ?", a: "Les dépenses payées pour le travail, avec un justificatif : transport, hôtel, repas, fournitures. Les plafonds dépendent de votre entreprise et des règles sociales en vigueur." },
      { q: "Une photo du ticket suffit-elle ?", a: "Une copie numérique peut suffire si elle respecte certaines conditions. En cas de doute, gardez l'original et demandez à votre comptable." },
      { q: "Comment calculer la TVA d'un ticket ?", a: "Divisez le montant TTC par un plus le taux, puis retirez le résultat du TTC. À 10 %, 88 € donnent 80 € HT et 8 € de TVA. Le modèle le fait à chaque ligne." },
      { q: "La TVA est-elle toujours récupérable ?", a: "Non. Elle ne l'est pas sur certaines dépenses, comme l'hôtel d'un salarié ou beaucoup de billets de transport. Votre comptable vous dira quoi déduire." },
    ],
  },

  "leave-tracker-template": {
    navLabel: "Planning des congés",
    seoTitle: "Planning des congés 2027 Excel gratuit : soldes et demandes · PRIONATION",
    metaDescription:
      "Planning des congés 2027 sur Excel, gratuit : demandes, jours ouvrés sans les jours fériés, solde de chaque salarié et calendrier des absences de l'équipe.",
    badge: "Modèle · Équipe",
    tldr: "Ce classeur gratuit suit les congés de l'équipe en 2027 ou pour toute autre année. Une demande égale une ligne : le fichier compte les jours ouvrés, retire les jours fériés et indique combien de collègues sont déjà absents. Les soldes et un calendrier de quatre semaines suivent. Il gère 40 personnes et 800 demandes.",
    h1: "Planning des congés 2027 sur Excel : demandes, soldes et calendrier",
    intro: ["Le plus difficile n'est pas de compter les jours. C'est de répondre à « je peux prendre cette semaine ? » sans ouvrir trois agendas. Ce fichier met la réponse à côté de la demande."],
    sections: [
      {
        h2: "Que contient le planning des congés ?",
        body: [
          "Quatre feuilles. Vous travaillez surtout dans la première.",
        ],
        table: {
          head: ["Feuille", "Ce que vous tapez", "Ce qui se calcule"],
          rows: [
            ["Demandes", "Nom, type, premier et dernier jour, votre réponse", "Jours ouvrés, statut, autres absents"],
            ["Soldes", "L'année, les droits, le report", "Jours pris, en attente, restants, maladie"],
            ["Calendrier", "Un lundi", "Qui est absent sur quatre semaines"],
            ["Jours fériés", "Les jours fériés de l'année", "Rien : ils sont retirés du décompte"],
          ],
        },
      },
      {
        h2: "Préparer le fichier pour 2027",
        body: [
          "Tapez d'abord les jours fériés. Sans eux, une semaine avec un jour férié coûte un jour de trop à quelqu'un.",
          "Un salarié acquiert 2,5 jours ouvrables par mois, soit 30 jours ouvrables ou cinq semaines pour une année complète. Le fichier compte en jours ouvrés, du lundi au vendredi : cinq semaines y valent 25 jours. Service Public rappelle que ce calcul ne doit jamais donner moins au salarié.",
          "Le fichier raisonne par année civile, de janvier à décembre. Si votre entreprise compte du 1er juin au 31 mai, faites un fichier par période et saisissez les droits correspondants.",
        ],
      },
      {
        h2: "Répondre à une demande",
        body: [
          "Ajoutez la demande et regardez Autres absents avant de répondre. Dans l'exemple, Sam demande du 7 au 13 janvier ; Alex et Inès sont absents une partie de ces jours, donc la case affiche 2.",
          "Les demandes sans réponse restent en orange. Répondez vite : les billets de train n'attendent pas.",
          "Le calendrier ne montre que les congés acceptés. Imprimez-le le vendredi et affichez-le.",
        ],
      },
      {
        h2: "Ce que le fichier ne fait pas",
        body: [
          "Il compte des journées entières. Les demi-journées, le travail le samedi, les jours de fractionnement et l'acquisition mois par mois demandent d'adapter les formules. Votre convention collective peut aussi prévoir autre chose.",
          "Au-delà d'une quarantaine de personnes, ou avec plusieurs responsables, un logiciel de congés est plus simple : chacun demande depuis son téléphone. Si les congés doivent se croiser avec les plannings et les chantiers, voyez notre page sur le planning sur mesure.",
          "Pour noter qui est vraiment venu chaque jour, prenez notre feuille de présence Excel.",
        ],
      },
    ],
    faq: [
      { q: "Comment compter les jours de congés sur Excel ?", a: "Avec la fonction NB.JOURS.OUVRES : premier jour, dernier jour, et la liste des jours fériés. Elle ignore samedis et dimanches. Le modèle l'applique à chaque ligne." },
      { q: "Quelle différence entre jours ouvrés et jours ouvrables ?", a: "Les jours ouvrables vont en général du lundi au samedi, les jours ouvrés sont ceux où l'entreprise travaille, souvent du lundi au vendredi. Une semaine compte donc 6 jours ouvrables ou 5 jours ouvrés." },
      { q: "Peut-on réutiliser le fichier en 2028 ?", a: "Oui. Faites une copie, changez l'année dans Soldes, remplacez les jours fériés et videz les demandes. Le solde restant devient le report, si votre entreprise l'accepte." },
      { q: "Peut-on afficher le motif d'un arrêt maladie ?", a: "Non, c'est une information privée. Gardez le fichier complet pour la personne qui gère les congés, et ne partagez que le calendrier, qui montre un carré sans motif." },
    ],
  },

  "gantt-chart-template": {
    navLabel: "Diagramme de Gantt",
    seoTitle: "Diagramme de Gantt Excel gratuit avec tâches liées · PRIONATION",
    metaDescription:
      "Diagramme de Gantt Excel gratuit : tapez les tâches et leur durée, liez chacune à la précédente, et voyez le planning par jour, semaine ou mois. Sans macro.",
    badge: "Modèle · Projets",
    tldr: "Ce classeur gratuit dessine un diagramme de Gantt à partir d'une simple liste de tâches. Donnez à chacune une durée en jours ouvrés et la tâche à finir avant : les dates et les barres suivent. Changez une durée, et tout ce qui vient après se décale. Il contient 150 tâches.",
    h1: "Diagramme de Gantt Excel gratuit : les tâches liées se décalent seules",
    intro: ["Beaucoup de diagrammes de Gantt sur Excel sont coloriés à la main. Ils sont beaux le premier jour et faux la deuxième semaine. Ici, les barres sont des formules : le dessin change quand le plan change."],
    sections: [
      {
        h2: "Que contient le modèle ?",
        body: [
          "Deux feuilles : une pour écrire, une pour regarder.",
        ],
        table: {
          head: ["Feuille", "Ce que vous tapez", "Ce qui se calcule"],
          rows: [
            ["Tâches", "Tâche, personne, date de début ou tâche d'avant, jours ouvrés, avancement", "Dates de début et de fin, statut"],
            ["Diagramme de Gantt", "Le premier jour affiché et le pas", "Une barre par tâche sur 24 colonnes"],
          ],
        },
      },
      {
        h2: "Comment faire un diagramme de Gantt sur Excel ?",
        body: [
          "Listez les tâches dans l'ordre. Dix à trente, c'est bien. « Travaux » est trop vague pour être suivi ; « Poser le comptoir » se vérifie.",
          "Donnez une date seulement aux tâches qui ne peuvent pas commencer avant. Pour les autres, tapez le numéro de la tâche à finir : elles démarrent le jour ouvré suivant.",
          "Estimez en jours ouvrés, avec la personne qui fera le travail. Gardez quelques jours de marge avant la date finale, à un seul endroit, plutôt qu'un peu partout.",
        ],
      },
      {
        h2: "Lire le diagramme",
        body: [
          "Dans l'exemple, la commande du matériel prend huit jours ouvrés : les travaux ne peuvent pas commencer avant le 31 décembre, et l'essai démarre le 21 janvier. L'ouverture est fixée au 15 février, ce qui laisse plus de deux semaines de marge.",
          "Vert : fait. Orange : prévu. Dans la liste, une tâche passe en rouge quand sa date de fin est dépassée et qu'elle n'est pas terminée.",
          "Passez le pas de 7 à 1 pour voir le mois jour par jour, ou à 30 pour un plan sur deux ans.",
        ],
      },
      {
        h2: "Les limites, et la suite",
        body: [
          "Une tâche ne peut en attendre qu'une seule autre, placée plus haut dans la liste. Les week-ends sont sautés, pas les jours fériés. Si ces limites vous gênent, une application de gestion de projet fera mieux qu'un tableur plus compliqué.",
          "Pour suivre aussi les coûts, prenez notre fichier de suivi de chantier Excel. Si le planning doit arriver sur le téléphone des équipes, lisez notre page sur le planning sur mesure.",
          "Si vous menez plusieurs projets à la fois, notre suivi de projet sur Excel montre lequel est en danger.",
        ],
      },
    ],
    faq: [
      { q: "Qu'est-ce qu'un diagramme de Gantt ?", a: "Un tableau avec une ligne par tâche et le temps de gauche à droite. Les barres montrent quand chaque tâche commence et finit, et lesquelles se chevauchent." },
      { q: "Excel a-t-il un diagramme de Gantt intégré ?", a: "Non. On adapte en général un graphique en barres ou on colorie des cases. Ce modèle utilise des formules et des couleurs, sans macro." },
      { q: "Comment afficher un jalon ?", a: "Ajoutez une tâche d'un jour ouvré avec une date saisie, par exemple « Ouvrir ». Elle apparaît comme un seul carré." },
      { q: "Peut-on l'utiliser à plusieurs ?", a: "Oui, dans Google Sheets ou sur un espace partagé. Désignez une seule personne pour changer les durées ; les autres mettent à jour l'avancement." },
    ],
  },

  "asset-register-template": {
    navLabel: "Inventaire du matériel",
    seoTitle: "Inventaire de matériel Excel gratuit : qui a quoi · PRIONATION",
    metaDescription:
      "Inventaire de matériel Excel gratuit : qui a quoi, prix d'achat, valeur estimée aujourd'hui, garanties bientôt finies et objets non vus depuis un an.",
    badge: "Modèle · Matériel",
    tldr: "Ce classeur gratuit liste tout ce que possède l'entreprise : ordinateurs, véhicules, machines, mobilier, outillage. Il montre qui a chaque objet, son prix, une estimation de sa valeur, et prévient quand une garantie finit dans moins de 60 jours. Il contient 500 objets en 20 catégories.",
    h1: "Inventaire de matériel Excel gratuit : qui a quoi, et ce que ça vaut",
    intro: ["Demandez qui a la bonne perceuse, et trois personnes se montrent du doigt. Un inventaire répond à cette question. Il sert aussi pour l'assurance, en cas de vol, et le jour où un salarié s'en va."],
    sections: [
      {
        h2: "Que contient l'inventaire ?",
        body: [
          "Une longue liste et une page de totaux.",
        ],
        table: {
          head: ["Feuille", "Ce que vous tapez", "Ce qui se calcule"],
          rows: [
            ["Matériel", "Code, objet, catégorie, qui ou où, date, prix, années d'usage, garantie, vu le, état", "Perte par an, valeur du jour, alertes"],
            ["Par catégorie", "Vos catégories", "Nombre, prix d'achat et valeur du jour"],
          ],
        },
      },
      {
        h2: "Comment faire l'inventaire du matériel ?",
        body: [
          "Faites le tour des locaux avec un téléphone, pièce par pièce. Photographiez la plaque ou le numéro de série, donnez un code à l'objet et collez une étiquette.",
          "Fixez un prix minimum pour garder une liste utile. Ajoutez tout de même ce qui se vole facilement ou contient des données, comme les téléphones.",
          "Écrivez un nom pour ce qui bouge, un lieu pour ce qui reste. Quand quelqu'un part, filtrez sur son nom : vous avez la liste de ce qu'il faut récupérer.",
        ],
      },
      {
        h2: "Que veut dire la valeur du jour ?",
        body: [
          "Le fichier répartit le prix sur les années d'usage prévues. Dans l'exemple, un fourgon acheté 18 000 € pour cinq ans perd 3 600 € par an. Au bout de cinq ans il vaut zéro dans le fichier, même s'il roule encore.",
          "C'est utile pour prévoir : additionnez ce qui arrive à zéro l'an prochain, et vous avez une première idée du budget de remplacement.",
          "Ce n'est pas l'amortissement officiel. Les durées et les méthodes fiscales ont leurs règles, que votre comptable applique.",
        ],
      },
      {
        h2: "Quand une liste ne suffit plus",
        body: [
          "L'inventaire dépend des gens qui signalent les mouvements. Avec des outils partagés entre équipes, ou des centaines d'objets, scanner un code avec un téléphone marche mieux. Des applications toutes prêtes le font bien.",
          "Si vous entretenez aussi ces machines, ajoutez notre fichier de suivi de maintenance Excel. Si matériel, stock et chantiers doivent être liés, voyez notre page sur la gestion de stock sur mesure.",
          "Si plusieurs personnes partagent le même véhicule ou la même machine, notre planning de réservation Excel montre les doubles réservations en rouge.",
        ],
      },
    ],
    faq: [
      { q: "Quelle différence entre matériel et stock ?", a: "Le matériel reste et sert, comme un fourgon ou un ordinateur. Le stock est acheté pour être vendu ou consommé. Pour lui, utilisez notre modèle de gestion de stock." },
      { q: "Combien de fois par an faut-il vérifier ?", a: "Une fois au moins, et deux pour l'outillage et l'informatique. Un objet non vu depuis un an passe en rouge." },
      { q: "Que faire d'un objet vendu ?", a: "Choisissez Vendu ou jeté au lieu de supprimer la ligne. Les totaux baissent, et vous gardez une trace pour le comptable." },
      { q: "Peut-on imprimer des étiquettes ?", a: "Pas depuis ce fichier. Copiez la colonne des codes dans un modèle d'étiquettes Word, ou écrivez-les au marqueur : l'essentiel est qu'elles tiennent." },
    ],
  },

  "sales-tracker-template": {
    navLabel: "Tableau de bord commercial",
    seoTitle: "Tableau de bord commercial Excel gratuit : suivi des ventes · PRIONATION",
    metaDescription:
      "Tableau de bord commercial Excel gratuit : affaires en cours, prochaine action, ventes gagnées comparées à l'objectif du mois et résultats par commercial.",
    badge: "Modèle · Ventes",
    tldr: "Ce classeur gratuit suit chaque vente possible, du premier contact à la signature. Vous tapez le montant, l'étape et la date de la prochaine action ; le tableau de bord montre ce qui est ouvert, ce qui est gagné chaque mois face à l'objectif, et les résultats de chacun. Il contient 800 affaires et 20 commerciaux.",
    h1: "Tableau de bord commercial Excel gratuit : vos ventes en cours",
    intro: ["Une vente se perd rarement en rendez-vous. Elle se perd dans le silence qui suit. La colonne la plus importante de ce fichier n'est donc pas le montant, mais la date de la prochaine action."],
    sections: [
      {
        h2: "Que contient le tableau de bord ?",
        body: [
          "Une feuille à remplir, une à lire, une à régler.",
        ],
        table: {
          head: ["Feuille", "Ce que vous tapez", "Ce qui se calcule"],
          rows: [
            ["Affaires", "Client, commercial, montant, étape, dates, prochaine action", "Chance, montant pondéré, alerte"],
            ["Tableau de bord", "L'année", "Affaires par étape, ventes par mois, résultats par commercial"],
            ["Réglages", "Étapes et leur chance, équipe, objectif du mois", "Rien : elle alimente le reste"],
          ],
        },
      },
      {
        h2: "Comment suivre ses ventes sur Excel ?",
        body: [
          "Ajoutez une ligne dès qu'une discussion devient une vente possible, avec un montant approximatif. Ne changez l'étape que si quelque chose s'est passé : « Devis envoyé » veut dire que le client l'a reçu.",
          "Terminez chaque appel en fixant le suivant, et tapez la date. Rouge : aujourd'hui ou en retard. Orange : rien n'est prévu, et c'est pire.",
          "Quand une affaire se termine, tapez la vraie date et choisissez Gagné ou Perdu. Des affaires mortes gardées dans la liste cachent les vivantes.",
        ],
      },
      {
        h2: "Lire les chiffres",
        body: [
          "Dans l'exemple, trois affaires sont ouvertes pour 12 100 €. Pondérées par leur chance, elles valent 5 850 €. C'est ce second chiffre qui sert à prévoir, car tout ne se signera pas.",
          "Les chances des Réglages ne sont qu'un point de départ. Au bout de six mois, comptez vos devis gagnés et mettez vos propres chiffres.",
          "Novembre a atteint 140 % de l'objectif, les autres mois rien. Avec quelques grosses ventes par an, regardez le trimestre plutôt que le mois.",
        ],
      },
      {
        h2: "Du tableau au CRM",
        body: [
          "Un fichier convient quand une ou deux personnes vendent. Il montre ses limites quand deux commerciaux appellent le même client, ou quand les e-mails et les notes sont ailleurs.",
          "Essayez ensuite un CRM prêt à l'emploi : plusieurs ont une formule gratuite pour les petites équipes. Si votre façon de vendre n'entre dans aucun, notre page sur le CRM sur mesure explique les choix et leur coût.",
          "Pour suivre les ventes à côté de vos autres chiffres, comme les impayés et les retards, prenez notre tableau de bord KPI Excel.",
        ],
      },
    ],
    faq: [
      { q: "Quels indicateurs suivre ?", a: "Quatre suffisent pour commencer : le montant ouvert, le montant pondéré, les ventes gagnées face à l'objectif, et le taux de réussite. Le fichier les calcule." },
      { q: "Qu'est-ce qu'un montant pondéré ?", a: "Le montant multiplié par la chance de gagner. Une affaire de 6 000 € à 70 % compte pour 4 200 €. C'est utile pour toute une liste, pas pour une affaire seule." },
      { q: "Peut-on changer les étapes ?", a: "Oui, dans Réglages. Renommez les quatre premières. Gardez Gagné et Perdu sur les deux dernières lignes, car le tableau de bord les cherche là." },
      { q: "Quelle différence avec votre fichier client ?", a: "Le fichier client suit des personnes et des entreprises. Celui-ci suit des montants et des résultats. Commencez par le premier si votre besoin est surtout de garder le contact." },
    ],
  },

  "loan-amortization-template": {
    navLabel: "Tableau d'amortissement",
    seoTitle: "Tableau d'amortissement Excel gratuit pour un prêt · PRIONATION",
    metaDescription:
      "Tableau d'amortissement de prêt Excel gratuit : mensualité, intérêts et capital sur 360 mois au plus, et l'économie d'un remboursement anticipé mensuel.",
    badge: "Modèle · Finance",
    tldr: "Ce classeur gratuit calcule la mensualité d'un prêt et montre, ligne par ligne, la part des intérêts et celle du capital. Ajoutez un remboursement anticipé mensuel pour voir les intérêts économisés et la nouvelle date de fin. Il va jusqu'à 360 mensualités à taux fixe.",
    h1: "Tableau d'amortissement Excel gratuit, avec remboursement anticipé",
    intro: ["Avant de signer pour un fourgon ou une machine, deux questions comptent : combien cela coûtera vraiment, et que se passe-t-il si je peux payer un peu plus ? Ce fichier répond aux deux."],
    sections: [
      {
        h2: "Que contient le tableau d'amortissement ?",
        body: [
          "Deux feuilles. Vous n'écrivez que dans la première.",
        ],
        table: {
          head: ["Feuille", "Ce que vous tapez", "Ce qui se calcule"],
          rows: [
            ["Emprunt", "Montant, taux annuel, nombre de mensualités, première date, supplément par mois", "Mensualité, intérêts, économie, date de fin"],
            ["Échéancier", "Rien", "Mensualité, intérêts, capital remboursé et restant dû, mois par mois"],
          ],
        },
      },
      {
        h2: "Comment lire un tableau d'amortissement ?",
        body: [
          "Dans l'exemple, 30 000 € sont empruntés sur 60 mois à 4,2 %. La mensualité est de 555,21 €. Le premier mois, 105 € sont des intérêts et le reste rembourse le prêt.",
          "La part des intérêts baisse chaque mois, car elle se calcule sur ce que vous devez encore. C'est pourquoi rembourser tôt fait gagner davantage.",
          "La dernière mensualité est un peu différente : elle solde les arrondis de toutes les autres.",
        ],
      },
      {
        h2: "L'effet d'un remboursement anticipé",
        body: [
          "Payer 100 € de plus par mois ramène les intérêts de 3 312,60 € à 2 753,27 € et termine le prêt dix mois plus tôt.",
          "Avant de le faire, demandez deux choses à la banque : y a-t-il des frais de remboursement anticipé, et le supplément réduit-il la durée ou la mensualité ? Le fichier suppose qu'il réduit la durée.",
          "Gardez d'abord une réserve. Rembourser vite un prêt bon marché n'aide pas si vous devez ensuite payer un découvert.",
        ],
      },
      {
        h2: "Ce que le fichier ne compte pas",
        body: [
          "Les frais de dossier, l'assurance et la garantie ne sont pas inclus. Pour comparer deux offres, demandez le TAEG, qui réunit ces coûts dans un seul taux.",
          "Il traite les prêts à taux fixe et à mensualités constantes, sans différé. Avec un taux variable, faites une copie à chaque changement, en partant du capital dû ce jour-là.",
          "Pour savoir si l'entreprise peut supporter la mensualité, reportez-la dans notre plan de trésorerie Excel.",
        ],
      },
    ],
    faq: [
      { q: "Comment calculer une mensualité sur Excel ?", a: "Avec la fonction VPM : taux divisé par douze, nombre de mois, montant. Le modèle écrit le même calcul en clair et ajoute l'échéancier." },
      { q: "Est-ce la même chose que l'amortissement comptable ?", a: "Non. Ce tableau suit le remboursement d'un prêt. L'amortissement comptable répartit le prix d'un bien sur sa durée d'usage. Pour une estimation de ce type, voyez notre inventaire de matériel." },
      { q: "La mensualité entière est-elle une charge ?", a: "Non, seuls les intérêts le sont. Le capital remboursé réduit votre dette. Votre compte en banque, lui, baisse de toute la mensualité." },
      { q: "Pourquoi ma banque affiche-t-elle un chiffre un peu différent ?", a: "Elle peut compter les jours exacts, arrondir autrement ou inclure l'assurance. Quelques centimes sont normaux ; au-delà, demandez ce qui a été ajouté." },
    ],
  },

  "break-even-template": {
    navLabel: "Seuil de rentabilité",
    seoTitle: "Seuil de rentabilité Excel gratuit : calcul par jour · PRIONATION",
    metaDescription:
      "Calcul du seuil de rentabilité sur Excel, gratuit : ventes nécessaires par mois et par jour, marge par produit, et test d'une baisse de prix ou d'un loyer.",
    badge: "Modèle · Finance",
    tldr: "Ce classeur gratuit indique combien vous devez vendre pour couvrir vos charges, par mois et par jour d'ouverture. Tapez vos charges fixes, et pour chaque produit son prix et son coût. Une seconde colonne teste une baisse de prix ou une hausse de loyer avant de décider. Il contient 100 produits et 40 charges.",
    h1: "Seuil de rentabilité sur Excel : combien faut-il vendre par jour ?",
    intro: ["« On a bien travaillé et il ne reste rien » s'explique souvent en une page. Le seuil de rentabilité est le montant de ventes où vous ne gagnez ni ne perdez d'argent."],
    sections: [
      {
        h2: "Que contient le modèle ?",
        body: [
          "Deux feuilles de données, une page de réponses.",
        ],
        table: {
          head: ["Feuille", "Ce que vous tapez", "Ce qui se calcule"],
          rows: [
            ["Résultat", "Jours d'ouverture et changements à tester", "Seuil par mois et par jour, bénéfice, marge de sécurité"],
            ["Produits", "Prix, coût d'une vente, ventes par mois", "Marge par produit et au total"],
            ["Charges fixes", "Loyer, salaires, assurances, logiciels…", "Le total du mois"],
          ],
        },
      },
      {
        h2: "Comment calculer son seuil de rentabilité ?",
        body: [
          "Listez d'abord ce que vous payez même porte fermée. Divisez les factures annuelles par douze. Comptez un salaire normal pour vous : une entreprise qui tient parce que vous travaillez gratuitement n'a pas atteint son seuil.",
          "Tapez ensuite ce que coûte une vente : marchandise, pièces, emballage, commission de carte, livraison. Pas le loyer ni les salaires, déjà comptés.",
          "Le fichier divise les charges fixes par le taux de marge. Dans l'exemple, 7 800 € de charges et 71 % de marge donnent environ 10 965 € par mois, soit 498 € par jour sur 22 jours d'ouverture.",
        ],
      },
      {
        h2: "Tester une décision avant de la prendre",
        body: [
          "La troisième colonne répond à « et si ? ». Dans l'exemple, les prix baissent de 5 %, les achats montent de 5 % et les charges de 10 %. Le bénéfice passe de 2 180 € à 496 € par mois environ, sans rien de spectaculaire.",
          "Testez un changement à la fois pour voir lequel pèse le plus. C'est souvent le prix, car une remise sort directement de la marge.",
          "Affichez le chiffre du jour. « Il nous faut 498 € aujourd'hui » est plus parlant qu'un budget annuel.",
        ],
      },
      {
        h2: "Les précautions à prendre",
        body: [
          "Le calcul suppose que la répartition des ventes reste la même. Si vous vendez davantage de produits à faible marge, il en faudra plus. Mettez les quantités à jour chaque trimestre.",
          "Il ne dit pas quand l'argent arrive. Une entreprise au-dessus du seuil peut manquer de trésorerie : utilisez-le avec notre plan de trésorerie Excel.",
          "Si réunir les chiffres prend une journée par mois parce que ventes, achats et salaires sont dans des outils différents, relier ces outils mérite réflexion.",
          "Si un produit semble rapporter trop peu, vérifiez-le avec notre calculateur de prix de vente.",
        ],
      },
    ],
    faq: [
      { q: "Quelle est la formule du seuil de rentabilité ?", a: "Charges fixes divisées par le taux de marge sur coûts variables. Avec 7 800 € de charges et 71 % de marge, il faut environ 10 965 € de ventes." },
      { q: "Qu'est-ce que le point mort ?", a: "La date à laquelle le seuil de rentabilité de l'année est atteint. Divisez le seuil annuel par vos ventes annuelles et multipliez par le nombre de jours d'activité." },
      { q: "Faut-il compter HT ou TTC ?", a: "HT si vous récupérez la TVA, pour les prix comme pour les coûts. En franchise de TVA, tapez ce que vous payez vraiment." },
      { q: "Le remboursement d'un prêt est-il une charge fixe ?", a: "Seuls les intérêts le sont. Le capital remboursé concerne la trésorerie : mettez-le dans votre plan de trésorerie." },
    ],
  },
};

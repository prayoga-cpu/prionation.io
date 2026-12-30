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
};

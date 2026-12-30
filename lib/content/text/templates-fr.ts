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
};

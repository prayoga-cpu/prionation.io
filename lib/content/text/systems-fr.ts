import type { SectionContent } from "./types";

// See systems-en.ts for the rules on prices and proof.
export const systemsFr: SectionContent = {
  "custom-crm": {
    navLabel: "CRM sur mesure",
    seoTitle: "CRM sur mesure pour PME : prix en 2027, acheter ou développer · PRIONATION",
    metaDescription:
      "Le prix d'un CRM sur mesure en 2027, les tarifs de Salesforce et HubSpot, un calculateur sur trois ans, et les cas où il ne faut surtout pas en développer un.",
    badge: "Système · Clients et ventes",
    tldr: "Achetez un CRM si vos ventes suivent le chemin habituel : contact, appel, devis, signature. Faites-en développer un quand la fiche client doit piloter le travail qui vient après la vente, et que votre équipe tient un tableur à côté du CRM pour y arriver. Les deux agences dont nous avons lu les tarifs affichent une première version à partir de 12 000 à 15 000 $, plus 15 à 20 % de ce montant par an pour la maintenance.",
    h1: "CRM sur mesure pour une PME : combien ça coûte et quand le développer",
    intro: [
      "La plupart des entreprises qui demandent un CRM sur mesure en paient déjà un. L'équipe a cessé de l'utiliser, car il ne suit pas la vraie vie d'un dossier, et l'information est repartie dans un tableur et dans WhatsApp.",
      "Cette page vous aide à décider avec des chiffres : ce que coûtent les CRM du marché, ce que coûte un CRM sur mesure, et les cas où en développer un est une erreur.",
    ],
    sections: [
      {
        h2: "Ce qu'un CRM sur mesure fait de plus",
        body: [
          "Un CRM du marché gère bien les contacts, les affaires, les relances et les e-mails. Si c'est tout votre besoin, achetez-en un.",
          "Un CRM sur mesure se rentabilise quand la fiche client doit piloter votre propre travail : le prix suit vos règles, le devis signé devient une intervention avec une date et une personne, le stock est réservé, le client voit l'avancement, et la facture part vers votre outil de comptabilité. Personne ne saisit deux fois le même client.",
          "La capture ci-dessus montre la liste des clients d'Epidom, notre propre produit. Le client est enregistré à la caisse, donc les dépenses, le nombre de commandes et la dernière visite se remplissent tout seuls. C'est la différence à chercher : la fiche se remplit par le travail.",
        ],
      },
      {
        h2: "Le prix d'un CRM sur mesure en 2027",
        body: [
          "Voici des prix publiés par d'autres entreprises, lus le 30 décembre 2026. Ce ne sont pas les nôtres. Nous donnons un prix fixe après une démo fonctionnelle, car le prix dépend de vos données et des outils à connecter.",
          "La maintenance est la ligne que beaucoup de devis oublient. Les deux agences la situent entre 15 et 20 % du prix de départ, chaque année. Demandez-la par écrit, avec l'hébergement, avant de comparer. Côté indépendants, Codeur relève un tarif journalier moyen de 165 € pour ses développeurs CRM en décembre 2026 : c'est un tarif, pas un prix de projet.",
        ],
        table: {
          head: ["Option", "Prix publié", "À ajouter"],
          rows: [
            ["CRM sur mesure, première version (SolGuruz)", "12 000 à 20 000 $, jusqu'à 10 utilisateurs environ", "15 à 20 % par an de maintenance, et l'hébergement de 500 à 2 000 $ par mois"],
            ["CRM sur mesure, version simple (Galaxy Weblinks)", "15 000 à 40 000 $", "15 à 20 % par an de maintenance"],
            ["Salesforce Starter Suite", "25 $ par utilisateur et par mois", "Le paramétrage et le temps d'adaptation"],
            ["Salesforce Pro Suite", "100 $ par utilisateur et par mois, facturé à l'année", "Le paramétrage et le temps d'adaptation"],
            ["HubSpot Sales Hub Professional", "90 à 100 $ par utilisateur et par mois", "1 500 $ de mise en route, une fois"],
          ],
        },
      },
      {
        h2: "Quand il ne faut pas développer de CRM",
        body: [
          "N'en développez pas si moins de dix personnes l'utiliseraient, si votre façon de vendre change encore tous les mois, ou si personne n'a vraiment essayé un CRM du marché. Un abonnement coûte moins cher et démarre cette semaine.",
          "N'en développez pas pour obtenir ce que tout le monde vend déjà : campagnes d'e-mails, enregistrement des appels, notation des contacts. Vous paieriez pour les copier, en moins bien.",
          "N'en développez pas pour régler un problème de discipline. Si l'équipe ne note pas ses appels aujourd'hui, un nouveau logiciel n'y changera rien. Commencez par notre fichier client Excel gratuit et voyez si l'habitude tient un mois.",
        ],
      },
      {
        h2: "Cinq signes que votre CRM ne suffit plus",
        body: [
          "Un tableur vit à côté du CRM, et c'est au tableur que l'on fait confiance.",
          "Après la vente, quelqu'un ressaisit le client dans un autre outil pour planifier ou facturer.",
          "Vous payez des licences pour des personnes qui n'ont besoin que d'un écran.",
          "Vos règles de prix n'entrent pas dans l'outil de devis, donc chaque devis est vérifié à la main.",
          "Une question simple comme « quels clients attendent quelque chose de nous aujourd'hui ? » demande plus d'une minute.",
          "Deux ou trois de ces signes suffisent pour comparer sérieusement sur mesure, no-code ou standard.",
        ],
      },
      {
        h2: "Un système client que nous avons construit",
        body: [
          "The Lead Agent travaille avec des agents immobiliers en Australie. La recherche de contacts et la prise de rendez-vous se faisaient à la main, et chaque nouvel agent ajoutait des agendas et des relances à coordonner. Nous avons construit une plateforme web qui appartient à l'entreprise, où chaque contact a une seule fiche partagée, du premier échange au rendez-vous fixé.",
          "La leçon vaut pour toute équipe commerciale : mettez-vous d'accord sur ce que veulent dire « qualifié » et « rendez-vous pris » avant d'automatiser. Si trois personnes donnent trois réponses, le logiciel ne fera que répandre la confusion plus vite.",
        ],
      },
      {
        h2: "Démarrer sans risquer tout le budget",
        body: [
          "Décrivez un seul parcours, de la demande à la facture payée : qui fait chaque étape, et où il la note. Notre générateur gratuit de cahier des charges vous donne cette page en fichier Word.",
          "Ensuite, testez. En deux semaines de Blueprint Sprint (300 €), nous étudions vos données et vos outils et nous construisons une démo fonctionnelle de ce parcours. Vous la manipulez avec votre équipe avant de décider de la suite, et les 300 € sont déduits du projet.",
        ],
      },
    ],
    faq: [
      {
        q: "Combien coûte un CRM sur mesure pour une PME ?",
        a: "Deux agences qui publient leurs tarifs affichent une première version à partir de 12 000 $ (SolGuruz) et 15 000 $ (Galaxy Weblinks), chiffres lus le 30 décembre 2026. Ajoutez 15 à 20 % du prix par an pour la maintenance, plus l'hébergement. Le nombre d'outils à connecter et l'état de vos données font le plus varier le prix.",
      },
      {
        q: "Un CRM sur mesure coûte-t-il moins cher que Salesforce ou HubSpot ?",
        a: "Rarement pour une petite équipe. Dix licences à 100 $ par mois coûtent 36 000 $ sur trois ans, un montant proche d'une première version sur mesure avec sa maintenance, hors hébergement. Le sur mesure devient intéressant quand beaucoup de personnes l'utilisent chacune un peu, ou quand le CRM remplace d'autres outils et des heures de ressaisie. Le calculateur de cette page fait le calcul avec vos chiffres.",
      },
      {
        q: "Combien de temps faut-il pour le développer ?",
        a: "SolGuruz annonce 4 à 8 semaines pour une première version, Galaxy Weblinks 2 à 4 mois. Nous commençons par un sprint de deux semaines qui se termine par une démo fonctionnelle, puis nous donnons un prix fixe et une date pour la première version.",
      },
      {
        q: "Peut-on reprendre nos contacts d'un ancien CRM ou d'Excel ?",
        a: "Oui. Attendez-vous à des doublons et à des colonnes qui ont changé de sens au fil des années. Le nettoyage fait partie du travail et doit figurer dans le devis.",
      },
      {
        q: "À qui appartient le CRM une fois terminé ?",
        a: "À vous. Le code, les comptes et les données sont à votre nom : vous pouvez changer de prestataire sans perdre l'historique de vos clients.",
      },
      {
        q: "Peut-il se connecter à notre logiciel de comptabilité ?",
        a: "En général oui, si ce logiciel propose une connexion. Gardez-le : le CRM doit lui envoyer les données de facture, pas le remplacer. À partir de septembre 2027, les PME françaises devront aussi passer par une plateforme agréée pour émettre leurs factures : prévoyez cette connexion dès maintenant.",
      },
    ],
  },

  "custom-inventory-system": {
    navLabel: "Gestion de stock sur mesure",
    seoTitle: "Logiciel de gestion de stock sur mesure : prix et choix · PRIONATION",
    metaDescription:
      "Les tarifs de Zoho Inventory et inFlow, le prix d'un logiciel de gestion de stock sur mesure, et comment savoir lequel vous convient.",
    badge: "Système · Stock et entrepôt",
    tldr: "Suivez votre stock dans Excel tant qu'une seule personne le met à jour, achetez une application quand plusieurs personnes déplacent les articles, et ne faites développer un système que si votre stock suit des règles que ces applications ne connaissent pas : recettes, lots, plusieurs sites, ou articles promis à un chantier. Une agence affiche 90 000 $ et plus pour un système sur mesure : testez donc un seul flux avant de vous engager.",
    h1: "Logiciel de gestion de stock : outil du marché ou sur mesure ?",
    intro: [
      "Un stock se dérègle sans bruit. Deux personnes vendent le dernier article, une livraison est reçue mais pas saisie, et le compte est corrigé à la main le vendredi.",
      "Vous trouverez ici un modèle Excel gratuit pour un petit stock, les prix des principales applications, et un test honnête pour savoir si vous avez besoin de votre propre système.",
    ],
    sections: [
      {
        h2: "Le modèle Excel gratuit, et ce qu'il sait faire",
        body: [
          "Le fichier contient trois feuilles. Dans Articles, vous listez ce que vous stockez et le seuil de réapprovisionnement. Dans Mouvements, vous écrivez une ligne pour chaque entrée, sortie, perte ou correction. Le niveau de stock se calcule tout seul, et les articles sous le seuil sont signalés.",
          "La règle qui le fait marcher : n'écrivez jamais par-dessus un niveau de stock. Ajoutez un mouvement. Le jour où un compte est faux, vous pouvez voir pourquoi.",
          "La dernière feuille est un test de dix questions qui vous dit quand le fichier est devenu trop petit pour le travail.",
        ],
      },
      {
        h2: "Quand Excel ne suffit plus",
        body: [
          "Deux personnes doivent mettre le stock à jour au même moment. Les ventes et le stock vivent dans deux fichiers. Vous vendez un produit fait d'autres articles, donc une vente devrait en réduire cinq. Vous stockez à plusieurs endroits. Ou un client entend « oui, on en a » alors que non.",
          "À ce stade, des formules en plus n'y changeront rien. Le problème n'est plus le calcul : ce sont plusieurs personnes qui doivent partager la même information.",
        ],
      },
      {
        h2: "Acheter ou développer : les prix publiés",
        body: [
          "Prix lus sur la page de chaque entreprise le 30 décembre 2026. Aucun n'est le nôtre.",
          "L'écart est grand, et c'est normal : une application est partagée par des milliers d'entreprises. Si l'une d'elles vous convient, achetez-la.",
        ],
        table: {
          head: ["Option", "Prix publié", "Convient quand"],
          rows: [
            ["Notre modèle Excel", "Gratuit", "Une personne met à jour un seul stock"],
            ["Zoho Inventory", "29 à 249 $ par mois, facturé à l'année", "Vous achetez et revendez des articles, avec 2 à 7 utilisateurs"],
            ["inFlow Inventory", "99 à 699 $ par mois, facturé à l'année", "Plusieurs personnes déplacent le stock, avec codes-barres et bons de commande"],
            ["Système sur mesure (Cleveroad)", "90 000 à 300 000 $ et plus", "Vos règles de stock font la différence de votre entreprise"],
          ],
        },
      },
      {
        h2: "Quatre cas où le sur mesure se justifie",
        body: [
          "Vous transformez ce que vous stockez. Avec une recette, un kit ou un lot de production, une vente consomme plusieurs articles en quantités différentes.",
          "Le stock est promis avant de partir. Un chantier, une location ou une livraison réserve des articles pour une date, et ce qui compte est ce qui sera libre mardi prochain.",
          "Le stock, la vente et l'équipe sont un seul travail. La personne au comptoir vend, reçoit et compte, et n'ouvrira pas trois outils pour cela.",
          "L'application essayée a besoin d'un tableur à côté d'elle. Quand le contournement prend plus de temps que l'application n'en fait gagner, vous payez déjà un logiciel sur mesure, en salaires.",
        ],
      },
      {
        h2: "Comment nous avons construit le stock d'Epidom",
        body: [
          "Epidom est notre propre produit, utilisé chaque jour par 12 cafés, boulangeries et restaurants. La capture ci-dessus montre son écran de stock, avec des données d'exemple.",
          "Chaque produit indique comment il est stocké. Un croissant cuit par lots diminue une quantité comptée. Un latte fait à la commande prend du lait, du café et un gobelet selon sa recette. Chaque changement passe par une seule liste de mouvements : achat, production, vente, ajustement, perte ou retour. Une vérification compare les soldes chaque nuit, pour trouver un écart avant que le gérant ne le remarque.",
          "Il montre aussi ce qui ne va pas. Quand on a vendu plus que ce qui était compté, l'article est marqué comme survendu au lieu d'être caché. Un nombre négatif honnête est plus utile qu'un beau nombre faux.",
        ],
      },
      {
        h2: "Commencez par un seul flux",
        body: [
          "Un système d'entrepôt complet est un gros projet. Un flux ne l'est pas. Prenez celui qui vous coûte le plus, par exemple « une livraison arrive et le stock est juste cinq minutes plus tard ».",
          "Un Blueprint Sprint (300 €, deux semaines) transforme ce flux en démo fonctionnelle avec vos propres articles. Si une application du marché convient mieux, nous vous le dirons, et vous aurez dépensé 300 € au lieu d'une année.",
        ],
      },
    ],
    faq: [
      {
        q: "Le modèle Excel de gestion de stock est-il vraiment gratuit ?",
        a: "Oui. Il se télécharge directement, sans e-mail ni formulaire. Il s'ouvre dans Excel, Google Sheets et LibreOffice, et vous pouvez tout modifier.",
      },
      {
        q: "Combien coûte un logiciel de gestion de stock sur mesure ?",
        a: "Cleveroad, une agence qui publie ses prix, annonce 90 000 à 300 000 $ et plus, dont 90 000 à 120 000 $ pour une version de base (lu le 30 décembre 2026). Un périmètre plus petit coûte moins cher : un flux sur un site n'a rien à voir avec un système d'entrepôt.",
      },
      {
        q: "Excel peut-il gérer les entrées et sorties de stock ?",
        a: "Oui, pour une personne et un seul lieu. Notez chaque mouvement et laissez une formule calculer le niveau, comme dans notre modèle. Cela ne marche plus quand plusieurs personnes modifient le fichier en même temps ou quand une vente consomme plusieurs articles.",
      },
      {
        q: "Un système sur mesure fonctionne-t-il avec des lecteurs de codes-barres ?",
        a: "Oui. La plupart des lecteurs se comportent comme un clavier, et l'appareil photo d'un téléphone lit aussi les codes. Testez avec vos propres étiquettes pendant la démo : l'impression et la lumière posent plus de problèmes que le logiciel.",
      },
      {
        q: "Que se passe-t-il si internet tombe ?",
        a: "C'est un choix à faire dès le départ. La caisse d'Epidom continue de vendre hors ligne et envoie les ventes au retour de la connexion. Un système de stock peut faire de même si c'est prévu dès le premier jour.",
      },
      {
        q: "Nous avons une boulangerie ou un restaurant. Faut-il du sur mesure ?",
        a: "Probablement pas. Regardez d'abord un produit fait pour l'alimentation, dont Epidom, que nous éditons. Le sur mesure se justifie pour un laboratoire central, des tournées de vente en gros ou plusieurs enseignes.",
      },
    ],
  },

  "custom-scheduling-system": {
    navLabel: "Planning sur mesure",
    seoTitle: "Logiciel de planning et de réservation sur mesure : quand le créer · PRIONATION",
    metaDescription:
      "Les outils de réservation démarrent vers 12 € par mois : pourquoi développer le vôtre ? Les prix de Calendly, Deputy et Skello, et les règles qui changent tout.",
    badge: "Système · Planning et réservations",
    tldr: "Si vous réservez une personne pour un créneau, ou si vous planifiez les équipes d'un seul site, achetez un outil : les prix publiés vont d'environ 12 € par mois pour les réservations à 79 € par mois pour un planning d'équipe. Faites développer votre système quand une réservation doit vérifier plusieurs choses à la fois, comme une personne, un véhicule, une compétence et un trajet, et qu'une erreur vous coûte une journée.",
    h1: "Logiciel de planning et de réservation sur mesure : quand cela vaut la peine",
    intro: [
      "Un planning paraît simple jusqu'à l'arrivée des exceptions : le technicien habilité pour une seule machine, la camionnette déjà sortie, le client qui n'est là que le matin.",
      "La plupart des entreprises devraient acheter un outil de planning. Cette page montre lesquels, à quel prix, et la courte liste des raisons d'en développer un.",
    ],
    sections: [
      {
        h2: "D'abord, nommez votre type de planning",
        body: [
          "Les rendez-vous : un client choisit un créneau libre avec une personne. Les outils de réservation font cela très bien.",
          "Les horaires d'équipe : vous décidez qui travaille quand, et les personnes pointent. Les outils de planning du personnel font cela très bien.",
          "Les interventions : un travail demande une personne, du matériel, un lieu et une durée, et il bouge quand quelque chose prend du retard. C'est là que les outils du marché commencent à plier, et de là que viennent la plupart des demandes de sur mesure.",
        ],
      },
      {
        h2: "Ce que coûtent les outils du marché",
        body: [
          "Prix lus sur la page de chaque entreprise le 30 décembre 2026. Si l'un d'eux couvre votre cas, prenez-le : il tournera cette semaine. Pour une seule équipe sur un seul site, notre planning équipe Excel gratuit peut déjà suffire.",
        ],
        table: {
          head: ["Outil", "Prix publié", "Fait pour"],
          rows: [
            ["Calendly", "10 à 16 $ par utilisateur et par mois", "Des rendez-vous avec une personne ou une équipe"],
            ["SimplyBook.me", "11,90 à 49,90 € par mois, facturé à l'année", "Des prestations réservées en ligne par les clients"],
            ["Skello", "Dès 79 € par mois", "Le planning du personnel en France"],
            ["Deputy", "5 à 9 $ par personne et par mois", "Les horaires d'équipe et le pointage"],
          ],
        },
      },
      {
        h2: "Cinq règles que les outils du marché gèrent mal",
        body: [
          "Une réservation demande deux choses libres en même temps ou plus : une personne, une salle et une machine.",
          "La durée dépend du travail : la même visite prend une heure chez un client et quatre chez un autre.",
          "Le trajet entre deux interventions compte, donc une heure libre n'est pas vraiment libre.",
          "La réservation porte un prix, un acompte ou un contrat, et le planning doit bloquer s'il manque.",
          "Quand une intervention glisse, les autres doivent bouger, et les clients doivent être prévenus.",
          "On peut contourner une de ces règles. Trois, tous les jours, occupent une personne à plein temps dans votre bureau.",
        ],
      },
      {
        h2: "Ce que nous avons construit",
        body: [
          "Epidom, notre produit pour les cafés et restaurants, comprend le planning de la capture ci-dessus, affiché avec des données d'exemple. Les responsables placent des blocs d'horaires, publient la semaine, et l'équipe pointe. Présences, heures et heures supplémentaires viennent du même enregistrement : personne ne les ressaisit.",
          "Expeditop, une marketplace française de transport que nous avons construite, planifie autre chose : des courses. Les transporteurs répondent à une demande avec un prix, un véhicule et des créneaux, et le client en choisit un. Une course payée sans chauffeur après 48 heures est transmise automatiquement, au lieu d'attendre dans une boîte de réception.",
          "Les deux n'ont presque aucun écran en commun, et c'est bien le sujet : un planning a la forme de l'entreprise qui l'utilise.",
        ],
      },
      {
        h2: "Ce qu'il faut décider avant d'écrire du code",
        body: [
          "Quelle règle ne peut jamais être enfreinte, et laquelle un responsable peut contourner. Qui a le droit de déplacer une réservation. Ce que l'on dit au client, et quand. Ce qui se passe le jour où quelqu'un est malade.",
          "Écrivez-le sur une page. Si vous ne savez pas répondre à la dernière question, votre planning vit dans la tête d'une seule personne, et c'est le vrai risque à traiter.",
        ],
      },
      {
        h2: "Testez d'abord votre pire journée",
        body: [
          "Ne testez pas un système de planning avec une semaine facile. Prenez la pire journée du mois dernier et regardez si le système l'aurait sauvée.",
          "C'est ainsi que nous utilisons un Blueprint Sprint : deux semaines et 300 € pour une démo fonctionnelle chargée avec une de vos vraies journées. Vous gardez le plan et la démo, que vous continuiez ou non.",
        ],
      },
    ],
    faq: [
      {
        q: "Combien coûte un logiciel de réservation sur mesure ?",
        a: "Nous n'avons pas trouvé de prix publié fiable pour ce cas précis, donc nous n'en citons pas. Le prix suit le nombre de règles, les outils à connecter et les appareils utilisés. Nous donnons un prix fixe après un sprint de deux semaines à 300 €, qui se termine par une démo fonctionnelle.",
      },
      {
        q: "Calendly ou SimplyBook.me suffisent-ils pour une petite entreprise ?",
        a: "Souvent, oui. Si un client réserve une personne pour une durée connue, commencez par là. Cherchez plus loin seulement quand une réservation doit vérifier plusieurs choses à la fois.",
      },
      {
        q: "L'équipe peut-elle voir son planning sur téléphone ?",
        a: "Oui, et le téléphone doit montrer peu de choses : aujourd'hui, la prochaine intervention et un bouton. Cela est utilisé. Une petite copie de l'écran du bureau ne l'est pas.",
      },
      {
        q: "Peut-il envoyer des rappels par WhatsApp ou SMS ?",
        a: "Oui, par un service d'envoi qui facture au message. Décidez d'abord quels messages comptent : un rappel la veille et un avis en cas de changement suffisent en général.",
      },
      {
        q: "Peut-il calculer la meilleure tournée ?",
        a: "Le calcul de tournées est un problème spécialisé que des outils existants résolvent déjà. Un système sur mesure doit se connecter à l'un d'eux, pas le refaire.",
      },
      {
        q: "Peut-on partir de notre planning Excel ?",
        a: "Oui. Le fichier montre les vraies règles, y compris celles que personne n'a écrites. Apportez-le tel quel, avec ses couleurs et ses commentaires.",
      },
    ],
  },

  "custom-client-portal": {
    navLabel: "Espace client sur mesure",
    seoTitle: "Espace client sur mesure : prix, fonctions et alternatives · PRIONATION",
    metaDescription:
      "Ce qu'un espace client doit faire, les prix de SuiteDash, Softr et Assembly, le coût d'un portail sur mesure, et celui que nous avons construit pour Expeditop.",
    badge: "Système · Clients en ligne",
    tldr: "Un espace client se rentabilise quand vos clients posent toujours les mêmes questions : où en est ma commande, puis-je avoir la facture, qu'avions-nous convenu ? Si vous partagez des fichiers et des factures avec quelques clients, prenez un portail prêt à l'emploi, à partir d'environ 19 $ par mois. Développez le vôtre quand le client doit agir dans votre processus : demander un devis, l'accepter, payer et suivre le travail.",
    h1: "Espace client sur mesure : ce qu'il doit faire et quand le développer",
    intro: [
      "Comptez les messages auxquels votre équipe a répondu hier et qui demandaient seulement où en était quelque chose. Ce nombre est la meilleure raison d'avoir un espace client.",
      "Cette page explique quoi y mettre, les solutions prêtes à l'emploi avec leurs prix, et un portail que nous avons construit, où les clients commandent, paient et suivent leur transport.",
    ],
    sections: [
      {
        h2: "Ce que les clients attendent vraiment",
        body: [
          "L'état de leur commande, avec des mots simples, sans appeler.",
          "Leurs documents : devis, factures, preuve de livraison, contrats.",
          "Une seule chose à faire ensuite : accepter, payer, choisir une date, envoyer un fichier manquant.",
          "Un moyen de poser une question qui reste attachée à la bonne commande.",
          "Tout le reste peut attendre la deuxième version. La plupart des portails échouent parce qu'ils s'ouvrent sur un tableau de bord que personne n'a demandé.",
        ],
      },
      {
        h2: "Les portails prêts à l'emploi et leurs prix",
        body: [
          "Prix lus le 30 décembre 2026 sur la page de chaque entreprise. La dernière ligne est l'estimation d'une agence pour un portail sur mesure. Aucun de ces prix n'est le nôtre.",
        ],
        table: {
          head: ["Option", "Prix publié", "Convient quand"],
          rows: [
            ["SuiteDash", "19 à 99 $ par mois, sans prix par utilisateur", "Vous partagez fichiers, factures et tâches avec vos clients"],
            ["Softr", "À partir de 19 $ par mois, facturé à l'année", "Vos données sont déjà dans Airtable ou une table semblable"],
            ["Assembly", "À partir de 39 $ par mois, facturé à l'année", "Vous dirigez une société de services et voulez un espace tout prêt"],
            ["Portail sur mesure (estimation ScienceSoft)", "À partir de 70 000 $", "Le client commande, paie et suit le travail dans votre propre processus"],
          ],
        },
      },
      {
        h2: "Quand le développer",
        body: [
          "Le portail doit changer quelque chose dans votre activité. Quand un client accepte un devis, une intervention est créée, un chauffeur est réservé ou du stock est bloqué.",
          "Vos prix se calculent, ils ne sont pas dans une liste.",
          "Chacun voit autre chose : le client, le fournisseur et votre équipe regardent la même commande de trois côtés.",
          "Si votre portail ne doit montrer que des fichiers et des factures, ne le développez pas. Prenez-en un tout prêt. Et si personne au bureau n'a encore de liste claire, commencez par là : notre tableau de suivi des commandes et notre tableau de suivi des factures sont gratuits.",
        ],
      },
      {
        h2: "Un portail que nous avons construit : Expeditop",
        body: [
          "Expeditop est une marketplace française de transport. Le client décrit en une phrase ce qu'il faut déplacer, au clavier ou à la voix, et le formulaire se remplit pour qu'il le vérifie. Les transporteurs répondent avec un prix, un véhicule et des créneaux. Le client compare, peut proposer un autre prix, et ne paie qu'en acceptant une offre.",
          "Ensuite, le même espace porte les messages, le suivi, les photos d'enlèvement et de livraison et le reçu. La capture ci-dessus vient d'un compte de démonstration aux noms fictifs.",
          "La plateforme a remplacé une installation sur Airtable et n8n, et nous avons livré environ 70 mises à jour entre le 23 septembre et le 26 novembre 2026. Derrière le portail, l'équipe garde la main : une personne vérifie chaque dossier de transporteur avant sa première offre.",
        ],
      },
      {
        h2: "Trois erreurs à éviter",
        body: [
          "Demander un mot de passe trop tôt. Laissez un client ouvrir une commande depuis un lien sûr avant de lui demander de créer un compte.",
          "Montrer votre vocabulaire interne. « En attente d'affectation » ne dit rien à un client. « Nous choisissons votre chauffeur » lui parle.",
          "Construire le portail avant le système qui l'alimente. Si votre équipe met encore un tableur à jour à la main, le portail montrera de vieilles nouvelles à plus de monde.",
        ],
      },
      {
        h2: "Une première version en un écran",
        body: [
          "Commencez par une page par commande : où elle en est, ce qui vient ensuite, un bouton. Envoyez-la à dix clients et comptez les appels qui disparaissent.",
          "Dans un Blueprint Sprint, nous construisons cette page en démo fonctionnelle sur vos propres commandes, en deux semaines, pour 300 €. Vous saurez si le portail complet vaut la peine, et ce qu'il devrait coûter.",
        ],
      },
    ],
    faq: [
      {
        q: "Combien coûte un espace client sur mesure ?",
        a: "ScienceSoft, qui publie ses estimations, situe le point de départ d'un portail client à 70 000 $ (lu le 30 décembre 2026). Une première version limitée à l'état des commandes et aux documents est un projet plus petit. Nous donnons un prix fixe après un sprint à 300 € et une démo fonctionnelle.",
      },
      {
        q: "Quelle est la solution la moins chère ?",
        a: "Un outil prêt à l'emploi. SuiteDash démarre à 19 $ par mois sans prix par utilisateur, et Softr à 19 $ par mois facturé à l'année. Cela suffit pour des fichiers, des factures et des tâches simples.",
      },
      {
        q: "Les clients utilisent-ils vraiment ces espaces ?",
        a: "Ils utilisent ceux qui répondent plus vite qu'un appel. Envoyez-les directement sur leur commande depuis un e-mail ou un message, au lieu de leur faire chercher une page de connexion.",
      },
      {
        q: "Le portail peut-il porter notre nom et notre domaine ?",
        a: "Oui. Un portail sur mesure tourne sur votre domaine, avec votre marque. Plusieurs outils prêts à l'emploi le proposent aussi, souvent dans une formule plus chère.",
      },
      {
        q: "Est-il sûr d'afficher commandes et factures en ligne ?",
        a: "Oui, si chaque client ne peut ouvrir que ses propres dossiers et que ce contrôle est fait sur le serveur à chaque page. Demandez à tout prestataire comment il le teste.",
      },
      {
        q: "Les clients peuvent-ils payer dans le portail ?",
        a: "Oui. Expeditop encaisse par Stripe quand le client accepte une offre. Les données de carte restent chez le prestataire de paiement, jamais dans votre système.",
      },
    ],
  },
};

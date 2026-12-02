import type { LocalePages } from "./types";

export const pagesFr: LocalePages = {
  common: {
    backToHome: "← Retour à l'accueil",
    faqTitle: "Questions fréquentes",
    ctaTitle: "Commencez par un Blueprint Sprint",
    ctaBody:
      "Deux semaines. 300 €. Un plan, une feuille de route et une démo fonctionnelle à tester. Les 300 € sont déduits de votre projet, et vous pouvez arrêter après le sprint.",
    ctaButton: "Démarrer pour 300 €",
    anchorLabel: "Ingénierie produit IA",
  },

  methodology: {
    "evals-before-features": {
      navLabel: "Les evals avant les fonctionnalités",
      seoTitle: "Les evals avant les fonctionnalités · PRIONATION",
      metaDescription:
        "Pourquoi PRIONATION écrit la suite d'evals avant le prompt — le principe d'ingénierie qui rend honnête l'IA de production à prix fixe.",
      badge: "Méthodologie · 01",
      tldr: "Les evals avant les fonctionnalités, c'est écrire la suite de tests qui définit « fonctionne » avant de construire l'IA qui doit la réussir. C'est le principe qui rend possible un prix fixe : sans mesure convenue du « terminé », ni le client ni le constructeur ne peuvent dire si le système a réussi.",
      h1: "Les evals avant les fonctionnalités : la suite de tests avant le prompt",
      intro: [
        "Dans le logiciel classique, les tests vérifient que le code fait ce qu'il doit. En IA, l'équivalent — les evals — fait quelque chose de plus fondamental : il définit ce que « doit » signifie pour un système probabiliste. PRIONATION les écrit en premier, avant de choisir le moindre prompt ou modèle.",
        "Ce n'est pas une préférence de processus. C'est le mécanisme qui permet à une mission à périmètre et prix fixes d'être honnête, parce que la définition du succès est convenue et mesurable avant le début du build.",
      ],
      sections: [
        {
          h2: "Ce que signifie ce principe",
          body: [
            "Une eval est un test reproductible qui note la sortie d'un système d'IA selon une norme définie : un ensemble d'entrées représentatives, un comportement attendu et une méthode de notation. Une suite d'evals transforme la question vague « l'IA est-elle assez bonne ? » en un chiffre convenu à l'avance par tous.",
            "Les écrire d'abord inverse l'ordre habituel. Au lieu de construire une fonctionnalité puis de se demander si elle marche, PRIONATION précise ce que « marche » veut dire — le jeu de données de référence, les seuils de réussite, les cas d'échec — et ne construit qu'ensuite le système pour y répondre.",
          ],
        },
        {
          h2: "L'anti-modèle",
          body: [
            "Le mode d'échec courant est le développement piloté par la démo : un prototype impressionne sur quelques entrées triées sur le volet, tout le monde s'enthousiasme, et on déploie. En production, il rencontre des entrées que personne n'a testées, échoue en silence, et le débat devient subjectif — « le modèle se trompe » contre « le prompt est bon » — sans norme commune pour trancher.",
            "Sans evals, il n'y a pas non plus de garantie honnête. Si le « terminé » n'a jamais été défini, impossible de dire si une régression ultérieure est un bug à corriger gratuitement ou un nouveau travail à chiffrer. L'absence d'evals est ce qui rend la plupart des missions d'IA discrètement sans fin.",
          ],
        },
        {
          h2: "Comment PRIONATION l'applique",
          body: [
            "Chaque MVP Launch commence par construire un jeu de données de référence à partir d'entrées réelles et représentatives, et par définir la grille de notation de chacune — correspondance exacte lorsque c'est pertinent, notation par modèle lorsque le jugement est nécessaire, avec des seuils explicites. Celles-ci deviennent des contrôles de non-régression automatisés exécutés en CI à chaque changement.",
            "La définition de « fonctionne » est convenue pendant le Blueprint Sprint de deux semaines, en même temps que le plan, la feuille de route et une démo fonctionnelle à tester, avant que le prix du MVP Launch soit donné. C'est délibéré : cette définition est le contrat, et la suite d'evals est la façon de la mesurer. C'est ce sur quoi le prix fixe est calculé.",
          ],
        },
        {
          h2: "Comment cela se relie aux trois autres principes",
          body: [
            "Les evals alimentent la télémétrie : la même logique de notation qui valide le build s'exécute sur le trafic de production, de sorte que la performance en direct est mesurée à la même aune que le build. Elles dépendent de l'infrastructure possédée, car le jeu de données de référence et le harnais d'evals sont des actifs du client livrés avec le code.",
            "Et elles rendent les pods réduits possibles. Une petite équipe peut avancer vite précisément parce que la suite d'evals détecte automatiquement les régressions, supprimant le contrôle qualité manuel qui ralentirait sinon une petite équipe senior.",
          ],
        },
        {
          h2: "Pourquoi c'est le socle structurel de la livraison à prix fixe",
          body: [
            "Un prix fixe n'est honnête que si le « terminé » est défini avant que le chiffre soit convenu. Les evals sont cette définition. Elles transforment un problème de recherche ouvert en un problème d'ingénierie borné : construire le système qui dépasse le seuil sur la suite convenue.",
            "C'est pourquoi PRIONATION convient de la définition du terminé pendant le Blueprint Sprint, avant que le MVP Launch soit chiffré. Une fois qu'elle existe, le MVP Launch est dérisqué des deux côtés — le périmètre ne peut pas s'étendre en silence, et le résultat ne peut pas être contesté.",
          ],
        },
        {
          h2: "Là où les équipes se trompent",
          body: [
            "L'erreur la plus courante est de traiter les evals comme une étape de QA à la fin plutôt que comme la spécification au départ. Écrites en dernier, elles ne font que confirmer ce qui a déjà été construit ; écrites en premier, elles contraignent ce qui sera construit. L'ordre est tout l'enjeu.",
            "La deuxième erreur est de juger au feeling — une poignée d'exemples triés sur le volet qui font bonne figure en démo. Une vraie suite inclut les entrées qui cassent le système : les cas limites, les formulations adverses, les formats que personne n'avait prévus. Ce sont ces cas qui décident si un système survit au contact de la production.",
          ],
        },
      ],
      faq: [
        {
          q: "Qu'est-ce qu'une eval en IA ?",
          a: "Un test reproductible qui note la sortie d'un système d'IA selon une norme définie — un ensemble d'entrées représentatives, un comportement attendu et une méthode de notation. Les evals transforment « l'IA est-elle assez bonne ? » en un chiffre convenu.",
        },
        {
          q: "Pourquoi écrire les evals avant le prompt ?",
          a: "Parce que l'eval définit ce que « fonctionne » signifie. L'écrire d'abord rend le succès mesurable et convenu avant le build, ce qui permet un prix fixe. Construire d'abord et tester ensuite laisse le « terminé » indéfini.",
        },
        {
          q: "En quoi cela rend-il un prix fixe possible ?",
          a: "Un prix fixe n'est honnête que si la ligne d'arrivée est définie à l'avance. La suite d'evals est cette ligne d'arrivée : le MVP Launch est chiffré sur sa réussite, donc le périmètre ne peut pas s'étendre en silence.",
        },
        {
          q: "Les evals ralentissent-elles le build ?",
          a: "Elles l'accélèrent. Les contrôles d'evals automatisés en CI détectent les régressions instantanément, supprimant les cycles de QA manuels. C'est ce qui permet à une petite équipe senior d'avancer vite sans rien casser.",
        },
        {
          q: "À qui appartient la suite d'evals ?",
          a: "Au client. Le jeu de données de référence et le harnais d'evals sont livrés avec le code dans le cadre de l'infrastructure possédée, de sorte que la même norme continue de tourner après la fin de la mission.",
        },
        {
          q: "Que contient réellement une suite d'evals ?",
          a: "Trois choses : un jeu de données de référence d'entrées représentatives, le comportement attendu ou les critères d'acceptation pour chacune, et une méthode de notation qui transforme les sorties brutes en réussite, échec ou chiffre. Le plus difficile est rarement l'outillage — c'est de s'accorder sur ce qu'est une bonne réponse.",
        },
        {
          q: "Peut-on écrire des evals quand les besoins sont encore flous ?",
          a: "Écrire les evals est la façon dont des besoins flous deviennent concrets. Spécifier les entrées, les sorties attendues et les seuils met l'ambiguïté au grand jour tant qu'elle est encore peu coûteuse à lever — bien avant qu'elle ne surgisse comme un incident de production.",
        },
      ],
    },

    "telemetry-from-day-one": {
      navLabel: "La télémétrie dès le premier jour",
      seoTitle: "La télémétrie dès le premier jour · PRIONATION",
      metaDescription:
        "Comment PRIONATION instrumente l'IA de production dès le premier déploiement — la pratique d'observabilité qui met fin aux débats « le modèle se trompe ».",
      badge: "Méthodologie · 02",
      tldr: "La télémétrie dès le premier jour, c'est instrumenter un système d'IA pour enregistrer ce qu'il a fait, sur quelle entrée et avec quelle qualité — dès sa toute première requête en production. Cela transforme « le modèle semble bizarre » en preuves, et c'est ainsi que la phase Development Partner et chaque itération ultérieure restent ancrées dans le réel plutôt que dans l'opinion.",
      h1: "La télémétrie dès le premier jour : les données de production avant l'opinion",
      intro: [
        "La plupart des systèmes d'IA sont déployés à l'aveugle. Ils produisent des sorties, ces sorties atteignent les utilisateurs, et personne ne peut dire ensuite ce que le système a réellement fait ni pourquoi. PRIONATION instrumente dès la première requête, pour que le système s'explique lui-même.",
        "La télémétrie, c'est la différence entre itérer sur des données et itérer sur des anecdotes. C'est aussi ce qui fait de la suite d'evals une chose vivante plutôt qu'une porte franchie une seule fois.",
      ],
      sections: [
        {
          h2: "Ce que signifie ce principe",
          body: [
            "La télémétrie est l'enregistrement structuré d'un système d'IA en production : l'entrée reçue, la sortie produite, la version du modèle et du prompt, les scores liés aux evals, la latence, le coût et toute correction humaine. Elle est journalisée dès le premier déploiement, pas ajoutée après une panne.",
            "L'objectif est l'observabilité — pouvoir répondre, pour toute décision prise par le système en production, à ce qui s'est passé et si la norme a été respectée, sans rejouer ni deviner.",
          ],
        },
        {
          h2: "L'anti-modèle",
          body: [
            "Le mode d'échec est la plainte intraçable. Une partie prenante dit que l'IA « se dégrade », et sans télémétrie l'équipe ne peut ni le confirmer, ni le localiser, ni le mesurer. Le débogage devient de l'archéologie, et les changements se font sur des intuitions qui peuvent empirer les choses.",
            "Le second anti-modèle est la journalisation cosmétique : tout capturer sans rien d'utile — des vidages bruts de requêtes sans scores, sans versions, sans lien avec les critères d'evals — de sorte que les données existent mais ne peuvent répondre à la seule question qui compte : est-ce toujours assez bon ?",
          ],
        },
        {
          h2: "Comment PRIONATION l'applique",
          body: [
            "L'instrumentation fait partie du build, pas d'un après-coup. Chaque interaction de production est journalisée avec l'entrée, la sortie, la version du modèle et du prompt, et les mêmes scores que la suite d'evals, de sorte que la qualité en production est suivie à la même aune que le build. Les coûts et la latence sont suivis en parallèle, car en production ce sont aussi des attributs de qualité.",
            "Le pipeline de télémétrie écrit dans l'infrastructure du client. Des tableaux de bord font apparaître la dérive par rapport aux seuils d'evals, et les cas signalés réalimentent le jeu de données de référence, bouclant la boucle entre la réalité de la production et l'itération suivante.",
          ],
        },
        {
          h2: "Comment cela se relie aux trois autres principes",
          body: [
            "La télémétrie est la moitié « en exécution » des evals : la suite définit la norme, la télémétrie la mesure en continu sur le trafic réel. Elle réside sur l'infrastructure possédée, de sorte que l'enregistrement opérationnel — souvent l'actif le plus précieux qu'un build produit — appartient au client.",
            "Elle maintient aussi l'honnêteté des pods réduits dans la durée. Un accompagnement continu ne vaut la peine d'être payé que si son effet est visible ; la télémétrie rend l'impact de chaque itération mesurable, de sorte que le travail du Development Partner est jugé sur l'évolution de chiffres réels.",
          ],
        },
        {
          h2: "Pourquoi c'est le socle structurel de la livraison à prix fixe",
          body: [
            "Les corrections après le lancement n'ont aucun sens sans télémétrie. Pour corriger ce qui est passé sous les seuils d'evals, il faut pouvoir voir, en production, si c'est le cas. La télémétrie est ce qui rend l'accompagnement après le lancement mesurable plutôt qu'un slogan.",
            "Elle borne aussi la phase Development Partner. Parce que l'impact est observable, le travail continu est cadré sur des signaux réels plutôt que sur un « continuez à l'améliorer » sans fin, qui est exactement le type de variance que des prix fixes et prévisibles requièrent d'éliminer.",
          ],
        },
      ],
      faq: [
        {
          q: "Qu'est-ce que la télémétrie en IA ?",
          a: "L'enregistrement structuré d'un système d'IA en production : chaque entrée, sortie, version de modèle et de prompt, score lié aux evals, latence et coût, plus toute correction humaine. Elle rend le comportement du système observable et mesurable.",
        },
        {
          q: "Pourquoi instrumenter dès le premier jour plutôt qu'à la première panne ?",
          a: "Parce que les problèmes en IA sont souvent silencieux et dérivent lentement. Sans télémétrie dès la première requête, vous ne pouvez ni confirmer, ni localiser, ni mesurer une régression — le débogage devient de la devinette.",
        },
        {
          q: "En quoi la télémétrie diffère-t-elle de la journalisation classique ?",
          a: "La journalisation générale enregistre qu'un événement a eu lieu. La télémétrie d'IA enregistre avec quelle qualité, notée selon la même norme que la suite d'evals et liée à la version exacte du modèle et du prompt — pour répondre si le système est toujours assez bon.",
        },
        {
          q: "Où résident les données de télémétrie ?",
          a: "Dans l'infrastructure du client. Elles font partie de l'infrastructure possédée, de sorte que l'enregistrement opérationnel reste chez le client et continue de fonctionner après la mission.",
        },
        {
          q: "Comment la télémétrie soutient-elle le travail après le lancement ?",
          a: "Après le lancement, la phase Development Partner couvre le support, les corrections issues des retours et les nouvelles fonctionnalités. La télémétrie est ce qui permet de voir quand la qualité en production est passée sous les seuils d'evals convenus, et elle rend l'impact de chaque itération mesurable, de sorte que le travail continu est jugé sur des chiffres réels.",
        },
        {
          q: "Que journalisez-vous réellement dans un système d'IA ?",
          a: "Les entrées, les sorties du modèle, le contexte récupéré, la latence, le coût et tout résultat de garde-fou ou de validation — de quoi reconstituer pourquoi une réponse donnée s'est produite. Le but n'est pas le tableau de bord pour lui-même ; c'est de pouvoir répondre à « pourquoi a-t-il fait ça ? » dès la première fois que cela compte.",
        },
        {
          q: "Journaliser les entrées du modèle n'est-il pas un risque pour la vie privée ?",
          a: "Cela peut l'être, et c'est pourquoi la télémétrie est conçue autour de ce risque : caviardage à la capture, limites de rétention et stockage possédé par le client. Bien faite, l'observabilité n'est pas en tension avec la protection des données — les mêmes contrôles qui gardent les journaux utiles les gardent conformes.",
        },
      ],
    },

    "owned-infrastructure": {
      navLabel: "L'infrastructure possédée",
      seoTitle: "L'infrastructure possédée · PRIONATION",
      metaDescription:
        "Pourquoi les clients de PRIONATION détiennent le code, l'hébergement, les données et les modèles à la fin de chaque mission — le plaidoyer d'ingénierie contre l'enfermement propriétaire.",
      badge: "Méthodologie · 03",
      tldr: "L'infrastructure possédée signifie que le client détient le code, l'hébergement, les données et les comptes de modèles — dès le premier jour, et non comme une remise de fin de projet. C'est l'expression d'ingénierie d'une position commerciale simple : le contrôle plutôt que la dépendance. Quand la mission se termine, le client continue de tourner sans PRIONATION.",
      h1: "L'infrastructure possédée : le contrôle plutôt que la dépendance",
      intro: [
        "De nombreux prestataires d'IA construisent un système, l'hébergent eux-mêmes et le louent en retour. Le client obtient une sortie mais jamais l'actif, et partir signifie tout perdre. PRIONATION construit à l'inverse : dans l'environnement du client, avec le client qui détient chaque clé.",
        "C'est le principe que les clients ressentent le plus directement, car c'est celui qui détermine ce qu'il leur reste lorsque la relation se termine.",
      ],
      sections: [
        {
          h2: "Ce que signifie ce principe",
          body: [
            "L'infrastructure possédée signifie qu'à chaque instant — pas seulement à la fin — le système de production tourne sur des comptes et des dépôts contrôlés par le client : l'organisation GitHub, le projet cloud, les comptes des fournisseurs de modèles, la base de données et le magasin de télémétrie. PRIONATION opère dans cet environnement en tant que constructeur, pas en tant que propriétaire.",
            "Le livrable n'est donc pas l'accès à un système mais le système lui-même, sans aucun composant retenu en otage par le prestataire.",
          ],
        },
        {
          h2: "L'anti-modèle",
          body: [
            "Le schéma d'enfermement est connu : le nom du prestataire est sur le compte cloud, le code vit dans son dépôt privé, les clés d'API sont les siennes, et les données passent par son pipeline. Le levier du client s'érode mois après mois, et le coût de changement devient un fossé que le prestataire n'a jamais à défendre sur le mérite.",
            "La version plus subtile est la « plateforme » qui donne techniquement l'accès mais encode la vraie logique dans une couche propriétaire inexportable. Vous pouvez partir — mais sans rien qui fonctionne.",
          ],
        },
        {
          h2: "Comment PRIONATION l'applique",
          body: [
            "Le provisionnement se fait dans les comptes du client dès le premier jour du MVP Launch. Le code est commité dans le dépôt du client ; l'infrastructure est définie comme du code afin d'être reproductible et inspectable ; les secrets appartiennent au client dès le départ. Un runbook de remise documente chaque accès, service et procédure opérationnelle.",
            "Rien d'essentiel ne transite par des services détenus par PRIONATION. Le test est simple et appliqué délibérément : si PRIONATION disparaissait du jour au lendemain, le système continue de tourner et l'équipe du client peut l'exploiter.",
          ],
        },
        {
          h2: "Comment cela se relie aux trois autres principes",
          body: [
            "L'infrastructure possédée est l'endroit où les evals et la télémétrie se posent : le jeu de données de référence, le harnais d'evals et la télémétrie de production sont tous des actifs du client, de sorte que les normes et l'enregistrement opérationnel restent chez le client. C'est ce qui rend ces principes durables plutôt qu'empruntés.",
            "Elle façonne aussi la relation de pod réduit : parce que le client possède tout, poursuivre avec un Development Partner est un vrai choix fait sur la valeur, pas une dépendance dont on ne peut sortir.",
          ],
        },
        {
          h2: "Pourquoi c'est le socle structurel de la livraison à prix fixe",
          body: [
            "L'infrastructure possédée aligne les incitations d'une manière qui rend le prix fixe cohérent. Un prestataire qui profite de l'enfermement est récompensé pour la dépendance ; une fondation qui remet tout n'est récompensée que pour avoir livré quelque chose qui fonctionne. La seconde est la seule posture sous laquelle un prix fixe et une sortie propre sont mutuellement honnêtes.",
            "Elle garde aussi le périmètre concret. Construire dès le premier jour dans l'environnement réel du client fait remonter tôt les réalités d'intégration, quand elles peuvent être chiffrées, plutôt que tard, quand elles deviennent des litiges.",
          ],
        },
      ],
      faq: [
        {
          q: "Que comprend « le client possède l'infrastructure » ?",
          a: "Le dépôt de code, les comptes cloud et l'hébergement, les comptes des fournisseurs de modèles, la base de données et les données de télémétrie — tous sur des comptes contrôlés par le client dès le premier jour, plus un runbook de remise documentant chaque accès et procédure.",
        },
        {
          q: "Quand a lieu la remise ?",
          a: "Il n'y a pas d'événement de migration. PRIONATION construit dans l'environnement du client dès le premier jour, de sorte que la possession est l'état par défaut tout du long, pas un transfert à la fin.",
        },
        {
          q: "Qu'est-ce que l'enfermement propriétaire en IA, concrètement ?",
          a: "Quand le prestataire détient le compte cloud, le dépôt privé, les clés d'API, ou encode la logique centrale dans une couche propriétaire inexportable. Vous pouvez partir, mais rien ne part avec vous qui fonctionne encore.",
        },
        {
          q: "Pouvons-nous exploiter le système sans PRIONATION ?",
          a: "Oui — c'est le test de conception explicite. L'infrastructure comme code, un runbook documenté et des accès détenus par le client signifient que votre propre équipe peut l'exploiter, et poursuivre avec PRIONATION comme Development Partner est un choix plutôt qu'une nécessité.",
        },
        {
          q: "Quel est le lien entre la possession, les données et la conformité ?",
          a: "Parce que les données et l'hébergement résident dans vos comptes, vous contrôlez la résidence et les accès. L'infrastructure client peut rester sur un hébergement conforme lorsque c'est requis, sans transiter par un tiers.",
        },
        {
          q: "Posséder l'infrastructure signifie-t-il que nous devons la maintenir nous-mêmes ?",
          a: "Non. La propriété concerne le contrôle et la sortie, pas l'obligation. Vous détenez le code, l'hébergement et les comptes, et vous pouvez les exploiter vous-même, garder PRIONATION comme Development Partner, ou les confier à une autre équipe — l'essentiel est que le choix reste toujours le vôtre, non verrouillé à un fournisseur.",
        },
        {
          q: "Qu'est-ce qui empêche que cela devienne notre problème le jour où vous partez ?",
          a: "Les mêmes choses qui rendent le build honnête : les evals, la télémétrie et la documentation sont livrées avec le système. Une passation n'est pas un tas de code — c'est un service en marche avec une suite de tests qui vous dit quand quelque chose casse et une instrumentation qui vous dit pourquoi.",
        },
      ],
    },

    "lean-pods-fixed-clocks": {
      navLabel: "Pods réduits, horloges fixes",
      seoTitle: "Pods réduits, horloges fixes · PRIONATION",
      metaDescription:
        "Comment une petite équipe senior et une horloge fixe rendent possible la livraison d'IA à prix fixe — le lien entre la méthodologie de PRIONATION et son modèle commercial.",
      badge: "Méthodologie · 04",
      tldr: "Pods réduits, horloges fixes signifie une petite équipe senior qui livre sur une horloge fixe — une démo fonctionnelle en deux semaines, une première version en ligne en six semaines environ — plutôt que sur un calendrier ouvert. C'est l'expression commerciale des trois autres principes : ce n'est que parce que les evals, la télémétrie et l'infrastructure possédée éliminent la variance qu'une horloge fixe et un prix fixe peuvent être promis honnêtement.",
      h1: "Pods réduits, horloges fixes : comment le prix fixe devient possible",
      intro: [
        "La plupart des missions d'IA sont vendues à l'heure ou au mois parce que le travail paraît imprévisible. PRIONATION vend un périmètre fixe sur une horloge fixe — et la raison pour laquelle elle le peut n'est pas l'optimisme mais la méthode.",
        "Ce principe est l'endroit où l'ingénierie rencontre le modèle commercial. Il explique pourquoi le Blueprint Sprint vient en premier et pourquoi une petite équipe est un atout, pas une limite.",
      ],
      sections: [
        {
          h2: "Ce que signifie ce principe",
          body: [
            "Un pod est une petite équipe senior et transversale qui possède un build de bout en bout : Darwin dirige chaque projet, et une équipe senior à Bali le construit. Une horloge fixe est le calendrier sur lequel le pod s'engage : une démo fonctionnelle en deux semaines, une première version en ligne en six semaines environ. La combinaison est volontairement contrainte : assez petite pour avancer sans surcoût de coordination, assez bornée dans le temps pour forcer la priorisation.",
            "La contrainte est l'objectif. Une horloge fixe transforme « que pourrions-nous construire ? » en « quelle est la seule chose la plus précieuse que nous pouvons livrer en six semaines environ ? »",
          ],
        },
        {
          h2: "L'anti-modèle",
          body: [
            "La mission ouverte est l'anti-modèle : une grande équipe, un périmètre vague et un calendrier qui glisse parce que rien ne force la décision sur ce qu'est le « terminé ». Le coût croît avec le temps, et l'incitation du prestataire favorise discrètement plus de temps, pas plus de valeur.",
            "L'échec inverse est le contractant solo héroïque sans méthode — rapide jusqu'à ce qu'il rencontre la variance que les evals et la télémétrie existent pour absorber, moment où le calendrier devient inconnaissable.",
          ],
        },
        {
          h2: "Comment PRIONATION l'applique",
          body: [
            "L'horloge a une forme. Le Blueprint Sprint de deux semaines vient en premier : la première semaine produit un plan et une feuille de route à partir de vos problèmes et de vos données, la deuxième une démo fonctionnelle à tester. Le MVP Launch d'un mois suit : le système est mis en place, vos outils sont connectés et la première version est mise en ligne. Le pod est assez petit pour que chacun garde tout le système en tête, ce qui maintient une horloge fixe réaliste.",
            "Surtout, le prix fixe du MVP Launch n'est donné qu'après la démo, à la fin du Blueprint Sprint de deux semaines, car c'est alors que le périmètre est cartographié. PRIONATION ne chiffre pas un prix fixe de MVP Launch sur un problème non cartographié.",
          ],
        },
        {
          h2: "Comment cela se relie aux trois autres principes",
          body: [
            "Ce principe est en aval des trois autres. Les evals bornent le travail en définissant le terminé ; la télémétrie rend l'itération mesurable pour cibler le durcissement ; l'infrastructure possédée élimine les surprises d'intégration qui font exploser les calendriers. Retirez-en un seul et l'horloge fixe cesse d'être honnête.",
            "Autrement dit, les pods réduits sur horloges fixes ne sont pas une astuce de planning — c'est ce qui devient possible une fois la variance éliminée par les trois premiers principes.",
          ],
        },
        {
          h2: "Pourquoi c'est le socle structurel de la livraison à prix fixe",
          body: [
            "Prix fixe et horloge fixe sont la même promesse vue commercialement et opérationnellement. La promesse n'est sûre à faire que lorsque la méthodologie absorbe la variance — ce que le Blueprint Sprint vérifie précisément avant qu'un chiffre soit donné.",
            "C'est pourquoi aucun prix fixe honnête n'existe sans la méthode derrière. Les agences qui chiffrent un prix fixe sur de l'IA sans evals, télémétrie et infrastructure possédée absorbent un risque caché, ou basculent discrètement en régie quand cela mord.",
          ],
        },
      ],
      faq: [
        {
          q: "Qu'est-ce qu'un pod PRIONATION ?",
          a: "Une petite équipe senior qui possède un build de bout en bout sur une horloge fixe : Darwin dirige chaque projet, et une équipe senior à Bali le construit. Petite par conception, pour que l'équipe avance sans surcoût de coordination et garde tout le système en tête.",
        },
        {
          q: "Pourquoi une horloge fixe ?",
          a: "Une horloge fixe force la priorisation : elle transforme une question ouverte en « quelle est la seule chose la plus précieuse que nous pouvons livrer en six semaines environ ? » La cadence est un Blueprint Sprint de deux semaines qui se termine par une démo fonctionnelle, puis un MVP Launch d'un mois qui met la première version en ligne.",
        },
        {
          q: "Pourquoi le Blueprint Sprint vient-il avant un prix fixe ?",
          a: "Parce qu'un prix fixe n'est honnête qu'une fois le périmètre cartographié. Le Blueprint Sprint de deux semaines le fait, avec un plan, une feuille de route et une démo fonctionnelle ; PRIONATION ne chiffre pas un prix fixe de MVP Launch sur un problème non cartographié.",
        },
        {
          q: "Une petite équipe n'est-elle pas une limite ?",
          a: "C'est un atout. Un petit pod senior évite le surcoût de coordination qui ralentit les grandes équipes, et il est viable précisément parce que les evals et la télémétrie automatisent les contrôles qui exigeraient sinon une couche de QA.",
        },
        {
          q: "Comment un prix fixe peut-il fonctionner pour l'IA quand d'autres facturent à l'heure ?",
          a: "Cela ne fonctionne que parce que les trois autres principes éliminent la variance. Les evals définissent le terminé, la télémétrie rend l'itération mesurable et l'infrastructure possédée prévient les surprises d'intégration. Sans cette méthode, un prix fixe cache le risque au lieu de l'éliminer.",
        },
      ],
    },
  },

  frameworks: {
    "ai-build-vs-buy-calculator": {
      navLabel: "Calculateur build vs buy",
      seoTitle: "Calculateur IA build vs buy · PRIONATION",
      metaDescription:
        "Un cadre de décision pour les opérateurs mid-market : six variables qui indiquent s'il faut construire une IA sur mesure, acheter du SaaS ou opter pour l'hybride.",
      badge: "Cadre · Build vs buy",
      tldr: "La décision build-vs-buy en IA tient à six variables : le coût du flux de travail, son volume, sa spécificité à votre entreprise, la sensibilité des données, l'outillage existant et l'horizon de temps. Ce cadre les transforme en une recommandation claire — construire, acheter ou hybride — plutôt qu'une intuition.",
      h1: "IA build vs buy : un cadre de décision pour les opérateurs mid-market",
      intro: [
        "Tout opérateur face à une décision IA pose la même question : construit-on du sur-mesure, achète-t-on un produit SaaS, ou combine-t-on les deux ? La mauvaise réponse coûte cher dans les deux sens — un build sur mesure pour un problème générique gaspille du capital ; un SaaS pour un différenciateur clé plafonne votre potentiel.",
        "Ce cadre réduit la décision à six variables et à une logique simple pour les pondérer. C'est le raisonnement que PRIONATION applique dans un Blueprint Sprint, rendu explicite.",
      ],
      sections: [
        {
          h2: "Comment l'utiliser",
          body: [
            "Évaluez honnêtement votre flux de travail selon les six variables ci-dessous. Le but n'est pas un chiffre précis mais une direction : la plupart des décisions deviennent évidentes une fois les variables nommées. Lorsque deux variables tirent en sens opposés, l'arbitre est presque toujours la spécificité — à quel point le flux est propre à votre façon de concurrencer.",
            "Traitez le résultat comme le début d'une conversation de cadrage, pas un verdict. Un signal « construire » nécessite encore un Blueprint Sprint pour confirmer que le goulot est réel et le périmètre borné.",
          ],
        },
        {
          h2: "Les six variables",
          body: [
            "1) Coût annuel du flux — le coût complet de sa réalisation aujourd'hui, personnes incluses. 2) Volume mensuel — sa fréquence. 3) Spécificité — à quel point il est particulier à votre entreprise plutôt qu'une tâche générique. 4) Sensibilité des données — si les données peuvent quitter votre environnement. 5) Outillage existant — si un SaaS couvre déjà l'essentiel. 6) Horizon de temps — combien de temps vous en dépendrez.",
            "Coût élevé, volume élevé, forte spécificité et données sensibles poussent vers le build. Faible spécificité et une bonne option SaaS poussent vers l'achat. Un horizon long augmente le rendement d'un build ; un horizon court favorise l'achat.",
          ],
        },
        {
          h2: "La logique de décision",
          body: [
            "Achetez quand le flux est générique, bien servi par un SaaS mature, et n'est pas une source d'avantage concurrentiel — on ne construit pas une infrastructure de commodité. Construisez quand le flux est propre à votre façon de concurrencer, coûteux, à fort volume, ou contraint par des données qui ne peuvent quitter votre environnement, et que vous comptez vous y appuyer des années.",
            "Choisissez l'hybride quand le cœur est générique mais le dernier kilomètre est le vôtre : achetez la couche de commodité, construisez par-dessus la fine couche différenciante. La plupart des gains IA mid-market sont des hybrides — la valeur est dans les 20 % propres à votre opération.",
          ],
        },
        {
          h2: "Que faire du résultat",
          body: [
            "Un résultat « acheter » signifie que votre prochaine étape est la sélection d'un fournisseur, pas une mission avec PRIONATION. Nous vous le dirons. Un résultat « construire » ou « hybride » signifie que la prochaine étape est un Blueprint Sprint de deux semaines à 300 € : un plan et une feuille de route la première semaine, une démo fonctionnelle à tester la deuxième et, après la démo, un prix fixe pour le MVP Launch.",
            "Dans tous les cas, le cadre a fait son travail s'il vous a empêché de construire ce que vous auriez dû acheter, ou d'acheter ce que vous auriez dû construire.",
          ],
        },
        {
          h2: "Comment les six variables s'arbitrent entre elles",
          body: [
            "Les variables ne sont pas une liste à additionner ; elles interagissent, et c'est dans cette interaction que se joue la plupart des décisions. Coût et volume se cumulent — un flux de travail coûteux à chaque exécution et qui tourne sans cesse justifie un build qu'aucun des deux ne justifierait seul. Spécificité et sensibilité des données se renforcent dans le même sens : un flux propre à votre façon d'opérer est généralement aussi un flux dont vous préféreriez ne pas confier les données à un tiers. Quand plusieurs variables pointent dans la même direction, la réponse fait rarement doute, et vous n'avez pas besoin de ce cadre pour la voir.",
            "Les cas difficiles sont les conflits. Un flux à coût élevé et à fort volume mais néanmoins générique — la classification de documents en masse, par exemple — pousse les opérateurs vers un build alors qu'un produit SaaS mature le servirait pour une fraction du capital. Ici le volume est un leurre ; c'est la spécificité qui doit l'emporter. Le conflit inverse est un flux à faible volume mais très spécifique, au cœur de votre façon de concurrencer : le faible volume plaide contre l'investissement, mais si le flux est votre avantage, le construire se défend même à échelle modeste. La règle honnête est que la spécificité et la pertinence concurrentielle tranchent les égalités ; le coût et le volume dimensionnent le gain une fois la direction fixée.",
            "L'horizon de temps est le multiplicateur qui sous-tend tout cela. Un horizon long augmente le rendement de chaque variable favorable au build, car un build est un coût fixe amorti sur des années tandis qu'une licence SaaS est un coût récurrent qui ne s'arrête jamais. Le même flux peut se lire « buy » sur un horizon de deux ans et « build » sur un horizon de cinq, sans rien changer d'autre. Avant toute évaluation, décidez honnêtement combien de temps vous vous appuierez sur le flux — se tromper sur cette seule variable fausse toutes les autres lectures.",
          ],
        },
        {
          h2: "Scénarios concrets où la règle simple tient — et où elle induit en erreur",
          body: [
            "Prenons trois flux de travail pour voir la logique à l'œuvre. D'abord, le tri du support client qui oriente les tickets vers la bonne file : générique, bien servi par des outils matures, sans source d'avantage. Toutes les variables pointent vers l'achat, et le construire reviendrait à dépenser du capital pour reproduire une commodité. Ensuite, un moteur de tarification ou de devis encodant des règles qu'aucun concurrent ne partage, fonctionnant sur des données que vous ne pouvez exposer, et dont vous dépendrez des années : spécificité, sensibilité des données et horizon convergent tous vers le build, et le coût d'une erreur avec un outil générique est structurel, pas seulement opérationnel. Ce sont les cas nets que le cadre nomme rapidement.",
            "Le cas instructif est le troisième, où la règle simple induit en erreur. Imaginez un flux générique en surface — le résumé de documents — mais dont la valeur réside entièrement dans la façon dont votre langage métier, vos conventions de mise en forme et vos systèmes en aval façonnent le résultat. Évaluez-le naïvement et la « faible spécificité » vous pousse à l'achat ; un outil de résumé SaaS gère alors 80 % de la tâche et échoue sur les 20 % qui comptaient vraiment, car ces 20 % étaient l'essentiel. C'est le piège hybride classique. La correction consiste à évaluer la spécificité sur la partie du flux qui crée de la valeur, pas sur son étiquette à consonance générique. La plupart des builds mid-market qui auraient dû être hybrides ont été mal lus exactement ici.",
            "Un second schéma trompeur est le flux à forte sensibilité des données que les opérateurs marquent par réflexe « build ». La sensibilité pousse bien vers le build, mais la nuance honnête est que certains fournisseurs SaaS proposent désormais des déploiements conformes, en région et mono-locataires qui maintiennent les données dans une limite acceptable. Si un produit mature peut satisfaire vos contraintes de résidence et d'accès, la sensibilité seule n'est pas décisive — elle devient un critère de sélection de fournisseur plutôt qu'un déclencheur de build. Traitez la sensibilité des données comme un filtre strict sur les options d'achat admissibles, et comme un signal de build seulement une fois qu'aucune option d'achat conforme ne survit au filtre.",
          ],
        },
        {
          h2: "Les façons les plus courantes dont les opérateurs détournent ce cadre",
          body: [
            "Le premier détournement est d'évaluer par aspiration plutôt qu'honnêtement. Les opérateurs marquent la spécificité comme « élevée » parce qu'ils veulent que le flux soit un différenciateur, non parce qu'il l'est. La discipline qu'exige le cadre est la même que celle d'un Blueprint Sprint : décrire le flux tel qu'il tourne réellement aujourd'hui, avec son coût réel et son unicité réelle, et non comme le récit stratégique que vous préféreriez. Un flux que vous souhaiteriez propriétaire reste une commodité si un concurrent pouvait acheter la même capacité demain. L'évaluation par aspiration est la façon dont les entreprises se convainquent de builds que le marché a déjà résolus.",
            "Le deuxième détournement est d'utiliser le cadre pour décider s'il faut construire tout court, plutôt que quoi construire en premier. Le résultat est une direction pour un seul flux nommé — pas un verdict sur votre stratégie IA. Les opérateurs qui lancent le cadre une fois, obtiennent un signal « build », puis commandent une plateforme tentaculaire ont sauté l'étape même que le cadre existe pour imposer : borner la décision à un seul flux dont vous pouvez réellement énoncer le coût, le volume et la spécificité. Si vous ne pouvez nommer le flux unique que vous évaluez, le cadre n'a rien sur quoi travailler, et le bon prochain pas est un Blueprint Sprint pour trouver le goulot — pas un build.",
            "Le troisième détournement est de traiter le résultat comme permanent. Une décision « buy » prise alors qu'aucun avantage spécifique n'existait est correcte le jour où elle est prise, et peut cesser de l'être à mesure que le flux devient central dans votre façon de concurrencer. Le cadre est un instantané, pas une politique permanente. La limite honnête est qu'il vous indique le bon choix compte tenu du coût, du volume, de la spécificité et de l'horizon d'aujourd'hui — et ne dit rien sur le moment où ces variables changeront assez pour modifier la réponse, sujet de la section qui suit.",
          ],
        },
        {
          h2: "Ce qui change la réponse au fil du temps",
          body: [
            "Un résultat build-vs-buy a une durée de validité, car les variables qui le sous-tendent évoluent. Le volume croît : un flux qui tournait quelques centaines de fois par mois quand vous avez acheté une licence SaaS par siège ou par appel peut, à l'échelle, coûter plus en frais de licence qu'un build n'aurait coûté d'emblée — le moment classique où un « buy » devient discrètement un « build ». Surveillez la dépense récurrente face à ce qu'aurait coûté un système possédé, amorti sur sa durée de vie restante ; quand les lignes se croisent, la décision initiale n'est plus la bonne, aussi sensée fût-elle au départ.",
            "La spécificité dérive aussi, généralement dans un seul sens. Un flux acheté comme commodité tend à accumuler vos propres règles, exceptions et intégrations jusqu'à ne plus être générique en quoi que ce soit — vous avez de fait reconstruit un système sur mesure à l'intérieur du produit d'un autre, payant un loyer sur une couche devenue uniquement la vôtre. C'est le signal de réexaminer l'option hybride : continuez d'acheter le cœur de commodité s'il en reste un, mais internalisez la couche différenciante là où vous la maîtrisez. Le déclencheur n'est pas une date au calendrier ; c'est le moment où votre configuration SaaS commence à ressembler à de la logique propriétaire.",
            "Le changement externe déplace lui aussi la réponse, et dans les deux sens. Une capacité qui justifiait un build l'an dernier peut devenir une commodité dès qu'un fournisseur mature la livre nativement, transformant un build sensé en une maintenance que vous n'avez plus à porter. L'inverse arrive aussi : un fournisseur abandonne un produit, augmente ses prix ou échoue à vos exigences de conformité qui se durcissent, et un « buy » établi se rouvre. La discipline pratique est de relancer ce cadre sur vos flux IA significatifs environ une fois par an, et immédiatement à tout changement brusque de volume, de la façon dont le flux vous différencie, ou du paysage des fournisseurs. La décision est peu coûteuse à réexaminer et coûteuse à laisser périmer.",
          ],
        },
      ],
      faq: [
        {
          q: "Quand construire une IA sur mesure plutôt qu'acheter du SaaS ?",
          a: "Construisez quand le flux est propre à votre façon de concurrencer, coûteux ou à fort volume, ou contraint par des données qui ne peuvent quitter votre environnement — et que vous vous y appuierez des années. Achetez quand il est générique et bien servi par un SaaS mature.",
        },
        {
          q: "Qu'est-ce qu'une approche IA hybride ?",
          a: "Acheter la couche de commodité et ne construire que la fine couche différenciante par-dessus. La plupart des gains IA mid-market sont hybrides, car la valeur réside dans la petite part du flux propre à votre opération.",
        },
        {
          q: "Comment la sensibilité des données influe-t-elle ?",
          a: "Si les données ne peuvent quitter votre environnement pour des raisons de conformité ou de concurrence, cela pousse fortement vers le build, car l'infrastructure possédée garde les données dans vos comptes plutôt que via un SaaS tiers.",
        },
        {
          q: "Un résultat « construire » signifie-t-il qu'il faut embaucher ?",
          a: "Pas nécessairement. Un build peut être livré par un pod réduit à prix fixe puis remis à votre équipe — voir le modèle de coût pod vs embauche. La décision de build est distincte de la décision d'embauche.",
        },
        {
          q: "Quelle est l'étape suivante après ce cadre ?",
          a: "Si le résultat est construire ou hybride, un Blueprint Sprint de deux semaines produit un plan, une feuille de route et une démo fonctionnelle, après quoi un prix fixe de MVP Launch est donné. Si c'est acheter, votre prochaine étape est la sélection d'un fournisseur — et nous le dirons clairement.",
        },
        {
          q: "Deux de mes variables pointent vers le build et deux vers l'achat — comment trancher l'égalité ?",
          a: "Laissez la spécificité et la pertinence concurrentielle décider de la direction, puis laissez le coût et le volume dimensionner le gain. Si le flux est réellement propre à votre façon de concurrencer, penchez pour le build même à volume modeste ; s'il est générique, penchez pour l'achat même à coût élevé. Le coût et le volume vous disent combien la décision vaut, pas dans quel sens elle doit aller.",
        },
        {
          q: "Un seul flux peut-il être en partie build et en partie buy ?",
          a: "Oui — c'est le cas hybride, et c'est la réponse gagnante la plus fréquente dans le mid-market. Achetez le cœur de commodité là où un produit mature le sert, et ne construisez que la fine couche propre à votre opération. La discipline consiste à évaluer la spécificité sur la partie du flux qui crée de la valeur, et non sur son étiquette à consonance générique, pour ne pas acheter un outil qui échoue sur les 20 % qui comptaient.",
        },
        {
          q: "À quelle fréquence faut-il réexaminer cette décision ?",
          a: "Environ une fois par an pour tout flux IA significatif, et immédiatement à tout changement brusque : un bond de volume, un changement dans la façon dont le flux vous différencie, ou un mouvement du paysage des fournisseurs. Les variables dérivent — la dépense de licence récurrente monte, les outils achetés accumulent votre propre logique, les fournisseurs livrent ou abandonnent des capacités. Une décision établie peut discrètement devenir la mauvaise, et il est peu coûteux de la réexaminer.",
        },
        {
          q: "Nos données sont sensibles — cela impose-t-il automatiquement le build ?",
          a: "Pas automatiquement. La sensibilité des données est un filtre strict sur les options d'achat admissibles, pas un déclencheur de build en soi. Certains fournisseurs matures proposent des déploiements conformes, en région et mono-locataires qui maintiennent les données dans une limite acceptable. Appliquez d'abord la sensibilité comme un filtre ; ne la traitez comme un signal de build qu'une fois qu'aucune option d'achat conforme n'y survit.",
        },
      ],
    },

    "pod-vs-hire-cost-model": {
      navLabel: "Modèle de coût pod vs embauche",
      seoTitle: "Pod vs embauche — modèle de coût · PRIONATION",
      metaDescription:
        "Le coût complet d'un pod IA réduit face à l'embauche d'un ingénieur IA interne — salaire, charges, recrutement, montée en compétence et risque, comparés honnêtement.",
      badge: "Cadre · Pod vs embauche",
      tldr: "Comparer un pod PRIONATION à une embauche IA interne sur le seul taux journalier est trompeur. La comparaison honnête inclut salaire, charges, recrutement, montée en compétence et risque de mauvaise embauche. Sur un seul build défini, un pod à prix fixe est presque toujours moins cher et plus rapide ; sur des années, une équipe interne finit par l'emporter. Ce modèle montre où se situe la limite.",
      h1: "Pod vs embauche : le vrai coût de construire de l'IA",
      intro: [
        "L'instinct est de comparer le prix d'un pod au salaire d'un ingénieur et de conclure que l'embauche est moins chère. Cette comparaison ignore l'essentiel du coût réel d'une embauche et tout le risque.",
        "Ce modèle expose le coût complet de chaque voie pour que la comparaison soit honnête — et montre que la réponse dépend entièrement de votre horizon de temps.",
      ],
      sections: [
        {
          h2: "Comment l'utiliser",
          body: [
            "Choisissez le scénario qui vous correspond : un seul build défini, un flux continu de travail IA, ou l'incertitude entre les deux. Lisez ensuite le coût complet de chaque voie, pas le chiffre d'affichage. La décision porte rarement sur le prix par jour ; elle porte sur le risque, la vitesse et la quantité réelle de travail IA que vous avez.",
            "Le modèle suppose un contexte mid-market — salaires européens ou américains, un seul flux à forte valeur — et vise à cadrer la décision, pas à remplacer un devis.",
          ],
        },
        {
          h2: "Le coût complet d'une embauche",
          body: [
            "Un ingénieur IA senior n'est pas son salaire. Le coût complet ajoute charges patronales et avantages, frais de recrutement ou mois de temps du fondateur, équipement et outillage, et les trois à six mois de montée en compétence avant productivité. Puis le risque : une mauvaise embauche dans un domaine rare et difficile à évaluer peut coûter une année sans rien livrer.",
            "Sur une base annuelle, une seule embauche IA senior dans l'UE ou aux États-Unis atteint largement six chiffres en coût complet — avant d'avoir rien livré, et en supposant que l'embauche réussisse.",
          ],
        },
        {
          h2: "Le coût complet d'un pod",
          body: [
            "Un pod PRIONATION est un prix fixe pour un build défini — le MVP Launch d'un mois, chiffré après la démo — avec une petite équipe senior, des evals et de la télémétrie inclus. Pas de recrutement, pas de montée en compétence, pas de risque de qualité d'embauche — la méthodologie et le prix fixe absorbent la variance.",
            "Le compromis est qu'un pod est facturé par mission. Pour un flux continu et ouvert de travail IA, le coût récurrent des pods finit par dépasser celui d'une équipe interne déjà montée en compétence.",
          ],
        },
        {
          h2: "Où se situe la limite",
          body: [
            "Pour un ou deux builds définis, le pod l'emporte nettement : plus rapide, moins cher une fois le risque et la montée en compétence comptés, et vous gardez le code. Pour une feuille de route IA permanente et à fort volume, construire une équipe interne finit par l'emporter — une fois embauchée, montée en compétence et fidélisée.",
            "La voie courante est séquentielle : utiliser des pods pour livrer les premiers builds et prouver la valeur, puis embaucher en interne face à une feuille de route prouvée — la remise d'infrastructure possédée signifiant que votre nouvelle équipe hérite d'un système qui tourne, pas d'une boîte noire.",
          ],
        },
        {
          h2: "Trois scénarios, déroulés jusqu'au bout",
          body: [
            "Prenons trois opérateurs. Le premier a un seul flux bien défini — disons l'automatisation d'un processus back-office riche en documents — et rien de prévu au-delà. Ici le calcul n'en est presque pas un : un pod livre le système, remet une infrastructure possédée, et la relation peut s'arrêter. Embaucher pour un seul build, c'est porter un salaire longtemps après la fin du travail, et c'est pourquoi le pod l'emporte si nettement que le prix par jour n'entre même pas en ligne de compte.",
            "Le deuxième opérateur a une vraie feuille de route — cinq ou six initiatives IA qu'il compte mener sur deux ans. L'instinct est d'embaucher tout de suite, mais la séquence honnête consiste généralement à lancer la première ou les deux premières en pods. Elles font remonter ce que la feuille de route exige réellement, prouvent la valeur à ceux qui tiennent le budget, et produisent un système qui tourne dont l'embauche finale héritera. Embaucher face à une feuille de route prouvée est un bien meilleur pari qu'embaucher face à une feuille de route espérée.",
            "Le troisième opérateur ne sait pas encore lequel il est — et cette incertitude est elle-même la réponse. S'engager sur une embauche senior permanente pour trancher une question ouverte est la façon la plus chère d'apprendre. Un Blueprint Sprint, puis un seul pod, lèvent l'incertitude pour une fraction d'un salaire annuel en coût complet, et laissent un actif derrière eux quel que soit le sens de la réponse.",
          ],
        },
        {
          h2: "Là où la règle simple induit en erreur",
          body: [
            "La règle de l'horizon de temps — des pods pour le travail défini, une équipe interne pour une feuille de route permanente — est un bon réglage par défaut, mais trois choses la font fléchir. La première est la capacité à recruter. « L'équipe interne finit par l'emporter » suppose que vous pouvez réellement recruter et fidéliser des ingénieurs IA seniors, ce qui, sur un marché en pénurie, n'a rien d'acquis. Une ligne dans un tableur qui dit « embaucher » ne vaut rien si le poste reste vacant neuf mois ; la comparaison réaliste n'est pas pod contre embauche, mais pod contre l'embauche que vous pouvez réellement faire.",
            "La deuxième est le taux d'utilisation. Une équipe interne ne bat des pods récurrents que si elle reste occupée à du travail IA qui justifie une rémunération senior. Beaucoup de feuilles de route mid-market sont en dents de scie — intenses un trimestre, calmes deux trimestres — et une équipe permanente qui tourne à vide entre les initiatives efface l'avantage de coût que le long horizon était censé livrer. Une modélisation honnête compte les creux, pas seulement les pics.",
            "La troisième est le coût de l'erreur, que la comparaison au taux journalier omet entièrement. Une mauvaise embauche dans un domaine difficile à évaluer peut coûter une année sans rien livrer, tandis qu'un pod à prix fixe porte un seuil d'eval défini et un prix fixe. Quand le risque baissier est asymétrique — et dans un recrutement rare et spécialisé, il l'est généralement —, la voie qui paraît la moins chère peut être le pari le plus coûteux.",
          ],
        },
        {
          h2: "Comment les opérateurs détournent ce modèle",
          body: [
            "Le détournement le plus courant consiste à comparer le prix fixe d'un pod à une seule année de salaire de base, et à s'arrêter là. Cela flatte l'embauche sur deux plans : cela ignore le coût complet — charges, avantages, recrutement, montée en compétence, outillage — et cela compare un système fini et livré à un salarié qui, au premier jour, n'a rien livré. Une comparaison à périmètre égal oppose le coût annuel complet au coût du travail équivalent livré, pas à un chiffre d'affichage.",
            "Le deuxième détournement consiste à traiter le modèle comme un verdict plutôt que comme un cadre. Il vous dit quelle voie est structurellement favorisée dans votre situation ; il ne produit pas de devis, car un vrai devis dépend de ce qu'est réellement le travail, et cela se cartographie dans un Blueprint Sprint. Les opérateurs qui y entrent des chiffres approximatifs, obtiennent « embaucher » et passent directement à une offre d'emploi ont utilisé le modèle pour justifier une décision plutôt que pour la tester.",
            "Le troisième est d'oublier l'actif. Un pod ne livre pas seulement un résultat ; il laisse derrière lui des evals, de la télémétrie, de la documentation et une infrastructure possédée. Modélisé purement comme un coût, un pod ressemble à une dépense qui s'arrête à la fin de la mission. Modélisé honnêtement, une partie de ce que vous achetez est un système qui tourne, dont une future embauche interne héritera — ce qui change à la fois la comparaison et l'ordre dans lequel vous devriez prendre les deux décisions.",
          ],
        },
        {
          h2: "Ce qui change la réponse avec le temps",
          body: [
            "Ce n'est pas une décision que l'on prend une seule fois. Les paramètres bougent. À mesure qu'une organisation mène ses premiers builds, la taille et la certitude de sa feuille de route IA se précisent — une ambition floue devient une liste chiffrée d'initiatives, et l'argument en faveur d'une équipe interne soit se confirme, soit s'évapore discrètement. Le bon moment pour revisiter pod contre embauche, c'est après que les premiers un ou deux builds ont été livrés, pas avant qu'aucun ne le soit, car c'est là que la feuille de route cesse d'être une supposition.",
            "Le marché externe bouge lui aussi. Le talent senior en ingénierie IA a été rare et cher, et l'offre comme les salaires évoluent d'une année sur l'autre ; il en va de même de la maturité de l'outillage sur lequel une petite équipe peut s'appuyer. Une comparaison faite aujourd'hui ne doit pas être tenue pour réglée dans dix-huit mois. La cadence sensée est de laisser les pods prouver la feuille de route, puis de relancer le modèle face aux conditions réelles de recrutement plutôt qu'aux hypothèses de l'an dernier.",
            "C'est aussi exactement là que le cadre alimente le Blueprint Sprint. Le modèle pose le choix structurel ; le Blueprint Sprint de deux semaines le transforme en quelque chose d'actionnable — un plan et une feuille de route construits à partir de vos problèmes et de vos données, une démo fonctionnelle à tester et, après la démo, un prix fixe pour le premier build. Que vous finissiez par embaucher ou par rester aux pods, le Blueprint Sprint est l'étape peu coûteuse et réversible qui lève les inconnues avant toute dépense engageante, sur l'une comme sur l'autre voie : il coûte 300 €, et vous gardez le plan, la feuille de route et la démo même si vous arrêtez.",
          ],
        },
      ],
      faq: [
        {
          q: "Un pod est-il moins cher qu'embaucher un ingénieur IA ?",
          a: "Pour un build défini, presque toujours — une fois comptés recrutement, charges, les trois à six mois de montée en compétence et le risque de qualité d'embauche, pas seulement le salaire. Pour une feuille de route permanente à fort volume, une équipe interne finit par coûter moins.",
        },
        {
          q: "Qu'est-ce que le « coût complet » d'une embauche IA ?",
          a: "Salaire plus charges et avantages, coût de recrutement ou temps du fondateur, équipement, et les mois de montée en compétence avant productivité — plus le risque qu'une mauvaise embauche dans un domaine rare coûte une année sans rien livrer.",
        },
        {
          q: "Quand l'embauche interne a-t-elle plus de sens ?",
          a: "Quand vous avez un flux permanent et à fort volume de travail IA. Une fois une équipe interne embauchée, montée en compétence et fidélisée, son coût marginal par projet passe sous celui de missions répétées.",
        },
        {
          q: "Peut-on utiliser des pods puis embaucher ?",
          a: "Oui, et c'est la voie courante : livrer les premiers builds avec des pods pour prouver la valeur, puis embaucher face à une feuille de route prouvée. Parce que le pod remet une infrastructure possédée, votre nouvelle équipe hérite d'un système qui tourne.",
        },
        {
          q: "Le prix du pod inclut-il la maintenance ?",
          a: "Le prix fixe du MVP Launch couvre la mise en place du système, la connexion de vos outils et le lancement de la première version. Le support, les corrections issues des retours et les nouvelles fonctionnalités viennent ensuite, dans la phase Development Partner, qui dure de trois à six mois et est facturée mensuellement.",
        },
        {
          q: "Combien de builds avant que l'embauche interne soit rentable ?",
          a: "Il n'y a pas de nombre universel, car tout tient au taux d'utilisation et à la capacité à recruter, pas à un décompte. Une équipe interne ne l'emporte qu'une fois qu'elle reste occupée à du travail IA de niveau senior et que vous pouvez réellement la recruter et la fidéliser. Une feuille de route en dents de scie avec des trimestres calmes, ou un poste qui reste vacant des mois, peut rendre des pods récurrents moins chers bien au-delà du point que suggérerait un simple calcul.",
        },
        {
          q: "Et si nous ne pouvons pas du tout recruter d'ingénieurs IA seniors ?",
          a: "Alors la comparaison n'est pas pod contre embauche, mais pod contre l'embauche que vous pouvez réellement faire. Sur un marché en pénurie, un poste peut rester vacant des mois, pendant lesquels rien n'est livré. Les pods font avancer la livraison quoi qu'il arrive, et la remise d'infrastructure possédée signifie que, lorsque vous recrutez enfin, votre nouvel ingénieur hérite d'un système qui tourne plutôt que d'une page blanche.",
        },
        {
          q: "Utiliser des pods rend-il l'embauche ultérieure plus difficile ?",
          a: "Cela tend plutôt à la faciliter. Au moment d'embaucher, les premiers builds ont prouvé quel travail IA mérite un poste permanent, et le nouvel ingénieur hérite d'evals, de télémétrie, de documentation et d'une infrastructure possédée — un système qui tourne, pas une boîte noire. Vous embauchez aussi face à une feuille de route chiffrée plutôt qu'espérée, ce qui est un bien meilleur pari.",
        },
        {
          q: "Faut-il garder un Development Partner plutôt qu'embaucher ?",
          a: "Un Development Partner convient à un travail continu mais borné — support, corrections issues des retours et nouvelles fonctionnalités, sur trois à six mois, avec une facturation mensuelle — sans le coût fixe d'un salaire senior permanent. C'est un vrai choix plutôt qu'une dépendance, car vous possédez le code, les comptes et tous les identifiants. Pour une feuille de route permanente à fort volume, une équipe interne finit par l'emporter ; pour une demande en dents de scie ou incertaine, un Development Partner convient souvent mieux.",
        },
      ],
    },

    "8-week-build-readiness-checklist": {
      navLabel: "Liste de préparation au build",
      seoTitle: "Liste de préparation au build de 8 semaines · PRIONATION",
      metaDescription:
        "Une auto-évaluation sur les données, les parties prenantes, les critères de succès, l'accès à l'infrastructure et l'engagement — êtes-vous prêt pour un build IA à prix fixe ?",
      badge: "Cadre · Préparation",
      tldr: "La plupart des builds IA qui échouent n'étaient pas prêts à démarrer. Cette liste évalue la préparation sur cinq domaines — données, alignement des parties prenantes, critères de succès, accès à l'infrastructure et engagement commercial. Faible sur plus d'un : un Blueprint Sprint d'abord ; fort sur les cinq : vous êtes prêt à construire.",
      h1: "Êtes-vous prêt pour un build IA de 8 semaines ? Une liste de préparation",
      intro: [
        "Un build à prix fixe sur une horloge fixe ne fonctionne que si le terrain est préparé. La raison la plus courante d'un dérapage n'est pas l'ingénierie — c'est qu'une des cinq conditions préalables manquait et que personne ne l'a vérifiée.",
        "Utilisez cette liste avant de vous engager dans un MVP Launch. C'est l'évaluation de préparation qu'un Blueprint Sprint réalise, transformée en quelque chose que vous pouvez exécuter vous-même.",
      ],
      sections: [
        {
          h2: "Comment l'utiliser",
          body: [
            "Évaluez-vous honnêtement sur les cinq domaines ci-dessous. Un « non » n'est pas une disqualification — c'est une chose à corriger avant que l'horloge démarre. L'intérêt de la liste est de faire remonter les lacunes maintenant, quand elles sont peu coûteuses à combler, plutôt qu'en semaine trois d'un build, quand elles coûtent cher.",
            "Fort sur les cinq : vous êtes prêt à construire. Faible sur un : corrigez-le d'abord. Faible sur deux ou plus : commencez par un Blueprint Sprint, qui existe précisément pour résoudre ces inconnues.",
          ],
        },
        {
          h2: "Les cinq domaines",
          body: [
            "1) Préparation des données — des données représentatives existent-elles, sont-elles accessibles et assez bonnes pour bâtir des evals ? 2) Alignement des parties prenantes — y a-t-il un décideur unique qui possède le résultat, pas un comité ? 3) Critères de succès — pouvez-vous dire ce que « fonctionne » signifie en termes mesurables ? 4) Accès à l'infrastructure — une équipe peut-elle provisionner dans votre environnement sans une chaîne d'approbation de plusieurs mois ? 5) Engagement commercial — le budget et le calendrier sont-ils réellement engagés ?",
            "Ces domaines correspondent directement aux quatre principes : données et critères de succès alimentent les evals ; l'accès à l'infrastructure permet l'infrastructure possédée ; l'engagement rend l'horloge fixe réelle.",
          ],
        },
        {
          h2: "Lire votre score",
          body: [
            "Si vous êtes fort sur les cinq, un MVP Launch peut démarrer en confiance et le prix fixe est peu risqué. Si les données ou les critères de succès sont faibles, c'est exactement ce sur quoi travaille un Blueprint Sprint — son plan est construit à partir de vos problèmes et de vos données —, transformant un « pas encore » en « prêt ».",
            "Si la lacune est l'alignement ou l'engagement, corrigez cela avant de dépenser le moindre euro en ingénierie. Aucune méthodologie ne survit à un build que l'organisation n'a pas réellement engagé.",
          ],
        },
        {
          h2: "Que faire du résultat",
          body: [
            "Un score fort signifie que votre prochaine étape est un Blueprint Sprint pour verrouiller le périmètre et chiffrer le MVP Launch — simple, car vous êtes déjà prêt. Un score mitigé signifie que le Blueprint Sprint fait double emploi : il comble les lacunes de préparation et produit le plan de build.",
            "Dans tous les cas, la liste a fait son travail si elle a déplacé un problème de la semaine trois d'un build à la semaine qui le précède.",
          ],
        },
        {
          h2: "Comment les cinq domaines se compensent entre eux",
          body: [
            "La liste se lit comme cinq scores indépendants, mais en pratique ils interagissent, et c'est dans ces interactions que se joue le vrai jugement. La force d'un domaine peut compenser la faiblesse d'un autre — ou la révéler. Un décideur engagé au calendrier dégagé peut remettre vite des données en désordre en état, donc un « non » sur les données accompagné d'un « oui » solide sur l'alignement des parties prenantes est une position récupérable. L'inverse ne l'est pas : des données impeccables derrière un comité sans propriétaire restent en général inutilisées, car personne n'a le pouvoir de décider ce que signifie « assez bon ».",
            "Les deux domaines qui ne peuvent pas être compensés sont l'alignement des parties prenantes et l'engagement. Ils sont en amont de tout le reste — ce sont eux qui financent le travail qui comble les autres lacunes. Les données, les critères de succès et l'accès à l'infrastructure sont tous des choses qu'un Blueprint Sprint peut résoudre, car ce sont des problèmes d'ingénierie et d'information. L'alignement et l'engagement sont organisationnels, et aucune dose de méthode ne s'y substitue. Si vous pesez un score mitigé, pondérez fortement ces deux-là et traitez les trois techniques comme comblables.",
            "Il existe aussi un couplage caché entre les données et les critères de succès : on ne peut souvent pas écrire une définition mesurable de « fonctionne » avant d'avoir regardé des données représentatives, et on ne peut pas juger si ses données sont assez bonnes avant de savoir ce qu'on cherche à mesurer. C'est l'œuf et la poule, et c'est exactement pourquoi le Blueprint Sprint traite les deux dans les mêmes deux semaines plutôt que séquentiellement — la définition du terminé et l'évaluation des données s'élaborent ensemble parce que chacune dépend de l'autre.",
          ],
        },
        {
          h2: "Cas limites où la règle simple induit en erreur",
          body: [
            "La règle — fort sur cinq, on construit ; faible sur deux ou plus, on diagnostique d'abord — tient dans le cas ordinaire, mais quelques situations la cassent, et il vaut la peine de les nommer franchement. La première est le faux « oui » sur les données. Beaucoup d'opérateurs se notent forts parce que les données existent quelque part, pour découvrir en semaine deux qu'elles ne sont pas étiquetées, incohérentes entre systèmes, ou bloquées derrière un export que le juridique met six semaines à approuver. Exister n'est pas la même chose qu'accessible-et-représentatif ; si vous ne pouvez pas mettre un échantillon devant un ingénieur cette semaine, notez-le honnêtement « pas encore ».",
            "La deuxième est le faux « oui » sur les critères de succès. Une cible comme « réduire le temps de traitement » semble mesurable mais n'est pas un eval — c'est un résultat sans définition par entrée de ce qu'est une bonne réponse. Le vrai test est plus étroit : pour une seule entrée représentative, pouvez-vous dire ce que le système devrait produire et comment vous jugeriez s'il l'a fait ? Si vous ne le pouvez pas, vous avez un objectif métier, pas un critère de succès, et la lacune est plus grande que ne le suggère le score.",
            "Le troisième cas limite est l'inverse : un cinq sur cinq parfait sur un problème trop petit pour nécessiter le moindre MVP Launch. La préparation mesure si vous pouvez construire, pas si vous devriez. Une entreprise pleinement prête avec un problème d'une semaine est mieux servie par un travail étroitement cadré que par le paiement d'une horloge dont elle n'a pas besoin — et un Blueprint Sprint honnête le dira plutôt que de pousser le MVP Launch.",
          ],
        },
        {
          h2: "Les façons les plus courantes de mal utiliser cette liste",
          body: [
            "Le premier mauvais usage est de noter avec optimisme pour justifier une décision déjà prise. La liste ne fonctionne comme diagnostic que si vous la laissez renvoyer une réponse inconfortable ; notée pour confirmer un build auquel vous vous êtes déjà engagé en interne, elle devient du théâtre. La discipline est de traiter chaque « oui » comme une affirmation qu'il vous faudrait défendre par des preuves en semaine un — si vous peiniez à produire ces preuves, c'est un « non ».",
            "Le deuxième est de traiter les cinq domaines comme une porte à franchir une fois plutôt qu'un état à maintenir. La préparation peut se dégrader : le propriétaire responsable est réaffecté, le budget est réalloué en milieu de trimestre, la source de données que vous aviez évaluée est migrée. Un score pris trois mois avant le démarrage d'un build peut être périmé au moment où l'horloge démarre. Refaites-le près de la date de démarrage réelle, car le coût d'une condition préalable qui a discrètement expiré est le même qu'elle n'ait jamais été là ou qu'elle ait simplement disparu.",
            "Le troisième mauvais usage est d'utiliser la liste pour noter un prestataire plutôt que vous-même. Elle est conçue pour évaluer votre côté de la mission — les conditions préalables que vous contrôlez. La méthode du prestataire, sa discipline d'evals et sa posture sur l'infrastructure sont une question distincte. Un score de préparation fort et un prestataire faible produisent quand même un mauvais build ; la liste retire la moitié du risque qui vous appartient, pas celle qui appartient à qui vous embauchez.",
          ],
        },
        {
          h2: "Comment le résultat alimente le Blueprint Sprint",
          body: [
            "La liste n'est pas un substitut au Blueprint Sprint — c'est l'entrée qui détermine ce que le Blueprint Sprint vous coûte en temps et en attention. Un cinq sur cinq net ne signifie pas que vous sautez le cadrage ; il signifie que le Blueprint Sprint de deux semaines passe son temps à confirmer et verrouiller plutôt qu'à découvrir, et que le prix du MVP Launch donné après la démo repose sur une base plus solide. Un score mitigé signifie que les mêmes deux semaines font double emploi, comblant les conditions préalables ouvertes et produisant le plan de build en une seule passe, ce qui est précisément ce que le Blueprint Sprint est cadré pour absorber.",
            "Ce qui change entre les deux cas, c'est où va l'effort du Blueprint Sprint, pas le fait que vous en ayez besoin. Avec des données et des critères solides, le Blueprint Sprint se concentre sur le plan et la démo ; avec des faibles, il passe ses premiers jours sur l'accès aux données et à transformer un objectif métier en une définition scorable du « terminé ». Dans les deux cas, le livrable est le même — un plan, une feuille de route et une démo fonctionnelle à tester, suivis d'un prix fixe de MVP Launch — mais le score de préparation vous dit à l'avance quelles conversations seront difficiles.",
            "C'est aussi pourquoi le Blueprint Sprint rend le MVP Launch prévisible : au moment où le Blueprint Sprint se termine, les lacunes de préparation qui auraient autrement émergé en cours de build ont déjà été résolues ou nommées. La limite honnête de la liste est qu'elle ne peut pas faire cette résolution elle-même — elle peut seulement vous dire si le Blueprint Sprint sera une confirmation ou un vrai travail de fond. Les deux sont des points de départ légitimes ; le seul mauvais geste est de démarrer l'horloge du MVP Launch avec les lacunes encore ouvertes.",
          ],
        },
      ],
      faq: [
        {
          q: "Qu'est-ce qui rend une entreprise prête pour un build IA ?",
          a: "La force sur cinq domaines : des données représentatives et accessibles, un décideur unique responsable, des critères de succès mesurables, un accès rapide à l'infrastructure dans votre environnement, et un engagement réel de budget et de calendrier.",
        },
        {
          q: "Et si nos données ne sont pas prêtes ?",
          a: "Alors un Blueprint Sprint d'abord. Construire la suite d'evals nécessite des données représentatives ; si elles manquent ou sont en désordre, le Blueprint Sprint le fait remonter et définit ce qui est nécessaire avant qu'un MVP Launch à prix fixe ait du sens.",
        },
        {
          q: "Faut-il des métriques de succès avant de démarrer ?",
          a: "Oui — ou un Blueprint Sprint pour les définir. « Fonctionne » doit être mesurable avant un build, car la suite d'evals et le prix fixe s'écrivent dessus. Un succès indéfini est la cause la plus courante de projets IA sans fin.",
        },
        {
          q: "Pourquoi l'alignement des parties prenantes compte-t-il autant ?",
          a: "Parce qu'un build avec un comité et sans propriétaire unique cale sur les décisions. Un décideur unique responsable garde une horloge fixe réaliste ; un build que l'organisation n'a pas vraiment engagé dérapera quelle que soit la méthode.",
        },
        {
          q: "Quelle est l'étape suivante après la liste ?",
          a: "Un Blueprint Sprint de deux semaines — une confirmation si votre score est fort, ou faisant double emploi pour combler les lacunes et produire le plan de build si votre score est mitigé.",
        },
        {
          q: "Pouvons-nous démarrer un MVP Launch avec un seul domaine faible, ou tout doit-il être au vert d'abord ?",
          a: "Un seul domaine faible est généralement comblable sans retarder le MVP Launch, surtout s'il s'agit de l'un des trois techniques — données, critères de succès ou accès à l'infrastructure. Comblez-le d'abord s'il est rapide ; sinon le Blueprint Sprint le résout dans le cadre du cadrage. Les domaines sur lesquels vous ne pouvez pas démarrer faible sont l'alignement des parties prenantes et l'engagement, car aucune méthode ne compense une organisation qui n'a pas vraiment décidé de construire.",
        },
        {
          q: "Combien de temps la préparation dure-t-elle une fois acquise ?",
          a: "Traitez la préparation comme un état, pas comme un laissez-passer permanent. Elle peut se dégrader quand un propriétaire est réaffecté, qu'un budget est réalloué en milieu de trimestre, ou qu'une source de données est migrée. Un score pris des mois avant le démarrage du travail peut être périmé au moment où l'horloge démarre, alors refaites la liste près de la date de démarrage réelle — une condition préalable qui a discrètement expiré coûte autant qu'une qui n'a jamais été là.",
        },
        {
          q: "Nous avons un score fort sur les cinq — avons-nous quand même besoin d'un Blueprint Sprint ?",
          a: "Oui, mais il est moins risqué. Un score fort ne supprime pas le besoin du plan et de la démo fonctionnelle sur lesquels repose le prix fixe du MVP Launch ; il signifie que le Blueprint Sprint confirme et verrouille plutôt qu'il ne découvre. Passer directement à un MVP Launch à prix fixe sans cette étape signifie que le prix est une supposition, aussi prêt soyez-vous.",
        },
        {
          q: "Un score parfait signifie-t-il qu'un MVP Launch est le bon choix ?",
          a: "Pas nécessairement. La liste mesure si vous pouvez construire, pas si vous devriez. Une entreprise pleinement prête avec un problème qui ne demande qu'une semaine de travail est mieux servie par un travail étroitement cadré que par le paiement d'une horloge dont elle n'a pas besoin. La préparation est une condition préalable à un MVP Launch, pas un argument en sa faveur — un Blueprint Sprint honnête vous dira si votre problème est plus petit que la mission.",
        },
      ],
    },
  },

  guides: {
    "ai-consulting-cost-mid-market-companies": {
      navLabel: "Coût du conseil en IA",
      seoTitle: "Coût du conseil en IA pour le mid-market · PRIONATION",
      metaDescription:
        "Ce que coûtent réellement les missions IA pour les entreprises dirigées par leur propriétaire — Blueprint Sprint, MVP Launch et Development Partner, les trois modèles comparés, et où se cachent les coûts.",
      badge: "Guide · Tarifs",
      tldr: "Chez PRIONATION, une mission IA commence par un Blueprint Sprint de deux semaines à 300 € ; le MVP Launch d'un mois est à prix fixe, donné après la démo ; et la phase Development Partner dure de trois à six mois, facturée mensuellement. Le chiffre qui compte plus que le prix affiché est le modèle de tarification, car il détermine qui porte le risque quand le travail s'avère plus difficile que prévu.",
      h1: "Coût du conseil en IA pour les entreprises mid-market",
      intro: [
        "La réponse honnête à « combien coûte le conseil en IA ? » pour une entreprise dirigée par son propriétaire, de 20 à 200 salariés, commence par un petit chiffre fixe — et un avertissement : ce chiffre est la partie la moins importante. La façon dont le travail est facturé compte plus que le chiffre, car elle décide qui absorbe la variance inévitable.",
        "Ce guide donne les vrais chiffres, compare les trois modèles de tarification et nomme les coûts que les prestataires ont tendance à taire au départ.",
      ],
      sections: [
        {
          h2: "Les vrais chiffres",
          body: [
            "La structure de PRIONATION est fixe et publique : un Blueprint Sprint à 300 € sur deux semaines produit un plan et une feuille de route à partir de vos problèmes et de vos données la première semaine, et une démo fonctionnelle à tester la deuxième ; un MVP Launch sur un mois, à un prix fixe donné après la démo, met en place le système, connecte vos outils et lance la première version ; une phase Development Partner de trois à six mois, facturée mensuellement, couvre le support, les corrections issues des retours et les nouvelles fonctionnalités.",
            "Le Blueprint Sprint se paie pour moitié au départ et pour moitié quand la démo est prête. Les 300 € sont déduits du MVP, et vous gardez le plan, la feuille de route et la démo même si vous arrêtez.",
          ],
        },
        {
          h2: "Les trois modèles de tarification",
          body: [
            "Le travail IA se vend de trois façons. L'horaire ou la régie reporte tout le risque d'imprévisibilité sur vous — le compteur tourne, que le travail converge ou non. Le périmètre fixe chiffre un résultat défini, donc le prestataire porte la variance. Le Retainer achète une capacité continue à un tarif mensuel prévisible.",
            "Le point structurel : la régie récompense le prestataire quand le travail dure plus longtemps. Le périmètre fixe ne fonctionne que si le prestataire a une méthode qui élimine la variance — c'est pourquoi prix fixe et méthodologie sont inséparables.",
          ],
        },
        {
          h2: "Où se cachent les coûts cachés",
          body: [
            "Les coûts que les prestataires minimisent sont la montée en compétence, l'intégration et l'enfermement. La montée en compétence, ce sont les semaines facturées pendant qu'une équipe apprend votre domaine. L'intégration, c'est le travail ingrat de connexion à vos vrais systèmes, souvent cadré vaguement et facturé à mesure qu'il s'étend. L'enfermement, c'est le coût différé d'un système que vous ne pouvez ni exploiter ni quitter sans le prestataire.",
            "Une mission à périmètre fixe avec infrastructure possédée élimine les trois : montée en compétence et intégration sont dans le prix fixe, et il n'y a rien dont s'enfermer puisque vous détenez tout.",
          ],
        },
        {
          h2: "Comment budgéter",
          body: [
            "Budgétez d'abord le Blueprint Sprint — il est petit, et c'est lui qui rend le prix du MVP Launch fiable. Traitez tout prestataire qui chiffre un prix de build fixe sans étape de cadrage comme devinant, ou prévoyant de facturer la différence plus tard.",
            "Pour le coût total de possession, comptez ce que vous gardez : avec une infrastructure possédée, le build est un actif que votre équipe peut exploiter, pas un abonnement au système d'autrui.",
          ],
        },
        {
          h2: "Comparer des devis qui ne sont pas comparables",
          body: [
            "Le plus difficile dans une décision d'achat IA est rarement le chiffre affiché — c'est que deux devis pour le « même » projet décrivent des choses différentes. Les 30 000 € d'un prestataire couvrent un prototype fonctionnel ; ceux d'un autre couvrent un système de production avec evals, télémétrie et passation. Aucun ne ment, mais ils ne sont pas comparables, et un tableau côte à côte de tarifs journaliers masque précisément la différence qui compte. La seule façon de comparer honnêtement est de normaliser sur le livrable, pas sur le prix : ce qui tourne en production à la fin, qui le détient, et comment le « terminé » est défini.",
            "Une méthode pratique consiste à écrire d'abord votre propre définition du terminé — le flux de travail, le critère de succès mesurable, les systèmes à connecter — et à demander à chaque prestataire de chiffrer face à cette seule spécification. Quand le livrable est fixe, les prix deviennent comparables et les écarts deviennent visibles : un devis très en dessous des autres omet généralement l'intégration, les evals ou la propriété, et cette omission est un coût que vous paierez plus tard plutôt qu'une économie. C'est la même discipline qu'applique un Blueprint Sprint, et c'est pourquoi un prix donné après un Blueprint Sprint est plus fiable qu'un prix donné à froid.",
            "La limite honnête est qu'aucune spécification n'élimine tout jugement — une équipe moins chère peut simplement être plus efficace, et une plus chère peut gonfler ses chiffres. Mais un livrable fixe transforme un vague « qui est le moins cher ? » en un précis « qu'achète réellement chaque prix ? », et cette question trouve presque toujours sa réponse une fois les livrables posés côte à côte.",
          ],
        },
        {
          h2: "Le coût du devis bon marché",
          body: [
            "Le devis le plus bas est fréquemment la mission la plus chère, car l'écart entre lui et les autres est rarement de la marge — c'est du périmètre discrètement laissé de côté. Un prix qui omet l'échafaudage d'evals livre un système dont personne ne peut prouver le bon fonctionnement ; un prix qui omet la télémétrie livre un système que personne ne peut déboguer ; un prix qui omet l'infrastructure possédée livre une dépendance que vous payez indéfiniment via un frais d'hébergement ou de « plateforme ». Le chiffre bon marché achète le build et reporte le reste en coûts qui surgissent après la signature du contrat, quand votre rapport de force est au plus bas.",
            "Le motif à surveiller est le prix fixe chiffré sans étape de cadrage. Un prestataire qui nomme un chiffre de build avant de cartographier vos données, vos points d'intégration et votre définition du « fonctionnel » absorbe soit un risque caché qu'il renégociera plus tard, soit prévoit de basculer en régie dès que le travail s'avère plus dur que ne le suggérait la démo. Les deux voies aboutissent au même endroit : le chiffre annoncé était un argument marketing, pas un engagement, et le vrai coût se découvre en cours de route.",
            "Ce que cela ne peut pas corriger, c'est un acheteur qui optimise pour la ligne la plus basse d'un devis sans regarder ce qu'elle contient. La parade est de chiffrer le coût total de possession, pas le build seul — compter les frais récurrents, le travail à refaire et le coût de sortie — et de traiter un devis suspectement bas comme une question à poser plutôt qu'une économie à empocher.",
          ],
        },
        {
          h2: "Le coût total de possession sur un horizon pluriannuel",
          body: [
            "Un build est une ligne unique ; la possession est une ligne récurrente, et les deux se comportent très différemment sur trois à cinq ans. Un système loué — hébergé par le prestataire, avec la logique dans une couche propriétaire — a un prix d'entrée bas et un frais mensuel sans fin, plus un coût de sortie qui croît plus vous restez. Un système possédé a un coût de build visible plus élevé, puis un coût de fonctionnement que vous contrôlez : l'usage du fournisseur de modèle, l'hébergement sur vos propres comptes, et la maintenance que vous choisissez, qu'il s'agisse d'un Development Partner optionnel ou de votre propre équipe. Sur un horizon pluriannuel, la ligne récurrente domine la comparaison, et l'option louée d'apparence moins chère est fréquemment plus coûteuse dès la deuxième année.",
            "La variable que la plupart des acheteurs sous-estiment est la sortie. Avec un système loué, partir signifie reconstruire, car rien de portable ne vous suit. Avec une infrastructure possédée — code dans votre dépôt, infrastructure définie comme du code, comptes de modèle et télémétrie à vos noms — le coût de sortie est quasiment nul, et cette liberté vaut de l'argent réel même si vous ne l'utilisez jamais. Dans ce modèle, un Development Partner est un choix fait sur la valeur plutôt qu'un frais auquel on ne peut échapper, ce qui garde le coût continu honnête : la phase dure de trois à six mois, est facturée mensuellement, et vous possédez le code, les comptes et tous les identifiants du début à la fin.",
            "Modéliser correctement le coût total de possession recadre aussi le chiffre du build lui-même. Un build à prix fixe qui produit un actif que votre équipe peut exploiter n'est pas le même type de dépense que la même somme payée pour accéder à un système que vous ne détenez jamais — le premier apparaît une fois au bilan comme quelque chose que vous possédez, le second se répète à jamais comme quelque chose que vous louez.",
          ],
        },
        {
          h2: "Ce qu'il faut demander à un prestataire avant de vous engager",
          body: [
            "Les questions les plus utiles sur le prix ne portent pas du tout sur le chiffre. Demandez qui détient le code, les comptes cloud et les clés de modèle à la fin — si la réponse est « nous l'hébergeons pour vous », le prix affiché est un droit d'entrée à un abonnement, pas le coût d'un actif. Demandez comment le « terminé » est défini et mesuré — s'il n'y a pas de suite d'evals, il n'y a pas de ligne d'arrivée convenue, et tout prix fixe chiffré face à une arrivée indéfinie est une supposition. Demandez ce qui se passe si la qualité de production dérive après le lancement — une vraie garantie nomme un seuil mesurable et une fenêtre ; un vague « nous vous accompagnerons » n'est pas un engagement opposable à qui que ce soit.",
            "Posez ensuite directement la question des incitations : selon votre modèle, gagnez-vous plus en terminant ou en continuant ? La réponse révèle si l'intérêt du prestataire est aligné avec le vôtre avant qu'une seule ligne ne soit écrite. Associez-la à une demande de voir l'étape de cadrage — un prestataire confiant dans un prix fixe aura un mécanisme, comme un sprint de cadrage payant, qui cartographie la variance avant de s'engager sur un chiffre, et saura expliquer pourquoi le prix tient plutôt que de vous demander de croire qu'il tiendra.",
            "Un signal d'alarme à nommer clairement : un prestataire qui résiste à chacune de ces questions, ou qui n'y répond que par des assurances plutôt que par un mécanisme. La propriété, les evals et une étape de cadrage ne sont pas des options premium — ce sont la structure qui rend un prix fixe honnête, et leur absence n'est pas une remise mais une facture différée.",
          ],
        },
      ],
      faq: [
        {
          q: "Combien coûte le conseil en IA pour une entreprise mid-market ?",
          a: "Chez PRIONATION : 300 € pour un Blueprint Sprint de deux semaines, puis un MVP Launch d'un mois à un prix fixe donné après la démo, puis une phase Development Partner de trois à six mois, facturée mensuellement. Chiffré en euros.",
        },
        {
          q: "Pourquoi le modèle de tarification importe-t-il plus que le prix ?",
          a: "Parce qu'il décide qui porte le risque quand le travail est plus dur que prévu. La régie met ce risque sur vous et récompense le prestataire qui prend plus de temps ; le périmètre fixe le met sur le prestataire, mais ne fonctionne qu'avec une vraie méthode.",
        },
        {
          q: "Quels sont les coûts cachés des missions IA ?",
          a: "La montée en compétence (semaines facturées pendant l'apprentissage), l'intégration (travail de connexion cadré vaguement qui s'étend) et l'enfermement (un système que vous ne pouvez exploiter ni quitter). Le périmètre fixe avec infrastructure possédée élimine les trois.",
        },
        {
          q: "Pourquoi commencer par un Blueprint Sprint ?",
          a: "Parce qu'il rend le prix du MVP Launch fiable. Un prix de build fixe chiffré sans étape de cadrage est une supposition. Le Blueprint Sprint produit le plan, la feuille de route et la démo fonctionnelle sur lesquels le prix repose.",
        },
        {
          q: "Que peut-on annuler, et que garde-t-on ?",
          a: "Le Blueprint Sprint n'oblige pas à poursuivre vers un MVP Launch : vous gardez le plan, la feuille de route et la démo même si vous arrêtez, et si vous continuez, les 300 € sont déduits du MVP. La phase Development Partner dure de trois à six mois et est facturée mensuellement.",
        },
        {
          q: "Comment comparer équitablement des devis de conseil en IA ?",
          a: "Normalisez sur le livrable, pas sur le tarif journalier. Écrivez une seule définition du terminé — le flux de travail, un critère de succès mesurable et les systèmes à connecter — et demandez à chaque prestataire de chiffrer face à elle. Quand le livrable est fixe, les prix deviennent comparables, et un devis très en dessous des autres révèle généralement des evals, une intégration ou une propriété manquantes plutôt qu'une vraie économie.",
        },
        {
          q: "Pourquoi le devis le moins cher peut-il coûter le plus ?",
          a: "Parce que l'écart est généralement du périmètre omis, pas de la marge. Un prix bas qui saute l'échafaudage d'evals, la télémétrie ou l'infrastructure possédée reporte ces coûts au-delà de la signature, là où votre rapport de force est au plus bas. Méfiez-vous surtout d'un prix de build fixe chiffré sans étape de cadrage — soit il cache un risque à renégocier plus tard, soit il prévoit de basculer en régie quand le travail devient dur.",
        },
        {
          q: "Quel est le coût total de possession d'un système IA sur plusieurs années ?",
          a: "Sur trois à cinq ans, la ligne récurrente domine. Un système loué a un prix d'entrée bas mais un frais mensuel sans fin et un coût de sortie qui croît. Un système possédé coûte plus cher de façon visible au départ, puis tourne sur des coûts que vous contrôlez — usage des modèles, votre propre hébergement, un Development Partner optionnel — avec un coût de sortie quasiment nul. La voie de la possession est fréquemment moins chère dès la deuxième année.",
        },
        {
          q: "Que faut-il demander à un prestataire avant de s'engager sur un prix ?",
          a: "Demandez qui détient le code, les comptes cloud et les clés de modèle à la fin ; comment le « terminé » est défini et mesuré ; et ce qui se passe si la qualité dérive après le lancement. Puis demandez directement : selon votre modèle, gagnez-vous plus en terminant ou en continuant ? Un prestataire confiant dans son prix fixe montrera une étape de cadrage qui cartographie la variance avant de chiffrer, pas seulement des assurances.",
        },
      ],
    },

    "scoping-ai-build-engagement": {
      navLabel: "Cadrer un build IA",
      seoTitle: "Comment cadrer un build IA · PRIONATION",
      metaDescription:
        "Les six composants que tout document de périmètre IA doit contenir avant de parler à un prestataire — avec bons et mauvais exemples — et les erreurs de cadrage qui tuent les projets.",
      badge: "Guide · Cadrage",
      tldr: "Un bon périmètre IA a six composants : la cible de flux de travail, la métrique de succès, un inventaire des données, les points d'intégration, les contraintes et un repère de calendrier. La plupart des projets IA échoués étaient sous-cadrés sur l'un d'eux avant la signature. Ce guide montre à quoi ressemblent le bon et le mauvais pour chacun.",
      h1: "Comment cadrer un build IA",
      intro: [
        "Le meilleur prédicteur de la réussite d'un build IA est la qualité du périmètre écrit avant son démarrage. Un périmètre vague n'est pas un problème de paperasse — c'est le mécanisme par lequel les budgets doublent et les calendriers dérapent.",
        "Ce guide décompose le périmètre en six composants, avec un bon et un mauvais exemple pour chacun, afin de tester un périmètre avant de vous engager.",
      ],
      sections: [
        {
          h2: "Pourquoi le périmètre décide du résultat",
          body: [
            "Le travail IA comporte plus d'incertitude inhérente que le logiciel ordinaire, donc un périmètre flou se compose plus vite. Quand « construire un assistant IA » est le périmètre, chaque partie comble les vides avec une hypothèse différente, et l'écart devient un litige dès l'arrivée de la facture.",
            "Un bon périmètre n'élimine pas l'incertitude ; il la localise. Il dit exactement ce qui est construit, comment le succès est mesuré, et ce qui est explicitement hors champ — pour que les inconnues restantes soient petites et nommées.",
          ],
        },
        {
          h2: "Les six composants",
          body: [
            "1) Cible de flux — l'opération précise modifiée, pas une capacité. 2) Métrique de succès — une définition mesurable du terminé. 3) Inventaire des données — quelles données existent, où et dans quel état. 4) Points d'intégration — les systèmes exacts à connecter. 5) Contraintes — résidence des données, latence, budget, non-négociables. 6) Repère de calendrier — une date fixe qui rythme le travail.",
            "Chacun correspond à du concret : la métrique de succès devient la suite d'evals ; l'inventaire des données détermine la faisabilité ; les points d'intégration sont là où se cache l'essentiel du coût caché.",
          ],
        },
        {
          h2: "Bon périmètre vs mauvais périmètre",
          body: [
            "Mauvais : « Utiliser l'IA pour améliorer le support client. » Bon : « Rédiger les premières réponses pour les tickets de facturation, notées sur un jeu de référence de 200 tickets, intégrées à notre service d'assistance, sans que les données client ne quittent notre cloud, en production en six semaines. » Le second est constructible et chiffrable ; le premier est une invitation à facturer à l'heure.",
            "Le test de toute ligne de périmètre : deux prestataires la chiffreraient-ils pareil ? Sinon, la ligne est trop vague pour s'y engager.",
          ],
        },
        {
          h2: "Les erreurs qui tuent les projets",
          body: [
            "Les erreurs de cadrage fatales sont : définir une capacité au lieu d'un flux ; laisser le succès indéfini ; découvrir après signature que les données sont inutilisables ; et traiter l'intégration comme un détail. Chacune transforme une mission fixe en mission ouverte.",
            "Un Blueprint Sprint existe pour produire exactement ce périmètre — mais vous pouvez en faire une grande part vous-même d'abord, et arriver à la conversation avec les inconnues déjà réduites.",
          ],
        },
        {
          h2: "Comment le périmètre se relie aux quatre principes",
          body: [
            "Le périmètre n'est pas une formalité d'achat qui précède la vraie ingénierie ; c'est le premier acte d'ingénierie, et chacun de ses six composants alimente directement l'un des quatre principes de la méthodologie. La métrique de succès devient la suite d'evals — les evals avant les fonctionnalités ne fonctionnent que si le périmètre nomme déjà à quoi ressemble le « fonctionnel » en chiffres. L'inventaire des données et les points d'intégration décident où la télémétrie doit être instrumentée, car on ne peut pas enregistrer la qualité sur un chemin que le périmètre n'a jamais tracé. Les contraintes — résidence des données, latence, budget — déterminent la forme de l'infrastructure possédée, puisqu'elles dictent quel cloud, quels comptes de modèle et quel stockage le système doit utiliser.",
            "Le repère de calendrier est ce qui rend possible une pod légère sur une horloge fixe. Une petite pod senior travaillant sur une horloge fixe ne peut s'engager sur une date que si le périmètre a borné ce sur quoi elle s'engage. Pris dans l'autre sens, c'est un test utile de votre propre périmètre : prenez chaque ligne et demandez quel principe elle sert. Si une ligne ne correspond à aucun d'eux — si elle ne définit pas le terminé, ni ne nomme où mesurer, ni ne façonne ce que vous possédez, ni ne rythme l'horloge — c'est probablement de la décoration, et la décoration dans un périmètre est là où le coût s'accumule en silence.",
            "C'est aussi pourquoi la méthodologie d'un prestataire et votre périmètre ne peuvent pas être évalués séparément. Un périmètre écrit pour un prestataire sans discipline d'evals dérivera quand même, car il n'y a rien en aval pour tenir la métrique de succès responsable. Le périmètre le plus solide au monde ne peut pas sauver un modèle de livraison qui profite de la poursuite du travail — et la pod la plus légère et la plus disciplinée ne peut pas sauver un périmètre qui n'a jamais dit ce que terminé signifie.",
          ],
        },
        {
          h2: "Les questions à poser à un prestataire avant de signer",
          body: [
            "Un périmètre se teste dans la conversation qui le suit, et les questions qu'un prestataire vous renvoie en disent plus que la proposition qu'il envoie. La première chose à sonder est la métrique de succès : demandez comment il compte transformer votre définition du terminé en quelque chose d'automatisé et de reproductible. Un prestataire sérieux parlera d'un jeu de référence, de grilles de notation et de seuils ; un plus faible vous rassurera en disant qu'il « le saura quand il le verra », ce qui est précisément l'ouverture indéfinie que le bon périmètre existe pour empêcher. Demandez aussi ce qu'il refuserait de chiffrer tant qu'il n'a pas vu vos données — un prestataire qui chiffre n'importe quel périmètre sans rien voir gonfle lourdement ou prévoit de facturer la différence plus tard.",
            "La deuxième série de questions porte sur la variance et sur ce qui se passe quand le build s'avère plus difficile que prévu. Demandez directement : sous votre modèle, gagnez-vous plus en terminant ou en continuant ? Demandez ce que produit l'étape de cadrage, si le prix est fixé par rapport à elle, et comment le « terminé » est mesuré. Les réponses honnêtes ici sont précises — un prix fixe chiffré seulement après une étape de cadrage, une définition du terminé mesurée par rapport à des seuils d'evals convenus, un énoncé clair de ce qui est hors périmètre. Le flou dans les réponses est l'annonce d'un flou dans la facture.",
            "Enfin, demandez ce que vous détiendrez quand la mission se termine. Où vivra le code, quel compte cloud l'exécute, qui possède les clés de modèle et le magasin de télémétrie. Les réponses distinguent un bâtisseur d'un propriétaire bailleur — et la distinction compte le plus précisément quand la relation se passe bien, car c'est là qu'un acheteur est le moins enclin à vérifier. Cadrez la sortie avant de cadrer le build ; il est bien moins coûteux de négocier la propriété à l'entrée que d'en découvrir l'absence à la sortie.",
          ],
        },
        {
          h2: "Séquencer le périmètre : que régler en premier",
          body: [
            "Les six composants ne sont pas d'égale urgence, et tenter de tous les perfectionner en parallèle est en soi une erreur de cadrage. Il existe un ordre qui dérisque le travail le plus vite. Réglez d'abord l'inventaire des données, car c'est le composant le plus susceptible d'être erroné d'une façon qui invalide tout l'aval — une cible de flux et une métrique de succès bâties sur des données qui s'avèrent incomplètes, inaccessibles ou juridiquement grevées sont des réponses sophistiquées à la mauvaise question. Confirmez que les données existent, que vous pouvez les utiliser légalement et qu'elles sont représentatives de la production avant d'investir un effort ailleurs.",
            "Les données confirmées, fixez la cible de flux et la métrique de succès ensemble, car elles se contraignent mutuellement : la métrique n'a de sens que face à une opération précise, et l'opération ne vaut la peine d'être changée que si son succès peut être mesuré. Cartographiez ensuite les points d'intégration, là où se cache d'ordinaire le plus gros coût non budgété — le travail ingrat de se connecter à des systèmes qui ne se comportent en rien comme leur documentation. Les contraintes et le repère de calendrier viennent en dernier non parce qu'ils comptent le moins, mais parce qu'ils sont les plus faciles à énoncer une fois la substance réglée ; une date et une règle de résidence sont rapides à écrire et rapides à vérifier.",
            "La limite honnête de faire cela vous-même est le travail sur les données et l'intégration. Vous pouvez écrire une cible de flux solide, une métrique de succès testable et un ensemble clair de contraintes sans prestataire dans la pièce. Ce que vous ne pouvez généralement pas résoudre seul, c'est de savoir si les données soutiendront vraiment la métrique et si les intégrations sont aussi propres qu'elles en ont l'air — et c'est exactement cette incertitude que le Blueprint Sprint de deux semaines est conçu pour lever avant que le prix du MVP Launch soit donné.",
          ],
        },
        {
          h2: "Idées reçues courantes sur le cadrage",
          body: [
            "L'idée reçue la plus tenace est qu'un périmètre détaillé ralentit un projet — que fixer tout avant le build est une charge bureaucratique qui retarde le travail intéressant. C'est l'inverse pour l'IA en particulier, car l'incertitude qu'un périmètre flou laisse irrésolue ne disparaît pas ; elle est simplement reportée à un moment où il est bien plus coûteux de l'affronter. Une métrique de succès laissée vague à la signature devient un litige à la livraison. Une intégration supposée au cadrage devient quinze jours de travail imprévu au build. Le détail n'est pas le coût ; c'est ce qui empêche le coût.",
            "Une deuxième idée reçue est qu'un périmètre plus long est un meilleur périmètre. La longueur n'est pas le signal — la testabilité l'est. Une page de lignes constructibles et chiffrables vaut mieux que dix pages d'aspirations, et bourrer un périmètre de capacités dont le projet n'a pas besoin est un moyen sûr de gonfler à la fois le devis et la surface de risque. La discipline est soustractive : un bon périmètre est autant un relevé de ce qui est explicitement hors champ que de ce qui est dedans. Nommer les exclusions clairement est ce qui maintient honnête une horloge fixe.",
            "La troisième idée reçue est qu'un périmètre est figé une fois signé. En pratique, le périmètre est une contrainte vivante que la télémétrie et les evals maintiennent honnête — la métrique de succès convenue au départ est l'étalon auquel les données de production sont ensuite mesurées, et une régression en dessous se mesure à ce même étalon plutôt que de rouvrir le périmètre. Ce qui ne doit pas bouger, c'est la définition du terminé ; ce qui peut s'apprendre, c'est comment la réalité se compare à elle. Traiter le périmètre comme un document ponctuel plutôt que comme un engagement mesuré, c'est ainsi que des missions bien parties dérivent quand même dans leur seconde moitié.",
          ],
        },
      ],
      faq: [
        {
          q: "Que doit contenir un document de périmètre IA ?",
          a: "Six composants : la cible de flux, une métrique de succès mesurable, un inventaire des données, les points d'intégration, les contraintes (résidence, latence, budget) et un repère de calendrier. Chacun élimine une classe de litige ultérieur.",
        },
        {
          q: "À quoi ressemble un bon périmètre IA ?",
          a: "Précis et testable : le flux exact, une définition mesurable du terminé, les systèmes à intégrer, les contraintes de données et une date fixe. Le test : deux prestataires le chiffreraient-ils à l'identique ?",
        },
        {
          q: "Quelle est l'erreur de cadrage la plus courante ?",
          a: "Définir une capacité (« utiliser l'IA pour le support ») au lieu d'un flux (« rédiger les premières réponses des tickets de facturation, notées sur un jeu de référence »). Les capacités ne se chiffrent ni ne se terminent ; les flux, oui.",
        },
        {
          q: "Quel est le lien entre le périmètre et la suite d'evals ?",
          a: "La métrique de succès du périmètre devient la suite d'evals. Un périmètre sans critère de succès mesurable ne peut produire d'evals, d'où des projets ouverts et contestés.",
        },
        {
          q: "Le Blueprint Sprint peut-il faire le cadrage pour nous ?",
          a: "Oui — produire ce périmètre est exactement ce que livre le Blueprint Sprint de deux semaines, sous la forme d'un plan et d'une feuille de route, avec une démo fonctionnelle pour les mettre à l'épreuve. Faire le travail préparatoire vous-même d'abord permet au Blueprint Sprint d'aller plus loin en deux semaines.",
        },
        {
          q: "Qui doit écrire le périmètre — nous ou le prestataire ?",
          a: "Les deux, dans l'ordre. Vous pouvez écrire la cible de flux, la métrique de succès et les contraintes avant qu'aucun prestataire ne soit impliqué, ce qui affûte toute conversation qui suit. Ce que vous ne pouvez généralement pas finir seul, c'est de confirmer que les données soutiennent la métrique et que les intégrations sont propres — c'est ce que le Blueprint Sprint de deux semaines lève avant qu'un prix de MVP Launch soit donné. Arriver avec les inconnues déjà réduites permet au Blueprint Sprint d'aller plus loin en deux semaines.",
        },
        {
          q: "À quel point un périmètre IA doit-il être détaillé avant de parler à un prestataire ?",
          a: "Assez détaillé pour que deux prestataires le chiffrent pareil, et pas plus. Le signal est la testabilité, pas la longueur : une seule page de lignes constructibles et chiffrables vaut mieux que dix pages d'aspirations. Fixez le flux, le critère de succès mesurable et ce qui est explicitement hors champ. Laissez la faisabilité des données et la profondeur d'intégration comme inconnues nommées — c'est précisément ce qu'une étape de cadrage existe pour résoudre, et les deviner ne crée qu'une fausse précision.",
        },
        {
          q: "Quels signaux d'alerte de périmètre doivent nous faire renoncer à un prestataire ?",
          a: "Trois. Un prix de build fixe chiffré sans étape de cadrage est une devinette ou un plan pour facturer la différence plus tard. Un critère de succès que le prestataire décrit comme « on le saura quand on le verra » n'a aucun eval derrière et dérivera. Et un système qui vit dans le cloud, le dépôt ou les comptes de modèle du prestataire est un verrouillage par conception. Chaque signal d'alerte transforme une mission définie en mission ouverte.",
        },
        {
          q: "Le périmètre peut-il changer après le démarrage du MVP Launch ?",
          a: "La définition du terminé ne le devrait pas. C'est la seule chose dont le prix fixe et la suite d'evals dépendent tous deux — la déplacer en plein lancement et la mission devient ouverte. Ce qui peut changer, c'est votre compréhension de la façon dont la réalité se compare à cette définition, révélée par la télémétrie. Une régression en dessous des seuils convenus se mesure à cette même définition ; ce n'est pas une raison de la renégocier. Un véritable périmètre nouveau est un travail nouveau, chiffré séparément, non absorbé en silence dans l'horloge d'origine.",
        },
      ],
    },

    "fixed-price-vs-hourly-ai-consulting": {
      navLabel: "Prix fixe vs horaire",
      seoTitle: "Prix fixe vs horaire en conseil IA · PRIONATION",
      metaDescription:
        "Les quatre modèles de tarification IA, l'incitation que chacun crée pour le prestataire, et pourquoi le prix fixe en IA ne fonctionne que quand la méthodologie élimine la variance.",
      badge: "Guide · Modèles de prix",
      tldr: "Il y a quatre façons de payer le travail IA — horaire, périmètre fixe, par jalons et retainer — et chacune crée une incitation différente pour le prestataire. L'horaire récompense la lenteur ; le périmètre fixe récompense l'efficacité mais ne fonctionne qu'avec une vraie méthode. Choisir le modèle, c'est en réalité choisir quel intérêt est aligné avec le fait de terminer.",
      h1: "Prix fixe vs horaire en conseil IA : quel modèle vous protège",
      intro: [
        "La plupart des acheteurs comparent les prestataires IA sur le taux et les compétences. La comparaison la plus importante est le modèle de tarification, car le modèle décide si le prestataire profite de terminer ou de continuer.",
        "Ce guide expose les quatre modèles, l'incitation que chacun intègre, et pourquoi un prix fixe n'est digne de confiance que lorsqu'il y a une méthodologie derrière.",
      ],
      sections: [
        {
          h2: "Les quatre modèles",
          body: [
            "L'horaire / régie facture le temps passé, quel que soit le résultat. Le périmètre fixe chiffre un livrable défini pour un prix fixe. Le modèle par jalons lie le paiement à des livrables échelonnés. Le retainer achète une capacité continue contre un forfait mensuel.",
            "Chacun est légitime dans le bon contexte. L'erreur est de choisir un modèle sans voir l'incitation qu'il crée — car cette incitation façonne chaque décision du prestataire une fois le travail lancé.",
          ],
        },
        {
          h2: "L'incitation que chacun crée",
          body: [
            "L'horaire récompense le prestataire quand le travail dure plus longtemps — non par malhonnêteté, mais parce que le compteur et l'intérêt vont dans le même sens. Le périmètre fixe récompense l'efficacité : le prestataire garde le gain de terminer vite, donc son intérêt s'aligne avec le vôtre. Les jalons alignent le paiement sur l'avancement mais peuvent fragmenter un système en morceaux démontrables. Le retainer récompense une relation stable mais peut dériver sans mesure de valeur.",
            "La question à poser à tout prestataire est simple : sous votre modèle, gagnez-vous plus en terminant ou en continuant ?",
          ],
        },
        {
          h2: "Pourquoi le prix fixe en IA est différent",
          body: [
            "Le prix fixe est le modèle le plus aligné avec l'acheteur — mais c'est aussi celui que la plupart des prestataires ne peuvent honnêtement offrir en IA, car le travail IA comporte une variance qu'un prix fixe doit absorber. Offert sans méthode, un prix fixe est soit lourdement gonflé, soit discrètement abandonné dès que le travail devient difficile.",
            "C'est pourquoi PRIONATION couple le prix fixe aux evals, à la télémétrie et à l'infrastructure possédée. La méthodologie élimine la variance qui rendrait sinon un prix fixe imprudent — et le Blueprint Sprint est là où cette variance est mesurée avant qu'un chiffre soit donné.",
          ],
        },
        {
          h2: "Comment choisir",
          body: [
            "Préférez le périmètre fixe pour un build défini, et exigez de voir la méthode qui le rend sûr — une étape de cadrage et une définition du terminé basée sur les evals. Utilisez un retainer pour un travail réellement continu, cadré sur la télémétrie. Méfiez-vous de l'horaire pour tout ce qui peut être défini, et d'un prix fixe offert sans aucune étape de cadrage.",
            "Le bon modèle est celui sous lequel le prestataire ne gagne que lorsque vous gagnez.",
          ],
        },
        {
          h2: "Lire la clause de demande de changement",
          body: [
            "Le modèle de tarification affiché sur la page de garde n'est pas là où vit la vraie incitation — elle vit dans la façon dont le changement est géré une fois le travail lancé. Un contrat horaire n'a pas de clause de demande de changement parce que tout est un changement : chaque nouvelle idée ajoute simplement des heures. Un contrat à périmètre fixe doit définir ce qui se passe quand le brief évolue, et c'est dans cette définition qu'un prestataire honnête se sépare d'un prestataire opportuniste. La clause à lire est celle qui dit ce qui est dans le périmètre, ce qui en est explicitement exclu, et comment une demande hors périmètre est chiffrée.",
            "Un prestataire qui a une méthode écrit un périmètre serré précisément parce qu'il compte l'atteindre ; le périmètre est son engagement, pas un piège pour vous. Un prestataire qui n'en a pas écrit un périmètre lâche pour que presque tout puisse être facturé en supplément. Le signe révélateur est la précision : un vrai accord à périmètre fixe nomme les seuils d'evals sur lesquels le build est chiffré, si bien qu'un changement est tout ce qui déplace ces seuils — et non tout ce que le prestataire préférerait facturer à part. PRIONATION fixe cette ligne dans le Blueprint Sprint, avant que le prix du MVP Launch soit donné, et c'est pourquoi le périmètre peut être serré sans être conflictuel.",
            "La limite honnête est que de vrais changements arrivent bel et bien, et un prix fixe ne peut prétendre le contraire. Ce qu'il peut faire, c'est rendre la frontière lisible : quand une nouvelle exigence apparaît en plein build, elle est chiffrée comme son propre lot de travail délimité, contre un eval révisé, et non absorbée en silence ni débattue à l'échéance. C'est la différence entre un prix fixe qui tient et un prix fixe qui devient discrètement de la régie dès la première fois que le brief change.",
          ],
        },
        {
          h2: "Comment le modèle façonne ce que vous recevez réellement",
          body: [
            "La tarification n'est pas seulement une question de coût — elle détermine en silence la forme de l'artefact que vous finissez par posséder. Le travail horaire tend à produire ce qui était devant l'ingénieur cette semaine-là, parce qu'aucune pression structurelle ne pousse vers un ensemble cohérent ; le système s'accumule plutôt qu'il n'est conçu. Le travail par jalons tire vers des fragments démontrables, puisque chaque paiement est libéré contre quelque chose qui peut être montré, et les parties qui rendent un système digne de la production — gestion des erreurs, télémétrie, le durcissement peu glorieux — sont les parties que personne ne démontre.",
            "Un build à périmètre fixe chiffré contre une suite d'evals tire dans l'autre sens. Parce que le prestataire est payé pour que le système franchisse une barre convenue en production, l'incitation est de dépenser exactement sur le travail qui déplace cette barre, parties invisibles comprises. C'est pourquoi les quatre principes ne sont pas une méthodologie séparée greffée sur le modèle commercial — ils sont ce qu'un prix fixe, bien structuré, récompense naturellement. Les evals définissent la barre, la télémétrie prouve qu'elle a été franchie, l'infrastructure possédée signifie que le résultat est à vous, et un pod resserré est la seule forme d'équipe qui puisse être payée ainsi sans rembourrer la facture.",
            "La conséquence pratique pour un acheteur est que le modèle de tarification est un indicateur raisonnable de la qualité du build avant même d'avoir vu une ligne de code. Demandez non seulement ce que vous paierez, mais ce que le modèle récompense le prestataire de produire — un système qui tourne, instrumenté et possédé, ou une suite de moments impressionnants qui ne forment pas un tout. Les deux peuvent coûter la même chose et vous laisser des actifs très différents.",
          ],
        },
        {
          h2: "Le coût total de possession au-delà de la facture",
          body: [
            "Le prix affiché est la plus petite part de ce qu'une mission IA vous coûte. Les coûts plus importants arrivent ensuite : les factures d'usage du fournisseur de modèle, l'hébergement, le temps d'ingénierie pour maintenir le système à jour à mesure que les modèles et les dépendances évoluent, et — le plus coûteux — le coût de changer de prestataire si la relation se gâte. Un taux horaire bon marché qui produit un système que vous ne pouvez ni exploiter ni quitter n'est pas bon marché ; c'est une facture différée sans plafond. Un prix fixe qui vous remet un système que votre propre équipe peut faire tourner est l'inverse : un coût connu maintenant en échange d'un coût maîtrisable plus tard.",
            "C'est là que l'infrastructure possédée change le calcul. Quand le code, l'hébergement, les données et les comptes de modèle se trouvent dans votre environnement dès le premier jour, le coût post-mission est un coût que vous contrôlez et pouvez mettre en concurrence — vous pouvez le faire tourner en interne, garder PRIONATION comme Development Partner, ou passer à une autre équipe. Quand l'un de ces éléments reste chez le prestataire, le coût post-mission est ce qu'il décide de facturer, parce que partir signifie reconstruire. Le modèle de tarification sur la proposition ne vous dit presque rien là-dessus ; les conditions de propriété vous disent tout.",
            "Pesez l'accompagnement continu dans le même cadre. La phase Development Partner de PRIONATION dure de trois à six mois et est facturée mensuellement ; c'est un véritable engagement, et il doit se mesurer à la télémétrie qui montre ce que chaque itération a changé — et non s'acheter comme une assurance contre un système dont on ne vous a jamais remis les clés. Un accompagnement continu adossé à une infrastructure possédée est un choix que vous faites sur la valeur. Un accompagnement continu adossé à un système que vous ne pouvez pas faire tourner n'est que du verrouillage avec une facture mensuelle.",
          ],
        },
      ],
      faq: [
        {
          q: "Prix fixe ou horaire, lequel est meilleur pour l'IA ?",
          a: "Le périmètre fixe est plus aligné avec l'acheteur car le prestataire garde le gain de terminer vite. Mais il n'est digne de confiance qu'avec une vraie méthode derrière ; sans elle, un prix fixe est gonflé ou discrètement abandonné quand le travail devient difficile.",
        },
        {
          q: "Pourquoi la plupart des prestataires facturent-ils à l'heure en IA ?",
          a: "Parce que le travail IA comporte de la variance, et l'horaire reporte ce risque sur le client. C'est le choix sûr pour un prestataire sans méthodologie pour éliminer la variance — mais il récompense le prestataire qui prend plus de temps.",
        },
        {
          q: "Comment un prix fixe peut-il être honnête pour un travail IA imprévisible ?",
          a: "Seulement si une méthodologie élimine d'abord l'imprévisibilité. Les evals définissent le terminé, la télémétrie rend l'itération mesurable, l'infrastructure possédée prévient les surprises d'intégration, et un Blueprint Sprint cartographie le périmètre avant que le prix soit fixé.",
        },
        {
          q: "À quoi sert la tarification par jalons ?",
          a: "À lier le paiement à une livraison échelonnée sur des programmes plus grands. Le risque est de fragmenter un système en morceaux démontrables qui ne forment pas un résultat de production cohérent ; les jalons doivent donc être définis sur des résultats réels.",
        },
        {
          q: "Que dois-je demander à un prestataire sur les prix ?",
          a: "Une question : sous votre modèle, gagnez-vous plus en terminant ou en continuant ? Puis demandez à voir la méthode — une étape de cadrage et une définition du terminé basée sur les evals — qui rend un prix fixe sûr.",
        },
        {
          q: "Pourquoi un petit pod plutôt qu'une grande équipe ?",
          a: "Parce que le coût de coordination croît plus vite que les effectifs. Une petite équipe senior qui a tout le système en tête livre plus vite qu'une équipe plus large qui passe son temps à se synchroniser. L'horloge fixe est ce qui garde le petit pod honnête sur le périmètre.",
        },
        {
          q: "Que se passe-t-il si le travail ne tient pas dans l'horloge fixe ?",
          a: "Alors le périmètre était mauvais, et c'est un échec de cadrage à corriger dans le Blueprint Sprint, pas une surprise à absorber en plein lancement. L'horloge fixe force les arbitrages difficiles en amont, là où ils sont peu coûteux, plutôt qu'à l'échéance, où ils ne le sont pas.",
        },
        {
          q: "Un prix fixe ne revient-il pas simplement à payer une prime pour le risque du prestataire ?",
          a: "Oui, s'il n'y a aucune méthode derrière — un prestataire sans méthode gonfle le chiffre pour couvrir une variance qu'il ne maîtrise pas. Tout l'intérêt des evals, de la télémétrie et de l'infrastructure possédée est d'éliminer cette variance avant que le prix soit fixé, dans le Blueprint Sprint. Un prix fixe bâti sur un périmètre cartographié est chiffré contre un travail connu, pas gonflé contre un risque inconnu.",
        },
        {
          q: "Peut-on commencer à l'heure puis passer au prix fixe ensuite ?",
          a: "Le Blueprint Sprint est en réalité ce chemin, fait de manière délibérée. C'est une petite mission de deux semaines à 300 € qui produit un plan, une feuille de route et une démo fonctionnelle — le travail de cadrage qu'un arrangement horaire ouvert ferait sans limite. Une fois qu'il existe, un prix fixe de MVP Launch peut être donné honnêtement. L'horaire ouvert qui ne se convertit jamais en un périmètre défini est le schéma à éviter.",
        },
        {
          q: "Comment comparer deux devis à prix fixe très différents ?",
          a: "Comparez les périmètres, pas les totaux. Un devis plus élevé avec des seuils d'evals nommés et une infrastructure possédée peut coûter moins en coût total de possession qu'un devis plus bas qui les omet. Demandez à chaque prestataire contre quoi son prix est mesuré et ce que vous gardez quand il part. Si l'un ne sait pas répondre en termes concrets, l'écart est un risque que vous absorberiez, pas une économie.",
        },
        {
          q: "Quel modèle de tarification convient à l'amélioration continue après lancement ?",
          a: "Un arrangement de type retainer, mais uniquement cadré sur la télémétrie pour que l'impact de chaque itération soit visible. La version de PRIONATION est la phase Development Partner : trois à six mois, facturés mensuellement, couvrant le support, les corrections issues des retours et les nouvelles fonctionnalités pour un système que vous possédez déjà. Évitez un arrangement ouvert du type « continuez à l'améliorer » sans aucune mesure de valeur — c'est le retainer qui dérive vers l'anti-schéma horaire sous un autre nom.",
        },
      ],
    },
  },

  showcases: {
    epidom: {
      navLabel: "Epidom",
      seoTitle: "Comment nous avons construit une caisse que 12 cafés et restaurants utilisent chaque jour · PRIONATION",
      metaDescription:
        "Epidom a commencé avec un café et un tableur qui plantait sans cesse. Aujourd'hui, 12 cafés, boulangeries et restaurants en France et en Indonésie utilisent chaque jour sa caisse et son système de stock et de personnel.",
      badge: "Réalisation · 🇫🇷 France · F&B · Notre produit",
      tldr: "Epidom est le produit maison de PRIONATION, pas une mission client : un système tout-en-un pour les cafés, restaurants et boulangeries, qui commence par une page de commande gratuite et s'étend à une caisse web, un écran cuisine, la gestion du stock, les plannings du personnel et des rapports financiers. Notre équipe le développe et l'exploite en production — 44 versions publiées rien qu'entre mi-octobre et fin novembre 2026 — et depuis novembre 2026, un propriétaire peut le connecter à son propre Claude et l'interroger en langage courant sur les ventes, le stock, le personnel et les finances.",
      h1: "Comment nous avons construit une caisse que 12 cafés et restaurants utilisent chaque jour",
      intro: [
        "Epidom est le produit que PRIONATION développe et exploite pour son propre compte. Son point d'entrée aujourd'hui est une page de commande publique et gratuite pour les commerces de restauration — un seul lien qui remplace une page « link in bio », un menu en PDF et les commandes par WhatsApp — et derrière elle se trouve un système de gestion complet : une caisse web qui continue de vendre hors ligne, des écrans cuisine et client, un stock suivi jusqu'à la recette, des plannings du personnel avec pointage, et des rapports financiers sur l'ensemble des points de vente. Il est en ligne sur epidom.fr, d'abord pour la France, puis pour l'Indonésie, et depuis novembre 2026 en thaï également.",
        "Comme Epidom est à nous, cette page n'est pas un portrait de client. Elle commence par le problème, ce que nous avons construit et le résultat, puis montre ce qu'il faut pour livrer et exploiter un produit en production de bout en bout : l'architecture, la place de l'IA, le travail de conformité et ce qui a été volontairement laissé de côté.",
      ],
      quote: {
        text: "J'ai lancé Epidom avec un café et un tableur qui a lâché. L'équipe de Darwin en a fait une caisse que 12 cafés, boulangeries et restaurants utilisent chaque jour.",
        name: "Evan Cao",
        role: "Fondateur d'Epidom, Chief Revenue Officer de PRIONATION",
      },
      sections: [
        {
          h2: "Le problème",
          body: [
            "Un café, un tableur. Les commandes, le stock et les heures du personnel étaient saisis à la main, et le tableur plantait sans cesse.",
          ],
        },
        {
          h2: "Ce que nous avons construit",
          body: [
            "Une caisse et un système de stock et de personnel qui fonctionnent dans le navigateur, sur n'importe quel appareil. Il fonctionne hors ligne, et les données sont sauvegardées chaque jour.",
          ],
        },
        {
          h2: "Le résultat",
          body: [
            "12 cafés, boulangeries et restaurants en France et en Indonésie l'utilisent chaque jour.",
          ],
        },
        {
          h2: "Ce qu'est Epidom",
          body: [
            "Epidom se vend comme une échelle plutôt que comme une suite. La formule gratuite, c'est la vitrine : une page à l'adresse epidom.fr/@nom avec le menu, les photos, les horaires d'ouverture, des liens et un QR code imprimable. L'offre POS ajoute la commande depuis cette page, la caisse, la file des commandes, un écran cuisine, la gestion des tables, les tickets de caisse et un écran côté client. L'offre Operations ajoute les produits, les matières premières, les recettes et les fournisseurs, les mouvements de stock, les plannings du personnel et les rapports financiers, jusqu'à trois points de vente. Au-delà, Enterprise est un service : un groupe de quatre points de vente ou plus, ou une entreprise qui veut faire construire son propre système, est cadré avec l'équipe PRIONATION.",
            "Chaque niveau remplace une tâche que le commerçant fait déjà à la main. La vitrine remplace une page « link in bio » éparpillée et un menu en PDF ; l'offre POS remplace un carnet et une calculatrice ; Operations remplace le tableur dans lequel quelqu'un calcule ce que coûte réellement un plat. La documentation du produit nomme elle-même le déclencheur de chaque montée en gamme — un caissier embauché, un deuxième service, un deuxième point de vente, des coûts d'ingrédients qui commencent à peser — si bien que le tarif suit l'activité plutôt qu'une liste de fonctionnalités.",
          ],
        },
        {
          h2: "Une commande, du téléphone du client jusqu'à la marge",
          body: [
            "Le cœur d'Epidom est un flux de commande unique. Un client commande depuis la vitrine sur son téléphone et paie au comptoir ; la commande arrive dans la même file qu'une vente au comptoir saisie en caisse, part vers l'écran cuisine poste par poste, et est marquée comme livrée quand elle quitte le passe. Les commandes des applications de livraison peuvent aussi rejoindre cette file : Epidom lit les e-mails de commande de l'agrégateur avec un modèle de langage et étiquette chaque commande avec son canal. C'est une première version ; les intégrations directes avec les partenaires ne sont pas construites.",
            "Quand une commande est livrée, le stock est déduit dans une seule transaction de base de données sérialisable. Chaque produit déclare comment il est stocké : un croissant cuit par fournées puise dans un solde compté, un latte préparé à la commande décompose sa recette en lait, café et gobelet, et certains articles ne sont pas suivis du tout. Chaque unité passe par un registre unique — achat, production, vente, ajustement, perte, retour — étiquetée avec la commande ou la fournée qui en est à l'origine, et une tâche nocturne rapproche les soldes pour que les écarts soient repérés avant que le commerçant ne les remarque. Les rapports financiers lisent les mêmes données : chiffre d'affaires, coût des marchandises et marge par article, par service, par moyen de paiement et par canal, commission des applications de livraison comprise.",
          ],
        },
        {
          h2: "Claude, une porte d'entrée vers les données de l'établissement",
          body: [
            "Depuis novembre 2026, un propriétaire peut ajouter Epidom comme connecteur dans son propre Claude — sur claude.ai, dans les applications de bureau et mobiles ou dans Claude Code — et demander en langage courant comment la semaine dernière se compare à la précédente, ce qui commence à manquer, qui travaille samedi ou quels plats rapportent le plus. Epidom expose l'établissement via un serveur Model Context Protocol (MCP), et l'IA tourne sur l'abonnement Claude du propriétaire, pas sur le nôtre. Le connecteur est en bêta.",
            "Les droits d'accès étaient la partie difficile ; ils ont donc été conçus en premier. Quand quelqu'un se connecte, Epidom demande ce que Claude a le droit de faire : la lecture est le réglage par défaut et est incluse dans l'offre Operations ; les modifications — articles du menu, ajustements de stock et pertes, commandes fournisseurs, plannings, dépenses et clients — nécessitent l'offre Enterprise et une case cochée explicitement. Les membres du personnel qui se connectent ne voient que ce que leur propre accès à l'établissement autorise. Chaque modification du menu peut être prévisualisée avant d'être appliquée, jusqu'à 50 articles changent en une seule fois ou pas du tout, et chaque modification est conservée avec l'état qui la précédait, si bien qu'elle peut être annulée pendant 30 jours — et l'annulation est refusée si quoi que ce soit a touché les mêmes articles entre-temps. Les paiements, les remboursements, la caisse et le pointage restent dans l'application Epidom, et chaque modification faite depuis Claude apparaît dans le journal d'activité de l'établissement.",
          ],
        },
        {
          h2: "Où l'IA intervient ailleurs",
          body: [
            "L'IA apparaît dans Epidom là où un commerçant passerait sinon une soirée à tout saisir. L'import intelligent lit un tableur de menu ou de stock désordonné, propose la correspondance de chaque colonne avec le modèle de données d'Epidom, et retient les corrections du commerçant pour la fois suivante ; il reconnaît aussi les menus à composer — une base, une protéine, une sauce — et les transforme en étapes de choix numérotées.",
            "Aucune de ces fonctionnalités n'écrit quoi que ce soit d'elle-même. Un import est une proposition que le commerçant confirme, une commande d'application de livraison analysée est étiquetée avec sa provenance, et Claude demande avant chaque modification. C'est la règle dans tout le produit : l'IA remplit le formulaire, une personne appuie sur le bouton.",
          ],
        },
        {
          h2: "La conformité, et le travail ingrat qui fait tourner le produit",
          body: [
            "Une caisse vendue en France doit respecter la loi anti-fraude à la TVA (article 286 du Code général des impôts). Epidom enregistre chaque vente payée, chaque remboursement et chaque annulation dans un journal fiscal où chaque enregistrement est signé et chaîné au précédent ; une correction est toujours un nouvel enregistrement, jamais une modification. Les journées, les mois et les années sont clôturés dans des archives signées, l'ensemble du journal peut être revérifié à la demande, et il est conservé six ans même si le compte est fermé. L'attestation de l'éditeur qui le prouve est annoncée mais pas encore disponible ; cette page ne présente donc pas la caisse comme certifiée.",
            "Le reste est un travail d'exploitation qui ne figure jamais dans une liste de fonctionnalités : une sauvegarde nocturne de la base de données avec une alerte de fraîcheur, une surveillance de disponibilité ajoutée après une panne liée au quota de la base de données le 21 novembre 2026, qui vérifie désormais le parcours de connexion toutes les 15 minutes, une base de développement séparée pour les prévisualisations, et un journal d'audit des actions sensibles des propriétaires et des administrateurs. Epidom tourne sur Next.js 16 et React 19 avec PostgreSQL et Prisma, Better Auth, Stripe pour les abonnements, Inngest pour les tâches en arrière-plan et Resend pour l'e-mail, le tout hébergé sur Vercel. Il compte plus de 600 fichiers de test, et la version 3.52.0 a été livrée le 22 novembre 2026.",
          ],
        },
        {
          h2: "Quatre langues, 156 devises, une seule base de code",
          body: [
            "Le marché d'Epidom, c'est d'abord la France, ensuite l'Indonésie, et depuis le 22 novembre 2026, Epidom parle aussi thaï. Chaque écran, chaque e-mail et chaque message d'erreur existe en français, en indonésien, en thaï et en anglais, et un test fait échouer le build quand un texte existe dans une langue mais pas dans les autres, ou quand une variable se perd à la traduction. Les prix sont stockés dans une devise de base et affichés dans n'importe laquelle des 156 devises ISO ; les points de vente qui vendent dans des devises différentes sont présentés côte à côte et jamais additionnés.",
            "Certains des bugs de localisation les plus difficiles étaient physiques plutôt que linguistiques. Les imprimantes thermiques de tickets ne savent pas imprimer les caractères thaïs sous forme de texte, si bien que les noms d'établissements et d'articles en thaï sortaient en points d'interrogation ; chaque imprimante dispose désormais d'une option à activer qui imprime le texte non latin sous forme d'image, désactivée par défaut tant que le commerçant n'a pas fait d'impression test. La caisse elle-même fonctionne hors ligne — les ventes sont mises en file d'attente sur l'appareil et se synchronisent au retour du réseau — parce qu'une boutique qui perd sa connexion a toujours des clients au comptoir.",
          ],
        },
        {
          h2: "Ce qui n'a délibérément pas été construit",
          body: [
            "Certaines choses ont été laissées de côté à dessein. Le paiement en ligne par carte sur la vitrine est construit mais désactivé : les clients commandent depuis leur téléphone et paient au comptoir, ce qui garde la gestion de l'argent en un seul endroit le temps que le flux de commande fasse ses preuves. Les intégrations directes avec les applications de livraison ne sont pas construites — leurs commandes arrivent plutôt par l'analyse des e-mails — et les domaines personnalisés et les vitrines en marque blanche figurent encore sur la liste.",
            "Le connecteur Claude ne peut ni encaisser de paiements, ni effectuer de remboursements, ni faire fonctionner la caisse, ni pointer qui que ce soit, et il ne sait pas encore tracer de graphiques. Ces limites sont inscrites dans le produit lui-même, sur la page de réglages du connecteur, au lieu d'être laissées à la découverte du commerçant. Le principe est le même partout dans Epidom : livrer d'abord la version étroite et vérifiable, puis l'élargir une fois que de vrais établissements l'ont utilisée.",
          ],
        },
        {
          h2: "La leçon transférable",
          body: [
            "Exploiter notre propre produit change la façon dont nous construisons pour nos clients. Chaque mission que PRIONATION cadre bénéficie de problèmes dont le prix a déjà été payé sur Epidom : des ventes qui doivent survivre à une coupure de connexion, un stock qui doit correspondre à la caisse, un journal imposé par la loi fiscale, quatre langues tenues à jour ensemble, et une IA qui touche de vraies données métier sans qu'on lui fasse aveuglément confiance.",
            "La leçon propre au connecteur Claude, c'est que le travail intéressant n'est pas le modèle. C'est le modèle de permissions, la prévisualisation, l'annulation et la piste d'audit qui l'entourent. Une IA capable de modifier un menu n'est utile que si le propriétaire peut voir ce qu'elle va faire, dire non, et revenir en arrière.",
          ],
        },
      ],
      faq: [
        {
          q: "Epidom est-il un client de PRIONATION ?",
          a: "Non. Epidom est le produit maison de PRIONATION : notre équipe le développe et l'exploite en production sur epidom.fr. Il figure ici comme une illustration de notre travail, pas comme un résultat client.",
        },
        {
          q: "Que fait Epidom ?",
          a: "C'est un système tout-en-un pour les cafés, restaurants et boulangeries : une page de commande gratuite avec un QR code, une caisse web avec écrans cuisine et client qui continue de fonctionner hors ligne, un stock suivi jusqu'à la recette, les plannings du personnel avec pointage, et des rapports financiers sur l'ensemble des points de vente.",
        },
        {
          q: "Qu'est-ce que le connecteur Claude d'Epidom ?",
          a: "Un serveur MCP qui permet à un propriétaire d'ajouter Epidom à son propre Claude et de l'interroger en langage courant sur les ventes, le stock, le personnel et les finances. La lecture est incluse dans l'offre Operations ; les modifications nécessitent l'offre Enterprise, sont d'abord prévisualisées, et les modifications du menu peuvent être annulées pendant 30 jours. Il est en bêta.",
        },
        {
          q: "Quelles langues et quels marchés Epidom prend-il en charge ?",
          a: "D'abord la France, puis l'Indonésie, et la Thaïlande depuis novembre 2026. Le produit est disponible en français, en indonésien, en thaï et en anglais, et les prix peuvent être affichés dans 156 devises.",
        },
        {
          q: "La caisse Epidom respecte-t-elle les règles françaises anti-fraude à la TVA ?",
          a: "Elle tient le journal fiscal que prévoit l'article 286 du Code général des impôts : des enregistrements signés et chaînés, des clôtures signées pour chaque jour, mois et année, et une conservation de six ans. L'attestation de l'éditeur est annoncée mais pas encore disponible ; aucune certification n'est donc revendiquée ici.",
        },
        {
          q: "Où sont les chiffres d'utilisation ?",
          a: "12 cafés, boulangeries et restaurants en France et en Indonésie utilisent Epidom chaque jour. Les autres chiffres d'usage seront ajoutés dès qu'ils pourront être vérifiés.",
        },
        {
          q: "Comment démarrerait un build similaire pour mon entreprise ?",
          a: "Par un Blueprint Sprint de deux semaines pour 300 € : un plan, une feuille de route et une démo fonctionnelle avant de construire quoi que ce soit de plus grand. Un groupe de quatre établissements ou plus, ou une entreprise qui a besoin de son propre système, peut aussi partir de l'offre Enterprise d'Epidom, cadrée avec l'équipe PRIONATION.",
        },
      ],
    },

    expeditop: {
      navLabel: "Expeditop",
      seoTitle: "Expeditop : d'Airtable et n8n à sa propre plateforme · PRIONATION",
      metaDescription:
        "Expeditop, une marketplace de transport française, a quitté Airtable et n8n pour sa propre plateforme, avec les paiements Stripe et un formulaire de demande assisté par IA. Environ 70 mises à jour livrées entre le 23 septembre et le 26 novembre 2026.",
      badge: "Réalisation · 🇫🇷 France · Logistique",
      tldr: "Un groupe logistique français exploite deux marques. Expedion livre jusqu'à la porte de l'acheteur les lots remportés aux enchères. Expeditop — qui s'appelait Expeditoo jusqu'en novembre 2026 — est une marketplace de transport où chacun peut publier un objet, un meuble ou un déménagement et où des transporteurs vérifiés envoient leurs offres ; c'est aussi là que partent les missions d'enchères payées du groupe quand ses propres chauffeurs ne peuvent pas les prendre. PRIONATION a construit les deux sur une seule base de données : un modèle de vision LLM lit le bordereau d'adjudication, un service de tarification partagé en établit le devis, une mission payée toujours sans chauffeur au bout de 48 heures est publiée automatiquement sur la marketplace, et un second modèle transforme une demande d'une phrase en formulaire rempli.",
      h1: "D'Airtable et n8n à sa propre plateforme, avec environ 70 mises à jour en 2 mois",
      intro: [
        "Expedion et Expeditop appartiennent au même groupe français. Expedion, c'est le côté enchères : une personne qui vient de remporter un lot dans une maison de ventes envoie son bordereau d'adjudication, obtient un prix de livraison fixe, paie en ligne et suit la livraison. Expeditop, c'est le côté ouvert : une marketplace web, sur expeditop.fr, où chacun décrit ce qu'il faut transporter, en France ou à l'étranger, et où des transporteurs vérifiés proposent leur prix. Elle s'appelait Expeditoo jusqu'au 20 novembre 2026, date à laquelle elle a été renommée et a migré vers son propre nom de domaine.",
        "PRIONATION a construit les deux produits — l'application Expedion en Flutter et la plateforme Expeditop en Next.js — ainsi que l'intégration entre les deux. Cette page explique comment ils partagent un même système, où se trouve réellement l'IA, et ce qui a été délibérément laissé de côté. Les résultats commerciaux seront publiés une fois que le client les aura mesurés.",
      ],
      quote: {
        text: "Nous avons quitté Airtable et n8n pour notre propre plateforme. L'équipe de Darwin a livré environ 70 mises à jour en 2 mois.",
        name: "Nicolas Rémy",
        role: "Expeditop",
      },
      sections: [
        {
          h2: "Le problème",
          body: [
            "Une marketplace de transport française qui tournait sur Airtable et n8n. Cela fonctionnait, mais c'était lent à faire évoluer et difficile à faire grandir.",
          ],
        },
        {
          h2: "Ce que nous avons construit",
          body: [
            "Sa propre plateforme, avec les paiements Stripe et un formulaire de demande assisté par IA.",
          ],
        },
        {
          h2: "Le résultat",
          body: [
            "Environ 70 mises à jour livrées entre le 23 septembre et le 26 novembre 2026.",
          ],
        },
        {
          h2: "Deux métiers, une seule expédition",
          body: [
            "Un acheteur aux enchères veut un prix fixe unique, un enlèvement avant que les frais de stockage ne commencent à courir à la maison de ventes, une assurance optionnelle sur le lot, et un seul endroit pour suivre la livraison. Une personne qui fait traverser le pays à un canapé veut le décrire une seule fois et comparer les prix. Un transporteur veut des consignes claires, un prix juste pour la course et un paiement garanti. Expedion sert le premier ; Expeditop sert les deux autres.",
            "Les chauffeurs du groupe prennent en charge ce qu'ils peuvent. Le plus difficile, c'est le débordement : quand la flotte est complète ou que la course est spécialisée, la mission doit parvenir vite à un transporteur extérieur — sans que personne ne ressaisisse la commande, ne refasse le devis ni ne perde la trace du lot.",
          ],
        },
        {
          h2: "Lire le bordereau d'adjudication avec un modèle de vision",
          body: [
            "L'étape la plus lente à faire à la main est la première : comprendre, à partir d'un PDF ou d'une photo du bordereau d'adjudication prise au téléphone, ce qui a été acheté, où cela se trouve et de quoi il s'agit. Expedion envoie ce document à un modèle de vision LLM — GPT-4.1 d'OpenAI à température 0, contraint par un schéma JSON strict — avec Gemini comme fournisseur de secours. L'acheteur vérifie ensuite les informations extraites sur un écran de confirmation, avant qu'aucun devis ne soit établi.",
            "Le modèle indique aussi son propre niveau de confiance. En dessous d'un seuil fixe, le document envoyé est considéré comme n'étant pas du tout un bordereau d'adjudication, et l'acheteur est invité à fournir le bon document. Si le service d'extraction est indisponible, la demande passe quand même, avec un avertissement, et le bordereau est vérifié par une personne — une panne ralentit le tunnel au lieu de le fermer.",
          ],
        },
        {
          h2: "Décrire une demande en une phrase",
          body: [
            "Les demandes publiées directement sur Expeditop commencent par un second modèle, plus petit. En haut du formulaire de demande, un client connecté tape ou dicte ce qu'il faut transporter — « un canapé 3 places de Lyon à Bordeaux » — et un modèle d'OpenAI (gpt-4o-mini, la dictée étant transcrite par gpt-4o-mini-transcribe) affiche ce qu'il a compris : l'objet, une estimation de la taille et du poids, les villes et les dates. S'il manque quelque chose, il le demande, et la réponse s'ajoute à ce qui a déjà été dit.",
            "L'assistant ne publie jamais rien. Il remplit le formulaire ; le client vérifie chaque étape — dates, adresses, budget — puis appuie sur Publier, et la taille et le poids sont des estimations qu'il peut corriger. La politique de confidentialité indique que le texte ou la dictée est lu par un service d'IA. C'est la même logique que pour la lecture du bordereau : le modèle fait la transcription, une personne garde la décision.",
          ],
        },
        {
          h2: "Une base de données, un prix, un fil de suivi",
          body: [
            "Les deux produits tournent sur la même base PostgreSQL. Un devis Expedion et l'annonce Expeditop qu'il peut devenir sont des enregistrements liés, pas deux copies maintenues synchronisées — la décision d'architecture fondatrice, car faire passer une mission d'une base de données à une autre aurait été une transaction distribuée prête à mal tourner. Expedion fonctionnait auparavant sur Airtable ; ses 4 656 devis existants ont été migrés vers la base partagée en septembre 2026.",
            "Les prix viennent eux aussi d'un seul endroit : le devis automatique d'Expedion réutilise le service de tarification d'Expeditop, si bien que les deux produits ne peuvent jamais chiffrer la même course différemment. Et quand un transporteur extérieur prend une mission, ses mises à jour de statut sont réécrites dans Expedion : l'acheteur suit un seul fil de livraison, que le chauffeur fasse partie des équipes du groupe ou vienne de la marketplace.",
          ],
        },
        {
          h2: "Le relais vers les transporteurs, sans dispatcheur",
          body: [
            "Quand un acheteur paie, le devis reçoit une échéance fixée 48 heures plus tard. Toutes les dix minutes, une tâche planifiée recherche les devis payés qui n'ont toujours pas de transporteur après cette échéance et publie chacun d'eux sur Expeditop sous forme d'annonce portant sa référence Expedion. Les opérateurs peuvent aussi transférer une mission à la main depuis la console d'administration, à côté de l'attribution d'un chauffeur, de la révision du prix d'un devis ou de la gestion du stockage.",
            "Sur Expeditop, les transporteurs envoient des offres avec un prix, des créneaux et un véhicule. Un opérateur attribue les missions Expedion transférées ; sur une demande publiée directement, c'est le client qui choisit — l'offre la moins chère ne l'emporte pas automatiquement — et il peut proposer un autre prix. Les chauffeurs sont de deux types : les chauffeurs internes, à qui l'on attribue des courses et qui ne voient jamais de prix, et les transporteurs extérieurs, qui envoient des offres et sont rémunérés. Une personne valide chaque chauffeur avant qu'il ne commence, et les transporteurs fournissent leur numéro d'immatriculation, leur attestation d'assurance, leur licence de transport, une pièce d'identité et leurs coordonnées bancaires ; depuis novembre 2026, les entreprises immatriculées hors de France peuvent aussi postuler.",
          ],
        },
        {
          h2: "L'argent ne bouge que lorsqu'une personne le décide",
          body: [
            "Sur Expedion, le paiement passe par Stripe Checkout, et le serveur confirme chaque session auprès de Stripe avant de signaler le paiement à Expeditop. Sur une demande publiée directement, rien n'est prélevé tant que le client n'a pas accepté une offre ; le paiement est encaissé à ce moment-là, et une mission annulée avant l'enlèvement est remboursée. Côté transporteur, Expeditop conserve une commission de 10 % et crédite le reste sur le solde du transporteur. Un transporteur peut demander un retrait à partir de 20 € ; un opérateur effectue le virement bancaire et en enregistre la référence.",
            "Cette dernière règle est délibérée. Les versements automatiques sont construits mais désactivés : les activer suppose de choisir un circuit de paiement et un cadre juridique pour rémunérer les chauffeurs, une question qui relève de l'avocat du client. D'ici là, une étape manuelle avec une référence enregistrée est plus lente, mais derrière chaque versement il y a une personne et une référence bancaire.",
          ],
        },
        {
          h2: "Une ingénierie qui tient en production",
          body: [
            "Expeditop tourne sur Next.js avec Drizzle et PostgreSQL sur Neon, Better Auth, Stripe, Cloudflare R2 pour les documents et Resend pour l'e-mail, le tout hébergé sur Vercel ; le tableau de bord opérateur se rafraîchit à partir de signaux Ably plutôt que par interrogation périodique. Expedion est une application Flutter qui se connecte via le même service d'authentification avec un jeton bearer — une application native n'a pas de stockage de cookies de navigateur — et conserve un repli Firebase restreint pour que les comptes créés avant la migration fonctionnent toujours.",
            "La plateforme est couverte par Vitest et Playwright, avec 3 541 tests unitaires au vert lors de la dernière exécution complète enregistrée, et Expeditop est en production en version 2.98.0. Depuis novembre 2026, chaque modification passe d'abord par un site de test séparé, et n'atteint la production qu'au terme d'un lancement contrôlé qui applique ses propres migrations de base de données. De petites contraintes ont guidé de vraies décisions : les envois sont plafonnés à 3 Mo pour rester sous la limite de taille de requête de l'hébergeur, les photos HEIC sont refusées parce que l'API de vision les rejette, et le balayage de transfert tourne sur GitHub Actions parce que l'offre d'hébergement limite les tâches planifiées.",
          ],
        },
        {
          h2: "Ce qui n'a délibérément pas été construit",
          body: [
            "Expeditop a démarré en 2025 comme une marketplace plus large qui mettait aussi des marchandises aux enchères. La refonte de 2026 a abandonné cela : il n'y a plus d'enchères sur des marchandises, seulement l'enchère inversée sur le transport, où les transporteurs se font concurrence sur le prix. Les API de suivi des transporteurs, les intégrations avec les maisons de ventes et une application iOS native pour les transporteurs ont été laissées pour plus tard, et si un enlèvement ou une livraison peut désormais avoir lieu n'importe où dans le monde, les formalités douanières ne sont pas prises en charge.",
            "Plusieurs questions restent ouvertes à dessein : la répartition de la commission sur les missions transférées, les prestataires pour l'assurance et la vérification d'identité, et l'appariement automatique des itinéraires. Les transporteurs peuvent déclarer les trajets qu'ils effectuent déjà, chercher sur le tableau le long d'un itinéraire et planifier une tournée à plusieurs arrêts avec sa distance et son temps de conduite, mais la plateforme n'associe pas d'elle-même les missions aux itinéraires — les enchères sont le produit, les itinéraires le rendront plus efficace ensuite. Enfin, l'application Expedion reconstruite, qui ne dépend plus d'Airtable ni de n8n pour aucun flux, n'a pas encore été déployée à la place de l'application actuelle du client.",
          ],
        },
        {
          h2: "La leçon transférable",
          body: [
            "Deux produits qui servent les deux côtés d'une même transaction doivent partager une colonne vertébrale, pas une intégration. Ici, la colonne vertébrale, c'est un seul enregistrement de devis, un seul service de tarification et un seul fil de suivi ; l'application de l'acheteur, la marketplace et la console opérateur sont des vues posées dessus.",
            "L'IA se place là où une personne faisait une transcription lente et sujette aux erreurs — un bordereau d'adjudication, ou la description d'un canapé par un client. Elle indique ce qu'elle a compris, une personne le confirme, et le tunnel continue de fonctionner quand elle échoue. C'est généralement la bonne forme pour une première fonctionnalité d'IA dans un métier opérationnel : étroite, vérifiable, et jamais seule sur le chemin critique.",
          ],
        },
      ],
      faq: [
        {
          q: "Qu'a construit PRIONATION pour Expedion et Expeditop ?",
          a: "Les deux produits et le lien entre eux : l'application acheteur Expedion (Flutter), qui lit le bordereau d'adjudication, propose un prix fixe et suit la livraison ; la marketplace Expeditop (Next.js), où les clients publient des demandes de transport et où des transporteurs vérifiés envoient leurs offres, missions Expedion transférées comprises ; et la console opérateur qui pilote les deux.",
        },
        {
          q: "Comment fonctionne la lecture du bordereau d'adjudication ?",
          a: "Un modèle de vision LLM (GPT-4.1, avec Gemini en secours) extrait les informations du lot et de l'enlèvement dans un schéma JSON strict, accompagnées d'un score de confiance. L'acheteur confirme les informations ; les documents à faible confiance sont rejetés comme n'étant pas un bordereau d'adjudication, et si le service est indisponible, une personne vérifie le bordereau.",
        },
        {
          q: "Que fait l'assistant de demande ?",
          a: "Un client décrit sa demande en une phrase, tapée ou dictée, et un modèle d'OpenAI remplit le formulaire de demande : l'objet, une estimation de la taille et du poids, les villes et les dates. Il demande ce qui manque et ne publie jamais de lui-même ; le client vérifie chaque étape et publie.",
        },
        {
          q: "Quand une mission part-elle chez un transporteur extérieur ?",
          a: "Quand un devis Expedion payé n'a toujours pas de chauffeur 48 heures après le paiement, ou quand un opérateur le transfère. Un balayage planifié le publie automatiquement sur Expeditop, et les mises à jour de statut du transporteur sont réécrites dans le suivi de l'acheteur.",
        },
        {
          q: "Expeditop est-elle la même plateforme qu'Expeditoo ?",
          a: "Oui. La plateforme s'appelait Expeditoo jusqu'au 20 novembre 2026, date à laquelle elle a été renommée Expeditop et a migré vers www.expeditop.fr. Les comptes, les missions et les offres ont été repris sans changement.",
        },
        {
          q: "Expedion et Expeditop sont-elles des sociétés distinctes ?",
          a: "Non. Les deux marques appartiennent au même groupe logistique français : Expedion est la porte d'entrée des acheteurs aux enchères, et Expeditop est la marketplace de transport ouverte et le réseau de transporteurs du groupe.",
        },
        {
          q: "Où sont les métriques commerciales ?",
          a: "Pas encore publiées. Ce qui est documenté relève de l'ingénierie : 4 656 devis existants migrés vers la base partagée, 3 541 tests unitaires au vert lors de la dernière exécution complète enregistrée, et Expeditop en production en version 2.98.0. Les résultats opérationnels seront ajoutés une fois que le client les aura mesurés.",
        },
      ],
    },
    "the-lead-agent": {
      navLabel: "The Lead Agent",
      seoTitle:
        "The Lead Agent — génération de leads immobiliers, Australie · PRIONATION",
      metaDescription:
        "Comment PRIONATION a construit une plateforme de génération de leads et de prise de rendez-vous pour The Lead Agent, automatisant la gestion du pipeline pour les agents immobiliers australiens — et la leçon transférable.",
      badge: "Réalisation · 🇦🇺 Australie · Immobilier",
      tldr: "The Lead Agent, une opération immobilière australienne, gérait la génération de leads et la prise de rendez-vous par un travail de pipeline manuel qui plafonnait le nombre d'agents qu'elle pouvait soutenir. PRIONATION a construit une plateforme de production qui automatise le pipeline. Cette page profile la mission et la leçon pour les opérateurs orientés vente.",
      h1: "The Lead Agent : automatiser le pipeline de leads immobiliers",
      intro: [
        "The Lead Agent est une opération immobilière australienne dont la croissance était limitée par le travail manuel de génération, de qualification et de prise de rendez-vous des leads. Dans les entreprises orientées vente, ce travail de pipeline est à la fois essentiel et la première chose qui cesse de passer à l'échelle.",
        "Cette page profile la mission : le goulot, le build, et la leçon transférable pour tout opérateur dont la croissance est bridée par une gestion manuelle du pipeline. Les résultats chiffrés sont publiés une fois finalisés.",
      ],
      sections: [
        {
          h2: "Le goulot d'étranglement",
          body: [
            "La génération de leads et la prise de rendez-vous faites à la main ont un plafond dur : chaque agent supplémentaire multiplie la coordination manuelle, et la qualité chute précisément quand le volume monte. La contrainte n'est pas l'effort — c'est que le pipeline ne passe pas à l'échelle sans système pour le faire tourner.",
            "Pour The Lead Agent, le goulot était ce pipeline manuel, qui plafonnait le nombre d'agents ambitieux que l'opération pouvait soutenir à la fois.",
          ],
        },
        {
          h2: "Comment PRIONATION a abordé le build",
          body: [
            "Le build a ciblé le pipeline comme l'opération, pas la génération de leads comme une fonctionnalité : une plateforme web orientée client qui automatise la gestion du pipeline de bout en bout, pour que la coordination autrefois manuelle devienne systématique. La cible a été définie avant le build — à quoi ressemble un pipeline correctement géré — et le système construit pour la délivrer.",
            "Elle a été livrée comme une plateforme de production que le client possède et exploite sur le marché australien.",
          ],
        },
        {
          h2: "Ce qui a changé",
          body: [
            "La coordination manuelle du pipeline a été remplacée par une plateforme qui l'automatise, augmentant le nombre d'agents que l'opération peut soutenir sans hausse proportionnelle du travail manuel. Le résumé public du projet décrit une plateforme complète de génération de leads et de prise de rendez-vous qui automatise la gestion du pipeline.",
            "Les métriques de conversion et de débit sont en préparation pour publication et apparaîtront ici et sur la page de transparence.",
          ],
        },
        {
          h2: "La leçon transférable",
          body: [
            "La leçon pour les opérateurs orientés vente : le goulot est généralement le pipeline, pas les leads. Générer plus de leads dans un pipeline manuel ne fait que déplacer le goulot en aval. Automatiser la coordination — qualification et prise de rendez-vous — est ce qui augmente réellement la capacité.",
            "Et il y a une limite honnête : un système relève le plafond sur le volume et la cohérence du pipeline, mais il ne remplace pas le jugement d'un bon agent. Le gain est de supprimer la coordination manuelle, pas la relation humaine.",
          ],
        },
        {
          h2: "Pourquoi ce goulot d'étranglement revient dans l'immobilier",
          body: [
            "L'agence immobilière est un métier de relation qui repose sur un pipeline que la plupart des opérateurs ne voient jamais comme un système. Un lead arrive — une demande via un portail, une recommandation, un appel manqué — et dès cet instant il doit être qualifié, attribué à un agent, contacté tant qu'il est encore chaud, et converti en estimation ou en visite prise. Chaque étape est minime ; l'échec vient de ce que les étapes vivent dans des têtes, des boîtes mail et des agendas séparés, réconciliés à la main. Le travail ressemble à « du simple suivi », et c'est précisément pourquoi il est rarement budgété comme une infrastructure jusqu'à ce qu'il plafonne la croissance.",
            "La contrainte se compose avec l'ambition au lieu de s'alléger. Ajouter des agents ne divise pas la charge de coordination — elle la multiplie, car chaque nouvel agent introduit un agenda de plus à réconcilier, un jeu de leads de plus à router, et une définition incohérente de plus de ce qu'est un « bon » lead. Le cadrage honnête est que le pipeline se dégrade le plus vite précisément quand l'opération gagne : une poussée marketing ou un marché porteur fait monter le volume de leads, et la couche manuelle qui marchait à faible volume devient ce qui laisse tomber les conversations.",
            "Voilà pourquoi le schéma est structurel, et non le signe d'une entreprise mal gérée. Le pipeline manuel de The Lead Agent était une façon rationnelle de démarrer — jusqu'à ce que l'échelle transforme la coordination d'une tâche en une taxe. La plupart des opérations orientées vente heurtent le même mur au même point : le moment où la croissance dépend de personnes qui se souviennent de faire la même chose de manière cohérente, à chaque fois, sous charge.",
          ],
        },
        {
          h2: "Le raisonnement d'ingénierie derrière le build",
          body: [
            "Le premier geste n'a pas été d'écrire de l'automatisation mais de cartographier le domaine — de rendre le pipeline implicite explicite. Ce qui compte comme un lead, quand il devient qualifié, à qui il appartient, ce que « pris » signifie, et ce que fait l'opération quand deux de ces faits se contredisent. Dans un pipeline manuel, ces définitions vivent comme des habitudes, et les habitudes varient selon la personne et selon le jour. Les nommer est un travail ingrat, et c'est ce travail qui détermine si tout ce qui est construit par-dessus est digne de confiance. On ne peut pas automatiser un processus sur lequel l'opération ne s'est pas accordée.",
            "De cette cartographie découle une seule source de vérité. Le défaut récurrent des pipelines de vente est que le même lead existe à plusieurs endroits à la fois — un tableur, une boîte mail, la mémoire d'un agent — et qu'aucune copie ne fait autorité. Centraliser le pipeline dans une plateforme unique orientée client signifie que chaque action en aval lit et écrit dans le même enregistrement, de sorte que la qualification et la prise de rendez-vous cessent de diverger. C'est le même instinct architectural que PRIONATION applique à travers ses missions : centraliser la vérité d'abord, car chaque décision ultérieure hérite de sa fiabilité de cette source unique.",
            "La plateforme a ensuite été construite en une infrastructure que The Lead Agent possède et exploite sur le marché australien, plutôt que louée en retour comme un service. Pour une opération de vente, le pipeline est l'opération — le registre de qui est en jeu et de ce qui a été promis. Le posséder signifie que l'historique opérationnel, la logique de routage et les données restent avec l'entreprise. Le système est un levier que le client conserve, pas une dépendance qui transforme le pipeline lui-même en quelque chose détenu par un prestataire.",
          ],
        },
        {
          h2: "Ce qui n'a délibérément pas été construit",
          body: [
            "Une plateforme de ce genre invite à une dérive du périmètre vers un système d'exploitation d'agence complet — suivi des commissions, automatisation marketing, intégrations aux portails, valorisation prédictive, une application mobile pour chaque éventualité. La discipline a été de construire le pipeline qui était la véritable contrainte, et de s'arrêter. Le goulot était la coordination entre un lead et une conversation prise ; tout ce qui se trouvait hors de cet arc a été laissé de côté à dessein, car une horloge fixe transforme « que pourrions-nous construire ? » en « quelle est la seule chose à plus forte valeur qui lève la contrainte ? » L'étendue aurait dilué le build et retardé le seul résultat qui comptait.",
            "Le build n'a pas non plus tenté de remplacer le jugement de l'agent par un modèle. Le système standardise et route ; il ne décide pas quel vendeur prendre en mandat ni comment mener une négociation délicate. La ligne a été tracée délibérément à la coordination, pas à la relation. Automatiser les passations répétitives relève le plafond du volume et de la cohérence ; prétendre qu'un logiciel peut conduire le versant humain d'une vente immobilière aurait produit une démo impressionnante et une moins bonne entreprise. Nommer ce qu'un build ne fera pas fait autant partie d'un périmètre honnête que nommer ce qu'il fera.",
          ],
        },
        {
          h2: "Comment savoir si le même schéma s'applique à vous",
          body: [
            "La question diagnostique n'est pas « avons-nous besoin de plus de leads ? » mais « où un lead se bloque-t-il ? » Si des conversations sont perdues entre l'arrivée et la prise de rendez-vous — leads contactés tard, relances oubliées, le même prospect travaillé par deux personnes ou par aucune — la contrainte est le pipeline, et plus d'apport ne fera qu'aggraver l'arriéré. Un signe fiable est que votre meilleur mois en volume de leads est aussi votre pire mois en délai de réponse : cette inversion signifie que la couche manuelle, et non le marché, est la limite.",
            "Un deuxième signe est le désaccord sur les définitions. Demandez à trois personnes de l'opération ce qui rend un lead qualifié, à qui il appartient et quand il compte comme pris, et si les réponses diffèrent, il n'y a pas de source de vérité unique sur laquelle automatiser — il y a un processus qui n'a pas encore été convenu. C'est un prérequis, pas une disqualification : rendre ces définitions explicites est le premier livrable d'un Diagnostic, et c'est peu coûteux à résoudre sur le papier et coûteux à découvrir en production.",
            "Le contre-signal honnête est tout aussi utile. Si la véritable contrainte est réellement un manque de leads, un marché qui a cessé d'acheter, ou des agents qui ne feraient pas confiance à une décision de routage qu'ils n'ont pas prise, alors automatiser la coordination relève un plafond que vous n'atteignez pas encore. Le logiciel est un levier sur une opération de vente saine ; il ne fabrique pas la demande, et le Diagnostic existe en partie pour le dire avant que quiconque s'engage dans un build.",
          ],
        },
      ],
      faq: [
        {
          q: "Qu'a construit PRIONATION pour The Lead Agent ?",
          a: "Une plateforme complète de génération de leads et de prise de rendez-vous — un système web orienté client qui automatise la gestion du pipeline pour les agents immobiliers opérant à travers l'Australie.",
        },
        {
          q: "Quel était le goulot opérationnel ?",
          a: "Une génération de leads et une prise de rendez-vous manuelles qui ne passaient pas à l'échelle : chaque agent supplémentaire multipliait la coordination manuelle, plafonnant le nombre que l'opération pouvait soutenir.",
        },
        {
          q: "Où sont les métriques de conversion détaillées ?",
          a: "Les résultats de conversion et de débit sont en préparation et seront publiés ici et sur la page de transparence. Ce profil décrit la mission et la leçon transférable.",
        },
        {
          q: "Quelle est la leçon transférable pour les équipes de vente ?",
          a: "Le goulot est généralement le pipeline, pas les leads. Automatiser la qualification et la prise de rendez-vous augmente la capacité ; générer plus de leads dans un pipeline manuel ne fait que déplacer le goulot en aval.",
        },
        {
          q: "Qu'est-ce que l'automatisation ne peut pas corriger ici ?",
          a: "Elle relève le plafond sur le volume et la cohérence du pipeline mais ne remplace pas le jugement d'un bon agent. Le gain est de supprimer la coordination manuelle, pas la relation humaine.",
        },
        {
          q: "Pourquoi commencer par cartographier le pipeline plutôt que par construire l'automatisation ?",
          a: "Parce qu'on ne peut pas automatiser un processus sur lequel l'opération ne s'est pas accordée. Dans un pipeline manuel, ce qui compte comme « qualifié » ou « pris » vit comme des habitudes qui varient selon la personne et le jour. Cartographier d'abord ces définitions transforme des habitudes implicites en un processus explicite et convenu — le socle dont tout ce qui est construit par-dessus dépend pour sa fiabilité.",
        },
        {
          q: "Pourquoi une source de vérité unique importe-t-elle pour un pipeline de vente ?",
          a: "Le défaut récurrent est que le même lead existe à plusieurs endroits — un tableur, une boîte mail, la mémoire d'un agent — sans copie faisant autorité. Centraliser le pipeline pour que chaque action lise et écrive un seul enregistrement empêche la qualification et la prise de rendez-vous de diverger. Chaque décision en aval hérite de sa fiabilité de cette source unique, raison pour laquelle elle vient en premier.",
        },
        {
          q: "Qu'est-ce qui a été intentionnellement laissé hors du build ?",
          a: "Tout ce qui se trouve hors de l'arc de coordination entre un lead et une conversation prise — suivi des commissions, automatisation marketing, valorisation prédictive, fonctions larges d'un OS d'agence. Une horloge fixe oblige à construire la seule chose à plus forte valeur qui lève la contrainte, puis à s'arrêter. Le système ne remplace pas non plus le jugement de l'agent ; la ligne a été tracée délibérément à la coordination, pas à la relation humaine.",
        },
        {
          q: "Pourquoi posséder la plateforme importe-t-il spécifiquement pour une opération de vente ?",
          a: "Pour une entreprise de vente, le pipeline est l'opération — le registre de qui est en jeu et de ce qui a été promis. Posséder la plateforme signifie que l'historique opérationnel, la logique de routage et les données restent avec l'entreprise plutôt que d'être loués en retour. Le système devient un levier que le client conserve, pas une dépendance qui transforme le pipeline lui-même en quelque chose détenu par un prestataire.",
        },
      ],
    },
    acte: {
      navLabel: "ACTE",
      seoTitle: "ACTE — temps facturable des avocats, France · PRIONATION",
      metaDescription:
        "Comment PRIONATION a construit la bêta d'ACTE, suivi du temps et facturation pour les cabinets d'avocats français : chiffrement par cabinet, assistant IA pseudonymisé, registre de facturation exact — et un jeu d'evals avant tout rattachement des dossiers par l'IA.",
      badge: "Réalisation · 🇫🇷 France · Legaltech",
      tldr: "ACTE transforme la journée de travail d'un avocat en temps validé et facturable, rattaché au bon dossier. PRIONATION a fait passer le prototype du fondateur à une base de code de production testée : une application web et une API avec chiffrement AES-256 par cabinet, budgets par dossier, validation en un clic, export CSV et brouillons de factures, et un assistant dont le modèle de langage ne voit jamais que des données pseudonymisées. Le rattachement automatique aux dossiers est l'étape suivante, et il commence par un jeu d'evals, pas par un modèle. Le produit est en bêta, avec des données synthétiques.",
      h1: "ACTE : le temps facturable des cabinets d'avocats, confidentialité d'abord, evals d'abord",
      intro: [
        "ACTE est un outil de suivi du temps et de facturation pour les cabinets d'avocats français. L'idée : l'avocat travaille comme d'habitude, ACTE enregistre le travail dans un journal quotidien, rattache chaque tâche au bon dossier avec un score de confiance, et l'avocat n'a plus qu'à valider. Le temps validé devient du temps facturable, des exports CSV et des brouillons de factures.",
        "PRIONATION construit le produit pour son fondateur. Cette page couvre ce qui est construit et fonctionne aujourd'hui dans la bêta, comment la confidentialité a façonné l'architecture, où se situe l'IA — et où, délibérément, elle n'est pas encore. Les résultats des pilotes en cabinet seront publiés une fois que ces pilotes existeront.",
      ],
      sections: [
        {
          h2: "Le problème : un temps facturable qui n'est jamais saisi",
          body: [
            "Les avocats qui facturent à l'heure perdent du temps dans l'écart entre le moment où ils font le travail et celui où ils le notent. Les feuilles de temps sont remplies de mémoire en fin de journée ou de mois, les saisies sont arrondies ou oubliées, et le dossier auquel elles se rattachent est reconstitué après coup. La réponse d'ACTE est de capter le travail au moment où il se fait et de ne laisser à l'avocat qu'une seule tâche : vérifier.",
            "La contrainte qui façonne tout, c'est la confidentialité. Un cabinet d'avocats ne peut pas envoyer le contenu de documents ou les e-mails de ses clients à un tiers pour savoir combien de temps quelqu'un a passé sur un dossier ; le produit a donc dû être conçu autour de ce qui ne quitte jamais la machine de l'avocat.",
          ],
        },
        {
          h2: "Du prototype à une base de code de production",
          body: [
            "Le fondateur d'ACTE avait déjà conçu le produit sous la forme d'un prototype HTML détaillé du tableau de bord. PRIONATION l'a transformé en système de production : un monorepo pnpm et Turborepo avec une application web Next.js 15 sur React 19, une API NestJS, Drizzle sur PostgreSQL, Better Auth, et un package partagé de schémas Zod qui sert à valider chaque donnée échangée entre l'application web et l'API.",
            "L'application web est un portage fidèle des neuf vues du prototype, si bien que les choix de conception du fondateur sont restés intacts. Le travail a consisté à les rendre réelles : comptes cabinet et invitations, dossiers avec budgets d'heures et statuts, saisies de temps, validation en un clic ou par journée entière, export CSV, et brouillons de factures générés à partir du temps validé.",
          ],
        },
        {
          h2: "La confidentialité comme architecture, pas comme promesse",
          body: [
            "Les champs sensibles sont chiffrés dans l'application en AES-256-GCM, avec une clé aléatoire de 256 bits par cabinet, elle-même chiffrée par une clé maîtresse : les données d'un cabinet ne peuvent donc pas être lues avec la clé d'un autre. Le site marketing héberge lui-même ses polices, pour que les adresses IP des visiteurs ne soient pas envoyées à un CDN de polices.",
            "La couche de capture prévue suit la même règle : le contenu brut reste sur l'appareil et seules les métadonnées nécessaires à la facturation sont envoyées, via une file d'attente locale chiffrée. La bêta tourne sur Vercel avec une base Neon à Francfort ; l'hébergement en France, chez Scaleway à Paris, est prévu mais pas encore en place.",
          ],
        },
        {
          h2: "Où se trouve l'IA — et où elle n'est pas encore",
          body: [
            "Le Brain d'ACTE donne à l'avocat un résumé de sa journée à l'intérieur du journal : des indications déterministes, comme les tâches en attente et les saisies à faible confiance, plus un chat optionnel adossé à un modèle de langage — le petit modèle de Mistral, appelé via un client indépendant du fournisseur, pour que celui-ci puisse changer par simple configuration. Avant que quoi que ce soit n'atteigne le modèle, les noms, titres, e-mails et URL sont pseudonymisés ; le modèle ne voit que des agrégats et des références opaques. Le pseudonymiseur est à lui seul couvert par environ 60 cas de test.",
            "Le rattachement automatique aux dossiers — le score de confiance au cœur du produit — n'est délibérément pas encore construit. Le plan commence par la suite d'evals, pas par le modèle : plus de 200 exemples étiquetés et une référence de départ fondée sur des règles pondérées, notée de 0 à 100, avec des cibles explicites (au moins 85 % de rattachements corrects, et la tranche de confiance de 90 et plus juste dans au moins 90 % des cas) avant de tenter quoi que ce soit de plus sophistiqué. D'ici là, les scores de confiance de la bêta sont des données de démonstration, et le produit le dit.",
          ],
        },
        {
          h2: "Juste sur l'argent avant d'être malin sur le temps",
          body: [
            "Un produit de facturation doit être juste sur l'argent avant d'être intelligent sur quoi que ce soit d'autre. Deux règles ont été inscrites dans le modèle de données après revue : une tâche conserve le taux horaire auquel elle a été validée, si bien qu'un changement de taux ne modifie jamais le prix du travail passé, et une portion de temps ne peut figurer que sur une seule facture, si bien qu'elle ne peut pas être facturée deux fois.",
            "La sécurité a reçu le même traitement. La première version des invitations de cabinet a été jugée non sûre lors d'une revue adversariale, avant même d'être poussée, et a été reconstruite pour qu'une invitation soit liée à un jeton plutôt qu'à une adresse e-mail. La vérification de l'e-mail est devenue obligatoire après qu'une revue a montré qu'un lien de connexion pouvait effacer le mot de passe d'un compte non vérifié. Et les déploiements partent désormais de la CI, avec les migrations de base de données appliquées en premier, après qu'un déploiement manuel a un jour livré du code en avance sur son schéma.",
          ],
        },
        {
          h2: "Testé de bout en bout",
          body: [
            "La bêta est couverte à chaque couche : 124 tests d'API, 21 tests de contrat, 32 tests de routes et une suite de bout en bout de 40 scénarios, tous au vert. La boucle complète fonctionne sur la bêta en ligne avec des données synthétiques — créer un cabinet, ouvrir des dossiers, saisir du temps, le valider, l'exporter en CSV et préparer un brouillon de facture.",
            "Lors du dernier point d'avancement, le 1er octobre 2026, 32 fonctionnalités étaient opérationnelles, 14 partielles et 14 pas encore construites. Aucun cabinet n'a encore utilisé ACTE avec de vraies données de dossiers ; des pilotes avec deux ou trois cabinets sont la prochaine étape.",
          ],
        },
        {
          h2: "Ce qui n'a délibérément pas été construit",
          body: [
            "L'application de capture pour ordinateur est la pièce maîtresse du produit, et c'est la partie qui n'a délibérément pas été précipitée. La manière de capter le travail — un agent de bureau utilisant les API du système d'exploitation, des compléments Office ou une extension de navigateur — reste une décision ouverte, car chaque option implique pour un cabinet d'avocats des arbitrages différents en matière de confidentialité et d'installation. L'application web liste déjà les appareils d'un cabinet et émet des clés d'activation, pour que l'application compagnon puisse s'y brancher lorsqu'elle existera.",
            "Le paiement par carte (l'écran d'abonnement est une maquette), les factures en PDF et leur envoi, la suppression de compte, et les connecteurs vers des logiciels de gestion de cabinet comme Secib, Kleos ou Jarvis restent également hors du premier build, tout comme la facturation électronique Factur-X, la voix et le mobile.",
          ],
        },
        {
          h2: "La leçon transférable",
          body: [
            "Quand les données sont confidentielles, décidez ce qui ne quitte jamais l'appareil avant de décider ce que l'IA fait du reste. L'ordre de travail d'ACTE — chiffrement et pseudonymisation d'abord, un registre de facturation exact ensuite, un jeu d'évaluation pour le rattachement en troisième, le modèle en dernier — est plus lent à démontrer, mais gagne la confiance bien plus vite.",
            "Construisez aussi le parcours manuel en premier. Un avocat peut déjà gérer sa journée dans ACTE sans capture automatique ; l'automatisation accélérera un parcours qui fonctionne, au lieu de remplacer un parcours qui n'a jamais fonctionné.",
          ],
        },
      ],
      faq: [
        {
          q: "Qu'est-ce qu'ACTE ?",
          a: "Un outil de suivi du temps et de facturation pour les cabinets d'avocats français : le travail est enregistré dans un journal quotidien, rattaché à un dossier avec un score de confiance, validé par l'avocat et transformé en temps facturable, en exports CSV et en brouillons de factures.",
        },
        {
          q: "Qu'a construit PRIONATION ?",
          a: "La base de code de production derrière la bêta : l'application web Next.js et le site public, l'API NestJS, la base de données et le chiffrement par cabinet, l'authentification et les invitations de cabinet, le Brain d'ACTE avec son chat pseudonymisé adossé à un modèle de langage, et les suites de tests.",
        },
        {
          q: "ACTE utilise-t-il l'IA pour rattacher le temps aux dossiers ?",
          a: "Pas encore. Le rattachement automatique est l'étape suivante et part d'un jeu d'évaluation de plus de 200 exemples étiquetés et d'une référence à base de règles, avec des cibles de précision explicites. Les scores de confiance de la bêta actuelle sont des données de démonstration et sont signalés comme tels.",
        },
        {
          q: "Les données des clients sont-elles envoyées à un modèle d'IA ?",
          a: "Uniquement des agrégats pseudonymisés. Les noms, titres, e-mails et URL sont remplacés avant que le moindre texte n'atteigne le modèle de langage derrière le Brain d'ACTE, et le chat est optionnel.",
        },
        {
          q: "ACTE est-il en ligne ?",
          a: "C'est une bêta fonctionnelle qui tourne sur des données synthétiques. Les pilotes avec des cabinets d'avocats sont la prochaine étape ; les résultats seront publiés ici une fois qu'ils existeront.",
        },
      ],
    },
    "serrurier-paris-express": {
      navLabel: "Serrurier Paris Express",
      seoTitle: "Serrurier Paris Express — le prix d'abord, Paris · PRIONATION",
      metaDescription:
        "Comment PRIONATION a construit pour un serrurier indépendant à Paris un site bilingue de génération de leads, centré sur le prix : une grille tarifaire publique, 68 pages par langue pour de vraies recherches, un formulaire de devis sécurisé et aucun avis inventé.",
      badge: "Réalisation · 🇫🇷 Paris · Services de proximité",
      tldr: "En serrurerie d'urgence, les clients craignent la facture plus que la serrure cassée. PRIONATION a construit Serrurier Paris Express autour de cette crainte : la grille tarifaire est publique, chaque prix est confirmé par écrit avant le début de l'intervention, et aucun avis n'est inventé. Le site compte 68 pages par langue en français et en anglais, un formulaire de devis qui envoie un e-mail directement à l'artisan, une vérification par code postal et par géolocalisation, et des données structurées lisibles par les moteurs de recherche et les assistants IA.",
      h1: "Serrurier Paris Express : un site de serrurier qui annonce le prix d'emblée",
      intro: [
        "Serrurier Paris Express est un serrurier indépendant qui intervient dans tout Paris et en Île-de-France — un artisan en direct, pas un courtier en leads qui revend des appels. Le cahier des charges : un site qui transforme des recherches urgentes comme « porte claquée », « clé cassée dans la serrure » ou « serrurier Paris 11 » en appels téléphoniques et en demandes de devis écrites.",
        "Cette page couvre le positionnement, la structure des pages, la façon dont les leads sont captés et protégés, et ce qui a été tenu à l'écart du site à dessein. Les chiffres de leads et de trafic seront publiés une fois la mesure en place.",
      ],
      sections: [
        {
          h2: "Le goulot d'étranglement : la confiance, pas le trafic",
          body: [
            "Quelqu'un qui cherche un serrurier en urgence décide vite, sous stress, dans un métier connu pour ses factures surprises. Les réponses habituelles — badges, widgets d'étoiles, « le moins cher de Paris » — sont exactement ce qui rend les gens méfiants. Le site devait gagner la confiance avec quelque chose que le client peut vérifier.",
            "D'où le titre, qui résume la thèse : « Serrurier à Paris : le prix d'abord, l'outil ensuite ». Les pages de services affichent leur prix, la grille complète est publique sur la page des tarifs, et le texte répète une promesse que l'artisan peut tenir : le prix est convenu par téléphone et confirmé par écrit avant le début de toute intervention.",
          ],
        },
        {
          h2: "Une grille tarifaire publique qui tient la route",
          body: [
            "La grille tarifaire vit dans un seul fichier et alimente toutes les pages qui affichent un prix : une modification se fait donc une seule fois. Les prix sont stockés TTC, le montant HT en est déduit, et ils sont arrondis à la dizaine supérieure, jamais inférieure.",
            "Les montants sont partis d'une grille de référence du marché fournie par le client, et ont été remis en question là où ils ne tenaient pas : un prix de 80 € pour un renforcement de porte, contredit par les données du marché, a été rouvert et corrigé à 1 070 € TTC avant le lancement. Une grille tarifaire n'est un signal de confiance que si elle résiste à la comparaison d'un client.",
          ],
        },
        {
          h2: "68 pages par langue, chacune pour une vraie recherche",
          body: [
            "Le site est en français et en anglais, avec 68 pages dans chaque langue : sept services (cinq pour les particuliers, deux pour les entreprises — sécurisation de locaux commerciaux et contrats de maintenance), cinq pages d'urgence rédigées autour de ce que les gens tapent réellement, cinq guides et 41 pages de localisation, plus les pages tarifs, devis, contact, à propos et les pages légales.",
            "Les pages de localisation suivent une structure en hub — les 20 arrondissements de Paris, les sept départements d'Île-de-France et huit villes proches — avec de vraies références locales sur chaque page, plutôt qu'un modèle unique dont on change le nom. Six pages consacrées à d'autres villes françaises sont explicitement présentées comme couvertes via un réseau, pour que le site ne laisse jamais entendre que l'artisan parisien s'y déplace. Les pages sont pré-rendues en HTML statique ; le seul code serveur est le point d'entrée du formulaire.",
          ],
        },
        {
          h2: "Une captation de leads qui atteint l'artisan",
          body: [
            "Le formulaire de devis envoie vers une route serveur unique, qui transmet la demande par e-mail à l'artisan via Resend, avec une copie surveillée. L'e-mail de confirmation au client n'est envoyé qu'une fois la copie destinée à l'équipe partie, pour que personne ne lise « nous avons bien reçu votre demande » alors que personne ne l'a reçue. Après l'envoi, WhatsApp est proposé au client comme canal plus rapide — proposé, pas imposé.",
            "À la demande du client, le formulaire n'a pas de CAPTCHA ; il est protégé à la place par un champ piège caché (honeypot), une vérification de même origine, une limite de 15 requêtes par minute par adresse IP et un plafond de trois e-mails par heure par destinataire. Une vérification du code postal indique immédiatement aux visiteurs s'ils sont à Paris, en Île-de-France ou hors zone, et un bouton « utiliser ma position » retrouve l'adresse via la Géoplateforme de l'IGN, le service national de cartographie ; la position est utilisée une seule fois et n'est pas conservée.",
          ],
        },
        {
          h2: "Lisible par les moteurs de recherche et les assistants IA",
          body: [
            "Chaque page embarque des données structurées : une entité commerciale Locksmith, chaque service avec son prix sous forme d'Offer, les réponses de la FAQ et le fil d'Ariane, plus un sitemap avec les versions alternatives française et anglaise. Le fichier robots autorise explicitement les robots d'IA comme GPTBot, ClaudeBot et PerplexityBot, pour qu'un assistant à qui l'on demande combien coûte un serrurier à Paris puisse lire la vraie grille.",
            "Ce que les données structurées laissent de côté compte tout autant : pas d'AggregateRating ni de balisage d'avis, parce qu'il n'existe pas encore d'avis vérifiés — et la section avis de la page dit exactement cela au lieu de combler le vide.",
          ],
        },
        {
          h2: "Une mesure d'audience qui attend le consentement",
          body: [
            "Huit événements de conversion sont branchés — clics d'appel, clics WhatsApp, envois de formulaire, recherches de localisation, entre autres — et ils ne se déclenchent qu'après que le visiteur a accepté les cookies, conformément aux règles de la CNIL. Le gestionnaire de balises n'est pas encore connecté, donc rien n'est collecté aujourd'hui ; quand il le sera, les événements seront déjà en place.",
          ],
        },
        {
          h2: "Ce qui a été tenu à l'écart du site",
          body: [
            "Aucun avis inventé, aucune étoile de notation sans notes, aucun « le moins cher de Paris ». Les informations légales que l'entreprise n'a pas encore fournies sont affichées comme en attente plutôt que remplies avec des chiffres d'apparence plausible.",
            "Quand le client a demandé d'adoucir le ton anti-arnaque du texte marketing, les guides ont conservé leurs conseils pratiques pour éviter les arnaques au serrurier. Ce contenu est là pour aider le lecteur, pas pour vendre.",
          ],
        },
        {
          h2: "La leçon transférable",
          body: [
            "Pour une entreprise de services de proximité, la chose la plus convaincante qu'un site puisse montrer, c'est ce que les concurrents cachent. Ici, c'est le prix. Le publier oblige le reste du système à être honnête : la grille doit être défendable, le devis écrit doit lui correspondre, et le formulaire doit atteindre une vraie personne.",
            "C'est aussi pourquoi le build est parti du contenu et de la structure — services, urgences, localisations, prix — avant le visuel. Les pages qui répondent à une question précise sont celles vers lesquelles les moteurs de recherche et les assistants IA envoient les gens.",
          ],
        },
      ],
      faq: [
        {
          q: "Qu'a construit PRIONATION pour Serrurier Paris Express ?",
          a: "Le site complet en français et en anglais : 68 pages par langue couvrant services, urgences, localisations et guides, la grille tarifaire publique, le formulaire de devis avec envoi par e-mail et protection anti-spam, la vérification par code postal et par géolocalisation, les données structurées et une mesure d'audience soumise au consentement.",
        },
        {
          q: "Pourquoi publier les prix sur un site de serrurier ?",
          a: "Parce que les factures surprises sont la principale crainte sur ce marché. Une grille publique, confirmée par écrit avant toute intervention, est un signal de confiance que le client peut vérifier — contrairement aux badges ou aux notes en étoiles.",
        },
        {
          q: "Comment les demandes de devis sont-elles transmises ?",
          a: "Une route serveur envoie chaque demande par e-mail à l'artisan via Resend, et ce n'est qu'ensuite qu'elle confirme la réception au client. WhatsApp est proposé ensuite comme canal plus rapide.",
        },
        {
          q: "Le site affiche-t-il des avis clients ?",
          a: "Pas encore, et il le dit. Aucun avis ni aucune note n'est affiché ou balisé tant qu'il n'en existe pas de vérifiés.",
        },
        {
          q: "Où sont les résultats ?",
          a: "La Search Console et le gestionnaire de balises ne sont pas encore connectés. Les chiffres de leads et de trafic seront publiés ici une fois mesurés.",
        },
      ],
    },
    "glvitr-clean": {
      navLabel: "GLVitr'Clean",
      seoTitle: "GLVitr'Clean — nettoyage en Essonne · PRIONATION",
      metaDescription:
        "Comment PRIONATION a construit le site bilingue de GLVitr'Clean : 224 pages pour les recherches locales, de vrais chantiers avant/après, un formulaire de devis sur une edge function, et des mentions de crédit d'impôt qu'un contrôle de conformité garde honnêtes.",
      badge: "Réalisation · 🇫🇷 Essonne · Services à domicile",
      tldr: "GLVitr'Clean nettoie vitres, terrasses, volets, façades, panneaux solaires et logements en Essonne et en Seine-et-Marne. PRIONATION a construit son site en export statique en français et en anglais — 224 pages, dont la plupart répondent à « [service] à [ville] » — avec un formulaire de devis sur une edge function, de vraies photos avant/après de chantiers clients, et un contrôle de conformité qui ne laisse apparaître la mention du crédit d'impôt de 50 % que là où elle est réellement autorisée. Lighthouse mobile affiche 97–99 en performance et 100 en accessibilité, bonnes pratiques et SEO.",
      h1: "GLVitr'Clean : une entreprise de nettoyage locale, trouvable ville par ville",
      intro: [
        "GLVitr'Clean est une entreprise de nettoyage multiservice basée à Linas, en Essonne, qui travaille pour les particuliers et les entreprises en Essonne et en Seine-et-Marne : vitres, terrasses, volets et portes, façades, panneaux solaires, poubelles et ménage à domicile. Le site est en ligne sur glvitr-clean.com.",
        "Cette page explique comment le site est structuré pour la recherche locale, comment les demandes de devis parviennent à l'équipe, comment la mention du crédit d'impôt reste juridiquement sûre, et ce qui dépend encore du client. Les chiffres de leads et de trafic seront publiés une fois mesurés.",
      ],
      sections: [
        {
          h2: "Le goulot d'étranglement : être trouvé dans la ville d'à côté",
          body: [
            "Une entreprise de nettoyage locale est choisie par des gens qui cherchent un service là où ils habitent — « nettoyage de vitres Arpajon », « nettoyage terrasse Brétigny ». Une seule page d'accueil ne peut pas répondre à cela pour chaque ville et chaque service, et des pages génériques où l'on change simplement le nom de la ville sont exactement ce que les moteurs de recherche apprennent à ignorer.",
            "Le site a donc été construit comme une grille de vraies réponses : chaque service, chaque commune desservie, et chaque combinaison des deux, chacune avec son propre paragraphe local.",
          ],
        },
        {
          h2: "224 pages, aucune inventée",
          body: [
            "Le site est un export statique Next.js en français et en anglais : 112 pages dans chaque langue. Soit une page d'accueil, des hubs services et zones, sept pages de services, douze pages de communes en Essonne, 84 pages service par commune, et des pages pour le crédit d'impôt, les clients professionnels, les réalisations, le formulaire de devis et les mentions légales.",
            "Le client intervient aussi en Seine-et-Marne, mais n'a pas encore indiqué les villes concernées : il n'existe donc aucune page de commune en Seine-et-Marne. Les inventer aurait produit des pages creuses et des affirmations que personne n'avait confirmées. Elles seront ajoutées quand le client les aura nommées.",
          ],
        },
        {
          h2: "Un formulaire de devis sur une edge function",
          body: [
            "Un export statique n'a pas de serveur, et la clé d'API du fournisseur d'e-mail ne doit jamais atteindre le navigateur. Le formulaire de devis envoie donc vers une Vercel Edge Function distincte, qui transmet la demande via Resend aux trois adresses de l'équipe, puis envoie une confirmation au client — uniquement si la copie de l'équipe est bien partie.",
            "La fonction vérifie l'origine de la requête, limite le débit par adresse IP et par destinataire, rejette les contenus de plus de 16 Ko et comporte un champ piège (honeypot). Après l'envoi, le client peut ouvrir WhatsApp avec un message pré-rempli mentionnant le service choisi, pour envoyer tout de suite une photo du chantier.",
          ],
        },
        {
          h2: "Le crédit d'impôt, derrière un contrôle de conformité",
          body: [
            "En France, les services à la personne peuvent ouvrir droit à un crédit d'impôt de 50 %, ce qui est un argument de vente fort — et un risque juridique lorsqu'il est revendiqué pour des services non éligibles, puisque cela peut constituer une pratique commerciale trompeuse. Sur ce site, l'éligibilité est un champ de données propre à chaque service, et le chiffre de 50 % ne s'affiche que sur les quatre services éligibles ; façades, panneaux solaires, poubelles et services aux entreprises ne l'affichent jamais.",
            "Un script de contrôle de conformité fait échouer le build si la mention apparaît sur la mauvaise page, et le justificatif officiel reste en mode « en attente » tant que le numéro d'enregistrement du client n'existe pas. L'argument marketing ne vaut que ce que valent les papiers qui le soutiennent.",
          ],
        },
        {
          h2: "De vrais chantiers, des illustrations signalées",
          body: [
            "La section avant/après présente trois vrais chantiers clients — une terrasse carrelée, une verrière de véranda et une terrasse pavée en vidéo — avec un curseur de comparaison à faire glisser. Là où il n'existe pas encore de vraies photos, dans le visuel d'en-tête, la section à propos et le bloc contact, les images de banque d'images sont signalées à l'écran comme des illustrations, et elles seront remplacées à mesure qu'arrivera l'archive photo du client.",
            "Le panneau « écrivez-nous » n'est délibérément pas un widget de chat. C'est un panneau statique qui propose un appel, WhatsApp ou le formulaire, parce qu'un chat hébergé ajouterait des cookies, ne convient pas à un export statique, et promettrait des réponses en direct que personne n'est là pour donner.",
          ],
        },
        {
          h2: "Rapide, valide et lisible",
          body: [
            "Lighthouse sur mobile affiche de 97 à 99 en performance et 100 en accessibilité, bonnes pratiques et SEO sur chaque type de page mesuré. Chaque page porte des données structurées — une entreprise de services à domicile, les services avec leur zone desservie, les réponses de la FAQ et le fil d'Ariane — plus des versions alternatives en français, en anglais et par défaut, un fichier llms.txt et des pings IndexNow.",
            "Le changement de domaine a montré pourquoi les contrôles comptent. Une variable d'environnement périmée avait maintenu chaque URL canonique sur l'ancien domaine ; après la correction — l'URL du site est désormais codée en dur et vérifiée par un script de contrôle de l'hôte —, un audit en production le 5 octobre 2026 a compté 224 pages valides sur 224 sur le nouveau domaine, contre zéro auparavant.",
          ],
        },
        {
          h2: "Ce qui dépend encore du client",
          body: [
            "Le balisage des avis reste en sommeil tant qu'il n'existe pas d'avis vérifiés, les informations d'assurance professionnelle sont marquées « à compléter », et aucun prix n'est publié tant que le client ne les a pas fixés. Les villes de Seine-et-Marne et l'archive photo complète sont les autres points ouverts.",
            "Aucune de ces lacunes n'est maquillée. Chacune s'affiche comme en attente ou ne s'affiche tout simplement pas, pour que le site n'affirme jamais plus que ce que l'entreprise peut étayer.",
          ],
        },
        {
          h2: "La leçon transférable",
          body: [
            "Pour une entreprise de services de proximité, le site est surtout une affaire de structure : la bonne page pour chaque service dans chaque ville, rapide et valide, avec un moyen clair de demander un devis. C'est cette structure qui fait d'une petite entreprise une entreprise qu'on trouve.",
            "Et les affirmations qui ont un poids juridique — un crédit d'impôt, une certification, une note d'avis — ont leur place dans les données, avec un contrôle, pas dans le texte. Un build qui échoue quand une affirmation déborde coûte moins cher qu'une plainte.",
          ],
        },
      ],
      faq: [
        {
          q: "Qu'a construit PRIONATION pour GLVitr'Clean ?",
          a: "Le site bilingue complet sur glvitr-clean.com : 224 pages pour les services et les communes, le formulaire de devis sur une edge function avec envoi par e-mail, la galerie avant/après, les données structurées, et les contrôles de build qui protègent la mention du crédit d'impôt et le domaine canonique.",
        },
        {
          q: "Pourquoi autant de pages pour une entreprise locale ?",
          a: "Parce que les clients cherchent un service dans leur ville. Chaque page service par commune répond à une de ces recherches avec son propre contenu local, au lieu d'une page générique qui tente de se positionner partout.",
        },
        {
          q: "Comment la mention du crédit d'impôt est-elle gérée ?",
          a: "L'éligibilité est enregistrée par service et le chiffre de 50 % n'apparaît que sur les quatre services éligibles. Un script de conformité fait échouer le build s'il apparaît ailleurs, et le justificatif officiel reste en attente tant que le numéro d'enregistrement du client n'existe pas.",
        },
        {
          q: "Les photos sont-elles réelles ?",
          a: "Les chantiers avant/après sont de vraies réalisations pour des clients. Ailleurs, les images de banque d'images sont signalées comme illustrations sur la page et sont remplacées à mesure qu'arrivent les photos du client.",
        },
        {
          q: "Où sont les résultats ?",
          a: "Les résultats techniques sont mesurés : Lighthouse mobile 97–99 en performance et 100 en accessibilité, bonnes pratiques et SEO, et 224 pages valides sur 224 après le changement de domaine. Les chiffres de leads et de trafic seront publiés une fois mesurés.",
        },
      ],
    },
    // PRIONATION's own product (homepage Lab dock), not a client case study.
    clipbored: {
      navLabel: "Clipbored",
      seoTitle: "Clipbored — presse-papiers et tâches, application gratuite maison · PRIONATION",
      metaDescription: "Clipbored est l'application gratuite de PRIONATION : un presse-papiers avec historique et une liste de tâches au même endroit. Hors ligne, sans compte, en 5 langues. Essayez-la sur cette page.",
      badge: "Showcase · Notre propre produit · Gratuit",
      tldr: "Clipbored est une application web gratuite, créée et exploitée par PRIONATION. C'est notre propre produit, pas un projet client. Elle garde au même endroit ce que vous copiez et ce que vous devez faire : un presse-papiers avec un historique consultable, et une liste de tâches qui comprend « Call Evan tomorrow 4pm ». Elle fonctionne hors ligne et sans compte, s'installe sur un téléphone ou un ordinateur, et existe en 5 langues et 25 thèmes. La synchronisation cloud entre appareils est l'option payante.",
      h1: "Clipbored : notre propre application de presse-papiers et de tâches, gratuite",
      intro: [
        "Clipbored est un produit que nous possédons et exploitons nous-mêmes, en ligne sur clip.prionation.io. Personne ne nous l'a commandé. La première version est sortie en juin 2025, et nous l'avons reconstruite en novembre et décembre 2026 pour qu'elle soit assez fiable pour un usage quotidien.",
        "Cette page explique ce qu'elle fait, comment elle est construite, et pourquoi un studio qui développe des logiciels pour d'autres entreprises garde un produit à lui. Les images ci-dessous viennent de la vraie application. Sur un ordinateur, vous pouvez aussi l'utiliser ici même, sans quitter cette page.",
      ],
      sections: [
        {
          h2: "Ce qu'elle fait",
          body: [
            "Clipbored a deux parties. Le presse-papiers garde tout ce que vous collez ou saisissez, avec un historique que vous pouvez rechercher, épingler et étiqueter. Les liens, les couleurs, les adresses e-mail et les images sont reconnus, ce qui permet de filtrer par type. La liste de tâches a des priorités, des échéances et une archive.",
            "Les tâches se saisissent en langage courant : « Call Evan tomorrow 4pm p1 » devient une tâche pour demain à 16 h, en priorité haute. Un seul raccourci, Ctrl ou ⌘ K, ouvre une palette qui lance n'importe quelle commande, retrouve un élément copié ou enregistre une nouvelle tâche. Sur un grand écran, les deux parties sont côte à côte ; sur un téléphone, ce sont deux onglets à portée de pouce.",
          ],
        },
        {
          h2: "Vos données restent sur votre appareil",
          body: [
            "Clipbored est local-first. Tout est enregistré sur l'appareil, dans le stockage du navigateur, donc l'application fonctionne sans compte et sans connexion. Un service worker garde l'application elle-même disponible hors ligne, et elle s'installe sur un téléphone ou un ordinateur comme n'importe quelle application.",
            "Un presse-papiers voit passer du texte sensible. L'historique a donc un réglage de conservation de 24 heures, 7 jours ou 30 jours, et une règle optionnelle qui ignore les mots de passe et les clés. Les épingles et les étiquettes ne sont jamais synchronisées ; elles restent sur l'appareil.",
          ],
        },
        {
          h2: "Une synchronisation qui tolère une mauvaise connexion",
          body: [
            "La synchronisation cloud entre appareils est la seule option payante. Quand elle est activée, chaque modification est mise en file d'attente sur l'appareil et envoyée dès que la connexion le permet, avec des nouvelles tentatives et des délais d'expiration. Une modification faite hors ligne est donc envoyée plus tard au lieu d'être perdue.",
            "Côté serveur, chaque ligne n'est lisible que par son propriétaire, et un utilisateur ne peut pas s'attribuer lui-même le premium. Le paiement est manuel pour l'instant : un formulaire de demande, les instructions de paiement envoyées par notre équipe, l'envoi d'un reçu et une validation.",
          ],
        },
        {
          h2: "Des rappels, même application fermée",
          body: [
            "Les utilisateurs connectés qui activent les rappels reçoivent une notification push 15 minutes avant une échéance, même quand l'application est fermée. Une tâche planifiée cherche les rappels à envoyer chaque minute, et chaque rappel est réservé une seule fois pour n'être envoyé qu'une fois.",
            "Sur iPhone, les notifications push n'arrivent que dans l'application installée (Sur l'écran d'accueil, iOS 16.4 ou plus récent). Sans connexion à un compte, les rappels s'affichent quand même tant que l'application est ouverte.",
          ],
        },
        {
          h2: "5 langues et 25 thèmes",
          body: [
            "L'application existe en anglais, français, espagnol, indonésien et chinois. Elle a 25 thèmes : des espaces de travail sobres, des consoles rétro en police pixel, des cartes en relief qui s'inclinent sous le pointeur, et cinq thèmes avec une petite mascotte en pixels qui suit vos clics.",
            "Les mascottes ne bloquent jamais un clic et peuvent être masquées. L'inclinaison des cartes et le mouvement des mascottes sont désactivés pour les personnes qui demandent à leur appareil de réduire les animations.",
          ],
        },
        {
          h2: "Comment nous savons qu'elle fonctionne",
          body: [
            "Des tests unitaires couvrent les parties faciles à rater subtilement : l'analyse des tâches en langage courant, les types d'éléments copiés, le stockage, la synchronisation et les notifications. Les migrations de base de données ont leurs propres tests sur un Postgres jetable. Des tests de bout en bout exécutent une version de production sur Chrome pour ordinateur, un profil de téléphone Android et un profil d'iPhone, avec des contrôles d'accessibilité automatisés, et un test de vérification peut être lancé sur le site en ligne.",
            "Les captures de l'application et les images de cette page sont générées à partir de la vraie application par ces mêmes outils de test, avec des données d'exemple. Elles montrent l'application telle qu'elle est, parce que c'est elle.",
          ],
        },
        {
          h2: "Pourquoi un studio garde son propre produit",
          body: [
            "Un projet client se termine à la livraison. Un produit à nous, non : nous vivons avec chaque décision, du stockage hors ligne au parcours de paiement, et les rapports de bugs nous reviennent.",
            "Les choix techniques de Clipbored sont ceux dont beaucoup d'outils de petites entreprises ont besoin : une application web installable, un stockage qui fonctionne sans réseau, des notifications push et une synchronisation qui tolère une mauvaise connexion. Si votre entreprise a besoin d'un outil de ce genre, c'est dans un Blueprint Sprint que nous le cadrons.",
          ],
        },
      ],
      faq: [
        {
          q: "Clipbored est-il gratuit ?",
          a: "Oui. Le presse-papiers, son historique, la liste de tâches, les thèmes et l'usage hors ligne sont gratuits. La seule option payante est la synchronisation cloud entre appareils.",
        },
        {
          q: "Faut-il un compte ?",
          a: "Non. Clipbored fonctionne sans compte. La connexion n'est nécessaire que pour la synchronisation cloud, et pour les rappels push qui arrivent quand l'application est fermée.",
        },
        {
          q: "Où sont stockées mes données ?",
          a: "Sur votre appareil, dans le stockage du navigateur. Si vous activez la synchronisation cloud, le texte de votre presse-papiers, l'historique et vos tâches sont aussi stockés sur notre serveur pour arriver sur vos autres appareils.",
        },
        {
          q: "Clipbored est-il un projet client ?",
          a: "Non. PRIONATION l'a conçu, construit et l'exploite. Il est présenté ici comme notre propre produit, à part des projets clients.",
        },
        {
          q: "PRIONATION peut-il créer une application comme celle-ci pour mon entreprise ?",
          a: "Oui. Les applications web installables qui fonctionnent hors ligne, envoient des notifications et se synchronisent entre appareils font partie de ce que nous construisons. La première étape est un Blueprint Sprint.",
        },
      ],
    },
  },

  intelligence: {
    "ai-bottlenecks-mid-market-logistics": {
      navLabel: "Goulots IA en logistique",
      seoTitle:
        "Goulots d'étranglement IA en logistique mid-market · PRIONATION",
      metaDescription:
        "Les goulots opérationnels que l'IA brise systématiquement en logistique mid-market — et ceux qu'elle ne peut pas — issus des missions logistiques de PRIONATION.",
      badge: "Intelligence · Logistique",
      tldr: "En logistique mid-market, l'IA gagne sa place contre quelques goulots opérationnels récurrents : visibilité fragmentée entre sites et systèmes, coordination manuelle qui ne passe pas à l'échelle, et décisions prises sur des données périmées. Cette note nomme ces schémas, l'architecture qui répond à chacun, et les limites — issues du travail de PRIONATION en opérations logistiques et marketplaces.",
      h1: "Goulots d'étranglement IA en logistique mid-market : ce qui casse vraiment",
      intro: [
        "La logistique est là où les goulots opérationnels sont les plus visibles, car le coût d'un processus manuel se compose à chaque expédition, site et contrepartie. Les opérateurs mid-market le ressentent vivement : trop grands pour les tableurs, trop spécifiques pour le SaaS générique.",
        "Cette note est une vue de première main des schémas que l'IA brise systématiquement en logistique mid-market — et de ceux qu'elle ne brise pas. Elle s'appuie sur les missions de PRIONATION en opérations logistiques et marketplaces.",
      ],
      sections: [
        {
          h2: "Ce que l'on voit dans les missions logistiques",
          body: [
            "Les mêmes contraintes reviennent quelle que soit l'opération : la visibilité est fragmentée entre sites et outils, la coordination qui marchait à petite échelle devient une taxe manuelle à mesure que le volume croît, et les données dont dépendent les décisions sont souvent périmées au moment de leur usage. Aucune n'est un problème de stratégie ; toutes sont opérationnelles.",
            "Le fil commun : le goulot est rarement l'absence d'information — c'est que l'information est éparpillée, manuelle à réconcilier, et tardive.",
          ],
        },
        {
          h2: "Les schémas que l'IA brise",
          body: [
            "Trois schémas reviennent. La visibilité fragmentée cède à une source de vérité centralisée — le premier build à plus fort levier, car chaque décision en aval s'améliore une fois les données unifiées. La coordination manuelle cède à l'automatisation systématique des étapes répétitives, supprimant la taxe qui croît avec le volume. Et les décisions sur données périmées cèdent à une instrumentation qui fait apparaître l'état courant en continu plutôt que par relevés manuels périodiques.",
            "Dans chaque cas, l'architecture est ingrate et spécifique : modéliser le domaine, centraliser la vérité, automatiser la coordination répétitive, et instrumenter ce qui compte. Le gain vient de le faire sur le flux qui coûte le plus, pas d'une plateforme large.",
          ],
        },
        {
          h2: "Ce que l'IA ne peut pas corriger en logistique",
          body: [
            "L'IA ne corrige pas un processus physique cassé, une contrepartie qui refuse de partager ses données, ou une opération qui n'a pas décidé ce que « correct » signifie. Elle supprime la taxe manuelle autour d'un processus ; elle n'invente pas le processus. Là où la contrainte est physique ou organisationnelle, le logiciel la rend visible mais ne la résout pas.",
            "C'est la limite honnête : l'IA en logistique est un levier sur une opération saine, pas un substitut. Le Blueprint Sprint existe en partie pour dire aux opérateurs quand le goulot n'est pas de ceux que l'IA devrait toucher.",
          ],
        },
        {
          h2: "Le cadre transférable",
          body: [
            "Pour un opérateur logistique mid-market, l'ordre des opérations est constant : centraliser d'abord la source de vérité, automatiser ensuite la coordination manuelle au plus fort volume, instrumenter en troisième pour des décisions sur l'état courant. Chaque étape dérisque la suivante, et chacune est assez bornée pour être livrée en quelques semaines.",
            "L'erreur est de commencer par le symptôme visible — un tableau de bord, une prévision — avant que les données sous-jacentes soient unifiées. L'ordre compte plus que l'ambition.",
          ],
        },
        {
          h2: "Pourquoi la surface d'intégration est le vrai coût en logistique",
          body: [
            "Les schémas publiés décrivent ce que l'IA brise ; ce que les opérateurs sous-estiment, c'est ce qu'il en coûte d'abord pour atteindre ces systèmes. Un parc logistique mid-market est rarement une seule pile — c'est un système de gestion des transports acheté il y a dix ans, un système d'entrepôt d'un autre éditeur, des portails transporteurs qui parlent chacun leur dialecte, un progiciel financier, et une couche de tableurs et d'e-mails qui tient discrètement l'opération ensemble. Centraliser la source de vérité, c'est réconcilier tout cela, et la difficulté n'est presque jamais le modèle — ce sont les connecteurs, le mapping champ par champ, et les désaccords silencieux entre systèmes sur ce que veulent même dire une expédition, un arrêt ou un statut.",
            "C'est pourquoi PRIONATION traite la surface d'intégration comme du périmètre, pas du détail. Pendant le Blueprint Sprint, le goulot est cartographié face aux systèmes qu'il touche réellement, car un connecteur vers un TMS hérité sans API propre se comporte très différemment d'un transporteur moderne doté d'un webhook documenté. Le cadrage honnête est que la plomberie de données — pas la modélisation — est là où un build logistique passe l'essentiel de son temps, et un prix qui ne le dit pas masque le travail. L'infrastructure possédée compte le plus précisément ici : les connecteurs et le modèle de données canonique sont l'actif durable, et ils appartiennent au client pour que la prochaine intégration ne reparte pas de zéro.",
          ],
        },
        {
          h2: "La qualité des données fixe le plafond avant tout modèle",
          body: [
            "Aucune sophistication du modèle ne hisse une sortie au-dessus de la qualité des données qui l'alimentent, et les données logistiques sont anormalement sales : des adresses qui ne se géocodent pas, des poids et dimensions saisis à la main, des statuts transporteurs qui retardent de plusieurs heures sur la réalité physique, et des numéros de référence qui signifient des choses différentes dans deux systèmes. Une IA qui raisonne là-dessus sans le reconnaître produit des réponses assurées et fausses — le mode d'échec le plus dangereux dans une opération où une décision de routage fait bouger un vrai camion.",
            "La discipline qui contient cela, ce sont les evals avant les fonctionnalités. Le jeu de données de référence est construit à partir des enregistrements réels et désordonnés de l'opérateur, pas d'exemples idéalisés, de sorte que la suite d'evals note le système face aux données qu'il rencontrera vraiment — y compris le malformé, le manquant et le contradictoire. Là où les données ne peuvent simplement pas étayer une décision fiable, le bon design est de faire remonter cette incertitude à un humain plutôt que de deviner. La règle transférable est sans détour : mesurer les données avant de promettre le résultat. Un Blueprint Sprint qui découvre que les enregistrements sous-jacents ne peuvent pas étayer la décision souhaitée a fait son travail, même quand la réponse est « corrigez d'abord la saisie des données ».",
          ],
        },
        {
          h2: "Les exceptions sont là où l'automatisation logistique doit s'arrêter, par conception",
          body: [
            "La logistique fonctionne sur une longue traîne d'exceptions — l'enlèvement manqué, la palette endommagée, la retenue en douane, le client qui change le créneau de livraison une heure avant. La tentation est de les automatiser aussi, parce qu'elles sont le travail manuel le plus douloureux. C'est généralement le mauvais instinct. Les exceptions sont précisément les cas où le contexte est incomplet, les enjeux élevés, et où une action automatisée erronée coûte cher à défaire. Le levier qu'offre l'IA n'est pas de trancher l'exception — c'est de la détecter tôt, d'assembler le contexte pertinent, et de l'acheminer vers la bonne personne avec la décision déjà cadrée.",
            "L'architecture qui respecte cela trace une ligne délibérée : automatiser la coordination à fort volume et bien définie, et construire le chemin des exceptions comme un flux humain assisté plutôt que pleinement autonome. La télémétrie gagne sa place ici. Chaque exception que le système fait remonter, chaque correction humaine et chaque cas qu'il a mal classé réalimentent la preuve, de sorte que la frontière entre « automatiser » et « escalader » est déplacée sur des données plutôt que sur l'ambition. Avec le temps, les exceptions bien comprises migrent vers l'automatisation à mesure que la preuve s'accumule ; les véritablement nouvelles restent avec un humain. La limite honnête est que certaines exceptions exigeront toujours du jugement, et un système qui prétend le contraire échoue bruyamment précisément les jours où l'opération peut le moins se le permettre.",
          ],
        },
        {
          h2: "Les effets de second ordre de l'unification des données logistiques",
          body: [
            "Centraliser la source de vérité change plus que le flux pour lequel elle a été construite, et les opérateurs devraient planifier les conséquences plutôt que d'en être surpris. La première : les écarts de données longtemps tolérés deviennent indéniables. Une fois deux systèmes réconciliés en une vue canonique unique, les failles que chacun contournait en privé sont désormais visibles de tous, et quelqu'un doit en porter la résolution. C'est sain, mais c'est du travail organisationnel, pas du travail d'ingénierie, et il retombe sur de vraies personnes.",
            "Le deuxième effet : les rôles se déplacent. Quand la coordination qui consommait la journée d'un planificateur est automatisée, cette capacité ne disparaît pas — elle se déplace vers le traitement des exceptions et les relations avec les contreparties, les parties du métier que le logiciel ne peut pas faire. Les opérateurs qui voient cela comme une réduction d'effectifs tendent à perdre le savoir institutionnel qui rendait l'automatisation spécifiable au départ ; ceux qui le voient comme une réallocation de capacité composent le gain. Le troisième effet, c'est la dépendance : une source de vérité unifiée devient vite porteuse, ce qui relève l'exigence de fiabilité et d'observabilité. C'est l'argument le plus fort en faveur de l'infrastructure possédée et de la télémétrie dès le premier jour — l'instant où le système devient indispensable est exactement celui où il faut le posséder pleinement et pouvoir voir, à toute heure, s'il dit toujours la vérité.",
          ],
        },
      ],
      faq: [
        {
          q: "Quels goulots opérationnels l'IA brise-t-elle en logistique ?",
          a: "La visibilité fragmentée entre sites et outils, la coordination manuelle qui ne passe pas à l'échelle, et les décisions sur données périmées. Chacun cède à une architecture spécifique et ingrate plutôt qu'à une plateforme large.",
        },
        {
          q: "Quel est le premier build IA au ROI le plus élevé en logistique ?",
          a: "Généralement centraliser la source de vérité. Les données fragmentées sont la contrainte racine, et chaque décision en aval s'améliore une fois unifiées — d'où la priorité.",
        },
        {
          q: "Que ne peut pas corriger l'IA en logistique ?",
          a: "Un processus physique cassé, une contrepartie qui ne partage pas ses données, ou une opération qui n'a pas défini « correct ». L'IA supprime la taxe manuelle autour d'un processus sain ; elle n'invente pas le processus.",
        },
        {
          q: "Est-ce basé sur des missions réelles ?",
          a: "Oui — une vue de première main issue des opérations logistiques et marketplaces de PRIONATION. Les métriques détaillées par mission sont publiées sur les pages de réalisation et de transparence à mesure qu'elles sont finalisées.",
        },
        {
          q: "Par où un opérateur logistique doit-il commencer ?",
          a: "Par un Blueprint Sprint de deux semaines qui identifie quel goulot est à la fois le plus coûteux et adapté à l'IA — et, tout aussi important, lesquels ne le sont pas.",
        },
        {
          q: "Nous avons une douzaine de systèmes déconnectés — cela nous exclut-il ?",
          a: "Non, c'est le point de départ typique en mid-market et généralement la raison même de l'existence d'un goulot. Cela signifie en revanche que la surface d'intégration est un vrai périmètre, cartographié pendant le Blueprint Sprint, pas un détail. Les connecteurs et le modèle de données canonique construits pour réconcilier ces systèmes deviennent un actif durable, propriété du client, de sorte que chaque intégration ultérieure part de la fondation plutôt que de zéro.",
        },
        {
          q: "Faut-il automatiser d'abord le traitement des exceptions, puisqu'il fait le plus mal ?",
          a: "Généralement non. Les exceptions sont là où le contexte est incomplet et où une action automatisée erronée coûte cher à inverser. Le build à plus fort levier automatise la coordination à fort volume et bien définie, et traite les exceptions comme un flux humain assisté — les détecter tôt, assembler le contexte, les acheminer avec la décision déjà cadrée. La télémétrie fait ensuite migrer les cas bien compris vers l'automatisation, progressivement, sur preuve.",
        },
        {
          q: "Un système logistique IA va-t-il réduire nos effectifs ?",
          a: "C'est le mauvais cadrage, et les opérateurs qui l'emploient tendent à perdre le savoir institutionnel dont dépend l'automatisation. Automatiser la coordination réalloue la capacité vers le traitement des exceptions et les relations avec les contreparties — les parties du métier que le logiciel ne peut pas faire. La justification honnête de ces builds, c'est le levier sur une opération saine, pas un substitut aux personnes qui la font tourner.",
        },
        {
          q: "Et si nos données sont trop désordonnées pour être fiables ?",
          a: "Alors la suite d'evals est construite à partir de ces données désordonnées, pas d'exemples idéalisés, de sorte que le système est noté face à ce qu'il rencontrera vraiment. Là où les enregistrements ne peuvent pas étayer une décision fiable, le bon design fait remonter l'incertitude à un humain plutôt que de deviner. Un Blueprint Sprint qui conclut « corrigez la saisie des données avant de construire » a fait son travail — mesurer le plafond des données avant de promettre le résultat.",
        },
      ],
    },

    "ai-lead-generation-mid-market": {
      navLabel: "IA pour la génération de leads",
      seoTitle: "IA pour la génération de leads mid-market · PRIONATION",
      metaDescription:
        "Ce qui fonctionne vraiment quand l'IA rencontre la génération de leads mid-market — et ce qu'elle ne peut pas corriger — issu de la mission lead-gen de PRIONATION.",
      badge: "Intelligence · Génération de leads",
      tldr: "En génération de leads mid-market, le vrai levier de l'IA est le pipeline — qualification et coordination — pas la fabrication de plus de leads. Le goulot est presque toujours le travail manuel entre un lead et une conversation prise. Cette note nomme ce qui marche, ce qui ne marche pas, et le cadre transférable, issu du travail lead-gen de PRIONATION.",
      h1: "IA pour la génération de leads mid-market : ce qui fonctionne vraiment",
      intro: [
        "La plupart des IA de génération de leads sont vendues comme un moyen de produire plus de leads. Dans les opérations mid-market, la vraie contrainte est rarement le volume de leads — c'est le pipeline manuel qui transforme un lead en conversation qualifiée et prise, qui ne passe pas à l'échelle avec les effectifs.",
        "Cette note est une vue de première main de là où l'IA aide vraiment en génération de leads mid-market, et de là où elle n'aide pas. Elle s'appuie sur le travail de PRIONATION pour construire une plateforme de pipeline de leads.",
      ],
      sections: [
        {
          h2: "Ce que l'on voit dans les missions lead-gen",
          body: [
            "Le schéma récurrent : le goulot se situe après le lead, pas avant. Les équipes peuvent générer ou acheter des leads ; ce qui plafonne la croissance, c'est la coordination manuelle pour les qualifier, les router et prendre la conversation — un travail qui se multiplie avec chaque agent et se dégrade quand le volume monte.",
            "Plus de leads dans ce pipeline manuel n'augmentent pas la production ; ils augmentent l'arriéré. La contrainte est le débit, pas l'offre.",
          ],
        },
        {
          h2: "Ce que l'IA fait bien ici",
          body: [
            "Le levier de l'IA porte sur le jugement répétitif et la coordination du pipeline : qualifier selon des critères constants, prioriser, rédiger les premières réponses, et automatiser les transferts de prise de rendez-vous. Bien fait, cela augmente le nombre de leads qu'une équipe donnée peut convertir sans hausse proportionnelle du travail manuel.",
            "Le build efficace cible le pipeline comme un système — qualification constante et coordination automatisée — plutôt qu'un seul modèle astucieux greffé sur un processus manuel.",
          ],
        },
        {
          h2: "Ce que l'IA ne peut pas corriger en génération de leads",
          body: [
            "L'IA ne conclut pas les affaires, ne bâtit pas la confiance, et ne remplace pas le jugement d'un bon agent dans une vraie conversation. Elle relève le plafond du nombre de conversations qualifiées qui atteignent un humain ; elle n'a pas la conversation. La traiter comme un commercial plutôt que comme un pipeline est l'erreur courante et coûteuse.",
            "Elle ne peut pas non plus corriger une offre faible ou une liste de leads mal ciblés. Automatiser la coordination autour d'un pipeline mal ajusté ne fait que produire plus vite des rendez-vous mal ajustés.",
          ],
        },
        {
          h2: "Le cadre transférable",
          body: [
            "Le cadre pour les opérateurs orientés vente : corrigez le pipeline avant l'offre. Cartographiez où les leads stagnent entre l'arrivée et une conversation prise, automatisez cette coordination, et gardez l'humain là où le jugement compte — la conversation elle-même. Mesurez le débit de conversations qualifiées, pas le nombre brut de leads.",
            "Le volume est une métrique de vanité si le pipeline ne peut le convertir. La capacité à convertir est le chiffre qui fait bouger l'entreprise.",
          ],
        },
        {
          h2: "La couche de qualification est le vrai build, pas les réponses",
          body: [
            "La partie visible de l'IA de lead-gen, c'est la réponse rédigée ou le rendez-vous pris ; c'est donc ce que les opérateurs demandent en premier. La partie qui porte réellement le levier est en amont et invisible : une couche de qualification qui note chaque lead entrant selon les mêmes critères, de la même manière, à chaque service. La qualification humaine dérive — selon l'agent, l'humeur, l'encombrement de la file — et cette dérive est la raison discrète pour laquelle le débit plafonne en deçà de ce que l'offre permettrait. Une couche de notation constante transforme un filtre manuel erratique en filtre prévisible.",
            "Bien la construire est un problème d'evals avant d'être un problème de modèle. « Qualifié » n'est pas une définition universelle ; c'est la définition de cette opération, et elle ne vit généralement que dans la tête d'un agent senior. Le travail dans un Blueprint Sprint consiste à extraire cette définition pour en faire un jeu de données de référence de vrais leads passés — ceux qui ont converti, ceux qui ont gâché un créneau, les cas limites dont les agents expérimentés débattent — et à convenir des seuils de notation avant qu'aucun prompt ne soit écrit. Sans cela, le système automatise une norme que personne n'a vraiment couchée sur le papier, et il se trompera avec assurance sur exactement les leads qui comptent.",
            "L'effet de second ordre est que la qualification devient auditable. Dès lors que chaque lead porte une note et le raisonnement qui la sous-tend, un responsable commercial peut demander pourquoi un lead a été déprioritisé et obtenir une réponse, plutôt qu'un haussement d'épaules. Cette auditabilité est ce qui rend le reste du pipeline sûr à automatiser — on ne peut déléguer le routage et la prise de rendez-vous avec confiance que lorsque la décision qui les alimente est constante et inspectable.",
          ],
        },
        {
          h2: "Séquencement : instrumentez le pipeline avant de l'automatiser",
          body: [
            "L'instinct pousse à automatiser d'abord l'étape la plus pénible — généralement les allers-retours de la prise de rendez-vous. L'ordre le plus fiable est d'instrumenter avant d'automatiser : mesurez où les leads stagnent réellement entre l'arrivée et une conversation prise, avec des horodatages à chaque étape, avant de décider quoi construire. Les opérateurs se trompent régulièrement sur leur propre goulot. L'étape qui semble pénible n'est pas toujours celle qui perd le plus de leads ; la perte se cache souvent dans un trou silencieux — une file qui vieillit pendant la nuit, une règle de routage qui envoie de bons leads vers un bureau surchargé — que personne ne mesure parce que personne ne le chronomètre.",
            "Avec cette télémétrie en place, le build vise l'étape avec la plus grande fuite mesurable, pas la plainte la plus bruyante. C'est la même discipline que la méthodologie applique partout : la télémétrie dès le premier jour, pour que la première itération vise des preuves plutôt qu'une anecdote. Cela rend aussi l'horloge fixe réaliste — un pod peut livrer une amélioration bornée sur une étape et en prouver l'effet, au lieu de tenter une refonte complète du pipeline qui n'a aucune ligne d'arrivée honnête.",
            "Le séquencement a aussi un bénéfice commercial. Un premier build étroit et instrumenté est exactement ce qu'un Blueprint Sprint suivi d'un MVP Launch à prix fixe est conçu pour cadrer. Il fait apparaître si la contrainte en est même une que l'IA devrait toucher — parfois la fuite est une mauvaise configuration du CRM ou un problème d'offre, et la conclusion honnête du Blueprint Sprint est qu'aucun build d'IA n'est encore justifié.",
          ],
        },
        {
          h2: "Effets de second ordre sur l'équipe et les données",
          body: [
            "Automatiser la qualification et la coordination change ce à quoi l'équipe commerciale consacre sa journée, et ce basculement est justement le but — mais il doit être conçu, pas présumé. Lorsque le tri manuel disparaît, il reste aux agents plus de conversations et moins d'excuses pour éviter les plus difficiles. Les équipes qui voient l'IA comme un moyen de faire le même travail plus vite obtiennent des gains modestes ; celles qui se réorganisent autour de la nouvelle contrainte — plus de temps de vente, un suivi plus serré sur les conversations qui atteignent un humain — voient le vrai mouvement. La technologie relève la capacité ; le modèle opérationnel décide si cette capacité est utilisée.",
            "Il y a aussi un volant de données qui se renforce en silence. Chaque lead qualifié-et-converti, chaque rendez-vous pris-mais-non-honoré, chaque correction humaine de la note de l'IA devient une donnée étiquetée qui réalimente le jeu de données de référence. Sur la durée d'une phase Development Partner, c'est ce retour qui maintient la qualification précise à mesure que le mix de leads évolue — une nouvelle campagne, un nouveau marché, un nouveau produit changent tous ce que « bon » signifie. Le cadrage honnête est que ce volant ne tourne que si la télémétrie et la capture des corrections ont été intégrées dès le départ ; greffées plus tard, les premiers mois de signal sont tout simplement perdus.",
          ],
        },
        {
          h2: "Là où ce schéma ne s'applique pas",
          body: [
            "Le cadrage pipeline-avant-offre tient pour les opérations où les leads arrivent réellement et où la contrainte est de les convertir — les motions à fort inbound, de place de marché, ou d'outbound à fort volume. Il s'applique moins nettement aux extrêmes. Dans une vente entreprise à cycle long et à fort contact, avec une poignée de comptes nommés, il n'y a pas de goulot de débit à soulager ; le travail est relation et jugement de bout en bout, et automatiser la coordination autour d'une douzaine d'affaires par trimestre résout un problème qui n'a jamais été la contrainte. Ici, la réponse honnête est que le levier de l'IA est marginal.",
            "Cela s'effondre aussi quand l'offre en amont est le vrai plafond — un produit de niche avec un marché petit et fini, où le pipeline convertit déjà l'essentiel de ce qui y entre. Optimiser le débit d'un pipeline rarement plein, c'est un effort dépensé du mauvais côté. La question diagnostique est simple : les conversations qualifiées sont-elles limitées par la capacité de l'équipe à les traiter, ou par le nombre même de leads viables qui existent ? Seul le premier cas est celui que décrit cette note.",
            "Enfin, le schéma suppose une offre défendable et une liste qui lui correspond. L'IA sur le pipeline, c'est de l'amplification, et l'amplification est neutre — elle passe à l'échelle une offre forte et une liste mal ajustée avec la même efficacité. Là où le go-to-market sous-jacent n'est pas prouvé, la bonne séquence est de corriger l'offre manuellement jusqu'à ce qu'elle convertisse, puis d'automatiser la coordination autour de quelque chose qui marche déjà. Automatiser d'abord ne fait qu'obtenir plus vite la confirmation que ce n'est pas le cas.",
          ],
        },
      ],
      faq: [
        {
          q: "L'IA génère-t-elle plus de leads ?",
          a: "Elle le peut, mais c'est rarement le goulot en mid-market. Le vrai levier porte sur le pipeline — qualification et coordination — qui plafonne le nombre de leads qu'une équipe peut convertir.",
        },
        {
          q: "Que fait bien l'IA en génération de leads ?",
          a: "Le jugement répétitif et la coordination : qualifier selon des critères constants, prioriser, rédiger les premières réponses, et automatiser les transferts de prise de rendez-vous — augmentant la capacité de conversion sans hausse proportionnelle du travail manuel.",
        },
        {
          q: "Que ne peut pas corriger l'IA en lead-gen ?",
          a: "Elle ne conclut pas les affaires, ne bâtit pas la confiance, et ne remplace pas un bon agent dans une vraie conversation. Elle ne peut pas non plus corriger une offre faible ou des leads mal ciblés — automatiser un pipeline mal ajusté produit juste plus vite des rendez-vous mal ajustés.",
        },
        {
          q: "Que faut-il mesurer ?",
          a: "Le débit de conversations qualifiées, pas le nombre brut de leads. Le volume est une métrique de vanité si le pipeline ne peut le convertir ; la capacité à convertir est ce qui fait bouger l'entreprise.",
        },
        {
          q: "Est-ce basé sur une mission réelle ?",
          a: "Oui — une vue de première main issue du travail de pipeline de leads de PRIONATION. Les métriques par mission sont publiées sur les pages de réalisation et de transparence une fois finalisées.",
        },
        {
          q: "Comment la couche de qualification IA s'intègre-t-elle à notre CRM et nos outils SDR existants ?",
          a: "Elle s'installe dedans, pas à côté. La logique de qualification et de coordination est construite dans votre propre stack — votre CRM, votre prise de rendez-vous, vos comptes — pour que les leads continuent de circuler dans les systèmes que votre équipe utilise déjà. Le build ajoute une couche constante de notation et de routage sur une infrastructure que vous possédez, plutôt que d'introduire un outil de plus que l'équipe doit adopter ou ouvrir séparément.",
        },
        {
          q: "Comment empêchez-vous l'IA de disqualifier des leads qu'un bon agent aurait poursuivis ?",
          a: "En définissant « qualifié » à partir de vrais leads passés avant de construire — y compris les cas limites dont les agents expérimentés débattent — et en capturant chaque correction humaine en production. La note est auditable, de sorte qu'un responsable peut voir pourquoi un lead a été déprioritisé et le corriger. Ces corrections réalimentent le jeu de données de référence, ce qui maintient le système aligné sur le jugement plutôt que de le voir s'en éloigner.",
        },
        {
          q: "Cela réduira-t-il les effectifs commerciaux dont nous avons besoin ?",
          a: "C'est le mauvais cadrage. Cela relève la capacité de conversion de l'équipe que vous avez, donc le gain apparaît sous forme de plus de conversations qualifiées par agent, pas de moins d'agents. Les équipes qui se contentent de faire l'ancien travail plus vite obtiennent des résultats modestes ; celles qui se réorganisent autour de plus de temps de vente et d'un suivi plus serré voient le vrai mouvement. La capacité est créée par le système ; ce que vous en faites relève du modèle opérationnel.",
        },
        {
          q: "Quand l'IA de lead-gen ne vaut-elle pas encore la peine d'être construite ?",
          a: "Quand la contrainte est en amont — un marché de niche où le pipeline est rarement plein, ou une vente entreprise à cycle long avec une poignée de comptes et aucun goulot de débit. Et quand l'offre elle-même n'est pas prouvée : l'IA amplifie un pipeline, et amplifier une liste mal ajustée ne fait que produire plus vite des rendez-vous mal ajustés. Corrigez l'offre manuellement jusqu'à ce qu'elle convertisse, puis automatisez la coordination autour de quelque chose qui marche déjà.",
        },
      ],
    },
  },
};

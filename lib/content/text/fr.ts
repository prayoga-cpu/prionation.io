import type { LocalePages } from "./types";
import { guides2027Fr } from "./guides-2027-fr";
import { systemsFr } from "./systems-fr";
import { toolsFr } from "./tools-fr";
import { templatesFr } from "./templates-fr";
import { templates2027Fr } from "./templates-2027-fr";

export const pagesFr: LocalePages = {
  common: {
    backToHome: "← Retour à l'accueil",
    faqTitle: "Questions fréquentes",
    ctaTitle: "Commencez par un Blueprint Sprint",
    ctaBody:
      "Deux semaines. 300 €. Un plan, une feuille de route et une démo fonctionnelle à tester. Les 300 € sont déduits de votre projet, et vous pouvez arrêter après le sprint.",
    ctaButton: "Démarrer pour 300 €",
    midCtaText: "Envie de voir cela sur votre propre tableur ou processus ? Un Blueprint Sprint se termine par une démo fonctionnelle en deux semaines.",
    midCtaLink: "Commencer par un Blueprint Sprint",
    anchorLabel: "Ingénierie produit IA",
  },

  frameworks: {
    ...toolsFr,
    "ai-build-vs-buy-calculator": {
      navLabel: "Calculateur build vs buy",
      seoTitle: "Construire ou acheter une IA ? Calculateur gratuit en 6 questions · PRIONATION",
      metaDescription:
        "Six critères (coût, volume, spécificité, données sensibles, outils actuels, horizon) pour savoir s'il faut construire une IA sur mesure, acheter un SaaS ou combiner.",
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
      seoTitle: "Embaucher un ingénieur IA ou une équipe externe ? Le vrai coût · PRIONATION",
      metaDescription:
        "Salaire, charges, recrutement, montée en compétence et risque d'erreur : le coût complet d'une embauche face à une équipe externe à prix fixe, avec un calculateur.",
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
      seoTitle: "Prêt pour un développement à prix fixe ? Check-list en 5 points · PRIONATION",
      metaDescription:
        "Évaluez données, parties prenantes, critères de réussite, accès aux systèmes et engagement. Faible sur deux points ? Commencez par un Blueprint Sprint à 300 €.",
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

  systems: systemsFr,
  templates: { ...templatesFr, ...templates2027Fr },

  guides: {
    ...guides2027Fr,
    "custom-operations-system-cost": {
      "navLabel": "Le coût d'un système sur mesure",
      "seoTitle": "Prix d'un logiciel sur mesure : combien ça coûte pour une PME ? · PRIONATION",
      "metaDescription": "Ce que vous payez pour un logiciel métier sur mesure, ce qui fait varier le prix, ce qui reste après le lancement, et comment obtenir un prix fixe. Dès 300 €.",
      "badge": "Guide · Coût",
      "tldr": "Il n'existe pas de prix unique et honnête pour un logiciel métier sur mesure, car le prix dépend du nombre de processus qu'il gère, du nombre d'outils auxquels il se connecte et de l'état de vos données. Vous payez trois choses : le plan, la première version, puis le fonctionnement. Chez PRIONATION, le plan est un Blueprint Sprint de deux semaines à 300 € qui se termine par une démo fonctionnelle. Le prix fixe de la première version est donné après cette démo, pas avant. Les fourchettes publiées donnent un ordre de grandeur : l'agence Kolonell situe un outil métier interne entre 50 000 et 110 000 € HT, hors maintenance.",
      "h1": "Prix d'un logiciel sur mesure : combien coûte un logiciel métier pour une PME",
      "intro": [
        "Si vos commandes, votre stock ou vos interventions vivent dans Excel, WhatsApp et quelques applications, vous vous êtes sans doute demandé ce que coûterait un seul système construit pour votre entreprise. La plupart des réponses que l'on trouve sont soit une fourchette trop large pour prévoir un budget, soit un chiffre donné par quelqu'un qui n'a pas vu comment vous travaillez.",
        "Ce guide explique ce que vous payez, ce qui fait monter ou baisser le prix, ce que vous continuez à payer après le lancement, et comment obtenir un chiffre fiable avant de vous engager."
      ],
      "sections": [
        {
          "h2": "Les trois choses que vous payez",
          "body": [
            "Un système sur mesure a trois coûts, qui arrivent à des moments différents. Le premier est le plan : quelqu'un doit comprendre comment votre entreprise fonctionne aujourd'hui et décider ce que le système doit faire. Le deuxième est la première version : le système est construit, connecté à vos outils et mis entre les mains de votre équipe. Le troisième est le fonctionnement : l'hébergement, les services utilisés par le système et les évolutions à mesure que vous grandissez.",
            "La plupart des mauvaises surprises viennent d'un mélange entre les trois. Un prix de construction bas peut cacher un plan que personne n'a écrit, ou un abonnement mensuel sans fin. Demandez les trois coûts un par un.",
            "Chez PRIONATION, ce sont des étapes séparées. Le Blueprint Sprint coûte 300 € pour deux semaines et vous donne un plan, une feuille de route et une démo fonctionnelle. Le MVP Launch dure un mois, à un prix fixe que vous recevez après la démo. L'étape Development Partner dure trois à six mois et se facture au mois."
          ]
        },
        {
          "h2": "Ce qui fait monter ou baisser le prix",
          "body": [
            "Le nombre de processus que le système gère compte le plus. Un système qui suit une commande du premier message jusqu'à la facture gère un processus. Ajoutez le stock, les plannings du personnel et les rapports, et il en gère quatre. Chaque processus a ses écrans, ses règles et ses exceptions.",
            "Viennent ensuite les outils à connecter. Se connecter à un service de paiement ou à un outil de comptabilité prévu pour cela est en général simple. Se connecter à un vieil outil qui n'a jamais été conçu pour partager ses données prend plus de temps, et personne ne sait combien avant d'avoir essayé.",
            "L'état de vos données est le troisième facteur. Cinq ans de commandes dans une seule feuille propre se transfèrent facilement. Les mêmes commandes réparties dans de nombreux fichiers, chacun avec ses propres colonnes, doivent d'abord être nettoyées. C'est normal, et c'est un travail qu'il faut compter.",
            "Enfin, il y a les personnes. Un système utilisé par le dirigeant et deux personnes au bureau est plus simple qu'un système où les livreurs, les responsables et les clients voient chacun des choses différentes sur des appareils différents.",
            "Le tableau met ces quatre facteurs côte à côte, avec un cinquième qui se cache dans la plupart des projets : les exceptions à vos règles."
          ],
          "table": {
            "head": [
              "Facteur",
              "Le prix monte quand",
              "Le prix baisse quand"
            ],
            "rows": [
              [
                "Processus gérés",
                "Le système gère à la fois les commandes, le stock, les plannings et les rapports",
                "La première version gère un seul processus du début à la fin"
              ],
              [
                "Outils à connecter",
                "Un vieil outil n'a jamais été conçu pour partager ses données",
                "Vos outils de paiement et de comptabilité sont prévus pour se connecter"
              ],
              [
                "État des données",
                "Des années de données sont réparties dans de nombreux fichiers aux colonnes différentes",
                "Vos données tiennent dans une seule feuille propre"
              ],
              [
                "Utilisateurs et appareils",
                "Livreurs, responsables et clients voient chacun des écrans différents",
                "Le dirigeant et deux personnes au bureau s'en servent"
              ],
              [
                "Règles et exceptions",
                "Chaque client a ses propres prix, validations ou cas de TVA",
                "Les mêmes règles s'appliquent à la plupart des commandes"
              ]
            ]
          }
        },
        {
          "h2": "Ce que disent les fourchettes de prix publiées",
          "body": [
            "Les chiffres publiés aident à situer l'ordre de grandeur, à condition de savoir d'où ils viennent et ce qu'ils comprennent. Le tableau ci-dessous rassemble ceux de trois sources, vérifiés le 14 décembre 2026. Ce sont les chiffres d'autres acteurs, pas les prix de PRIONATION.",
            "Kolonell, une agence digitale qui publie ses fourchettes en français, situe un MVP entre 30 000 et 60 000 € HT et un outil métier interne entre 50 000 et 110 000 € HT, hors TMA. Elle ajoute une TMA de 12 à 20 % du coût de build par an. Elle les présente comme des ordres de grandeur et ne précise pas sur quelles données ils reposent.",
            "Codeur.com, une plateforme de freelances, indique 37 € de l'heure comme moyenne des tarifs proposés par ses développeurs freelances, à titre indicatif.",
            "Clutch, un annuaire qui recueille les avis de clients vérifiés d'entreprises de développement, indique que les projets de logiciel sur mesure évalués sur son site coûtent le plus souvent entre 10 000 et 49 999 dollars. La moyenne de ses avis est bien plus élevée, 132 480 dollars, pour une durée habituelle d'environ 13 mois : la fourchette courante en dit donc plus sur une première version que la moyenne. Les entreprises qui y sont listées facturent en moyenne 25 à 49 dollars de l'heure.",
            "Ces fourchettes sont larges pour les raisons du tableau précédent : le nombre de processus, les outils, les données et les exceptions. Elles montrent que la plupart des prestataires chiffrent un projet en dizaines de milliers d'euros, d'où l'intérêt de voir une démo fonctionnelle avant de s'engager avec l'un d'eux."
          ],
          "table": {
            "head": [
              "Source",
              "Ce que couvre le chiffre",
              "Chiffre publié"
            ],
            "rows": [
              [
                "Kolonell, 6 septembre 2026",
                "MVP, HT, hors TMA",
                "30 000 – 60 000 €, 8 à 16 semaines"
              ],
              [
                "Kolonell",
                "Outil métier interne, HT, hors TMA",
                "50 000 – 110 000 €, 3 à 5 mois"
              ],
              [
                "Kolonell",
                "TMA par an",
                "12 à 20 % du coût de build"
              ],
              [
                "Codeur.com",
                "Tarif horaire moyen proposé par ses développeurs freelances",
                "37 €"
              ],
              [
                "Clutch, mis à jour le 21 septembre 2026",
                "Projets de logiciel sur mesure évalués par des clients vérifiés",
                "Le plus souvent 10 000 – 49 999 $ ; moyenne 132 480 $ ; environ 13 mois"
              ],
              [
                "Clutch",
                "Tarif horaire des entreprises de développement",
                "25 – 49 $ en moyenne"
              ]
            ]
          }
        },
        {
          "h2": "Ce que vous continuez à payer après le lancement",
          "body": [
            "Un système qui vous appartient a quand même des coûts de fonctionnement. Il y a l'hébergement, c'est-à-dire l'ordinateur sur lequel il tourne. Il y a les services qu'il utilise, comme les paiements, les SMS ou l'IA, qui se facturent en général à l'usage. Et il y a le temps de la personne qui le corrige et l'améliore.",
            "La question importante est de savoir à quel nom sont ces comptes. S'ils sont à votre nom, vous voyez chaque facture et vous pouvez changer de fournisseur. S'ils sont au nom de votre développeur, vous payez ce qu'il décide de facturer, et partir revient à tout recommencer. Avec PRIONATION : votre code, vos comptes, tous les accès remis.",
            "Le support après le lancement doit rester un choix. Notre étape Development Partner couvre le support, les corrections à partir de vos retours et les nouvelles fonctionnalités, mois après mois. Vous pouvez aussi faire tourner le système avec votre propre équipe.",
            "Les prestataires appellent souvent ce suivi la TMA, pour tierce maintenance applicative. Demandez ces coûts par écrit, ligne par ligne : l'hébergement, les services payants et le nombre d'heures de support compris chaque mois. Un montant mensuel sans détail est difficile à comparer et difficile à quitter."
          ]
        },
        {
          "h2": "Système sur mesure, logiciel standard ou plus d'administratifs",
          "body": [
            "Ce sont les trois solutions que les dirigeants choisissent le plus souvent, et chacune coûte d'une manière différente. Recruter plus d'administratifs, c'est un salaire chaque mois, et les erreurs dues à la double saisie des mêmes données restent. Un logiciel standard, c'est un abonnement mensuel, souvent par utilisateur, qui grossit avec votre équipe. Un système sur mesure coûte plus cher au départ et moins cher à faire tourner.",
            "Un logiciel standard est le bon choix quand votre façon de faire est la même que celle de tout le monde. La paie et la comptabilité sont de bons exemples : achetez-les. Un système sur mesure se justifie quand votre façon de travailler est ce qui distingue votre entreprise, et que chaque logiciel tout prêt oblige votre équipe à le contourner. Dans ce cas, l'équipe retourne discrètement sur Excel et vous payez les deux.",
            "Un système sur mesure n'a pas non plus à tout remplacer. Une bonne première version garde les outils qui marchent, comme votre outil de comptabilité, et s'y connecte. Savoir si un logiciel sur mesure pour une PME vaut le coup est le sujet d'un guide à part."
          ]
        },
        {
          "h2": "Pourquoi un prix sans démo n'est qu'une estimation au hasard",
          "body": [
            "Celui qui vous donne un prix fixe après un seul appel devine. Il n'a pas vu vos données, il n'a pas essayé de se connecter à vos outils, et il ne sait pas encore lesquelles de vos règles ont des exceptions. Soit son chiffre inclut une grosse marge pour tout ce qu'il ignore, soit le prix changera une fois le travail commencé.",
            "C'est la raison d'être du Blueprint Sprint. La première semaine, nous cartographions vos problèmes, vos données et vos outils, puis nous rédigeons le plan et la feuille de route. La deuxième semaine, nous construisons une démo fonctionnelle que vous pouvez tester. Le prix fixe du MVP Launch s'appuie sur cela, donc sans surprise.",
            "Le sprint coûte 300 € : la moitié au départ, l'autre moitié quand la démo est prête. Les 300 € sont déduits de votre MVP si vous continuez. Si vous arrêtez, vous gardez le plan, la feuille de route et la démo. Aujourd'hui, 62 % des Blueprint Sprints deviennent un MVP Launch. La place de la démo parmi les étapes de la création d'un logiciel sur mesure est détaillée dans notre guide des étapes."
          ]
        },
        {
          "h2": "Comment comparer deux devis",
          "body": [
            "Deux devis pour le même projet décrivent souvent des choses différentes. L'un couvre une première version que votre équipe peut utiliser. L'autre couvre des écrans sans vraies données derrière. Comparer les totaux ne vous apprend rien tant que les deux développeurs ne chiffrent pas la même chose.",
            "Écrivez une page qui dit ce que le système doit faire, et envoyez la même page à chaque développeur. Vérifiez ensuite ce que chaque prix comprend : le transfert de vos données existantes, la connexion de vos outils, la formation de votre équipe, et la remise du code et des accès.",
            "Un devis très inférieur aux autres oublie en général l'un de ces points. Demandez lequel avant de signer."
          ],
          "table": {
            "head": [
              "Ligne du devis",
              "La question à poser",
              "Le signal d'alerte"
            ],
            "rows": [
              [
                "Périmètre",
                "Quels processus la première version gère-t-elle du début à la fin ?",
                "Une liste d'écrans sans processus décrit"
              ],
              [
                "Reprise des données",
                "Qui transfère nos données existantes, et comment les totaux sont-ils vérifiés ?",
                "Rien n'est prévu, ou « vous pourrez ressaisir »"
              ],
              [
                "Connexions",
                "À quels outils se connecte-t-il, et quelqu'un a-t-il déjà essayé ?",
                "Des « intégrations » sans outil nommé"
              ],
              [
                "Formation et mise en service",
                "Qui forme l'équipe, et quand ?",
                "La prestation s'arrête à la livraison du code"
              ],
              [
                "Propriété",
                "Au nom de qui sont le code, l'hébergement et les accès ?",
                "Les comptes restent au nom du prestataire"
              ],
              [
                "Coûts récurrents",
                "Que paie-t-on chaque mois après le lancement, ligne par ligne ?",
                "Un montant mensuel sans détail"
              ]
            ]
          }
        }
      ],
      "faq": [
        {
          "q": "Combien coûte un logiciel métier sur mesure ?",
          "a": "Cela dépend du nombre de processus que le système gère, du nombre d'outils auxquels il se connecte et de l'état de vos données. Un prix donné avant que quelqu'un ait regardé tout cela est donc une estimation au hasard. Chez PRIONATION, vous commencez par un Blueprint Sprint de deux semaines à 300 € qui se termine par une démo fonctionnelle, et vous recevez un prix fixe pour la première version après cette démo. Pour un ordre de grandeur, l'agence Kolonell situe un outil métier interne entre 50 000 et 110 000 € HT, hors maintenance."
        },
        {
          "q": "Un système sur mesure coûte-t-il plus cher qu'un logiciel standard ?",
          "a": "Au départ, en général oui. Dans la durée, cela dépend : un logiciel standard facture un abonnement mensuel, souvent par utilisateur, aussi longtemps que vous l'utilisez, alors qu'un système sur mesure coûte plus cher à construire et moins cher à faire tourner. Si un logiciel tout prêt correspond à votre façon de travailler, achetez-le. Construisez le vôtre quand votre équipe continue de contourner le logiciel avec Excel."
        },
        {
          "q": "Que payons-nous une fois le système en service ?",
          "a": "L'hébergement, les services que le système utilise, comme les paiements ou les messages, et le temps de la personne qui l'entretient. Avec PRIONATION, ces comptes sont à votre nom, donc vous voyez chaque facture. Le suivi dans la durée correspond à l'étape Development Partner, facturée au mois pendant trois à six mois, et elle est facultative."
        },
        {
          "q": "Peut-on commencer petit ?",
          "a": "Oui. Une bonne première version gère un seul processus du début à la fin, par exemple une commande du premier message jusqu'à la facture, et garde les outils qui marchent déjà. Le Blueprint Sprint est la plus petite étape : 300 € et deux semaines pour un plan, une feuille de route et une démo fonctionnelle."
        },
        {
          "q": "Que se passe-t-il si nous arrêtons après le Blueprint Sprint ?",
          "a": "Vous gardez le plan, la feuille de route et la démo, et vous ne devez rien de plus. Si vous continuez, les 300 € sont déduits de votre MVP."
        },
        {
          "q": "À qui appartient le système à la fin ?",
          "a": "À vous. Votre code, vos comptes, tous les accès remis. Vous pouvez donc le faire tourner avec votre propre équipe, nous garder comme Development Partner ou passer à un autre développeur."
        },
        {
          "q": "Pourquoi les prix d'un logiciel sur mesure varient-ils autant ?",
          "a": "Parce que deux projets qui ont le même nom ne contiennent pas la même chose : le nombre de processus, les outils à connecter, l'état des données et le nombre de personnes qui s'en servent changent tout. Comparez ce que chaque devis comprend (reprise des données, connexions, formation, remise du code et des accès) avant de comparer les totaux."
        },
        {
          "q": "Peut-on obtenir un prix fixe pour un logiciel sur mesure ?",
          "a": "Oui, mais seulement après que quelqu'un a vu vos données et essayé de se connecter à vos outils. Chez PRIONATION, le prix fixe de la première version est donné après la démo du Blueprint Sprint, pas avant."
        },
        {
          "q": "Le TJM est-il le bon indicateur pour comparer des devis ?",
          "a": "Pas à lui seul. Un taux journalier moyen plus bas sur plus de jours peut coûter plus cher qu'un TJM plus élevé sur moins de jours, et le nombre de jours est justement ce que personne ne peut vérifier avant d'avoir vu vos données. Comparez ce que chaque devis comprend : un prix fixe donné après une démo fonctionnelle vous en dit plus que n'importe quel TJM. À titre de repère, Codeur.com indique 37 € de l'heure en moyenne pour ses développeurs freelances, et Clutch 25 à 49 dollars de l'heure pour les entreprises qu'il liste."
        },
        {
          "q": "Forfait ou régie : que choisir pour un logiciel sur mesure ?",
          "a": "Le forfait convient à une première version bien cadrée : vous connaissez le prix, et le prestataire porte le risque de dépassement. La régie, payée au temps passé, convient au travail ouvert, comme le support et les petites évolutions après le lancement. Chez PRIONATION, la première version est au forfait, avec un prix donné après la démo du Blueprint Sprint, et le suivi se facture au mois."
        },
        {
          "q": "Comment éviter que le budget dérape ?",
          "a": "Commencez par un seul processus, voyez une démo fonctionnelle avant d'accepter un prix fixe, et suivez l'avancement chaque semaine plutôt qu'à la fin. La plupart des dérapages viennent d'un travail que personne n'a chiffré : la reprise des données, la connexion à un vieil outil, ou des exceptions découvertes tard. Un plan qui les liste dès le départ les sort des mauvaises surprises."
        }
      ]
    },

    "scope-system-to-replace-spreadsheets": {
      navLabel: "Cadrer votre système",
      seoTitle: "Cahier des charges logiciel : modèle gratuit à télécharger en Word · PRIONATION",
      metaDescription:
        "Un modèle de cahier des charges logiciel d'une page. Répondez à six questions, téléchargez le fichier Word et envoyez la même page à chaque prestataire.",
      badge: "Guide · Cadrage",
      tldr: "Avant de parler à un développeur, écrivez une page en six parties : le processus que vous voulez corriger, les personnes qui s'en occupent, les données utilisées, les outils avec lesquels le système doit continuer de fonctionner, les règles à ne jamais enfreindre et la date qui compte. Aucune connaissance technique n'est nécessaire. Une page claire vous donne un démarrage plus rapide, un prix que vous pouvez comparer et une première version que votre équipe utilisera.",
      h1: "Cahier des charges logiciel : comment cadrer le système qui remplace vos fichiers Excel",
      intro: [
        "La plupart des logiciels sur mesure qui déçoivent n'ont jamais été décrits clairement. Le dirigeant a demandé « une application pour gérer l'activité », le développeur a imaginé autre chose, et les deux l'ont découvert à la livraison.",
        "Vous pouvez l'éviter avec une seule page, écrite avec vos propres mots, avant le premier appel. Ce guide montre ce qu'il faut mettre sur cette page et ce qu'il faut laisser de côté.",
        "Vous pouvez aussi l'écrire ici : le formulaire ci-dessous vous demande les six parties et vous donne un fichier Word à envoyer.",
      ],
      sections: [
        {
          h2: "Commencez par un seul processus, pas par toute l'entreprise",
          body: [
            "Le tableur n'est pas devenu un problème partout en même temps. Il fait mal à un endroit d'abord : la commande mal saisie, le stock auquel personne ne se fie, l'intervention que l'équipe a oubliée parce qu'elle n'était notée que dans WhatsApp.",
            "Choisissez ce processus. Une première version qui règle un seul processus du début à la fin est utilisée dès le premier jour. Une première version qui touche dix processus en surface n'est utilisée par personne.",
            "Une façon simple de choisir : cherchez l'endroit où les mêmes données sont saisies deux fois, ou celui où une erreur vous coûte de l'argent. C'est en général le même.",
          ],
        },
        {
          h2: "Les six parties d'un cahier des charges d'une page",
          body: [
            "Le processus. Ce qui se passe aujourd'hui, de la première étape à la dernière, avec des mots simples.",
            "Les personnes. Qui fait chaque étape, combien elles sont, et quel appareil elles ont en main à ce moment-là.",
            "Les données. Quels tableurs et quels fichiers le processus utilise, et lequel fait foi quand deux d'entre eux ne disent pas la même chose.",
            "Les outils. Ceux avec lesquels le système doit continuer de fonctionner, comme votre outil de comptabilité, votre service de paiement ou WhatsApp.",
            "Les règles. Ce qui ne doit jamais arriver : un prix inférieur au coût, une livraison sans signature, une réservation un jour de fermeture.",
            "La date. Quand cela compte, et pourquoi. Une période de forte activité est une vraie échéance. « Le plus vite possible » n'en est pas une.",
          ],
        },
        {
          h2: "Suivez une commande du début à la fin",
          body: [
            "Le plus simple pour décrire le processus est de suivre un exemple réel. Prenez la commande, la réservation ou la livraison d'hier et notez chaque étape par laquelle elle est passée, qui l'a faite et où cette personne l'a notée.",
            "Relevez chaque fois que quelqu'un a recopié des données d'un endroit à un autre, chaque message envoyé pour demander où en était quelque chose, et chaque fois qu'une personne en a attendu une autre. Ce sont ces points qu'un système supprime.",
            "N'embellissez pas l'histoire. Si le vrai processus comprend un responsable qui vérifie une liste papier le vendredi, écrivez-le. Le système doit s'adapter à votre façon réelle de travailler.",
          ],
        },
        {
          h2: "Listez vos tableurs et ce que chacun sert à décider",
          body: [
            "Pour chaque fichier, notez qui le met à jour, à quelle fréquence, et pour quelle décision il sert. Une feuille de stock qui décide de ce qu'il faut commander demain compte plus qu'un rapport que personne n'ouvre.",
            "Soyez honnête sur l'état des données. Des colonnes qui ont changé de sens au fil des années, des clients saisis trois fois sous trois orthographes, des totaux corrigés à la main : tout cela est normal. Un développeur doit le savoir, car nettoyer des données est un vrai travail.",
            "Vous n'avez rien à nettoyer avant de commencer. Il suffit de dire ce qu'il y a.",
          ],
        },
        {
          h2: "Un cahier des charges clair et un cahier des charges flou",
          body: [
            "Voici un exemple de demande floue : « Nous avons besoin d'une application pour gérer notre activité et rendre l'équipe plus efficace. » Deux développeurs la chiffreront différemment, car chacun imaginera un système différent.",
            "Voici un exemple de demande claire : « Les commandes arrivent par WhatsApp. Le bureau saisit chacune dans la feuille des commandes, puis une deuxième fois dans le planning des livraisons. Nous voulons une seule saisie. Le livreur voit ses livraisons sur son téléphone, et le dirigeant voit les commandes du jour et celles qui sont en retard. Vingt-cinq personnes l'utilisent. Il doit continuer d'envoyer les factures à notre outil de comptabilité. Il nous le faut avant notre période de forte activité, en mars. »",
            "La seconde est courte, et rien n'y est technique. Un développeur peut la chiffrer, la construire et vous montrer quand c'est terminé.",
          ],
        },
        {
          h2: "Ce qu'il faut laisser hors de la première version",
          body: [
            "Écrivez une deuxième liste, plus courte : ce que la première version ne fera pas. Les rapports que vous regardez une fois par an, un espace client, un deuxième site. Ils pourront venir plus tard, et le dire permet de garder une première version assez petite pour être lancée.",
            "Laissez de côté les outils qui marchent déjà. Si votre outil de comptabilité fait son travail, le nouveau système doit lui envoyer des données, pas le remplacer.",
            "Laissez aussi de côté la solution. Vous n'avez pas à choisir la technologie ni à dessiner les écrans. Décrivez bien le problème et laissez ceux qui construisent proposer la manière.",
          ],
        },
        {
          h2: "Ce que vous ne pouvez pas trancher seul",
          body: [
            "Deux choses sont difficiles à savoir de l'intérieur : le travail que demandent vos données, et la facilité avec laquelle vos outils actuels se connectent. Elles pèsent lourd dans le prix, et on ne peut y répondre qu'en regardant.",
            "C'est le rôle de la première semaine d'un Blueprint Sprint. Nous cartographions vos problèmes, vos données et vos outils, puis nous rédigeons le plan et la feuille de route. La deuxième semaine, nous construisons une démo fonctionnelle que vous pouvez tester. Vous pouvez ainsi comparer votre page à quelque chose de réel avant de vous engager. Si vous arrivez avec votre page déjà écrite, les deux semaines vont plus loin.",
            "Avant de demander un devis, chiffrez le travail actuel avec notre calculateur du coût du travail manuel.",
          ],
        },
      ],
      faq: [
        {
          q: "Que faut-il préparer avant de parler à un développeur ?",
          a: "Une page en six parties : le processus que vous voulez corriger, les personnes qui s'en occupent, les données utilisées, les outils avec lesquels le système doit continuer de fonctionner, les règles à ne jamais enfreindre et la date qui compte. Ajoutez une copie des tableurs concernés si vous pouvez les partager.",
        },
        {
          q: "Quelle longueur doit faire le cahier des charges ?",
          a: "Une page suffit. Ce qui compte, c'est qu'elle soit précise. Si deux développeurs la lisent et imaginent le même système, elle est assez détaillée.",
        },
        {
          q: "Faut-il des connaissances techniques pour l'écrire ?",
          a: "Non. Décrivez ce qui se passe aujourd'hui et ce qui devrait se passer à la place, avec les mots de votre équipe. Choisir la technologie et dessiner les écrans, c'est le travail du développeur.",
        },
        {
          q: "Faut-il remplacer tous nos tableurs d'un coup ?",
          a: "Non. Commencez par le processus où les mêmes données sont saisies deux fois, ou celui où les erreurs coûtent de l'argent. Une première version qui règle un seul processus du début à la fin est vraiment utilisée, et les suivants peuvent s'ajouter quand l'équipe lui fait confiance.",
        },
        {
          q: "Et si nos données sont en désordre ?",
          a: "C'est normal. Des doublons, de vieilles colonnes et des totaux corrigés à la main se trouvent dans presque toutes les entreprises qui travaillent avec des tableurs. Vous n'avez pas à les nettoyer d'abord. Dites ce qu'il y a, pour que le nettoyage soit compté dans le plan et dans le prix.",
        },
        {
          q: "Le Blueprint Sprint peut-il écrire le cahier des charges pour nous ?",
          a: "Oui. La première semaine du Blueprint Sprint, nous cartographions vos problèmes, vos données et vos outils, puis nous rédigeons le plan et la feuille de route. La deuxième semaine, nous construisons une démo fonctionnelle que vous pouvez tester. Il dure deux semaines et coûte 300 €. Une page écrite à l'avance permet au sprint d'aller plus loin.",
        },
      ],
    },

    "fixed-price-vs-hourly-custom-software": {
      "navLabel": "Prix fixe ou à l'heure",
      "seoTitle": "Prix fixe ou régie pour un logiciel sur mesure : qui paie les retards ? · PRIONATION",
      "metaDescription": "Qui porte le risque quand un projet dure, quand la facturation à l'heure est juste, ce qui rend un prix fixe fiable et comment gérer les changements. Dès 300 €.",
      "badge": "Guide · Modes de facturation",
      "tldr": "Avec une facturation à l'heure, c'est vous qui payez plus quand le travail dure plus longtemps. Avec un prix fixe, c'est le développeur. Le prix fixe est le choix le plus sûr pour une première version que vous savez décrire, mais seulement s'il est donné après que le développeur a vu vos données et vos outils. La facturation à l'heure ou au mois convient aux petites corrections et aux évolutions dans la durée, quand personne ne peut dire à l'avance ce qu'il faudra.",
      "h1": "Prix fixe ou facturation à l'heure pour un logiciel sur mesure",
      "intro": [
        "Quand vous demandez à un développeur ou à une agence de construire un système pour votre entreprise, ils vous facturent de l'une de ces deux façons : pour le temps passé, ou pour le résultat livré. Les devis se ressemblent. Ce qui se passe quand le travail s'avère plus difficile que prévu est très différent.",
        "Ce guide explique ce que chaque mode de paiement signifie pour vous, dirigeant, quand chacun est le bon choix, et ce qu'il faut vérifier avant de faire confiance à un prix fixe."
      ],
      "sections": [
        {
          "h2": "La vraie différence : qui paie quand cela dure plus longtemps",
          "body": [
            "Un projet logiciel rencontre presque toujours quelque chose que personne n'avait prévu : un outil qui refuse de partager ses données, une règle avec dix exceptions, un fichier qui n'était pas ce qu'il semblait être. Le mode de paiement décide qui en supporte le coût.",
            "Avec une facturation à l'heure, aussi appelée « en régie », c'est vous. Chaque heure supplémentaire est sur votre facture. Le développeur peut être parfaitement honnête, vous payez quand même chaque surprise.",
            "Avec un prix fixe, c'est le développeur. Il s'est engagé à livrer un résultat pour un montant convenu, donc les heures supplémentaires sont prises sur sa marge. Cela lui donne une raison de bien préparer le travail et de le terminer.",
            "Les tarifs horaires varient beaucoup, ce qui rend le compteur difficile à juger. Codeur.com, une plateforme de freelances, indique 37 € de l'heure comme moyenne des tarifs proposés par ses développeurs freelances. Clutch, un annuaire d'entreprises de développement, indique 25 à 49 dollars de l'heure en moyenne pour les entreprises qu'il liste. Un tarif plus bas ne dit rien tant que vous ne savez pas combien d'heures il faudra."
          ]
        },
        {
          "h2": "Quand la facturation à l'heure est le bon choix",
          "body": [
            "La facturation à l'heure est juste quand personne ne peut décrire le résultat à l'avance. Les petites corrections sont le cas le plus courant : quelque chose est cassé, personne ne sait encore pourquoi, et le travail consiste justement à le trouver.",
            "Elle convient aussi aux évolutions dans la durée, une fois le système en service. Votre entreprise demandera des choses que vous ne pouvez pas lister aujourd'hui. Payer du temps, ou un mois de disponibilité d'une équipe, correspond à cette situation.",
            "C'est le mauvais choix pour une première version que vous savez décrire. Si vous savez ce que le système doit faire, un compteur qui tourne ne fait que reporter le risque sur vous."
          ]
        },
        {
          "h2": "Quand le prix fixe est le bon choix",
          "body": [
            "Un prix fixe convient à un résultat défini avec une date : une première version qui gère un processus du début à la fin, connectée aux outils que vous nommez, entre les mains de votre équipe à un jour donné.",
            "Il vous permet de prévoir votre budget. Vous connaissez le montant avant de commencer, vous pouvez le comparer à ce que le problème vous coûte chaque mois, et vous pouvez décider.",
            "Sa limite : un prix fixe couvre ce qui a été écrit. Tout ce qui n'a pas été écrit n'est pas compris, et c'est pourquoi ce qui est écrit compte autant."
          ]
        },
        {
          "h2": "Ce qui rend un prix fixe digne de confiance",
          "body": [
            "Vérifiez quand il a été donné. Un prix fixe annoncé après un seul appel a été donné avant que le développeur ait vu vos données ou essayé de se connecter à vos outils. Soit il est gonflé pour couvrir l'inconnu, soit il sera renégocié plus tard.",
            "Vérifiez sur quoi il s'appuie. Un prix fixe fiable est accompagné d'une liste écrite de ce que fait la première version, et d'une deuxième liste de ce qu'elle ne fait pas. Si vous ne trouvez pas la deuxième liste, attendez-vous à des discussions.",
            "Vérifiez ce que vous pouvez voir avant de payer la construction. Une démo fonctionnelle que vous pouvez tester vous en dit plus qu'une proposition écrite. Elle montre que le développeur a compris le processus, et elle donne aux deux parties la même image de ce que « terminé » veut dire."
          ]
        },
        {
          "h2": "Comment les changements doivent être gérés",
          "body": [
            "Vous penserez à de nouvelles choses pendant la construction. C'est bon signe : le système devient concret pour vous. La question est de savoir ce qui se passe ensuite.",
            "Dans un projet à prix fixe sain, une nouvelle demande est notée, chiffrée comme un petit travail à part, puis ajoutée avec votre accord ou reportée à la phase suivante. La date et le prix de la première version ne changent pas sans que vous l'ayez décidé.",
            "Méfiez-vous de deux extrêmes. Un développeur qui dit oui à tout gratuitement ne suit pas ce qu'il fait, et la date glissera. Un développeur qui facture chaque question comme un changement a volontairement rédigé un périmètre flou."
          ]
        },
        {
          "h2": "Ce que vous avez en main à la fin compte plus que la façon de payer",
          "body": [
            "Un prix fixe pour un système que vous ne pouvez pas faire tourner sans le développeur n'est pas une bonne affaire. Demandez où le code sera conservé, à quel nom sont les comptes d'hébergement et de services, et qui détient les accès.",
            "Si la réponse est « nous l'hébergeons pour vous », le prix annoncé est un droit d'entrée, et le vrai coût est une facture mensuelle dont vous ne pouvez pas sortir. Si la réponse est que tout vous est remis, vous pouvez garder la même équipe, recruter la vôtre ou changer de développeur."
          ]
        },
        {
          "h2": "Comment PRIONATION facture son travail",
          "body": [
            "Nous utilisons les deux modes, chacun là où il convient. Le Blueprint Sprint est à prix fixe, 300 € pour deux semaines : un plan, une feuille de route et une démo fonctionnelle. Vous payez la moitié au départ, l'autre moitié quand la démo est prête, et vous gardez les trois même si vous arrêtez.",
            "Le MVP Launch est à prix fixe pour un mois de travail. Vous recevez ce prix après la démo, il s'appuie donc sur vos vraies données et vos vrais outils. Les 300 € en sont déduits.",
            "L'étape Development Partner se facture au mois pendant trois à six mois, parce que le support, les corrections à partir de vos retours et les nouvelles fonctionnalités ne peuvent pas être listés à l'avance. Votre code, vos comptes, tous les accès remis."
          ]
        }
      ],
      "faq": [
        {
          "q": "Prix fixe ou facturation à l'heure : que choisir pour un logiciel sur mesure ?",
          "a": "Pour une première version que vous savez décrire, le prix fixe est plus sûr pour vous, car c'est le développeur qui paie les surprises. Pour les petites corrections et les évolutions dans la durée, la facturation à l'heure ou au mois est plus juste, car personne ne peut dire à l'avance ce qu'il faudra."
        },
        {
          "q": "Pourquoi beaucoup de développeurs préfèrent-ils facturer à l'heure ?",
          "a": "Parce qu'un projet logiciel réserve des surprises, et qu'avec une facturation à l'heure c'est le client qui les paie. C'est le choix prudent pour un développeur qui n'a pas encore vu vos données et vos outils. Ce n'est pas malhonnête, mais le risque reste chez vous."
        },
        {
          "q": "Comment un prix fixe peut-il être fiable si un projet logiciel est imprévisible ?",
          "a": "En faisant d'abord la partie imprévisible. Quand le développeur a cartographié vos données et vos outils et construit une démo fonctionnelle, la plupart des surprises ont déjà été trouvées, et le prix s'appuie sur un travail connu. C'est à cela que sert le Blueprint Sprint de deux semaines."
        },
        {
          "q": "Que se passe-t-il si nous voulons des changements pendant un projet à prix fixe ?",
          "a": "Une nouvelle demande doit être notée et chiffrée comme un travail à part, puis ajoutée avec votre accord ou reportée à la phase suivante. Le prix et la date de la première version ne doivent pas changer sans votre décision."
        },
        {
          "q": "Que faut-il vérifier avant de signer un devis à prix fixe ?",
          "a": "Trois choses : que le prix a été donné après que le développeur a vu vos données et vos outils, qu'il existe une liste écrite de ce qui est compris et de ce qui ne l'est pas, et que le code, les comptes et les accès vous sont remis à la fin."
        },
        {
          "q": "Pourquoi commencer par un petit pilote à prix fixe plutôt que par du travail à l'heure ?",
          "a": "Parce qu'il plafonne ce que vous pouvez perdre pendant que vous vérifiez si l'équipe et le plan sont les bons. Une première étape courte et payante, avec un prix et un résultat fixés, vous montre comment l'équipe travaille, ce que le système doit faire et ce que coûterait le projet complet, avant de vous engager. Le travail à l'heure n'a pas ce point d'arrêt : la facture grossit pendant que le périmètre se découvre encore. Chez PRIONATION, cette première étape est le Blueprint Sprint de 2 semaines à 300 €. Il se termine par un plan, une feuille de route et une démo fonctionnelle, les 300 € sont déduits de votre projet, et vous pouvez arrêter après le sprint."
        },
        {
          "q": "Comment PRIONATION facture-t-il ?",
          "a": "Un Blueprint Sprint de deux semaines à prix fixe, 300 €, puis un MVP Launch d'un mois à un prix fixe donné après la démo, puis une étape Development Partner facultative, facturée au mois pendant trois à six mois."
        }
      ]
    },

    "move-off-airtable-to-your-own-system": {
      navLabel: "Quitter Airtable",
      seoTitle: "Airtable ne suffit plus ? Les alternatives et comment migrer · PRIONATION",
      metaDescription:
        "Les signes que vous avez dépassé Airtable, les alternatives au sur mesure, et comment migrer un processus à la fois sans arrêter l'activité. Dès 300 €.",
      badge: "Guide · Migration",
      tldr: "Restez sur Airtable tant qu'une seule personne peut expliquer chaque table et que vos automatisations tombent rarement en panne. Préparez le départ quand plus personne n'ose toucher à la base, quand votre équipe la contourne, quand des clients ou des partenaires doivent s'en servir, ou quand les règles sont devenues trop compliquées pour des formules. Migrez un processus à la fois, laissez l'ancienne base tourner jusqu'à ce que les chiffres concordent, et gardez les outils qui fonctionnent. Un Blueprint Sprint PRIONATION dure deux semaines et coûte 300 € : vous voyez à quoi ressemblerait votre propre système avant de vous engager.",
      h1: "Quitter Airtable : quand partir, quoi déplacer et quoi garder",
      intro: [
        "Airtable est un bon point de départ. Un dirigeant ou un responsable des opérations peut y construire un système qui fonctionne sans développeur, et pour beaucoup d'entreprises cela reste la bonne réponse pendant des années. Ce guide parle du moment où ce n'est plus le cas.",
        "Il présente les signes que vous l'avez dépassé, les options autres que le logiciel sur mesure, et la façon de migrer sans arrêter l'activité. Il s'appuie sur notre travail avec Expeditop, une place de marché française de transport qui a quitté Airtable et n8n pour sa propre plateforme.",
      ],
      sections: [
        {
          h2: "Les signes que vous dépassez Airtable",
          body: [
            "Plus personne n'ose toucher à la base. Modifier un champ ou une formule peut casser une automatisation ailleurs, donc les changements attendent que quelqu'un ait le temps de tout vérifier.",
            "Votre équipe la contourne. Elle tient un deuxième tableau, envoie des détails par WhatsApp ou ressaisit des données entre deux outils parce que la base ne fait pas ce dont elle a besoin.",
            "D'autres personnes doivent s'en servir. Des clients, des chauffeurs ou des partenaires doivent voir ou saisir des informations, et vous finissez par envoyer des exports ou par construire des formulaires qui ne conviennent jamais tout à fait.",
            "Les règles sont devenues compliquées. Les prix, les validations ou les paiements suivent des règles pleines d'exceptions, et ces règles vivent dans des formules et des automatisations que seule une personne comprend.",
            "Aucun de ces signes n'oblige à partir. L'un d'eux est une raison de regarder les options. Plusieurs en même temps sont une raison de préparer la migration.",
            "Il existe aussi un plafond. Les offres d'Airtable limitent une base à 1 000 enregistrements en Free, 50 000 en Team et 125 000 en Business, toutes tables confondues. Une équipe qui saisit 100 commandes par jour ajoute environ 36 500 enregistrements par an, sans compter les clients, les livraisons ni les lignes de commande.",
          ],
        },
        {
          h2: "Vos options autres que le logiciel sur mesure",
          body: [
            "Rester et faire le ménage. Renommer ce qui prête à confusion, supprimer les tables que personne n'utilise et noter ce que fait chaque automatisation. Cela coûte peu et c'est le bon choix si la base fait encore son travail.",
            "Passer à un autre outil no-code, ou à un outil que vous hébergez vous-même. Cela aide quand le problème est le prix ou l'endroit où vivent vos données. Cela ne change pas la nature de l'outil : si le problème est le travail que votre équipe fait autour de l'outil, il vous suivra.",
            "Faire construire votre propre système. C'est justifié quand les règles et les écrans sont le problème : votre façon de travailler est ce qui vous distingue, et un outil généraliste oblige sans cesse votre équipe à s'adapter. Notre guide sur le sur mesure, le no-code et le logiciel standard explique comment choisir.",
            "Si vos clients ont aussi besoin d'un accès, comparez les portails standard et un espace client sur mesure avant de décider.",
          ],
        },
        {
          h2: "Ce qu'il faut déplacer et ce qu'il faut garder",
          body: [
            "Déplacez vos données et vos règles. Ce sont les parties de la base qui vous appartiennent vraiment.",
            "Gardez les outils qui fonctionnent déjà. Votre outil de comptabilité, votre service de paiement et votre messagerie n'ont pas besoin d'être remplacés parce que la base l'est. Une bonne première version s'y connecte.",
            "Regardez les automatisations de près avant de commencer. C'est souvent là que se cachent les règles de l'entreprise. Listez-les une par une et décidez : est-elle encore utile, doit-elle devenir une règle du nouveau système, ou doit-elle rester telle quelle ?",
          ],
        },
        {
          h2: "Comment migrer sans arrêter l'activité",
          body: [
            "Écrivez ce que fait la base aujourd'hui : les tables, qui s'en sert et ce que fait chaque automatisation. Une page suffit, et notre guide de cadrage montre comment l'écrire.",
            "Choisissez le processus qui vous pèse le plus et ne déplacez que celui-là. Un système qui gère un processus de bout en bout vous apprend plus qu'un plan pour tout migrer d'un coup.",
            "Copiez les données et vérifiez les totaux par rapport à la base avant que quiconque s'appuie sur le nouveau système.",
            "Faites tourner les deux côte à côte un court moment, puis basculez un jour calme. Gardez l'ancienne base en lecture seule quelque temps pour ne rien perdre.",
            "Passez ensuite au processus suivant.",
          ],
        },
        {
          h2: "Ce qu'a fait Expeditop",
          body: [
            "Expeditop est une place de marché française de transport : on y publie un objet ou un déménagement et des transporteurs vérifiés envoient leur prix. Elle tournait sur Airtable et n8n. Cela fonctionnait, mais c'était lent à faire évoluer et difficile à faire grandir.",
            "PRIONATION a construit sa propre plateforme, avec des paiements Stripe et un formulaire de demande assisté par IA, et a livré environ 70 mises à jour entre le 23 septembre et le 26 novembre 2026. Toute l'histoire, y compris ce qui a été volontairement laissé de côté, est sur la page d'étude de cas Expeditop. Au-delà de la migration, notre guide liste ce qu'un logiciel de livraison doit gérer.",
          ],
        },
        {
          h2: "Comment commencer",
          body: [
            "Avant de parler à qui que ce soit, exportez chaque table en fichier CSV et faites des captures d'écran de vos automatisations. Cela prend un après-midi et rend tout devis plus précis.",
            "Chez PRIONATION, la première étape est le Blueprint Sprint : deux semaines et 300 € pour un plan, une feuille de route et une démo fonctionnelle construite sur votre propre processus. Les 300 € sont déduits de votre MVP si vous continuez. Si vous vous arrêtez, vous gardez le plan, la feuille de route et la démo. Si vous continuez, votre code, vos comptes et tous les accès vous sont remis.",
          ],
        },
      ],
      faq: [
        {
          q: "Quand faut-il quitter Airtable ?",
          a: "Quand plus personne n'ose toucher à la base, que votre équipe la contourne, que des clients ou des partenaires doivent s'en servir, ou que les règles sont trop compliquées pour des formules. Un seul de ces signes est une raison de regarder les options. Plusieurs en même temps sont une raison de préparer la migration.",
        },
        {
          q: "Perd-on ses données en migrant ?",
          a: "Non. Vos données sont copiées et les totaux sont vérifiés par rapport à la base avant que quiconque s'appuie sur le nouveau système. L'ancienne base reste en lecture seule quelque temps, donc rien n'est perdu.",
        },
        {
          q: "Peut-on garder Airtable pour certains usages ?",
          a: "Oui. Une bonne première version déplace le processus qui pèse le plus et se connecte aux outils qui fonctionnent. Certaines équipes gardent Airtable pour des listes internes simples.",
        },
        {
          q: "Passer à un autre outil no-code suffit-il ?",
          a: "Cela peut suffire si le problème est le prix ou l'endroit où vivent vos données. Si le problème est le travail que votre équipe fait autour de l'outil, un autre outil no-code change les limites mais pas la forme du problème.",
        },
        {
          q: "Comment commencer ?",
          a: "Exportez vos tables en CSV, listez vos automatisations et écrivez une page sur ce que fait la base aujourd'hui. Un Blueprint Sprint transforme ensuite cette page en plan, feuille de route et démo fonctionnelle en deux semaines, pour 300 €.",
        },
      ],
    },


    "custom-software-for-small-business": {
      "navLabel": "Logiciel sur mesure pour PME",
      "seoTitle": "Logiciel sur mesure pour PME : quand ça vaut vraiment le coup · PRIONATION",
      "metaDescription": "Quand un logiciel sur mesure se justifie pour une entreprise de 20 à 200 personnes, quand il ne se justifie pas, ce que vous devez recevoir et quoi demander. Dès 300 €.",
      "badge": "Guide · Démarrer",
      "tldr": "Un logiciel sur mesure pour une entreprise de 20 à 200 personnes est un système construit autour de votre façon de travailler : un seul endroit pour les commandes, le stock, les chantiers, le personnel et les rapports, à la place des tableurs et de trop d'outils. Il vaut le coup quand votre façon de travailler est ce qui vous distingue. Il doit arriver par étapes où vous pouvez vous arrêter, avec votre code et vos comptes remis. Chez PRIONATION, les étapes sont un Blueprint Sprint de deux semaines pour 300 €, un MVP Launch d'un mois à prix fixe donné après la démo, et une étape Development Partner facultative.",
      "h1": "Logiciel sur mesure pour une entreprise de 20 à 200 personnes : ce que vous obtenez et comment ça marche",
      "intro": [
        "Si vous dirigez une entreprise de 20 à 200 personnes, vos commandes, votre stock, vos interventions ou votre personnel sont sans doute répartis entre Excel, WhatsApp et quelques applications. Un logiciel sur mesure, c'est un système unique construit autour de la façon dont votre entreprise travaille vraiment. Ce guide explique ce que cela veut dire, quand cela vaut le coup et quoi demander avant d'engager qui que ce soit.",
        "Nous construisons ces systèmes, et nous disons clairement quand vous n'en avez pas besoin."
      ],
      "sections": [
        {
          "h2": "Ce que signifie le sur mesure à votre taille",
          "body": [
            "Ce n'est pas une version agrandie d'une application. C'est un système avec vos écrans, vos règles et vos données : une commande va du premier message à la facture, le stock se met à jour tout seul, et chacun voit ce dont il a besoin sur son propre appareil.",
            "Les personnes qui s'en servent chaque jour sont en général vos équipes, et parfois vos clients ou vos partenaires. C'est pourquoi il est construit autour de leur façon de travailler, et non l'inverse.",
            "Pour situer : selon la définition de la Commission européenne, une petite entreprise compte moins de 50 salariés et une entreprise moyenne moins de 250. Une entreprise de 20 à 200 personnes est à cheval sur cette limite, entre les outils pensés pour les toutes petites structures et ceux pensés pour les grandes."
          ]
        },
        {
          "h2": "Quand cela vaut le coup, et quand non",
          "body": [
            "Cela vaut le coup quand votre façon de travailler est ce qui distingue votre entreprise et que chaque application toute faite oblige votre équipe à la contourner. Un signe fréquent : les gens reviennent discrètement à Excel et vous payez les deux.",
            "Cela ne vaut pas le coup quand votre processus est le même que celui de tout le monde. La paie et la comptabilité en sont de bons exemples : achetez-les. C'est aussi trop tôt si votre processus change encore chaque mois.",
            "Beaucoup d'entreprises finissent avec un mélange : leur propre système pour le cœur du métier, relié à des outils standard pour le reste.",
            "Nos tendances logicielles 2027 disent ce qui devrait coûter moins cher l'an prochain, et ce qui ne bougera pas.",
          ]
        },
        {
          "h2": "Logiciel sur mesure ou logiciel standard : les différences",
          "body": [
            "La différence n'est pas la qualité : c'est la façon de travailler que le logiciel suit. Pour la gestion de l'entreprise (commandes, planning, stock), notre guide du logiciel de gestion sur mesure indique quelles tâches construire et lesquelles acheter.",
            "Le suivi des clients est l'exemple le plus courant. Comparez le prix d'un CRM sur mesure à celui de Salesforce ou HubSpot, et voyez quand il vaut mieux acheter.",
          ],
          "table": {
            "head": [
              "Critère",
              "Logiciel standard",
              "Logiciel sur mesure"
            ],
            "rows": [
              [
                "Conçu pour",
                "La façon de travailler de la plupart des entreprises",
                "La façon de travailler de votre entreprise"
              ],
              [
                "Coût",
                "Un abonnement mensuel, souvent par utilisateur, tant que vous l'utilisez",
                "Plus cher au départ, moins cher à faire tourner, sans frais par utilisateur"
              ],
              [
                "Délai de démarrage",
                "Quelques jours",
                "Quelques semaines : chez PRIONATION, deux pour un plan et une démo, puis un mois pour une première version"
              ],
              [
                "Quand votre processus change",
                "Vous attendez l'éditeur, ou vous contournez l'outil",
                "Vous faites évoluer le système"
              ],
              [
                "Propriété",
                "L'éditeur",
                "Vous : code, comptes et accès"
              ],
              [
                "Risque principal",
                "L'équipe garde des tableurs à côté",
                "Choisir le mauvais prestataire, ou construire trop tôt"
              ]
            ]
          }
        },
        {
          "h2": "Avantages et inconvénients du logiciel sur mesure",
          "body": [
            "La plupart des pages ne listent que les avantages. Voici les deux, pour que vous puissiez les peser pour votre entreprise."
          ],
          "table": {
            "head": [
              "Avantages",
              "Inconvénients"
            ],
            "rows": [
              [
                "Les écrans et les règles suivent votre processus, l'équipe cesse de contourner l'outil",
                "Il coûte plus cher au départ qu'un abonnement"
              ],
              [
                "Un seul endroit pour les commandes, le stock, les interventions et le personnel, au lieu de plusieurs applications",
                "Il demande de votre temps : quelqu'un doit expliquer le travail et tester"
              ],
              [
                "Pas de frais par utilisateur quand l'équipe grandit",
                "Quelqu'un doit le maintenir après le lancement, votre équipe ou un prestataire"
              ],
              [
                "Le code et les données vous appartiennent, vous pouvez changer de prestataire",
                "Un mauvais prestataire ou un plan flou peut gaspiller le budget, d'où la démo d'abord"
              ]
            ]
          }
        },
        {
          "h2": "Ce que vous devez recevoir",
          "body": [
            "Un plan écrit de ce que fait le système et de l'ordre dans lequel il sera construit. Un système qui fonctionne et que votre équipe peut utiliser, pas seulement des écrans. Et tout ce qui le rend vôtre : le code, les comptes sur lesquels il tourne et tous les accès.",
            "S'il en manque un, vous louez un système, vous n'en êtes pas propriétaire."
          ]
        },
        {
          "h2": "Comment cela se passe avec PRIONATION",
          "body": [
            "Le travail se fait en trois étapes, et vous pouvez vous arrêter après chacune. Le Blueprint Sprint dure deux semaines et coûte 300 € : un plan, une feuille de route et une démo fonctionnelle. Le MVP Launch dure un mois à un prix fixe que vous obtenez après la démo. L'étape Development Partner dure de trois à six mois, facturée au mois, pour le support et les nouvelles fonctions.",
            "Darwin Prayoga dirige chaque projet et une équipe senior à Bali le construit. L'automatisation et l'IA font le travail répétitif. La version générale, ce que vous faites et recevez à chacune des étapes de la création d'un logiciel sur mesure, est dans notre guide des étapes."
          ]
        },
        {
          "h2": "Comment choisir un prestataire de logiciel sur mesure : 7 questions",
          "body": [
            "Le choix du prestataire compte plus que la technologie. Posez les sept mêmes questions à chacun et comparez les réponses, pas seulement les prix.",
            "À qui appartiennent le code et les comptes à la fin ? Que verrai-je dans les deux premières semaines ? Un prix fixe après quoi : un appel, ou une démo fonctionnelle ? Qui maintient le système après le lancement, et puis-je m'arrêter après la première étape ?",
            "Les réponses en disent plus que le prix. Un prix fixe donné après un seul appel est une estimation au hasard, et un système dont les comptes sont au nom du développeur est difficile à quitter.",
            "Les prestataires travaillent en général de trois façons : au forfait, en régie (au temps passé, souvent sur la base d'un TJM), ou avec une équipe dédiée payée au mois. Le forfait convient à une première version bien cadrée ; la régie ou le mois conviennent à la suite. Notre guide forfait ou en régie explique quand chacun vous protège."
          ],
          "table": {
            "head": [
              "Question",
              "Une bonne réponse",
              "Un signal d'alerte"
            ],
            "rows": [
              [
                "À qui appartiennent le code, l'hébergement et les accès à la fin ?",
                "À votre entreprise, écrit dans le contrat",
                "« Nous l'hébergeons, vous payez au mois »"
              ],
              [
                "Que verrai-je dans les deux premières semaines ?",
                "Un plan écrit et une démo que je peux essayer",
                "Seulement des maquettes ou des slides"
              ],
              [
                "Quand donnez-vous un prix fixe ?",
                "Après avoir vu nos données et essayé nos outils",
                "Après un seul appel"
              ],
              [
                "Quels systèmes similaires avez-vous construits, et puis-je en voir un ?",
                "Un système en service ou une étude de cas détaillée",
                "Seulement des logos de clients"
              ],
              [
                "Qui fait le travail, et qui est mon interlocuteur ?",
                "Des personnes nommées et un interlocuteur stable",
                "Une équipe anonyme et un interlocuteur qui change"
              ],
              [
                "Comment nos données existantes sont-elles reprises ?",
                "Une étape de reprise, avec les totaux vérifiés par rapport à l'ancien fichier",
                "« Vous pourrez les ressaisir »"
              ],
              [
                "Peut-on s'arrêter après la première étape ?",
                "Oui, et nous gardons ce qui a été fait",
                "Un long contrat dès le premier jour"
              ]
            ]
          }
        },
        {
          "h2": "Exemples par type d'entreprise",
          "body": [
            "Un logiciel sur mesure ne ressemble pas au même outil d'une entreprise à l'autre. Un distributeur suit les commandes du premier message à la livraison et à la facture, avec le stock par entrepôt. Un groupe de cafés ou de restaurants gère la caisse, le stock par recette et les plannings sur plusieurs sites. Une entreprise d'interventions planifie les chantiers, envoie leur journée aux techniciens et récupère des photos comme preuve du travail fait. Un transporteur planifie les tournées et enregistre les preuves de livraison.",
            "Epidom est parti d'un café et d'un tableur qui n'arrêtait pas de casser. Aujourd'hui, 12 cafés, boulangeries et restaurants en France et en Indonésie utilisent son système de caisse, de stock et de personnel chaque jour. Expeditop, une place de marché française de transport, a quitté Airtable et n8n pour sa propre plateforme. Les deux ont une page complète dans nos études de cas. Pour une entreprise de transport, notre guide du logiciel de livraison détaille les devis, les chauffeurs et le suivi. Pour la restauration, notre guide du logiciel pour un café ou un restaurant explique la caisse, le stock par recette et la marge de chaque article."
          ]
        }
      ],
      "faq": [
        {
          "q": "Qu'est-ce qu'un logiciel sur mesure pour une PME ?",
          "a": "Un système construit autour de la façon dont votre entreprise travaille déjà, à la place des tableurs et de plusieurs applications. Il gère vos commandes, votre stock, vos interventions, votre personnel et vos rapports au même endroit, avec des écrans et des règles qui suivent votre processus."
        },
        {
          "q": "Le sur mesure est-il réservé aux grandes entreprises ?",
          "a": "Non. Les entreprises de 20 à 200 personnes sont souvent celles qui ressentent le plus le coût des tableurs, parce qu'elles les ont dépassés sans être assez grandes pour un gros ERP. Nous travaillons avec des entreprises dirigées par leur propriétaire de cette taille."
        },
        {
          "q": "Combien coûte un logiciel sur mesure pour une PME ?",
          "a": "Cela dépend du nombre de processus que le logiciel gère, des outils à connecter et de l'état de vos données. Pour un ordre de grandeur, Clutch, un annuaire qui recueille les avis de clients vérifiés, indique que la plupart des projets de logiciel sur mesure qu'il recense coûtent entre 10 000 et 49 999 dollars. Chez PRIONATION, vous commencez par un Blueprint Sprint de deux semaines à 300 € qui se termine par une démo fonctionnelle, et le prix fixe de la première version vient ensuite."
        },
        {
          "q": "Comment démarrer sans gros engagement ?",
          "a": "Avec le Blueprint Sprint : deux semaines et 300 € pour un plan, une feuille de route et une démo fonctionnelle. Les 300 € sont déduits de votre MVP si vous continuez. Si vous vous arrêtez, vous gardez ce qui a été fait."
        },
        {
          "q": "Le logiciel nous appartient-il ?",
          "a": "Oui. Votre code, vos comptes et tous les accès vous sont remis : vous pouvez le faire tourner avec votre propre équipe, nous garder comme Development Partner ou passer à un autre développeur."
        },
        {
          "q": "Peut-il se connecter aux outils que nous utilisons déjà ?",
          "a": "Oui. Une bonne première version garde les outils qui fonctionnent, comme la comptabilité ou les paiements, et s'y connecte. Les outils qui n'ont jamais été conçus pour partager leurs données prennent plus de temps, c'est pourquoi la démo vient avant le prix fixe."
        },
        {
          "q": "Combien de temps faut-il pour créer un logiciel sur mesure pour une PME ?",
          "a": "Cela dépend du nombre de processus que le système gère. Chez PRIONATION, le plan et une démo fonctionnelle prennent deux semaines, et une première version qui gère un processus du début à la fin prend un mois. Les autres processus s'ajoutent ensuite, un par un."
        },
        {
          "q": "Quelles questions poser à un prestataire avant de signer ?",
          "a": "À qui appartiennent le code et les comptes à la fin, ce que vous verrez dans les deux premières semaines, quand le prix fixe est donné, quels systèmes similaires il a construits, qui fait le travail, comment vos données sont reprises, et si vous pouvez vous arrêter après la première étape."
        }
      ]
    },


    "turn-excel-spreadsheet-into-web-app": {
      navLabel: "Excel vers application web",
      seoTitle: "Excel en application web : 3 façons et un test gratuit d'une minute · PRIONATION",
      metaDescription:
        "8 questions pour savoir si votre tableur doit rester un tableur, passer à un convertisseur ou devenir une application, puis 3 façons de faire.",
      badge: "Guide · Excel vers appli",
      tldr: "Vous pouvez transformer un tableur en application web de trois façons : un convertisseur qui pose des écrans sur votre fichier, une base de données no-code, ou un système construit autour du processus que le fichier porte. Les deux premières sont rapides et conviennent aux listes d'une personne. La troisième convient quand plusieurs personnes, des règles et des outils dépendent du fichier. Quel que soit votre choix, ne recopiez pas les colonnes écran par écran. Écrivez le processus que le fichier porte, déplacez-le avec ses règles, et gardez l'ancien fichier en lecture seule jusqu'à ce que les chiffres concordent.",
      h1: "Transformer votre fichier Excel en application web : trois façons, et quoi déplacer d'abord",
      intro: [
        "Si vous cherchez comment transformer un fichier Excel en application web, vous trouverez des convertisseurs, des outils no-code et des développeurs, et ils ne résolvent pas les mêmes problèmes. Ce guide vous aide à choisir celui qui convient au fichier que vous avez vraiment.",
        "Il s'adresse aux dirigeants d'entreprises de 20 à 200 personnes, où le tableur est devenu l'endroit où vivent les commandes, le stock ou les interventions et où plusieurs personnes le modifient.",
      ],
      sections: [
        {
          h2: "Ce qui change quand un tableur devient une application",
          body: [
            "Un tableur est une grille que tout le monde peut modifier. Une application donne à chacun un écran pour son travail, refuse les saisies qui enfreignent vos règles, garde une seule version de la vérité et enregistre qui a changé quoi. Elle fonctionne aussi sur un téléphone, ce qu'un gros fichier Excel fait rarement.",
            "Le gain n'est pas l'apparence. Les règles que votre équipe garde en tête, ou dans des formules, sont appliquées par le système.",
          ],
        },
        {
          h2: "Trois façons de le faire",
          body: [
            "Un convertisseur ou un outil qui se pose sur votre fichier est le plus rapide. Vous obtenez des écrans et des formulaires en un après-midi. Le fichier reste la base de données en dessous, donc ses limites restent : lent quand il grossit, fragile quand deux personnes le modifient en même temps.",
            "Une base de données no-code comme Airtable donne de vraies tables, des formulaires et des vues. Elle convient bien aux listes d'une équipe. Les règles vivent encore dans des formules et des automatisations, et notre guide pour quitter Airtable explique le moment où cela ne suffit plus.",
            "Un système construit autour du processus donne vos propres écrans, règles et rôles, relié aux outils que vous gardez. Il coûte plus cher au départ et moins à faire tourner, et c'est le bon choix quand votre façon de travailler est ce qui vous distingue. Notre guide sur le sur mesure, le no-code et le logiciel standard explique comment choisir.",
          ],
        },
        {
          h2: "Tableur ou base de données : où est la limite",
          body: [
            "Un tableur est bon pour calculer et pour la liste d'une personne. Une base de données est meilleure quand beaucoup de personnes saisissent en même temps, quand les enregistrements se relient entre eux (un client avec plusieurs commandes) et quand des règles doivent toujours tenir, comme ne jamais vendre un stock que vous n'avez pas.",
            "Un test simple : si la même information est saisie à deux endroits, il vous faut une base de données.",
            "Ce n'est presque jamais la taille qui lâche en premier. Microsoft indique qu'une feuille Excel peut contenir 1 048 576 lignes sur 16 384 colonnes. Ce qui lâche d'abord, c'est la fiabilité : après quinze ans d'études, le chercheur Raymond Panko conclut que les erreurs de tableur sont « à la fois fréquentes et lourdes de conséquences » (« both common and non-trivial »). Une base de données avec des règles refuse une grande partie des saisies fausses avant qu'elles n'atteignent le rapport suivant.",
          ],
        },
        {
          h2: "Quoi déplacer d'abord",
          body: [
            "Choisissez le processus qui vous pèse le plus, pas tout le fichier. Écrivez ce qu'il fait : qui s'en sert, quelles données, quels outils, quelles règles. Une page suffit, et notre guide sur le cahier des charges logiciel montre comment l'écrire.",
            "Regardez dans vos formules. C'est souvent là que se cachent les règles de l'entreprise, comme une remise au-delà d'une certaine quantité. Listez-les et décidez ce que chacune doit devenir.",
            "Nettoyez les données avant de les déplacer : un seul format de date, une seule orthographe par client, pas de cellules fusionnées. Copiez-les ensuite, vérifiez les totaux par rapport au fichier, et gardez l'ancien fichier en lecture seule jusqu'à ce que les chiffres concordent.",
            "Si le stock est votre premier sujet, commencez par notre modèle Excel de gestion de stock. Il enregistre chaque mouvement, et sa dernière feuille vous dit quand Excel ne suffit plus.",
          ],
        },
        {
          h2: "Les signes que votre tableur a dépassé Excel",
          body: [
            "Deux personnes écrasent les modifications l'une de l'autre. Il existe quelque part une copie appelée « final_v7 ». Une formule casse dès que quelqu'un insère une ligne. Un nouveau collègue a besoin d'une explication avant d'oser saisir quoi que ce soit. Personne ne sait qui a changé un chiffre, ni quand. Le fichier met longtemps à s'ouvrir et ne fonctionne pas sur un téléphone.",
            "Un seul de ces signes est un désagrément. Trois ou quatre ensemble signifient que le fichier est devenu un système, et qu'il est temps de le traiter comme tel.",
          ],
        },
        {
          h2: "Peut-on simplement mettre son tableur en ligne ?",
          body: [
            "Souvent oui, et vous n'avez peut-être pas besoin d'une application web. Si les gens doivent seulement consulter les données, ou remplir un formulaire simple, un tableur partagé en ligne ou un formulaire relié à votre fichier suffit. C'est gratuit ou peu cher, et cela se fait en un après-midi.",
            "Une application web devient rentable quand chacun a besoin de son propre écran, quand des saisies doivent être refusées parce qu'elles enfreignent une règle, quand il faut garder la trace de qui a changé quoi, ou quand le fichier doit communiquer avec d'autres outils comme votre comptabilité ou vos paiements.",
            "Passer le fichier sur Google Sheets règle le partage, pas la structure. Google limite un fichier à 20 millions de cellules, donc la taille pose rarement problème ; les mêmes formules, copies et vérifications à la main suivent le fichier.",
          ],
        },
        {
          h2: "Comment nous faisons chez PRIONATION",
          body: [
            "La première étape est le Blueprint Sprint : deux semaines et 300 € pour un plan, une feuille de route et une démo fonctionnelle construite sur votre propre tableur. Les 300 € sont déduits de votre MVP si vous continuez, et si vous vous arrêtez vous gardez ce qui a été fait. Votre code, vos comptes et tous les accès vous sont remis.",
            "Epidom en est un exemple. Il est parti d'un café et d'un tableur qui n'arrêtait pas de casser, et aujourd'hui 12 cafés, boulangeries et restaurants en France et en Indonésie utilisent son système de caisse, de stock et de personnel chaque jour.",
          ],
        },
      ],
      faq: [
        {
          q: "Un fichier Excel peut-il devenir une application web automatiquement ?",
          a: "Un convertisseur peut poser rapidement des écrans et des formulaires sur un fichier, ce qui convient pour une liste simple utilisée par une ou deux personnes. Le fichier reste la base de données, donc ses limites aussi. Quand plusieurs personnes et des règles dépendent du fichier, il vaut mieux déplacer le processus dans un vrai système.",
        },
        {
          q: "Perd-on ses formules en migrant ?",
          a: "Non. Les formules sont listées d'abord, parce que les règles de l'entreprise s'y cachent souvent, et chacune est reconstruite comme règle du nouveau système. Les totaux sont ensuite vérifiés par rapport à l'ancien fichier avant que quiconque s'appuie dessus.",
        },
        {
          q: "Le personnel peut-il garder Excel pour les rapports ?",
          a: "Oui. Un bon système exporte vers Excel, donc ceux qui l'aiment pour leurs rapports peuvent continuer à l'utiliser. La différence est que les données sont saisies et contrôlées à un seul endroit.",
        },
        {
          q: "Comment convertir un fichier Excel en application web ?",
          a: "Choisissez le processus que le fichier porte, listez ses formules et nettoyez les données (un seul format de date, une seule orthographe par client, pas de cellules fusionnées). Choisissez ensuite la voie : un convertisseur pour une liste simple, une base de données no-code pour les tables d'une équipe, ou un système construit autour du processus quand plusieurs personnes et des règles en dépendent. Copiez les données, vérifiez les totaux par rapport au fichier, et gardez l'ancien fichier en lecture seule jusqu'à ce que les chiffres concordent.",
        },
        {
          q: "Quelle différence entre un tableur et une application web ?",
          a: "Un tableur est une grille unique que toute personne possédant le fichier peut modifier. Une application web donne à chacun un écran pour son travail, refuse les saisies qui enfreignent vos règles, garde une seule version partagée des données et enregistre qui a changé quoi. Elle fonctionne aussi dans un navigateur, sur n'importe quel appareil.",
        },
        {
          q: "Comment rendre mon tableur accessible en ligne ?",
          a: "Pour consulter ou saisir des données simples, un tableur partagé en ligne ou un formulaire relié au fichier suffit. Si vous avez besoin d'écrans distincts selon les personnes, de règles qui refusent les mauvaises saisies, ou d'un lien avec vos autres outils, c'est le moment où une application web vaut la peine d'être construite.",
        },
        {
          q: "Comment commencer ?",
          a: "Choisissez le processus qui vous pèse le plus et écrivez une page : qui s'en sert, quelles données, quels outils, quelles règles. Un Blueprint Sprint transforme ensuite cette page en plan, feuille de route et démo fonctionnelle en deux semaines, pour 300 €.",
        },
      ],
    },


    "mvp-first-version-of-your-system": {
      navLabel: "MVP ou prototype",
      seoTitle: "MVP en informatique : définition, et que mettre dans le vôtre · PRIONATION",
      metaDescription:
        "Le MVP en mots simples : la différence avec un prototype, ce qui entre dans la première version de votre système, ce qui n'y entre pas, et comment savoir s'il a marché.",
      badge: "Guide · Première version",
      tldr: "Un MVP, ou produit minimum viable, est la première version d'un système que de vraies personnes utilisent pour un vrai travail. Un prototype montre seulement comment le système pourrait se présenter et se comporter. Pour un dirigeant qui remplace ses tableurs, le bon MVP gère de bout en bout le processus qui pèse le plus, garde les outils qui fonctionnent et laisse le reste pour plus tard. Chez PRIONATION, le prototype est la démo fonctionnelle de fin de Blueprint Sprint à 300 €, et le MVP est le MVP Launch d'un mois, à un prix fixe donné après cette démo.",
      h1: "Qu'est-ce qu'un MVP pour un logiciel métier, et en quoi diffère-t-il d'un prototype",
      intro: [
        "MVP est l'un des mots les plus utilisés et les moins expliqués du logiciel. Pour un dirigeant qui veut remplacer ses tableurs, il répond simplement à une question : quelle est la plus petite version du système que votre équipe peut vraiment utiliser ?",
        "Ce guide explique ce qu'est un MVP, en quoi il diffère d'un prototype et d'une preuve de concept, et ce qui doit figurer dans la première version.",
      ],
      sections: [
        {
          h2: "Ce qu'est un MVP, en mots simples",
          body: [
            "MVP veut dire produit minimum viable. Minimum, car il n'essaie pas de tout faire. Viable, car il fonctionne assez bien pour que de vraies personnes l'utilisent pour un vrai travail, avec de vraies données.",
            "L'intérêt est d'apprendre tôt de l'usage réel, au lieu de construire un grand système sur des suppositions. Après quelques semaines d'usage, votre équipe sait ce qui manque, et c'est un meilleur guide que n'importe quel plan écrit avant.",
            "Eric Ries, qui a popularisé le terme, le définissait en 2009 comme la version d'un nouveau produit qui permet à une équipe d'apprendre le plus possible sur ses clients avec le moins d'effort (« that version of a new product which allows a team to collect the maximum amount of validated learning about customers with the least effort »). Dans le même article, il prévient que malgré son nom, un MVP ne consiste pas à créer des produits minimaux. Pour un système interne, ces apprentissages viennent de votre propre équipe, qui s'en sert pour du vrai travail.",
          ],
        },
        {
          h2: "MVP, prototype et preuve de concept",
          body: [
            "Un prototype montre comment le système pourrait se présenter et se comporter. On peut cliquer dedans, mais les données sont inventées et rien ne sert à un vrai travail.",
            "Une preuve de concept répond à une question technique, par exemple si le système peut se connecter à un outil que vous utilisez. Elle n'est pas faite pour être utilisée par votre équipe.",
            "Un MVP est utilisé. Il gère un processus du premier au dernier pas, avec vos données et vos équipes.",
          ],
        },
        {
          h2: "Ce qui doit figurer dans la première version",
          body: [
            "Un processus de bout en bout, par exemple une commande du premier message à la facture. Vos vraies données, déplacées et vérifiées. Les personnes qui font ce travail chaque jour. Et les connexions aux outils dont ce processus a besoin, comme la comptabilité ou les paiements.",
          ],
        },
        {
          h2: "Ce qui n'y a pas sa place",
          body: [
            "Un deuxième processus, des rapports que personne n'a demandés, un écran de réglages pour chaque option, et des cas particuliers qui arrivent une fois par an. Ils peuvent être traités à la main tant que la première version n'a pas fait ses preuves.",
            "C'est difficile pour un dirigeant, car tout paraît important. Une règle utile : si l'équipe peut le faire à la main pendant un mois sans dommage, cela peut attendre.",
          ],
        },
        {
          h2: "Comment savoir que le MVP a fonctionné",
          body: [
            "Une vraie semaine de travail s'est déroulée dedans. Les gens ont arrêté de tenir l'ancien tableur. Les chiffres correspondent à ce que donnait l'ancienne méthode. Vous passez alors au processus suivant.",
          ],
        },
        {
          h2: "Comment cela se passe chez PRIONATION",
          body: [
            "Le prototype est la démo fonctionnelle obtenue après deux semaines de Blueprint Sprint, pour 300 €. Le MVP Launch dure un mois à un prix fixe que vous obtenez après cette démo. Les 300 € sont déduits du MVP si vous continuez, et si vous vous arrêtez vous gardez le plan, la feuille de route et la démo.",
            "Après le lancement, l'étape Development Partner couvre le support et les nouvelles fonctions, mois par mois, pendant trois à six mois. Votre code, vos comptes et tous les accès vous sont remis. La place de la première version parmi les étapes de la création d'un logiciel sur mesure est décrite dans notre guide des étapes.",
          ],
        },
      ],
      faq: [
        {
          q: "Que veut dire MVP en informatique ?",
          a: "Produit minimum viable : la première version d'un système que de vraies personnes utilisent pour un vrai travail. Elle fait bien un processus de bout en bout et laisse le reste pour plus tard.",
        },
        {
          q: "Quelle est la différence entre un MVP et un prototype ?",
          a: "Un prototype montre comment le système pourrait se présenter et se comporter, avec des données inventées. Un MVP est utilisé pour un vrai travail avec de vraies données.",
        },
        {
          q: "Que doit contenir la première version de notre système ?",
          a: "Un processus de bout en bout, vos vraies données, les personnes qui font ce travail et les connexions aux outils dont il a besoin. Tout le reste peut attendre.",
        },
        {
          q: "Combien de temps prend un MVP ?",
          a: "Chez PRIONATION, le MVP Launch dure un mois, à un prix fixe donné après la démo fonctionnelle du Blueprint Sprint.",
        },
      ],
    },


    "erp-or-custom-software-for-small-business": {
      navLabel: "ERP pour PME",
      seoTitle: "ERP pour PME : faut-il un ERP, et comment le choisir ? · PRIONATION",
      metaDescription:
        "Quand une PME a besoin d'un ERP, quand il ne conviendra pas, comment le choisir sur vos propres processus, et les questions à poser avant d'acheter.",
      badge: "Guide · ERP",
      tldr: "Un ERP est un système tout fait qui gère ensemble plusieurs tâches de gestion, comme la comptabilité, le stock, les achats et les commandes. Il convient quand votre façon de travailler est proche de la façon standard pour laquelle il a été conçu. Il convient mal quand votre équipe le contourne avec des tableurs. Dans ce cas, un système construit pour votre propre processus, relié à l'outil de comptabilité que vous utilisez déjà, peut être un meilleur choix que de plier votre entreprise à un gros ERP. Selon Eurostat, 41 % des petites entreprises de l'UE utilisaient un ERP en 2025, contre 89 % des grandes.",
      h1: "ERP pour PME : faut-il un ERP, et comment choisir le bon ?",
      intro: [
        "Beaucoup de dirigeants qui dépassent leurs tableurs s'entendent dire qu'il leur faut un ERP. Parfois c'est vrai. Parfois il leur faut quelque chose de plus petit, construit autour de leur façon de travailler. Ce guide vous aide à distinguer.",
        "Nous construisons des systèmes sur mesure, et nous disons clairement quand un ERP standard est la meilleure réponse.",
        "Pour situer : selon la définition de la Commission européenne, une petite entreprise compte moins de 50 salariés et une entreprise moyenne moins de 250. Ce guide est écrit pour cette tranche.",
      ],
      sections: [
        {
          h2: "Ce qu'est un ERP",
          body: [
            "ERP veut dire progiciel de gestion intégré. En pratique, c'est un système tout fait qui réunit plusieurs tâches de gestion : comptabilité, stock, achats, commandes, parfois le personnel et la paie. L'idée est que tout le monde travaille avec les mêmes données.",
            "Il est conçu pour la façon dont la plupart des entreprises d'un secteur travaillent. C'est sa force et sa limite.",
          ],
        },
        {
          h2: "Les signes qu'il vous en faut un",
          body: [
            "Plusieurs services saisissent les mêmes données deux fois. La clôture du mois prend des jours parce que des chiffres de plusieurs endroits doivent être rapprochés à la main. Vous avez plusieurs sites qui doivent suivre le même processus standard. Ou votre processus est proche de ce que l'ERP fait déjà, donc vous changeriez peu de choses.",
            "Dans ces cas, un ERP tout fait est souvent la bonne réponse. Achetez-le plutôt que de le construire.",
          ],
        },
        {
          h2: "Les signes qu'il ne conviendra pas",
          body: [
            "Votre équipe garde un tableur à côté de l'ERP parce qu'il ne fait pas ce dont elle a besoin. Chaque changement de l'ERP demande un consultant. Votre façon de travailler est ce qui distingue votre entreprise, et l'ERP veut qu'elle soit faite à la façon standard.",
            "Quand cela arrive, vous payez l'ERP et les tableurs.",
          ],
        },
        {
          "h2": "ERP pour TPE, ERP pour PME : ce qui change avec la taille",
          "body": [
            "En dessous d'une dizaine de personnes, un outil de comptabilité et de facturation, complété par deux ou trois applications, couvre presque toujours le besoin. Un ERP y ajoute surtout de l'abonnement et du paramétrage.",
            "La question se pose vraiment entre 20 et 200 personnes : plusieurs services saisissent les mêmes données, le stock ou les achats passent par plusieurs mains, et la clôture du mois devient longue. C'est la tranche où il faut comparer un ERP du marché, un système construit pour votre propre processus, ou un mélange des deux."
          ]
        },
        {
          h2: "Une troisième voie : votre propre système à côté des outils que vous gardez",
          body: [
            "Un système sur mesure n'a pas à tout remplacer. Une bonne première version gère les tâches propres à votre entreprise, comme les commandes, les interventions, le stock ou le planning, et se connecte à l'outil de comptabilité ou au service de paiement que vous utilisez déjà.",
            "Il coûte plus cher au départ et moins à faire tourner, et vous possédez le code, les comptes et les accès. C'est souvent ce que recouvre l'expression « ERP sur mesure » : nous détaillons ses trois sens, et quand chacun se justifie, dans un guide à part. Notre guide du logiciel de gestion sur mesure reprend ce choix tâche par tâche : quoi construire, quoi acheter.",
            "Ajoutez une question cette année : comment l'éditeur gère-t-il la facturation électronique en 2027, et à quel prix ?",
          ],
        },
        
        {
          h2: "Comment choisir un ERP pour une PME",
          body: [
            "Partez de vos processus, pas de la liste de fonctions du fournisseur. Décrivez en une page comment une commande, une intervention ou un achat circule chez vous, puis demandez à chaque éditeur de vous le montrer sur vos propres cas, pas sur sa démo standard.",
            "Regardez ensuite le coût total plutôt que la licence : abonnement par utilisateur ou par module, paramétrage, formation, intégrations, et ce que coûte chaque évolution ensuite. Pour comprendre ce qui fait varier le prix d'un système sur mesure, notre guide sur le coût d'un logiciel sur mesure détaille les trois postes. Pour beaucoup de PME, la facturation électronique est l'occasion de se poser la question : selon le baromètre France Num 2026 de la Direction générale des Entreprises, la réforme arrive en tête de leurs priorités numériques (39 %), devant l'achat de logiciels (26 %).",
          ],
        },
        {
          h2: "Les questions à poser avant d'acheter un ERP",
          body: [
            "Qui le personnalise, et combien coûte un changement ? Peut-on exporter toutes nos données si nous partons ? Au nom de qui sont les comptes ? Combien de temps avant que l'équipe l'utilise vraiment ? Et lesquels de nos tableurs resteraient nécessaires après le lancement ?",
            "Si la réponse à la dernière question est « presque tous », l'ERP n'est probablement pas le bon choix.",
          ],
        },
      ],
      faq: [
        {
          q: "Une petite entreprise a-t-elle besoin d'un ERP ?",
          a: "Pas toujours. Une entreprise dont le processus est proche du standard s'en sort souvent bien avec un ERP ou un outil de comptabilité tout fait. Une entreprise dont la façon de travailler est son atout, et dont l'équipe contourne les outils avec des tableurs, sera peut-être mieux servie par un système construit pour elle.",
        },
        {
          q: "Un système sur mesure coûte-t-il moins cher qu'un ERP ?",
          a: "Il coûte en général plus cher au départ et moins à faire tourner, car vous ne payez pas par utilisateur ou par module des fonctions dont vous ne vous servez pas. Si un ERP standard convient à votre façon de travailler, l'acheter est le choix raisonnable.",
        },
        {
          q: "Un système sur mesure peut-il fonctionner avec notre outil de comptabilité ?",
          a: "Oui. Une bonne première version garde les outils qui fonctionnent, comme la comptabilité ou les paiements, et s'y connecte.",
        },
        {
          q: "Comment commencer ?",
          a: "Avec un Blueprint Sprint : deux semaines et 300 € pour un plan, une feuille de route et une démo fonctionnelle. Il montre à quoi ressemblerait votre propre système à côté des outils que vous gardez, avant de vous engager.",
        },
        {
          "q": "Quel ERP choisir pour une PME ?",
          "a": "Celui qui gère vos propres cas sans contournement, pas celui qui a la plus longue liste de fonctions. Décrivez en une page comment une commande ou un achat circule chez vous, demandez à deux ou trois éditeurs (Sage, Cegid, Odoo, EBP ou d'autres) de vous le montrer sur ce cas, et comparez le coût sur trois ans, paramétrage et évolutions compris."
        },
        {
          "q": "Un ERP est-il utile pour une TPE ?",
          "a": "Rarement. En dessous d'une dizaine de personnes, un logiciel de comptabilité et de facturation suffit presque toujours. L'ERP devient une vraie question quand plusieurs services partagent les mêmes données, en général à partir de 20 personnes."
        },
      ],
    },


    "custom-software-development-steps": {
      "navLabel": "Les étapes du sur mesure",
      "seoTitle": "Création de logiciel sur mesure : les 6 étapes, délais et coût · PRIONATION",
      "metaDescription": "Les 6 étapes de la création d'un logiciel sur mesure côté dirigeant : quoi faire, quoi recevoir, les délais, le coût et quoi vérifier avant de payer la suite.",
      "badge": "Guide · Étapes",
      "tldr": "La création d'un logiciel sur mesure se fait en six étapes : décrire le processus, cartographier les données et les outils, voir une démo fonctionnelle, construire la première version, reprendre les données et former l'équipe, puis faire tourner et améliorer le système. La plupart des guides décrivent ces étapes pour le développeur. Celui-ci les décrit pour le dirigeant : ce que vous faites, ce que vous recevez et ce qu'il faut vérifier avant de payer l'étape suivante. L'étape qui vous protège le plus est la démo, parce qu'elle vient avant le gros engagement.",
      "h1": "Création de logiciel sur mesure : les six étapes, les délais et le coût, vus par le dirigeant",
      "intro": [
        "La plupart des guides sur la création d'un logiciel s'adressent à celui qui va écrire le code. Ils vous disent de choisir un langage et une architecture. Si vous dirigez une entreprise de 20 à 200 personnes, ce ne sont pas vos décisions.",
        "Vos décisions sont autres : ce que le système doit faire, à qui le confier, quand payer et quand arrêter. Ce guide suit un projet étape par étape de ce point de vue."
      ],
      "sections": [
        {
          "h2": "Les six étapes en un coup d'œil",
          "body": [
            "Chaque étape se termine par quelque chose que vous pouvez tenir et vérifier. Si une étape ne produit rien à regarder, demandez pourquoi. Si vous hésitez encore à faire développer, commencez par savoir quand un logiciel sur mesure pour une PME vaut le coup."
          ],
          "table": {
            "head": [
              "Étape",
              "Ce que vous faites",
              "Ce que vous recevez",
              "Ce qu'il faut vérifier"
            ],
            "rows": [
              [
                "1. Décrire le processus",
                "Écrire une page : qui, quelles données, quels outils, quelles règles",
                "Une compréhension commune",
                "Un nouvel employé pourrait-il suivre la page ?"
              ],
              [
                "2. Cartographier données et outils",
                "Donner accès à vos fichiers et outils",
                "Un plan et une feuille de route",
                "Vos exceptions sont-elles écrites ?"
              ],
              [
                "3. Démo fonctionnelle",
                "L'essayer sur vos propres cas",
                "Une démo que l'on peut tester",
                "Traite-t-elle une vraie commande du début à la fin ?"
              ],
              [
                "4. Première version",
                "Répondre aux questions, tester chaque semaine",
                "Un système que l'équipe peut utiliser",
                "Un processus est-il complet, plutôt que cinq à moitié faits ?"
              ],
              [
                "5. Reprise des données et formation",
                "Nettoyer les anciennes données, libérer du temps",
                "Vos données dans le nouveau système",
                "Les totaux concordent-ils avec l'ancien fichier ?"
              ],
              [
                "6. Faire tourner et améliorer",
                "Signaler ce qui ralentit l'équipe",
                "Des corrections et des évolutions",
                "Les comptes sont-ils à votre nom ?"
              ]
            ]
          }
        },
        {
          "h2": "Étapes 1 et 2 : décrire le processus avant d'écrire du code",
          "body": [
            "Un projet échoue plus souvent à cause d'une demande floue que d'un mauvais code. Écrivez une page sur le processus que le système doit porter : qui s'en sert, quelles données, quels outils, quelles règles. Notre guide sur le cahier des charges logiciel donne un modèle.",
            "Il faut ensuite que quelqu'un regarde vos vrais fichiers et outils. C'est là qu'apparaissent les exceptions : le client qui paie autrement, le produit compté dans deux unités. Un plan qui les liste vaut mieux qu'une longue liste de fonctions."
          ]
        },
        {
          "h2": "Étape 3 : demandez une démo fonctionnelle avant un prix fixe",
          "body": [
            "Une démo est le moyen le moins cher de savoir si le prestataire vous a compris. Elle doit tourner sur vos propres cas, pas sur des données d'exemple, et vous devez pouvoir suivre un processus du début à la fin.",
            "C'est aussi ce qui rend un prix fixe honnête. Un prix donné avant que quiconque ait vu vos données contient une grosse marge pour l'inconnu, ou il change ensuite."
          ]
        },
        {
          "h2": "Étapes 4 et 5 : construire un processus, puis reprendre les données",
          "body": [
            "Une bonne première version traite un processus en entier et garde les outils qui fonctionnent déjà, comme votre comptabilité. Vous devez voir l'avancement chaque semaine et le tester vous-même.",
            "La reprise des données est un vrai travail. Nettoyez-les d'abord : un seul format de date, une seule orthographe par client. Copiez-les, vérifiez les totaux par rapport à l'ancien fichier, et gardez celui-ci en lecture seule jusqu'à ce que les chiffres concordent. Prévoyez du temps pour que l'équipe apprenne les nouveaux écrans.",
            "Avant la mise en service vient la recette : vous testez le système vous-même sur de vrais cas. C'est votre rôle, pas celui du prestataire. Écrivez ce qui doit fonctionner, par exemple une vraie commande du premier message à la facture, et ne validez que lorsque c'est le cas."
          ]
        },
        {
          "h2": "Étape 6 : le faire tourner, et s'assurer qu'il est à vous",
          "body": [
            "Après le lancement, vous payez l'hébergement, les services que le système utilise et le temps de la personne qui l'améliore. Demandez au nom de qui sont ces comptes. S'ils sont au vôtre, vous voyez chaque facture et vous pouvez changer de prestataire.",
            "Le support doit rester un choix. Certains dirigeants gardent un prestataire au mois, d'autres confient le système à leur propre équipe."
          ]
        },
        {
          "h2": "Combien coûte la création d'un logiciel sur mesure ?",
          "body": [
            "À chaque étape, le coût dépend des trois mêmes choses : le nombre de processus que le système gère, le nombre d'outils à connecter et l'état de vos données. C'est pourquoi un prix juste arrive après l'étape 3, une fois que quelqu'un a vu vos fichiers et essayé vos outils. Notre guide sur le prix d'un logiciel sur mesure détaille chaque facteur et la façon de comparer les devis.",
            "Répartissez le coût sur les étapes plutôt que de tout payer d'avance : d'abord le plan et la démo, puis la première version au forfait, puis le suivi au mois. Payer au forfait ou en régie ne fait pas porter les mêmes risques, et vous pouvez vous arrêter entre deux étapes en gardant ce qui a été fait.",
            "Pour un ordre de grandeur, l'agence Kolonell situe un MVP entre 30 000 et 60 000 € HT, réalisé en 8 à 16 semaines, et un outil métier interne entre 50 000 et 110 000 € HT, en 3 à 5 mois. Clutch, un annuaire qui recueille les avis de clients vérifiés, indique que la plupart des projets de logiciel sur mesure qu'il recense coûtent entre 10 000 et 49 999 dollars. Ce sont les chiffres d'autres acteurs, et notre guide sur les prix les compare."
          ]
        },
        {
          "h2": "Peut-on créer un logiciel sans développeur ?",
          "body": [
            "Parfois. Si le besoin est une liste partagée, un formulaire ou une validation simple, un outil no-code comme Airtable, Glide ou Softr peut être en service en quelques jours, et c'est la bonne réponse. Notre comparatif sur mesure, no-code ou standard montre où chacun s'arrête.",
            "Le no-code ne suffit plus quand les règles se multiplient, quand plusieurs rôles ont besoin d'écrans différents, ou quand la facture par utilisateur grossit avec l'équipe. Les étapes ci-dessus s'appliquent alors, et la version no-code devient un premier brouillon utile du plan."
          ]
        },
        {
          "h2": "Ces étapes chez PRIONATION",
          "body": [
            "Les étapes 1 à 3 sont le Blueprint Sprint : deux semaines et 300 € pour un plan, une feuille de route et une démo fonctionnelle. Les 300 € sont déduits de la suite, et vous pouvez vous arrêter après le sprint en gardant ce qui a été fait.",
            "Les étapes 4 et 5 sont le MVP Launch : un mois, à un prix fixe que vous recevez après la démo. L'étape 6 est l'étape Development Partner, au mois. Votre code, vos comptes et tous les accès vous sont remis."
          ]
        }
      ],
      "faq": [
        {
          "q": "Quelles sont les étapes de la création d'un logiciel sur mesure ?",
          "a": "Décrire le processus sur une page, cartographier vos données et vos outils, voir une démo fonctionnelle, construire une première version qui traite un processus en entier, reprendre les données et former l'équipe, puis faire tourner et améliorer le système. Chaque étape doit se terminer par quelque chose de vérifiable."
        },
        {
          "q": "Combien de temps faut-il pour créer un logiciel sur mesure ?",
          "a": "Cela dépend du nombre de processus que le système porte et du nombre d'outils à connecter. Chez PRIONATION, le plan et la démo prennent deux semaines, et une première version qui traite un processus prend un mois."
        },
        {
          "q": "Que préparer avant de contacter un créateur de logiciel sur mesure ?",
          "a": "Une page qui dit qui utilisera le système, quelles données il contient, avec quels outils il doit fonctionner et quelles règles il doit appliquer. Envoyez la même page à chaque prestataire pour pouvoir comparer leurs réponses."
        },
        {
          "q": "À qui appartient le logiciel à la fin ?",
          "a": "Il doit vous appartenir : le code, les comptes et tous les accès. Demandez-le par écrit avant le début du projet."
        },
        {
          "q": "Peut-on créer un logiciel sur mesure sans savoir coder ?",
          "a": "Pour un besoin simple, oui : des outils no-code comme Airtable, Glide ou Softr gèrent des listes partagées, des formulaires et des validations. Quand les règles, les rôles ou les données dépassent ces outils, un développeur construit le système, et votre version no-code sert de point de départ au plan."
        },
        {
          "q": "Faut-il un cahier des charges pour créer un logiciel sur mesure ?",
          "a": "Il faut une page, pas un long document : qui utilise le système, quelles données il contient, avec quels outils il fonctionne et quelles règles il applique. Le reste se précise avec vous pendant les deux premières étapes. Chez PRIONATION, c'est la première semaine du Blueprint Sprint."
        },
        {
          "q": "Combien coûte la création d'un logiciel sur mesure ?",
          "a": "Cela dépend du nombre de processus, du nombre d'outils à connecter et de l'état de vos données, donc un prix juste arrive après une démo fonctionnelle. Chez PRIONATION, le plan et la démo coûtent 300 € sur deux semaines, et la première version a un prix fixe donné après la démo. Pour un ordre de grandeur, Kolonell situe un MVP entre 30 000 et 60 000 € HT, et Clutch indique que la plupart des projets qu'il recense coûtent entre 10 000 et 49 999 dollars."
        }
      ]
    },

    "custom-erp-for-small-business": {
      "navLabel": "ERP sur mesure",
      "seoTitle": "ERP sur mesure pour PME : quand le construire vaut le coup · PRIONATION",
      "metaDescription": "Paramétrer, compléter ou construire : les 3 sens d'un ERP sur mesure, quand chacun se justifie dans une PME, et pourquoi refaire la comptabilité est rarement utile.",
      "badge": "Guide · ERP sur mesure",
      "tldr": "Un ERP sur mesure peut désigner trois choses : un ERP standard paramétré pour vous, un ERP standard complété par des modules sur mesure, ou un système construit de zéro. Pour une entreprise de 20 à 200 personnes, tout construire de zéro est rarement raisonnable, car la comptabilité, la paie et la conformité existent déjà et sont bien faites. Ce qui se justifie souvent, c'est de construire seulement la partie propre à votre façon de travailler, et de la relier à l'outil de comptabilité que vous gardez.",
      "h1": "ERP sur mesure pour PME : quand acheter, quand compléter et quand construire",
      "intro": [
        "Ceux qui cherchent un ERP sur mesure ont en général un outil standard qui ne colle pas, et des tableurs qui comblent les trous. La question n'est pas de savoir si le sur mesure est meilleur en général. Elle est de savoir quelle partie de votre entreprise le mérite.",
        "Nous construisons des systèmes sur mesure, et nous disons clairement que la plupart des PME doivent acheter leur comptabilité et leur paie."
      ],
      "sections": [
        {
          "h2": "Les trois sens de « ERP sur mesure »",
          "body": [
            "Les trois voies diffèrent par le coût, par le risque et par celui qui maintient le résultat.",
            "Pour situer : selon l'enquête 2025 d'Eurostat, 41 % des petites entreprises de l'UE (10 à 49 personnes) utilisent un ERP, contre 89 % des grandes (250 personnes et plus). Entre ces deux tailles, le choix reste vraiment ouvert."
          ],
          "table": {
            "head": [
              "Voie",
              "Ce que c'est",
              "Convient quand",
              "Risque principal"
            ],
            "rows": [
              [
                "Paramétrer un ERP standard",
                "Un ERP du marché réglé pour votre entreprise (par exemple Odoo, Sage ou Cegid)",
                "Votre façon de travailler est proche du standard",
                "L'équipe garde des tableurs à côté"
              ],
              [
                "ERP standard + votre propre système",
                "Vous gardez la comptabilité et construisez ce qui vous est propre",
                "Un ou deux processus font votre différence",
                "Le lien entre les deux doit être entretenu"
              ],
              [
                "Tout construire",
                "Tous les modules écrits pour vous",
                "Presque jamais à cette taille",
                "Vous payez pour refaire la comptabilité et la garder conforme"
              ]
            ]
          }
        },
        {
          "h2": "Pourquoi il faut rarement reconstruire la comptabilité",
          "body": [
            "La comptabilité, les règles de facturation et la paie changent avec la loi. Un éditeur répartit le coût de ces évolutions entre des milliers de clients. Si vous construisez cette partie vous-même, vous le portez seul, chaque année.",
            "Les éditeurs d'ERP standard le disent eux-mêmes, et sur ce point ils ont raison. Achetez ce qui est identique pour tout le monde."
          ]
        },
        {
          "h2": "La partie qui mérite d'être construite",
          "body": [
            "C'est le processus qui fait votre différence : la façon dont une commande passe du premier message à la livraison, dont les interventions sont planifiées, dont le stock est compté entre plusieurs sites. C'est là que les outils standard renvoient l'équipe vers les tableurs.",
            "Un système construit pour ce processus, relié à l'outil de comptabilité que vous gardez, vous donne vos propres écrans et règles sans refaire ce qui fonctionne déjà. Le même partage vaut pour tout logiciel de gestion sur mesure, tâche par tâche."
          ]
        },
        {
          "h2": "Les questions qui tranchent",
          "body": [
            "Lesquels de nos tableurs resteraient nécessaires après l'installation d'un ERP standard ? Qui modifie le système quand notre façon de travailler change, et combien coûte une modification ? Peut-on exporter toutes nos données si nous partons ? Au nom de qui sont les comptes ?",
            "Si la plupart des tableurs restent, un ERP standard seul ne réglera pas le problème.",
            "La grille ci-dessous transforme ces questions en première réponse."
          ],
          "table": {
            "head": [
              "Votre situation",
              "Ce qui convient en général"
            ],
            "rows": [
              [
                "La plupart de vos processus ressemblent à ceux de votre secteur",
                "Paramétrer un ERP du marché et former l'équipe"
              ],
              [
                "Un ou deux processus font votre différence et vivent dans des tableurs",
                "Garder l'ERP ou la comptabilité, construire ces processus et les relier"
              ],
              [
                "Votre ERP fonctionne, mais l'équipe ressaisit les mêmes données ailleurs",
                "Construire une connexion ou un module autour de l'ERP"
              ],
              [
                "Vos processus changent encore chaque mois",
                "Attendre : stabiliser d'abord le processus dans un tableur partagé"
              ],
              [
                "Vous voulez refaire la comptabilité et la paie",
                "Ne pas le faire : les acheter, et construire autour"
              ]
            ]
          }
        },
        {
          "h2": "Notre approche chez PRIONATION",
          "body": [
            "Nous commençons par un Blueprint Sprint : deux semaines et 300 € pour un plan, une feuille de route et une démo fonctionnelle de votre propre système à côté des outils que vous gardez. Si la réponse honnête est qu'un ERP standard convient, le plan le dit.",
            "Epidom est un exemple de la voie du milieu. Des cafés, des boulangeries et des restaurants l'utilisent pour la caisse, le stock et le personnel, les processus propres à leur métier."
          ]
        }
      ],
      "faq": [
        {
          "q": "Qu'est-ce qu'un ERP sur mesure ?",
          "a": "L'expression couvre un ERP standard paramétré pour votre entreprise, un ERP standard complété par des modules sur mesure, ou un système construit de zéro. Pour une PME, la version utile est en général celle du milieu : garder une comptabilité standard et ne construire que ce qui vous est propre."
        },
        {
          "q": "Un ERP sur mesure vaut-il la peine pour une PME ?",
          "a": "Construire un ERP complet, rarement. Construire le ou les deux processus qui font votre différence, reliés à une comptabilité standard, souvent, quand votre équipe contourne l'outil standard avec des tableurs."
        },
        {
          "q": "Un développement sur mesure peut-il compléter notre ERP actuel ?",
          "a": "Oui. Une bonne première version garde les outils qui fonctionnent et échange des données avec eux."
        },
        {
          "q": "Comment commencer ?",
          "a": "Écrivez une page sur le processus que vos outils actuels traitent mal. Un Blueprint Sprint la transforme ensuite en plan, feuille de route et démo fonctionnelle en deux semaines, pour 300 €."
        },
        {
          "q": "Combien coûte un ERP sur mesure ?",
          "a": "Cela dépend de la voie. Paramétrer un ERP du marché, ce sont surtout des licences et du temps de paramétrage ; construire vos propres processus autour dépend du nombre de processus, d'outils et de sources de données concernés. Chez PRIONATION, le prix de la partie qui mérite d'être construite est donné après un Blueprint Sprint de deux semaines à 300 €, qui se termine par une démo fonctionnelle."
        },
        {
          "q": "ERP sur mesure ou Odoo ?",
          "a": "Si vos processus entrent dans les modules d'Odoo une fois paramétrés, prenez Odoo : il couvre les ventes, le stock et la comptabilité, et il est fait pour être paramétré pour chaque entreprise. Si votre équipe garde des tableurs à côté pour un ou deux processus, construisez ces processus et reliez-les à Odoo plutôt que de le remplacer."
        }
      ]
    },

    "replace-excel-with-web-app": {
      "navLabel": "Remplacer Excel : 6 options",
      "seoTitle": "Remplacer Excel en 2027 : 6 options, d'Airtable au sur mesure · PRIONATION",
      "metaDescription": "Six façons de remplacer un tableur en 2027, du fichier partagé et d'Airtable au sur mesure : à quoi chacune sert, ses limites, comment choisir en dix minutes.",
      "badge": "Guide · Remplacer Excel",
      "tldr": "Il y a six façons de remplacer un fichier Excel en 2027 : le partager en ligne, le publier avec un convertisseur, le passer dans une base no-code, y ajouter un constructeur d'applications, acheter un logiciel standard pour le métier, ou construire votre propre système. Les options légères sont le bon choix plus souvent que les développeurs ne l'admettent. Construisez votre propre système quand plusieurs personnes, des règles strictes et d'autres outils dépendent du fichier.",
      "h1": "Remplacer Excel dans votre entreprise : six options comparées, du tableur partagé au logiciel sur mesure",
      "intro": [
        "Si vous cherchez un convertisseur de tableur en application, vous trouverez des produits qui promettent une application en quelques minutes. Certains tiennent exactement cette promesse, et pour beaucoup de fichiers cela suffit.",
        "Ce guide compare les six voies sans en vendre une. Nous construisons des systèmes sur mesure, et nous disons aux dirigeants quand ils n'en ont pas besoin."
      ],
      "sections": [
        {
          "h2": "Les six options en un coup d'œil",
          "body": [
            "Partez de ce que fait votre fichier aujourd'hui, pas de l'outil. Voici les six façons dont les dirigeants remplacent un tableur en 2027, de la plus légère à la plus complète."
          ],
          "table": {
            "head": [
              "Option",
              "Exemples",
              "Convient pour",
              "Où elle s'arrête"
            ],
            "rows": [
              [
                "Partager le tableur en ligne",
                "Google Sheets, Excel pour le web",
                "Quelques personnes qui consultent ou remplissent des listes simples",
                "Aucune règle entre les fichiers ; Google Sheets s'arrête à 20 millions de cellules"
              ],
              [
                "Convertisseur de tableur en application",
                "SpreadsheetWEB, Sheetcast",
                "Un calculateur, un formulaire de devis, un rapport",
                "Le fichier reste la base de données"
              ],
              [
                "Base de données no-code",
                "Airtable, NocoDB, Baserow",
                "Les listes d'une équipe et des processus simples",
                "Les règles vivent dans des formules ; Airtable limite une base à 50 000 enregistrements en Team"
              ],
              [
                "Constructeur d'applications no-code",
                "Glide, Softr, AppSheet",
                "Des formulaires et des écrans mobiles sur vos données",
                "Limité par les données et les règles en dessous"
              ],
              [
                "Logiciel standard",
                "Un CRM, un ERP, une application de réservation ou de stock",
                "Les métiers qui fonctionnent pareil partout",
                "Votre équipe exporte vers Excel pour finir le travail"
              ],
              [
                "Votre propre système",
                "Un logiciel sur mesure construit autour de votre processus",
                "Plusieurs rôles, des règles strictes, des liens avec d'autres outils",
                "Plus cher au départ ; le code vous appartient"
              ]
            ]
          }
        },
        {
          "h2": "Quand un tableur partagé ou un convertisseur suffit",
          "body": [
            "Si les gens doivent seulement consulter les données ou remplir une liste simple, gardez le tableur et partagez-le en ligne. C'est gratuit ou presque, et tout le monde sait déjà s'en servir.",
            "Des convertisseurs comme SpreadsheetWEB ou Sheetcast publient un fichier Excel comme application web en gardant ses formules. Cela convient à un calculateur de prix, à un formulaire de devis ou à un rapport que l'on doit seulement remplir ou lire.",
            "Vérifiez trois choses avec votre propre fichier avant de vous engager : si vos macros fonctionnent, comment il se comporte quand deux personnes l'utilisent en même temps, et si vous pouvez récupérer vos données.",
            "Gardez une limite en tête : un convertisseur laisse le tableur comme base de données, donc il garde aussi son point faible. Après quinze ans d'études, Raymond Panko conclut que les erreurs de tableur sont « à la fois fréquentes et lourdes de conséquences » (« both common and non-trivial »). Si les erreurs du fichier vous coûtent déjà de l'argent, des écrans par-dessus ne les feront pas disparaître."
          ]
        },
        {
          "h2": "Quand une base no-code ou un constructeur d'applications convient mieux",
          "body": [
            "Les bases de données no-code comme Airtable, NocoDB ou Baserow remplacent la grille par de vraies tables, des enregistrements liés, des formulaires et des vues. NocoDB et Baserow peuvent aussi tourner sur votre propre serveur. Elles conviennent aux listes d'une équipe : demandes, contacts, un inventaire simple.",
            "Les constructeurs d'applications comme Glide, Softr ou AppSheet posent des formulaires et des écrans mobiles sur un tableur ou une base. C'est un moyen rapide de donner une application à une équipe sur le terrain. Si vous avez un développeur en interne, les outils internes comme Retool ou Appsmith se situent entre ces outils et un système sur mesure.",
            "Ils atteignent une limite quand des règles doivent toujours tenir ou quand chaque rôle a besoin de ses propres écrans. Notre guide pour quitter Airtable décrit ces signes."
          ]
        },
        {
          "h2": "Quand un logiciel standard est la bonne réponse",
          "body": [
            "Si le travail se fait de la même façon dans toutes les entreprises comme la vôtre, achetez le logiciel fait pour lui : comptabilité, paie, un CRM pour une équipe commerciale, une application de réservation ou de stock. Des milliers d'entreprises ont déjà payé pour ces fonctions.",
            "Testez-le sur une vraie semaine de travail avant de signer. Si votre équipe exporte encore vers Excel pour finir le travail, il ne convient pas, et vous finirez par payer les deux."
          ]
        },
        {
          "h2": "Quand construire votre propre système",
          "body": [
            "Construisez quand le fichier est devenu l'endroit où l'entreprise tourne : plusieurs personnes le modifient, les erreurs coûtent de l'argent et ses données sont recopiées à la main dans d'autres outils.",
            "Un système sur mesure coûte plus cher au départ et moins à faire tourner, et il vous appartient. Il n'a pas à tout remplacer. Une bonne première version traite un processus et se relie aux outils que vous gardez."
          ]
        },
        {
          "h2": "Quand ne pas remplacer le tableur",
          "body": [
            "Gardez le tableur quand une ou deux personnes s'en servent, quand c'est une analyse plutôt que le registre du travail quotidien, quand le processus change encore chaque mois, ou quand une erreur coûte peu. Un tableur est l'endroit le moins cher pour découvrir comment un travail doit se faire.",
            "Remplacer un fichier qui fonctionne est une dépense, pas une amélioration. Mettez l'argent là où le fichier provoque déjà des erreurs, des doubles saisies ou de l'attente. Si c'est le fichier lui-même qui est fragile, un meilleur fichier suffit : notre livre de caisse Excel gratuit, par exemple, additionne chaque mois tout seul."
          ]
        },
        {
          "h2": "Choisir en dix minutes",
          "body": [
            "Comptez les personnes qui modifient le fichier, les règles à ne jamais enfreindre et les outils dans lesquels ses données sont recopiées. Avec une ou deux personnes et aucune règle stricte, prenez un convertisseur ou gardez le fichier. Avec une équipe et des règles simples, essayez une base no-code. Avec plusieurs rôles, des règles strictes et d'autres outils, regardez un système sur mesure.",
            "Si le travail est le même dans toutes les entreprises comme la vôtre, comparez d'abord deux ou trois logiciels standard.",
            "Notre guide Excel vers application web propose un test d'une minute qui donne la même réponse en huit questions."
          ]
        }
      ],
      "faq": [
        {
          "q": "Quel est le meilleur convertisseur Excel en application web ?",
          "a": "Cela dépend du fichier. Testez-en deux ou trois avec votre propre classeur et vérifiez vos macros, l'usage simultané et l'export des données. Un convertisseur est un bon choix pour un calculateur ou un formulaire, et un mauvais pour un fichier que plusieurs personnes modifient toute la journée."
        },
        {
          "q": "Peut-on remplacer Excel par une application web sans coder ?",
          "a": "Oui. Les convertisseurs et les bases no-code ne demandent pas de code et conviennent aux fichiers simples et aux listes d'équipe. Le développement devient rentable quand des règles doivent être appliquées et que d'autres outils doivent être reliés."
        },
        {
          "q": "Mes formules Excel fonctionneront-elles encore ?",
          "a": "Dans un convertisseur, en général oui, même si les macros demandent parfois des ajustements. Dans une base no-code ou un système sur mesure, elles sont refaites, ce qui est aussi le moment de vérifier que chacune est encore juste."
        },
        {
          "q": "Combien de temps faut-il pour remplacer un tableur par un logiciel sur mesure ?",
          "a": "Une première version qui traite un seul processus prend des semaines, pas des mois, quand le périmètre est bien cadré. Chez PRIONATION, vous voyez une démo fonctionnelle de votre propre système à la fin du Blueprint Sprint de deux semaines, puis la construction est chiffrée à prix fixe. Prévoyez une courte période où l'ancien fichier et le nouveau système tournent côte à côte, jusqu'à ce que les chiffres concordent."
        },
        {
          "q": "Combien coûte le remplacement d'Excel par un logiciel sur mesure ?",
          "a": "Cela dépend du nombre de rôles, de règles et d'outils à connecter : un prix honnête vient donc après qu'on a vu votre fichier. Les outils no-code se paient par utilisateur et par mois ; un système sur mesure coûte plus cher au départ et moins cher à faire tourner. Chez PRIONATION, la première étape est le Blueprint Sprint à 300 €, qui se termine par un plan, une démo fonctionnelle et un prix fixe pour la construction. Les 300 € sont déduits du projet."
        },
        {
          "q": "Comment commencer s'il nous faut un système sur mesure ?",
          "a": "Écrivez une page sur le processus que le fichier porte. Un Blueprint Sprint transforme cette page en plan, feuille de route et démo fonctionnelle en deux semaines, pour 300 €."
        }
      ]
    },

    "erp-cost-for-small-business": {
      "navLabel": "Prix d'un ERP",
      "seoTitle": "Prix d'un ERP pour PME : tarifs publiés et 6 postes de coût · PRIONATION",
      "metaDescription": "Tarifs publiés de Business Central, EBP et Odoo, et les six postes du vrai coût d'un ERP : abonnement, paramétrage, données, formation, connexions, évolutions.",
      "badge": "Guide · Coût d'un ERP",
      "tldr": "Un ERP coûte plus que son abonnement. Pour une entreprise de 20 à 200 personnes, la facture a six postes : l'abonnement ou la licence, le paramétrage, la reprise des données, la formation, la connexion à vos autres outils, et chaque évolution après le lancement. Ce dernier poste est celui que la plupart des estimations oublient. La façon honnête de comparer deux ERP, ou un ERP et votre propre système, est d'additionner ces postes sur trois ans, sur vos propres processus, avant de signer.",
      "h1": "Combien coûte un ERP pour une PME : tarifs publiés et tous les postes de la facture",
      "intro": [
        "Demandez un prix à un éditeur d'ERP et vous obtiendrez en général l'abonnement par utilisateur. C'est le chiffre le plus facile à donner, et rarement la plus grosse partie de ce que vous paierez.",
        "Ce guide liste les postes que vous payez, le moment où chacun arrive et ce qu'il faut demander. Quand un éditeur publie ses prix, nous montrons ce qu'ils couvrent ; mais ils changent souvent et dépendent de votre périmètre, donc l'objectif est de savoir quelles questions rendent un devis complet."
      ],
      "sections": [
        {
          "h2": "Les six postes de la facture",
          "body": [
            "Chaque poste arrive à un moment différent. Demandez-les un par un, par écrit.",
            "Odoo montre bien que l'abonnement n'est qu'une ligne. Sa page de tarifs affiche un prix par utilisateur et par mois, dans la devise du visiteur, et indique que ses plans comprennent le support, l'hébergement et la maintenance. La mise en œuvre est un coût à part : gestion de projet, analyse des besoins, importation des données, personnalisations et formation. Selon Odoo, les entreprises de moins de 50 employés l'achètent en général directement à Odoo sous forme de Success Packs, et les plus grandes passent par un partenaire."
          ],
          "table": {
            "head": [
              "Poste",
              "Quand vous payez",
              "Ce qu'il faut demander"
            ],
            "rows": [
              [
                "Abonnement ou licence",
                "Chaque mois ou chaque année, souvent par utilisateur ou par module",
                "Que devient le prix si nous ajoutons des personnes ou un module ?"
              ],
              [
                "Paramétrage",
                "Une fois, au départ",
                "Qui le configure, et combien de jours sont compris ?"
              ],
              [
                "Reprise des données",
                "Une fois, au départ",
                "Qui nettoie et importe nos données existantes ?"
              ],
              [
                "Formation",
                "Au départ, puis à chaque recrutement",
                "Combien de temps avant que l'équipe s'en serve sans aide ?"
              ],
              [
                "Connexions aux autres outils",
                "Au départ, puis quand un outil change",
                "Lesquels de nos outils se connectent d'office, et lesquels demandent du travail ?"
              ],
              [
                "Évolutions après le lancement",
                "À chaque changement de votre façon de travailler",
                "Qui fait une modification, et combien coûte-t-elle ?"
              ]
            ]
          }
        },
        {
          "h2": "Prix des ERP : ce que publient les éditeurs",
          "body": [
            "Peu d'éditeurs d'ERP affichent un prix complet. Ceux qui le font donnent un abonnement par utilisateur et par mois, et la mise en place est chiffrée à part. Les tarifs ci-dessous ont été relevés sur la page de chaque éditeur le 26 décembre 2026. Ils changent : vérifiez la page avant de vous y fier.",
            "Trois modèles reviennent : par utilisateur et par mois (le plus courant), par module ajouté à une offre de base, ou une licence payée une fois avec une maintenance annuelle. Quel que soit le modèle, demandez ce qu'ajoute un utilisateur ou un module de plus : c'est ainsi que la facture grossit."
          ],
          "table": {
            "head": [
              "Logiciel",
              "Prix publié (HT)",
              "Non compris"
            ],
            "rows": [
              [
                "Microsoft Dynamics 365 Business Central (ERP)",
                "Essentials 69,30 € et Premium 95,30 € par utilisateur et par mois, paiement annuel",
                "La mise en place, en général par un partenaire. Microsoft précise que les prix varient selon le pays et la devise."
              ],
              [
                "EBP Gestion Commerciale (gestion commerciale, pas un ERP complet)",
                "ACTIV à partir de 45,83 € par mois, PRO à partir de 85 €, ELITE sur devis",
                "À demander : paramétrage, reprise des données, formation"
              ],
              [
                "Odoo (ERP)",
                "Un prix par utilisateur et par mois, affiché dans la devise du visiteur",
                "La mise en place : Success Packs d'Odoo sous 50 salariés, un partenaire au-delà"
              ]
            ]
          }
        },
        {
          "h2": "Le coût que la plupart des estimations oublient",
          "body": [
            "Les évolutions après le lancement sont là où les budgets dérapent. Une entreprise change : une nouvelle gamme, un nouveau site, une nouvelle façon de payer les fournisseurs. Dans un ERP, chaque changement passe par le paramétrage, parfois par un consultant, et chacun est facturé.",
            "Demandez à l'éditeur deux ou trois exemples de modifications faites par ses clients l'an dernier et leur coût. La réponse en dit plus que la grille tarifaire."
          ]
        },
        {
          "h2": "Le coût des tableurs qui restent",
          "body": [
            "Si votre équipe garde des tableurs à côté de l'ERP parce qu'il ne fait pas ce dont elle a besoin, vous payez deux fois : l'ERP, et le temps passé à recopier les données de l'un à l'autre. Ce temps n'apparaît sur aucune facture, mais il est bien réel.",
            "Avant de signer, listez les tableurs que votre équipe utilise aujourd'hui et demandez, un par un, lesquels l'ERP remplacera."
          ]
        },
        {
          "h2": "Comparer deux options sur trois ans",
          "body": [
            "Additionnez les six postes sur trois ans pour chaque option, en partant de vos propres processus plutôt que de la démo de l'éditeur. Comptez le temps de votre équipe pour la formation et le nettoyage des données. L'abonnement le moins cher n'est souvent pas l'option la moins chère.",
            "Faites le même calcul pour l'autre voie : garder un outil de comptabilité standard et construire votre propre système pour la partie qui vous est propre. Il coûte plus cher au départ et moins à faire tourner, car vous ne payez ni par utilisateur ni par module. Le calculateur de cette page additionne deux devis sur trois ans et montre lesquels des six postes chacun oublie."
          ]
        },
        {
          "h2": "Obtenir un chiffre fiable",
          "body": [
            "Un prix donné avant que quiconque ait vu vos processus et vos données est une estimation avec une marge pour tout ce qui est inconnu. Demandez une démo sur l'un de vos vrais cas avant de demander un prix ferme, que vous regardiez un ERP ou votre propre système.",
            "Chez PRIONATION, c'est le Blueprint Sprint : deux semaines et 300 € pour un plan, une feuille de route et une démo fonctionnelle. Le prix fixe de la première version vient après la démo, et les 300 € en sont déduits."
          ]
        }
      ],
      "faq": [
        {
          "q": "Combien coûte un ERP pour une PME ?",
          "a": "Cela dépend de l'éditeur, du nombre d'utilisateurs et de modules, du paramétrage, des données à reprendre, de la formation, des connexions et des évolutions après le lancement. Comparez le total sur trois ans sur vos propres processus, pas l'abonnement seul. Des éditeurs comme Odoo publient un prix par utilisateur et par mois, mais la mise en œuvre est facturée à part."
        },
        {
          "q": "Quel est le prix d'un ERP par utilisateur ?",
          "a": "Parmi les éditeurs qui affichent un prix, Microsoft Dynamics 365 Business Central annonce 69,30 € HT (Essentials) et 95,30 € HT (Premium) par utilisateur et par mois en paiement annuel. Odoo affiche son prix par utilisateur dans la devise du visiteur. La mise en place s'ajoute dans les deux cas."
        },
        {
          "q": "Quels sont les coûts cachés d'un ERP ?",
          "a": "Les évolutions après le lancement, les connexions aux outils que l'ERP ne gère pas d'office, et le temps passé par l'équipe sur les tableurs que l'ERP n'a pas remplacés."
        },
        {
          "q": "Un système sur mesure coûte-t-il moins cher qu'un ERP ?",
          "a": "Il coûte en général plus cher au départ et moins à faire tourner, car il n'y a ni frais par utilisateur ni frais par module. Il se justifie pour la partie de votre entreprise qui vous est propre, à côté d'une comptabilité standard."
        },
        {
          "q": "Comment obtenir un prix ferme ?",
          "a": "Demandez d'abord une démo fonctionnelle sur l'un de vos vrais cas. Un Blueprint Sprint vous donne un plan, une feuille de route et une démo en deux semaines pour 300 €, et le prix fixe de la première version suit."
        }
      ]
    },

    "custom-business-management-software": {
      "navLabel": "Logiciel de gestion sur mesure",
      "seoTitle": "Logiciel de gestion sur mesure : quoi construire, quoi acheter · PRIONATION",
      "metaDescription": "Logiciel de gestion sur mesure pour PME : quelles tâches construire, lesquelles acheter en standard, et comment relier les deux à votre comptabilité.",
      "badge": "Guide · Logiciel de gestion",
      "tldr": "Un logiciel de gestion couvre beaucoup de tâches : comptabilité, paie, facturation, commandes, stock, planning et suivi client. Il est rare d'avoir besoin du sur mesure pour toutes. Achetez celles qui fonctionnent de la même façon dans toutes les entreprises, comme la comptabilité et la paie. Envisagez de construire celles où votre façon de travailler fait votre différence, en général les commandes, le planning ou le stock, et reliez-les aux outils que vous gardez.",
      "h1": "Logiciel de gestion sur mesure : quelles tâches construire, lesquelles acheter",
      "intro": [
        "Quand un dirigeant cherche un logiciel de gestion sur mesure, il imagine souvent un seul système qui fait tout. C'est la façon la plus chère d'y arriver, et rarement la meilleure.",
        "Une meilleure question se pose tâche par tâche : quelles parties de la gestion de l'entreprise sont les mêmes que chez tout le monde, et lesquelles sont les vôtres."
      ],
      "sections": [
        {
          "h2": "Construire ou acheter, tâche par tâche",
          "body": [
            "La plupart des entreprises de 20 à 200 personnes finissent avec un mélange : des outils standard pour les tâches communes, et un système à elles pour les tâches qui les distinguent. Pour le planning des tournées en particulier, voyez ce qu'un logiciel de livraison doit gérer.",
            "La facturation fait partie de ce qu'il faut acheter, parce que les règles changent pour tout le monde en même temps : voyez ce que change la facturation électronique en 2027.",
          ],
          "table": {
            "head": [
              "Tâche",
              "En général",
              "Pourquoi"
            ],
            "rows": [
              [
                "Comptabilité et fiscalité",
                "Acheter",
                "Des règles fixées par la loi, les mêmes pour tous"
              ],
              [
                "Paie",
                "Acheter",
                "Les règles changent avec la loi chaque année"
              ],
              [
                "Facturation",
                "Acheter, ou la produire depuis votre propre système",
                "Un format standard, souvent alimenté par vos commandes"
              ],
              [
                "Commandes, de la demande à la livraison",
                "Construire quand c'est propre à vous",
                "C'est là que la plupart des entreprises diffèrent"
              ],
              [
                "Planning des interventions, du personnel ou des tournées",
                "Construire quand les outils standard imposent des contournements",
                "Les contraintes sont propres à votre métier"
              ],
              [
                "Stock multi-sites ou par recette",
                "Construire quand le comptage suit vos propres règles",
                "Les outils standard comptent des unités, pas votre façon de produire"
              ],
              [
                "Suivi client",
                "Acheter un CRM, sauf s'il fait partie de votre service",
                "Un CRM standard couvre la plupart des besoins"
              ]
            ]
          }
        },
        {
          "h2": "Logiciel métier sur mesure, ERP ou SaaS : le comparatif",
          "body": [
            "Les trois se combinent souvent : un logiciel de comptabilité standard, un SaaS pour la paie, et un logiciel métier sur mesure pour la tâche qui fait votre différence."
          ],
          "table": {
            "head": [
              "",
              "Logiciel métier sur mesure",
              "ERP",
              "SaaS spécialisé"
            ],
            "rows": [
              [
                "Ce qu'il couvre",
                "Une ou deux tâches qui vous sont propres, de bout en bout",
                "Toute la gestion, à la façon standard",
                "Une tâche, à la façon standard"
              ],
              [
                "Ce qu'il coûte",
                "Plus cher au départ, sans frais par utilisateur",
                "Abonnement par utilisateur ou par module, plus la mise en place",
                "Abonnement mensuel, peu de mise en place"
              ],
              [
                "Quand il convient mal",
                "Quand la tâche est la même que partout ailleurs",
                "Quand l'équipe le contourne avec des tableurs",
                "Quand plusieurs outils doivent partager les mêmes données"
              ],
              [
                "Ce qui vous appartient",
                "Les données, le code et les comptes",
                "Les données, dans l'outil de l'éditeur",
                "Les données, dans l'outil de l'éditeur"
              ]
            ]
          }
        },
        {
          "h2": "Deux exemples : le planning des ressources et la facturation des projets",
          "body": [
            "Une entreprise de services qui planifie des techniciens, des salles ou des machines finit souvent avec un planning dans un tableur, parce que l'outil standard ne connaît pas ses contraintes : compétences, zones, matériel. Un module de planning sur mesure part de ces règles et alimente la facturation.",
            "Un cabinet de conseil suit ses projets au temps passé ou au forfait, avec des jalons. Un outil de facturation standard sait facturer, mais relie rarement les heures saisies, le budget du projet et l'avancement. Construire ce lien, et laisser la facture à l'outil de comptabilité, est souvent le bon découpage."
          ]
        },
        {
          "h2": "Les signes qu'un outil standard ne convient plus",
          "body": [
            "Votre équipe garde un tableur à côté du logiciel parce qu'il ne gère pas un cas que vous rencontrez chaque semaine. Les données sont saisies deux fois, une fois dans l'outil et une fois ailleurs. Chaque changement de votre façon de travailler demande un consultant ou un contournement.",
            "Un seul signe est un désagrément. Quand les trois apparaissent sur la même tâche, cette tâche est candidate à votre propre système."
          ]
        },
        {
          "h2": "Ce que votre propre système doit faire, et ne pas faire",
          "body": [
            "Il doit gérer la tâche spécifique du début à la fin, avec un écran pour chaque rôle et les règles que votre équipe applique aujourd'hui. Il doit envoyer les données à votre outil de comptabilité plutôt que le remplacer.",
            "Il ne doit pas chercher à copier toutes les fonctions d'une suite standard. Une première version qui couvre une tâche en entier vaut mieux qu'un gros système qui en couvre cinq à moitié."
          ]
        },
        {
          "h2": "Comment les pièces fonctionnent ensemble",
          "body": [
            "Votre propre système et vos outils standard échangent des données : une commande créée dans votre système devient une facture dans votre outil de comptabilité, et un paiement reçu met la commande à jour. Cette connexion fait partie du projet, et elle doit être testée sur de vrais cas avant le lancement.",
            "Les comptes de chaque outil, y compris votre propre système, doivent être à votre nom."
          ]
        },
        {
          "h2": "Un exemple",
          "body": [
            "Epidom, notre propre produit pour les cafés, boulangeries et restaurants, suit ce modèle. Il gère les tâches propres à la restauration : les commandes de tous les canaux dans une seule file, la caisse, le stock déduit par recette, le planning du personnel et les rapports financiers par article et par service. 12 cafés, boulangeries et restaurants en France et en Indonésie l'utilisent chaque jour. Ce qu'un logiciel pour un café ou un restaurant doit gérer, tâche par tâche, est détaillé dans notre guide dédié. Pour une boulangerie, voyez aussi notre guide du logiciel de gestion pour boulangerie."
          ]
        },
        {
          "h2": "Comment commencer",
          "body": [
            "Choisissez la tâche qui vous pèse le plus et écrivez une page à son sujet : qui s'en sert, quelles données, quels outils, quelles règles. Un Blueprint Sprint transforme cette page en plan, feuille de route et démo fonctionnelle en deux semaines, pour 300 €."
          ]
        }
      ],
      "faq": [
        {
          "q": "Qu'est-ce qu'un logiciel de gestion sur mesure ?",
          "a": "Un logiciel construit pour la façon dont votre entreprise mène une tâche précise, comme les commandes, le planning ou le stock, au lieu d'un outil standard conçu pour la façon dont la plupart des entreprises la mènent. Il fonctionne en général à côté d'outils standard de comptabilité et de paie."
        },
        {
          "q": "Qu'est-ce qu'un logiciel métier sur mesure ?",
          "a": "Un logiciel construit pour une tâche propre à votre métier, comme le planning des interventions ou le suivi des commandes, plutôt qu'un outil standard pensé pour toutes les entreprises. Il complète vos outils de comptabilité et de paie au lieu de les remplacer."
        },
        {
          "q": "Une PME doit-elle faire développer son propre logiciel de gestion ?",
          "a": "Seulement pour les tâches où sa façon de travailler fait sa différence, et où les outils standard renvoient l'équipe vers les tableurs. La comptabilité et la paie s'achètent presque toujours."
        },
        {
          "q": "Un logiciel sur mesure peut-il se connecter à notre outil de comptabilité ?",
          "a": "Oui. Une bonne première version envoie les données à l'outil de comptabilité que vous gardez au lieu de le remplacer."
        },
        {
          "q": "Combien de temps faut-il pour une première version ?",
          "a": "Chez PRIONATION, le plan et la démo prennent deux semaines, et une première version qui gère une tâche prend un mois."
        }
      ]
    },

    "custom-delivery-transport-software": {
      "navLabel": "Logiciel de livraison et transport",
      "seoTitle": "Logiciel de livraison sur mesure : tournées, chauffeurs, devis · PRIONATION",
      "metaDescription": "Devis, paiement, chauffeurs, tournées et suivi client dans un seul logiciel : quand une entreprise de livraison ou de transport dépasse les tableurs, et quoi exiger.",
      "badge": "Guide · Livraison",
      "tldr": "Les entreprises de livraison et de transport dépassent vite les tableurs et les outils no-code, car une seule course touche à la fois le devis, le paiement, le chauffeur, le suivi et le client. Un système sur mesure se justifie quand ces étapes doivent partager les mêmes données et le même prix. L'optimisation des tournées est un autre problème, que des outils spécialisés résolvent déjà ; un système sur mesure doit s'y connecter, pas la refaire. Notre travail pour un groupe logistique français, Expedion et Expeditop, sert d'exemple.",
      "h1": "Logiciel de livraison sur mesure : ce qu'il doit gérer, des devis aux tournées",
      "intro": [
        "Une entreprise de livraison peut tourner longtemps avec des tableurs, des messageries et un outil no-code. Cela cesse de fonctionner quand le volume augmente et que la même course est recopiée à plusieurs endroits : le devis, le paiement, la liste du chauffeur, les nouvelles au client.",
        "Ce guide décrit ce qu'un système sur mesure de livraison ou de transport doit gérer, ce qu'il doit laisser aux outils spécialisés, et ce que nous avons appris en en construisant un."
      ],
      "sections": [
        {
          "h2": "Les tâches d'une entreprise de livraison",
          "body": [
            "La plupart des entreprises de livraison et de transport partagent la même chaîne de tâches. La question est de savoir quels maillons vos outils actuels gèrent bien."
          ],
          "table": {
            "head": [
              "Tâche",
              "Ce qui coince sans un seul système",
              "Ce que fait un système sur mesure"
            ],
            "rows": [
              [
                "Devis",
                "Les prix varient selon qui répond",
                "Une seule règle de prix pour tous les canaux"
              ],
              [
                "Paiement",
                "Les courses payées sont vérifiées à la main",
                "Une course est prête pour un chauffeur dès qu'elle est payée"
              ],
              [
                "Attribution des chauffeurs",
                "Les courses attendent dans une messagerie jusqu'à ce que quelqu'un les voie",
                "Les courses sans chauffeur sont signalées ou transmises après un délai fixé"
              ],
              [
                "Suivi",
                "Les clients appellent pour savoir où en est leur livraison",
                "Les mises à jour arrivent au client depuis un seul fil"
              ],
              [
                "Transporteurs externes",
                "Les offres arrivent par téléphone et par e-mail",
                "Les transporteurs envoient leurs offres au même endroit, et une personne les valide"
              ]
            ]
          }
        },
        {
          "h2": "Quand les tableurs et le no-code ne suffisent plus",
          "body": [
            "Les signes sont concrets : deux personnes chiffrent la même course à des prix différents, une course payée attend parce que personne ne l'a vue, un client n'a aucune nouvelle parce que le statut du chauffeur vit dans un autre outil.",
            "Les outils no-code comme Airtable peuvent porter une entreprise de livraison plus loin qu'on ne le croit. Ils atteignent leur limite quand les règles se multiplient et que chaque modification d'une automatisation risque d'en casser une autre."
          ]
        },
        {
          "h2": "Ce qu'il faut laisser aux outils spécialisés",
          "body": [
            "L'optimisation des tournées, la cartographie et le traitement des paiements sont des problèmes résolus, avec de bons outils derrière. Un système sur mesure doit s'y connecter plutôt que les refaire.",
            "Ce qui mérite d'être construit, c'est l'enchaînement propre à votre entreprise : comment une course est chiffrée, qui peut la prendre, quand elle est transmise, et ce que voit le client.",
            "Si le plus difficile est de planifier les chauffeurs et les véhicules, voyez quand un logiciel de planning sur mesure vaut la peine et quels outils standard essayer d'abord.",
          ]
        },
        {
          "h2": "Tournées de livraison : optimiser, ou relier ?",
          "body": [
            "Les logiciels de tournées calculent l'ordre des arrêts, le chargement et les créneaux. C'est un problème bien résolu, et un éditeur spécialisé le fera mieux qu'un développement maison.",
            "Ce qu'il faut construire, c'est ce qui entoure la tournée : quelles courses y entrent (payées, confirmées, avec une adresse vérifiée), qui la prend, et ce qui revient ensuite dans votre système (livré, refusé, reporté). Un système sur mesure envoie les courses du jour à l'outil de tournées et récupère les statuts, au lieu de recopier les deux à la main."
          ]
        },
        {
          "h2": "Bon de livraison et preuve de livraison",
          "body": [
            "Le bon de livraison est la pièce que le client signe et que la facture reprend. Sur papier, il revient au bureau en fin de journée, quand il revient, et la facture attend.",
            "Un logiciel de livraison doit produire le bon depuis la course, le faire signer sur le téléphone du chauffeur, avec une photo si besoin, et le rattacher à la course. Le bon signé arrive alors au bureau en même temps que le statut, et la facture peut partir le jour même.",
            "Un client qui peut ouvrir sa propre commande pose moins de questions. C'est le rôle d'un espace client sur mesure.",
          ]
        },
        {
          "h2": "TMS du marché ou logiciel sur mesure ?",
          "body": [
            "Un TMS (logiciel de gestion du transport) couvre les besoins d'un transporteur classique : ordres de transport, affrètement, tournées, facturation. Si votre activité ressemble à celle pour laquelle il a été conçu, achetez-le.",
            "Le sur mesure se justifie quand votre façon de vendre ou de chiffrer fait votre différence : une place de marché avec des transporteurs externes, des devis calculés selon vos propres règles, ou une activité qui mêle livraison et autre chose, comme les enchères pour Expedion. Gardez alors les briques standard (cartes, tournées, paiement) et construisez l'enchaînement."
          ]
        },
        {
          "h2": "Ce qui fait le prix d'un logiciel de livraison",
          "body": [
            "Quatre choses font varier un devis : le nombre de rôles (client, bureau, chauffeur, transporteur externe), les règles de prix, les outils à relier (paiement, tournées, comptabilité) et la reprise des données existantes. Une application chauffeur sur téléphone ajoute un poste à elle seule.",
            "Pour comparer des devis sans vous fier au premier chiffre, notre guide sur le prix d'un logiciel sur mesure détaille ce que vous payez. Demandez une démo sur l'une de vos vraies courses avant un prix ferme."
          ]
        },
        {
          "h2": "Ce que nous avons appris avec Expedion et Expeditop",
          "body": [
            "Un groupe logistique français exploite deux marques. Expedion livre au domicile de l'acheteur les lots remportés aux enchères, et Expeditop est une place de marché du transport où des transporteurs vérifiés envoient des offres. Nous avons construit les deux sur une seule base de données : une course et l'annonce qu'elle peut devenir sont des enregistrements liés, pas deux copies à synchroniser. Les 4 656 devis existants d'Expedion ont été repris d'Airtable dans cette base en septembre 2026.",
            "Les prix viennent d'un seul service de tarification, donc les deux marques ne chiffrent jamais la même course différemment. Une course payée sans chauffeur au bout de 48 heures est publiée automatiquement sur la place de marché, et les mises à jour d'un transporteur externe sont reportées, si bien que l'acheteur suit un seul fil de livraison. Une personne valide chaque chauffeur avant qu'il commence. Environ 70 mises à jour ont été livrées entre le 23 septembre et le 26 novembre 2026."
          ]
        },
        {
          "h2": "Comment commencer",
          "body": [
            "Écrivez une page sur la tâche qui casse le plus souvent : un devis, une passation à un chauffeur, une nouvelle au client. Un Blueprint Sprint transforme cette page en plan, feuille de route et démo fonctionnelle en deux semaines, pour 300 €. Les 300 € sont déduits de la première version si vous continuez."
          ]
        }
      ],
      "faq": [
        {
          "q": "Faut-il un logiciel sur mesure pour une entreprise de livraison ?",
          "a": "Pas toujours. Les tableurs et le no-code fonctionnent tant que le volume est faible et les règles simples. Le sur mesure se justifie quand les devis, les paiements, les chauffeurs et le suivi doivent partager les mêmes données et le même prix."
        },
        {
          "q": "Quel logiciel pour gérer les tournées de livraison ?",
          "a": "Un logiciel de tournées spécialisé pour l'ordre des arrêts et les créneaux, relié à votre système pour les courses à livrer et les statuts au retour. Refaire l'optimisation des tournées en sur mesure coûte cher et rapporte peu."
        },
        {
          "q": "Un logiciel de livraison peut-il gérer les bons de livraison ?",
          "a": "Oui. Le bon est créé depuis la course, signé sur le téléphone du chauffeur et rattaché à la course, ce qui permet de facturer le jour même au lieu d'attendre le retour du papier."
        },
        {
          "q": "Combien coûte un logiciel de livraison sur mesure ?",
          "a": "Cela dépend du nombre de rôles, des règles de prix, des outils à relier et des données à reprendre. Demandez une démo sur l'une de vos vraies courses avant un prix ferme : c'est ce que fait un Blueprint Sprint, en deux semaines pour 300 €."
        },
        {
          "q": "Un logiciel de livraison sur mesure peut-il optimiser les tournées ?",
          "a": "L'optimisation des tournées est mieux traitée par des outils spécialisés. Un système sur mesure s'y connecte et gère l'enchaînement propre à votre entreprise : tarification, attribution, passation et nouvelles au client."
        },
        {
          "q": "Peut-on quitter Airtable sans arrêter les livraisons ?",
          "a": "Oui, si le passage se fait une tâche à la fois. Les données sont copiées dans la nouvelle base et vérifiées par rapport à l'ancien outil avant que quiconque s'appuie dessus, et l'ancien outil reste disponible jusqu'à ce que les chiffres concordent."
        },
        {
          "q": "Comment commencer ?",
          "a": "Écrivez une page sur la tâche qui casse le plus souvent. Un Blueprint Sprint la transforme en plan, feuille de route et démo fonctionnelle en deux semaines, pour 300 €."
        }
      ]
    },

    "cafe-bakery-restaurant-software": {
      "navLabel": "Logiciel café et restaurant",
      "seoTitle": "Logiciel café et restaurant : caisse, stock, coût de revient · PRIONATION",
      "metaDescription": "Caisse, stock par recette ou par fournée, personnel et vraie marge par article : ce qu'un café, une boulangerie-café ou un restaurant attend de son logiciel.",
      "badge": "Guide · Restauration",
      "tldr": "Un café, une boulangerie ou un restaurant a besoin d'un logiciel pour cinq tâches : prendre les commandes, encaisser, gérer le stock, gérer le personnel et connaître la marge de chaque article. Beaucoup d'établissements utilisent un outil par tâche et un tableur pour les relier. C'est la marge qui casse, car elle demande les ventes, les fiches techniques et les prix d'achat au même endroit. Epidom, notre propre produit, est construit autour de ce flux unique, et 12 cafés, boulangeries et restaurants en France et en Indonésie l'utilisent chaque jour.",
      "h1": "Logiciel pour café, boulangerie ou restaurant : caisse, stock et coût de revient de chaque article",
      "intro": [
        "La plupart des restaurateurs commencent par une caisse, puis ajoutent une application de commande, un tableur de stock et un outil de planning. Chacun fonctionne seul. Savoir ce que rapporte vraiment un café crème ou un croissant demande tous ces outils à la fois.",
        "Ce guide explique ce que chaque tâche attend du logiciel, où des outils séparés montrent leurs limites, et comment calculer le coût de revient d'une recette pour que la marge soit juste."
      ],
      "sections": [
        {
          "h2": "Les cinq tâches et ce que chacune demande",
          "body": [
            "Chaque tâche est simple prise seule. La difficulté, c'est que la marge a besoin des données de toutes les autres."
          ],
          "table": {
            "head": [
              "Tâche",
              "Ce qu'elle demande",
              "Où des outils séparés coincent"
            ],
            "rows": [
              [
                "Commandes",
                "Comptoir, téléphone et plateformes de livraison dans une seule file",
                "Chaque canal a son propre écran"
              ],
              [
                "Caisse",
                "Ventes rapides, moyens de paiement, services",
                "Les ventes ne sont pas reliées au stock"
              ],
              [
                "Stock",
                "Déduit à chaque vente, par recette ou par fournée",
                "Compté à la main dans un tableur"
              ],
              [
                "Personnel",
                "Plannings et heures",
                "Les heures ne sont pas rapprochées des ventes"
              ],
              [
                "Marge",
                "Chiffre d'affaires moins le coût de chaque article, par service et par canal",
                "Demande les données de tous les autres outils"
              ]
            ]
          }
        },
        {
          "h2": "Calculer le coût de revient d'une recette",
          "body": [
            "Le coût d'un article est la somme de ce qui le compose aux prix d'achat du jour : pour un café crème, le lait, le café et le gobelet. Écrivez chaque fiche technique avec les quantités, saisissez le prix d'achat de chaque ingrédient, et mettez ces prix à jour quand votre fournisseur les change.",
            "Deux types de produits se traitent différemment. Un article préparé à la commande, comme un café crème, déduit ses ingrédients au moment de la vente. Un article cuit par fournées, comme un croissant, se déduit d'un stock de produits finis compté, et ses ingrédients sont déduits au moment de la fournée. Pour une boulangerie qui produit beaucoup par fournées, notre guide du logiciel de gestion pour boulangerie détaille la production, les invendus et le coût de revient."
          ]
        },
        {
          "h2": "Pourquoi la marge casse entre des outils séparés",
          "body": [
            "La caisse sait ce qui a été vendu, le tableur de stock sait ce qui a été acheté, et les fiches techniques vivent dans la tête de quelqu'un ou dans un troisième fichier. Les rapprocher prend une soirée de recopie chaque semaine, et le résultat est faux dès qu'un prix change.",
            "Les plateformes de livraison ajoutent une commission qui change la marge selon le canal. Sans elle, un article qui se vend bien en livraison peut sembler rentable alors qu'il ne l'est pas."
          ]
        },
        {
          "h2": "Un seul système ou plusieurs",
          "body": [
            "Des outils séparés conviennent à un seul établissement avec une petite carte et un gérant qui fait les comptages. Un seul système devient rentable quand plusieurs personnes tiennent la caisse, que la carte repose sur des recettes, qu'il y a plusieurs canaux ou plusieurs sites.",
            "Quel que soit votre choix, vérifiez que vous pouvez exporter vos données de ventes et de stock, et que les comptes sont à votre nom."
          ]
        },
        {
          "h2": "Epidom, notre produit pour la restauration",
          "body": [
            "Epidom est le produit de PRIONATION, construit autour de ce flux unique. Une commande passée depuis le téléphone du client, au comptoir ou sur une plateforme de livraison arrive dans une seule file et part vers l'écran de cuisine. Une fois servie, le stock est déduit par recette ou par fournée, et les rapports financiers montrent le chiffre d'affaires, le coût des marchandises et la marge par article, par service et par canal, commission des plateformes comprise.",
            "Il est parti d'un café et d'un tableur qui n'arrêtait pas de casser. Aujourd'hui, 12 cafés, boulangeries et restaurants en France et en Indonésie l'utilisent chaque jour, et les gérants peuvent le relier à Claude pour poser leurs questions sur les ventes, le stock et le personnel en langage courant."
          ]
        },
        {
          "h2": "Si votre établissement a besoin d'autre chose",
          "body": [
            "Certains établissements ont une tâche qu'aucun produit standard ne couvre, comme un laboratoire de production qui approvisionne plusieurs boutiques. C'est du sur mesure. Un Blueprint Sprint, deux semaines et 300 €, montre à quoi cela ressemblerait avant de vous engager."
          ]
        }
      ],
      "faq": [
        {
          "q": "De quels équipements et logiciels a besoin une petite boulangerie-café ?",
          "a": "D'une caisse sur tablette ou ordinateur avec un terminal de paiement, d'un écran ou d'une imprimante pour la préparation, et d'un logiciel qui relie les ventes au stock. Une boulangerie-café vend deux types de produits : ceux préparés à la commande, comme le café, et ceux cuits par fournées, comme le pain et les viennoiseries. Le logiciel doit déduire les premiers par recette et les seconds par fournée. Ajoutez le planning du personnel et, si vous vendez à emporter ou en livraison, la commande en ligne."
        },
        {
          "q": "Quelle caisse et quel logiciel de stock pour une boulangerie qui fait aussi café et restauration sur place ?",
          "a": "Un système où la caisse déduit le stock à chaque vente, par recette pour ce qui est préparé à la commande et par fournée pour ce qui est cuit à l'avance, et où les rapports séparent les services, du petit-déjeuner au déjeuner. Avant d'acheter, vérifiez trois points : la marge par article est-elle calculée sans tableur, pouvez-vous exporter vos ventes et votre stock, et les comptes sont-ils à votre nom ?"
        },
        {
          "q": "De quel logiciel a besoin un café ou un restaurant ?",
          "a": "D'un logiciel pour les commandes, la caisse, le stock, le personnel et la marge de chaque article. Ce peuvent être des outils séparés ou un seul système ; un seul système devient rentable dès qu'il y a des recettes, plusieurs personnes ou plusieurs canaux."
        },
        {
          "q": "Comment calculer le coût de revient d'une recette ?",
          "a": "Listez chaque ingrédient avec sa quantité, multipliez par le prix d'achat du jour, et ajoutez l'emballage comme le gobelet. Mettez à jour les prix d'achat quand les fournisseurs les changent, sinon la marge dérive."
        },
        {
          "q": "Le stock peut-il être déduit automatiquement des ventes ?",
          "a": "Oui, quand chaque article a une fiche technique ou est compté par fournée. Chaque vente déduit alors du stock les bons ingrédients ou les bons produits finis."
        },
        {
          "q": "Qu'est-ce qu'Epidom ?",
          "a": "Le système de PRIONATION pour les cafés, boulangeries et restaurants : commande en ligne, caisse web, écran de cuisine, stock, planning du personnel et rapports financiers au même endroit."
        }
      ]
    },
    "build-business-software-with-ai": {
      "navLabel": "Créer avec l'IA",
      "seoTitle": "Créer un logiciel avec l'IA : ce qui marche en 2027 · PRIONATION",
      "metaDescription": "Ce que ChatGPT, Lovable ou Replit peuvent créer pour une entreprise, ce que cela coûte, cinq contrôles avant d'y mettre de vraies données, et quand se faire aider.",
      "badge": "Guide · IA",
      "tldr": "Oui, l'IA peut créer une première version d'un logiciel simple, souvent pour moins de 30 $ par mois, et c'est la façon la moins chère de découvrir ce que vous voulez. Elle ne suffit plus dès que l'outil contient des données de clients, encaisse des paiements ou fait tourner un travail qui ne peut pas s'arrêter : quelqu'un doit contrôler les accès, les sauvegardes et les erreurs. Créez le brouillon vous-même, essayez-le deux semaines avec des données inventées, puis décidez de le garder, de le faire vérifier ou de le faire reconstruire.",
      "h1": "Créer un logiciel avec l'IA pour son entreprise : ce qui marche, ce qui casse et quand se faire aider",
      "intro": [
        "On peut aujourd'hui décrire une application avec ses mots et obtenir des écrans cliquables le jour même. Avant de payer un prestataire, il est donc normal de se demander si vous en avez besoin.",
        "Nous créons des logiciels sur mesure et utilisons l'IA pour le faire : nous avons intérêt à ce que vous fassiez appel à quelqu'un. Nous avons donc essayé d'être précis sur les cas où ce n'est pas utile."
      ],
      "sections": [
        {
          "h2": "Le créer avec l'IA, le faire vérifier ou le confier : le tableau",
          "body": [
            "La bonne réponse dépend moins de la taille de l'outil que de ce qui se passe quand il se trompe."
          ],
          "table": {
            "head": [
              "Votre situation",
              "La bonne voie",
              "Pourquoi"
            ],
            "rows": [
              [
                "Un calculateur, un formulaire, une petite liste pour vous",
                "Le créer avec l'IA",
                "Une erreur vous coûte dix minutes"
              ],
              [
                "Un prototype pour montrer votre idée à l'équipe",
                "Le créer avec l'IA",
                "Rien n'explique mieux une idée qu'un écran"
              ],
              [
                "Un outil interne pour quelques personnes, sans données personnelles",
                "Le créer, puis le faire vérifier",
                "Quelqu'un doit tester les accès et les sauvegardes"
              ],
              [
                "Des données de clients, de salariés ou de santé",
                "Le faire créer ou entièrement relire",
                "En cas de fuite, c'est vous le responsable, pas l'IA"
              ],
              [
                "Les paiements, le stock ou les commandes dont dépend l'activité",
                "Le faire créer",
                "Il doit fonctionner le jour où vous êtes débordé"
              ],
              [
                "Un travail standard comme la comptabilité ou la paie",
                "Acheter un logiciel existant",
                "Il existe déjà, et les règles changent chaque année"
              ]
            ]
          }
        },
        {
          "h2": "Combien coûtent les outils de création par IA",
          "body": [
            "Voici les prix d'entrée publiés sur chaque site, relevés le 30 décembre 2026. La plupart comptent des crédits : un long après-midi de corrections peut en consommer un mois."
          ],
          "table": {
            "head": [
              "Outil",
              "Premier abonnement payant",
              "À savoir"
            ],
            "rows": [
              [
                "Lovable",
                "Pro, 5 $ par mois pour 20 crédits",
                "Business à partir de 50 $ par mois pour 100 crédits"
              ],
              [
                "Bolt",
                "Pro, 25 $ par mois",
                "Une offre gratuite avec des limites quotidiennes"
              ],
              [
                "Replit",
                "Core, 20 $ par mois",
                "Pro, pour un usage professionnel, à 100 $ par mois"
              ],
              [
                "Base44",
                "Starter, 16 $ par mois, facturé à l'année",
                "Une offre gratuite avec 25 crédits de message"
              ]
            ]
          }
        },
        {
          "h2": "Ce qui casse dans un logiciel créé par l'IA",
          "body": [
            "Les écrans posent rarement problème. Ce sont les parties invisibles qui cassent. Veracode a testé en 2025 le code de plus de 100 modèles d'IA : 45 % des échantillons ont échoué à ses tests de sécurité. La documentation de Lovable cite elle-même l'absence de règles d'accès à la base de données parmi les risques courants, et propose des contrôles à lancer avant de publier.",
            "Trois défauts reviennent souvent : toute personne qui a le lien peut lire les données, un mot de passe ou une clé reste dans la page, et la modification d'un écran en casse un autre sans prévenir. Aucun ne se voit pendant une démo."
          ]
        },
        {
          "h2": "Cinq contrôles avant d'y mettre de vraies données",
          "body": [
            "1. Ouvrez l'application dans une fenêtre privée, sans vous connecter. Voyez-vous quelque chose que vous ne devriez pas voir ?",
            "2. Créez deux comptes et essayez d'ouvrir les fiches du premier depuis le second.",
            "3. Exportez tout, supprimez une fiche et vérifiez que vous pouvez la retrouver.",
            "4. Cherchez à quel nom sont l'hébergement et la base de données. Ce doit être le vôtre.",
            "5. Demandez à une personne qui développe d'y consacrer une heure. Si l'outil doit contenir des noms, des adresses ou des paiements, ne sautez pas cette étape."
          ]
        },
        {
          "h2": "Un prompt pour une meilleure première version",
          "body": [
            "La plupart des gens écrivent une phrase et passent la journée à corriger. Collez plutôt ce texte et remplissez les crochets.",
            "« Je dirige une entreprise de [activité] avec [nombre] personnes. Aujourd'hui, nous faisons [travail] dans [outil], et le problème est [problème]. Crée une première version pour [utilisateurs] qui fait seulement ceci : [trois actions]. Les données sont [liste]. Seuls [rôles] peuvent voir [partie sensible]. Avant de commencer, pose-moi les questions dont tu as besoin et liste ce que cette version ne fera pas. »",
            "Le même texte sert de cahier des charges pour un humain. Notre modèle gratuit de cahier des charges en propose une version plus complète."
          ]
        },
        {
          "h2": "Nos prédictions pour 2027",
          "body": [
            "Ce sont des opinions, pas des faits. Nous pensons que la plupart des dirigeants arriveront au premier rendez-vous avec quelque chose qu'ils ont créé grâce à l'IA, et c'est une bonne nouvelle : un prototype imparfait en dit plus qu'un document de dix pages.",
            "Nous pensons que le prix d'un premier brouillon continuera de baisser, et que le prix pour le rendre sûr, connecté et entretenu baissera beaucoup moins. Nous aurons eu tort si les outils d'IA acceptent dans leurs contrats la responsabilité de la sécurité et des pertes de données. Si cela arrive avant fin 2027, davantage d'entreprises devraient créer seules."
          ]
        },
        {
          "h2": "Quand se faire aider",
          "body": [
            "Arrêtez de créer seul quand le même défaut revient une troisième fois, quand une deuxième équipe veut utiliser l'outil, ou quand vous n'osez plus le modifier de peur de le casser.",
            "Apportez le prototype, quel que soit son état. Un Blueprint Sprint peut partir de là : deux semaines et 300 € pour un plan, une feuille de route et une démo qui fonctionne sur votre cas. Parfois, la réponse honnête est qu'un logiciel du marché suffit."
          ]
        }
      ],
      "faq": [
        {
          "q": "ChatGPT peut-il créer un logiciel pour mon entreprise ?",
          "a": "Il peut écrire le code d'un petit outil et expliquer comment le lancer. Un outil de création par IA s'occupe aussi de l'hébergement. Dès qu'il y a des données de clients ou des paiements, faites vérifier le résultat par une personne qui développe."
        },
        {
          "q": "Est-ce moins cher de créer une application avec l'IA que de payer un développeur ?",
          "a": "La première version, oui : les abonnements publiés commencent entre 5 $ et 25 $ par mois. Le coût vient ensuite, en temps, en corrections et en risques. Comparez sur une année, pas sur la première semaine."
        },
        {
          "q": "Une application créée avec l'IA est-elle sécurisée ?",
          "a": "Pas par défaut. Selon Veracode, 45 % des échantillons de code écrits par l'IA ont échoué à ses tests de sécurité en 2025. Testez l'accès sans connexion, essayez avec deux comptes et faites relire avant d'ajouter de vraies données."
        },
        {
          "q": "Un développeur peut-il reprendre une application créée avec l'IA ?",
          "a": "En général oui, si vous pouvez exporter le code et les données. Il est parfois plus rapide de reconstruire, et le prototype fait quand même gagner du temps : il montre exactement ce que vous voulez."
        }
      ]
    },

    "choose-custom-software-development-company": {
      "navLabel": "Choisir son prestataire",
      "seoTitle": "Choisir une agence de développement logiciel sur mesure · PRIONATION",
      "metaDescription": "Dix questions à poser à une agence de développement logiciel avant de signer : propriété du code, comptes, forfait, équipe, suivi, et les réponses à refuser.",
      "badge": "Guide · Choisir",
      "tldr": "Pour choisir une agence de développement logiciel sur mesure, demandez à voir quelque chose qui fonctionne sur votre propre cas avant d'engager tout le budget. Vérifiez ensuite quatre points par écrit : le code vous est cédé, les comptes sont à votre nom, le prix couvre un résultat défini, et vous savez qui fait le travail et qui corrige après le lancement. Comparez deux ou trois prestataires sur le même cahier des charges d'une page.",
      "h1": "Comment choisir une agence de développement logiciel sur mesure : 10 questions avant de signer",
      "intro": [
        "La plupart des conseils sur ce sujet s'adressent à des directeurs techniques. Ce guide est fait pour un dirigeant qui n'a jamais acheté de logiciel et doit juger un métier qu'il ne pratique pas.",
        "Nous faisons partie des prestataires que vous pourriez choisir : lisez-nous avec la même méfiance. Chaque question ci-dessous peut nous être posée, et nos réponses figurent en fin de page."
      ],
      "sections": [
        {
          "h2": "Freelance, agence, petit studio ou logiciel du marché ?",
          "body": [
            "Le premier choix porte sur le type de prestataire, pas sur son nom. Chacun convient à une situation différente."
          ],
          "table": {
            "head": [
              "Option",
              "Convient quand",
              "Risque principal",
              "À vérifier"
            ],
            "rows": [
              [
                "Freelance",
                "Un besoin précis, un petit budget, quelqu'un chez vous pour suivre",
                "Une seule personne : une maladie ou un autre contrat arrête tout",
                "Qui peut reprendre, et où se trouve le code"
              ],
              [
                "Petit studio",
                "Un système qui fait tourner une partie essentielle de l'entreprise",
                "Une capacité limitée, donc une date de début qui peut bouger",
                "Si les personnes rencontrées sont celles qui construisent"
              ],
              [
                "Grande agence ou ESN",
                "Plusieurs équipes, des règles d'achat strictes, beaucoup de connexions",
                "Un petit projet pour eux, et des niveaux de gestion dans le prix",
                "Qui travaille dessus au quotidien"
              ],
              [
                "Logiciel du marché",
                "Votre façon de travailler est celle de tout le monde",
                "L'équipe contourne ce qui manque",
                "Si vous pouvez exporter toutes vos données"
              ],
              [
                "Recruter un développeur",
                "Le logiciel fait partie de ce que vous vendez",
                "Un salaire toute l'année et le savoir d'une seule personne",
                "Qui relit son travail"
              ]
            ]
          }
        },
        {
          "h2": "Utiliser ChatGPT pour établir la liste",
          "body": [
            "Beaucoup d'acheteurs commencent aujourd'hui par un assistant IA. Dans une étude de Wynter de 2026, 67 % des 200 acheteurs interrogés disent que l'IA a ajouté à leur liste une entreprise à laquelle ils n'avaient pas pensé. Leur première question ne contenait en général qu'une seule précision sur eux : l'assistant devinait le reste.",
            "Donnez-lui les faits : « Je dirige une entreprise de [activité] avec [nombre] personnes, en [pays]. Nous avons besoin de [travail] et devons garder [outils]. Notre budget est de [fourchette]. Propose cinq prestataires qui font cela pour des entreprises de notre taille, explique pourquoi chacun convient, donne la page où tu l'as lu et dis ce que tu n'as pas pu vérifier. » Ouvrez ensuite ces pages : un assistant peut citer une entreprise fermée, ou répéter ce qu'elle dit d'elle-même."
          ]
        },
        {
          "h2": "Les 10 questions à poser avant de signer",
          "body": [
            "Envoyez les mêmes questions à chaque prestataire et demandez des réponses écrites. Un refus en dit souvent plus qu'une réponse."
          ],
          "table": {
            "head": [
              "Question",
              "Une bonne réponse",
              "Une réponse à refuser"
            ],
            "rows": [
              [
                "1. Puis-je le voir fonctionner sur mon cas avant de m'engager ?",
                "Une démo avec vos données ou vos écrans",
                "Une présentation et une liste de technologies"
              ],
              [
                "2. À qui appartient le code ?",
                "À vous, avec une cession écrite au contrat",
                "« Vous avez une licence » ou « on verra à la fin »"
              ],
              [
                "3. À quel nom sont les comptes ?",
                "Au vôtre : domaine, hébergement, base de données, paiements",
                "« On gère tout pour vous », sans accès"
              ],
              [
                "4. Que couvre exactement le prix ?",
                "Une liste de ce qui est compris et de ce qui ne l'est pas",
                "Un total sans détail"
              ],
              [
                "5. Que se passe-t-il si je change d'avis ?",
                "Un prix par modification, accepté avant le travail",
                "« Nous sommes souples »"
              ],
              [
                "6. Qui fera le travail ?",
                "Des noms, et un échange avec ces personnes",
                "« Notre équipe »"
              ],
              [
                "7. À quel rythme verrai-je l'avancement ?",
                "Quelque chose à essayer toutes les semaines ou deux",
                "Une livraison dans plusieurs mois"
              ],
              [
                "8. Comment mes données seront-elles reprises ?",
                "Un import d'essai, contrôlé par votre équipe",
                "« Vous pourrez les ressaisir »"
              ],
              [
                "9. Qui corrige une panne après le lancement, et en combien de temps ?",
                "Une durée, un contact et un délai par écrit",
                "« Appelez-nous »"
              ],
              [
                "10. Dans quel cas me conseilleriez-vous de ne rien construire ?",
                "Un exemple réel",
                "« Le sur-mesure est toujours mieux »"
              ]
            ]
          }
        },
        {
          "h2": "À qui appartient le code : payer ne suffit pas",
          "body": [
            "Beaucoup de dirigeants pensent que payer la facture rend le logiciel propriété de l'entreprise. Ce n'est pas le cas : sans cession écrite, les droits restent en principe à celui qui a écrit le code.",
            "L'article L131-3 du Code de la propriété intellectuelle demande que chaque droit cédé soit mentionné séparément, avec son étendue, sa destination, le lieu et la durée. Les juges ne sont pas tous d'accord sur son application stricte aux logiciels ; raison de plus pour rédiger la clause en détail.",
            "Demandez donc une clause de cession, le moment où elle prend effet (à la livraison, à chaque paiement ou au dernier), et le sort des éléments que le prestataire réutilise d'un projet à l'autre. Faites relire cette clause par un avocat : cette page n'est pas un conseil juridique."
          ]
        },
        {
          "h2": "Comparer des devis qui ne se ressemblent pas",
          "body": [
            "Trois prestataires peuvent donner trois montants très différents pour la même phrase, parce que chacun a imaginé un projet différent. Rédigez d'abord un cahier des charges d'une page : le travail à améliorer, les personnes, les données, les outils à garder, les règles et la date. Notre modèle gratuit de cahier des charges vous y aide.",
            "Comparez ensuite ligne par ligne : ce qui est compris, ce qui est exclu, la reprise des données, la formation, l'hébergement, le suivi et le prix d'une modification. Les tarifs publiés par Codeur.com montrent à quel point le marché est large : un prix très inférieur aux autres signifie en général qu'il manque quelque chose. Demandez quoi."
          ]
        },
        {
          "h2": "Les signaux d'alerte",
          "body": [
            "Méfiez-vous d'un prix ferme donné après un seul court appel, d'une demande de payer l'essentiel avant d'avoir rien vu, d'un refus de vous laisser parler à la personne qui construit, ou d'un prestataire d'accord avec tout ce que vous dites.",
            "Vérifiez vous-même les références. Demandez deux choses à un ancien client : ce qui s'est mal passé, et comment cela a été réglé. Tout projet rencontre un problème à un moment ou à un autre."
          ]
        },
        {
          "h2": "Nos propres réponses",
          "body": [
            "PRIONATION est un petit studio pour les entreprises de 20 à 200 personnes. Vous voyez d'abord une démo qui fonctionne : le Blueprint Sprint dure deux semaines, coûte 300 € et vous laisse une démo, un plan détaillé et une feuille de route, que vous gardez si vous vous arrêtez là. En 2026, 62 % de ces sprints ont débouché sur une première version.",
            "Les comptes et le code sont à vous, la première version a un prix fixe, et nous déconseillons de construire quand un logiciel du marché suffit. Nous ne sommes pas le bon choix s'il vous faut une grande équipe sur place, un jeu mobile ou le prix le plus bas."
          ]
        }
      ],
      "faq": [
        {
          "q": "Comment choisir une agence de développement logiciel ?",
          "a": "Retenez deux ou trois prestataires, envoyez-leur le même cahier des charges d'une page et demandez à chacun de montrer quelque chose qui fonctionne sur votre cas. Vérifiez ensuite par écrit la cession du code, le nom des comptes, ce que couvre le prix et qui corrige après le lancement."
        },
        {
          "q": "Suis-je propriétaire du code si je l'ai payé ?",
          "a": "Pas automatiquement. Avec un prestataire extérieur, il faut une cession écrite qui énumère les droits transmis. Faites relire la clause par un avocat."
        },
        {
          "q": "Freelance ou agence pour un logiciel sur mesure ?",
          "a": "Un freelance convient à un besoin précis avec un petit budget. Un studio ou une agence convient à un système dont l'entreprise dépend chaque jour, car plusieurs personnes peuvent le maintenir. Dans les deux cas, demandez qui peut reprendre."
        },
        {
          "q": "Combien de devis faut-il demander ?",
          "a": "Deux ou trois suffisent si tous répondent au même cahier des charges. Davantage de devis sur une demande vague ne donne que des montants impossibles à comparer."
        }
      ]
    },

    "bakery-management-software": {
      "navLabel": "Logiciel boulangerie",
      "seoTitle": "Logiciel de gestion boulangerie : production, marge, stock · PRIONATION",
      "metaDescription": "Fournées, invendus, coût de revient, stock et caisse : ce qu'une boulangerie-pâtisserie attend de son logiciel de gestion, et quand passer au sur mesure.",
      "badge": "Guide · Boulangerie",
      "tldr": "Une boulangerie-pâtisserie a besoin d'un logiciel qui suit la production autant que les ventes : les fournées de chaque jour, les invendus, le coût de revient de chaque produit et le stock de farine, de beurre et d'œufs. La caisse seule ne suffit pas, car l'essentiel se joue avant l'ouverture. Un logiciel de boulangerie doit relier les fournées aux ventes pour que la marge et les commandes fournisseurs soient justes. Quand plusieurs boutiques sont approvisionnées par un laboratoire central, une partie devient souvent du sur mesure.",
      "h1": "Logiciel de gestion pour boulangerie-pâtisserie : production, invendus, coût de revient et stock",
      "intro": [
        "Dans une boulangerie, la journée se décide à quatre heures du matin : combien de baguettes, de croissants et de tartes cuire. Trop, et les invendus mangent la marge. Pas assez, et les clients repartent les mains vides à midi.",
        "Ce guide décrit ce qu'un logiciel de gestion de boulangerie doit faire, de la fournée à la caisse, comment calculer le coût de revient d'un produit, et quand une boulangerie a besoin de plus qu'un logiciel standard."
      ],
      "sections": [
        {
          "h2": "Ce qu'une boulangerie attend de son logiciel",
          "body": [
            "Une boulangerie mène deux métiers à la fois : la production, avant l'ouverture, et la vente, toute la journée. Un logiciel de caisse couvre le second. Le premier vit souvent dans un cahier ou un tableur."
          ],
          "table": {
            "head": [
              "Tâche",
              "Ce qu'elle demande",
              "Où le cahier ou le tableur coince"
            ],
            "rows": [
              [
                "Production",
                "Les quantités à cuire par produit et par jour",
                "Décidées de mémoire, sans les ventes du même jour les semaines passées"
              ],
              [
                "Invendus et pertes",
                "Un relevé par produit, chaque soir",
                "Jetés sans être comptés, donc invisibles dans la marge"
              ],
              [
                "Coût de revient",
                "Une fiche technique par produit, avec le rendement de la fournée",
                "Calculé une fois, puis jamais mis à jour quand le beurre augmente"
              ],
              [
                "Stock de matières premières",
                "Farine, beurre, œufs, chocolat déduits au rythme des fournées",
                "Compté à la main, commandé au dernier moment"
              ],
              [
                "Caisse",
                "Une vente rapide au comptoir, aux heures de pointe",
                "Les ventes ne sont pas reliées aux fournées"
              ],
              [
                "Personnel",
                "Des horaires qui commencent avant l'aube",
                "Les heures ne sont pas rapprochées de la production"
              ]
            ]
          }
        },
        {
          "h2": "Prévoir les fournées sans tableur",
          "body": [
            "La meilleure base pour décider des quantités du jour, ce sont les ventes du même jour de la semaine sur les semaines précédentes, corrigées des invendus. Un lundi ne ressemble pas à un samedi, et un samedi de décembre ne ressemble pas à un samedi d'août.",
            "Un logiciel peut présenter ces chiffres produit par produit chaque soir. Le boulanger garde la décision : il connaît la météo, le marché du quartier et la commande du restaurant d'à côté. Le logiciel lui évite seulement de décider de mémoire."
          ]
        },
        {
          "h2": "Le coût de revient d'un produit de boulangerie",
          "body": [
            "Le coût de revient part de la fiche technique de la fournée : les ingrédients et leurs quantités pour une fournée, et le nombre de pièces qu'elle donne. Divisez le coût des ingrédients aux prix d'achat du jour par ce nombre, et ajoutez l'emballage. Pour un produit vendu au poids ou à la part, comme une tarte, rapportez le coût à la part.",
            "Deux erreurs faussent souvent le calcul : des prix d'achat qui ne sont plus à jour, et un rendement théorique alors que la fournée réelle donne moins de pièces vendables. Mettez à jour les prix à chaque facture fournisseur, et notez le rendement réel de temps en temps."
          ]
        },
        {
          "h2": "Invendus et pertes : la marge que personne ne voit",
          "body": [
            "Un produit invendu a coûté ses ingrédients et le temps du boulanger, sans rien rapporter. S'il n'est pas compté, la marge affichée par la caisse est trop belle.",
            "Relevez chaque soir les invendus par produit, séparément de ce qui est donné, transformé ou consommé par l'équipe. Au bout de quelques semaines, les produits qui finissent trop souvent à la poubelle apparaissent d'eux-mêmes, et les quantités du lendemain s'ajustent."
          ]
        },
        {
          "h2": "Une boutique, plusieurs boutiques, un laboratoire",
          "body": [
            "Une boutique seule s'en sort bien avec un logiciel qui relie la caisse, le stock et les fournées. Plusieurs boutiques ajoutent une question : chacune produit-elle, ou un laboratoire central les approvisionne-t-il ?",
            "Avec un laboratoire central, chaque boutique commande au laboratoire, le laboratoire planifie sa production à partir de toutes les commandes, puis livre. Peu de logiciels standard gèrent bien cet enchaînement, et c'est là que le sur mesure se justifie, relié à la caisse et à la comptabilité que vous gardez.",
            "Une petite boutique peut compter ses matières premières avec notre modèle Excel de gestion de stock avant de payer quoi que ce soit.",
          ]
        },
        {
          "h2": "Ce que fait Epidom pour une boulangerie",
          "body": [
            "Epidom est le produit de PRIONATION pour les cafés, boulangeries et restaurants. Il est parti d'un café et d'un tableur qui n'arrêtait pas de casser ; aujourd'hui, 12 cafés, boulangeries et restaurants en France et en Indonésie l'utilisent chaque jour. Les commandes du comptoir, du téléphone du client et des plateformes de livraison arrivent dans une seule file. Le stock est déduit par fournée pour les produits cuits à l'avance et par recette pour ce qui est préparé à la commande. Les pertes sont enregistrées, les commandes fournisseurs préparées à partir du stock, et les rapports montrent la marge par article, par service et par canal.",
            "Le planning et les heures du personnel sont au même endroit. Ce qu'Epidom ne fait pas, comme la production d'un laboratoire qui approvisionne plusieurs boutiques, peut se construire à côté."
          ]
        },
        {
          "h2": "Comment choisir un logiciel de boulangerie",
          "body": [
            "Posez cinq questions avant d'acheter. Le logiciel distingue-t-il les produits cuits par fournées de ceux préparés à la commande ? Peut-on relever les invendus par produit ? Le coût de revient se met-il à jour quand un prix d'achat change ? Peut-on exporter les ventes et le stock ? Et les comptes sont-ils à votre nom ?",
            "Si votre boulangerie a une façon de travailler qu'aucun logiciel ne suit, un Blueprint Sprint montre en deux semaines, pour 300 €, à quoi ressemblerait le vôtre, avec une démo à tester sur vos propres produits."
          ]
        }
      ],
      "faq": [
        {
          "q": "Quel logiciel de gestion pour une boulangerie ?",
          "a": "Un logiciel qui relie la caisse, les fournées, le stock de matières premières et la marge par produit. La caisse seule ne suffit pas, car il faut aussi suivre la production et les invendus. Vérifiez qu'il distingue les produits cuits par fournées de ceux préparés à la commande."
        },
        {
          "q": "Comment réduire les invendus en boulangerie ?",
          "a": "Relevez les invendus par produit chaque soir, et décidez des quantités du lendemain à partir des ventes du même jour de la semaine sur les semaines précédentes. Les produits qui reviennent trop souvent apparaissent vite, et leurs fournées se réduisent."
        },
        {
          "q": "Un logiciel peut-il prévoir la production du jour ?",
          "a": "Il peut proposer des quantités à partir des ventes passées et des invendus, produit par produit. La décision reste au boulanger, qui connaît ce que le logiciel ignore : la météo, un événement dans le quartier, une commande spéciale."
        },
        {
          "q": "Faut-il un logiciel différent pour plusieurs boutiques et un laboratoire ?",
          "a": "Souvent, oui. Le circuit commande des boutiques, production du laboratoire, livraison est rarement bien couvert par un logiciel standard. C'est la partie qui se construit sur mesure, reliée à la caisse et à la comptabilité existantes."
        }
      ]
    },

    "custom-system-vs-no-code-vs-off-the-shelf": {
      navLabel: "Sur mesure, no-code ou standard",
      seoTitle: "Logiciel métier sur mesure, no-code ou standard : comment choisir ? · PRIONATION",
      metaDescription:
        "Quand un tableur ou un outil no-code suffit encore, les signes que vous l'avez dépassé, quand un logiciel standard convient et quand votre propre système vaut le coup.",
      badge: "Guide · Choisir",
      tldr: "Restez sur un tableur ou un outil no-code tant que votre processus change encore et que peu de personnes l'utilisent. Achetez un logiciel standard quand votre processus est le même que partout ailleurs. Faites construire votre propre système quand votre façon de travailler est ce qui vous distingue et que votre équipe contourne sans cesse les outils. La plupart des entreprises finissent avec un mélange : un système à elles pour le cœur du métier, relié à des outils standard pour le reste.",
      h1: "Logiciel métier sur mesure, outil no-code ou logiciel standard : lequel convient à votre entreprise",
      intro: [
        "Les dirigeants qui ont dépassé Excel entendent en général trois réponses. Tout passer sur un outil no-code comme Airtable ou Notion. Acheter un logiciel fait pour leur secteur. Ou faire construire un logiciel métier sur mesure. Chaque réponse est bonne pour certaines entreprises et mauvaise pour d'autres.",
        "Nous construisons des systèmes sur mesure, et nous travaillons aussi chaque semaine avec Airtable, Notion et Google Sheets. Ce guide dit clairement quand chaque option convient, y compris quand vous ne devriez pas faire appel à quelqu'un comme nous.",
      ],
      sections: [
        {
          h2: "Les trois options en mots simples",
          body: [
            "Un outil no-code est un tableur plus intelligent. Vous créez vos tables, vos formulaires et vos automatisations sans développeur. C'est rapide à démarrer et facile à modifier.",
            "Un logiciel standard est un produit fini, fait pour une tâche courante : comptabilité, paie, caisse de restaurant, agenda de réservation. C'est vous qui adaptez votre façon de travailler au logiciel.",
            "Un système sur mesure est construit autour de la façon dont votre entreprise travaille déjà. Il coûte plus cher au départ, et c'est le seul des trois où les écrans, les règles et les données sont décidés par vous.",
          ],
        },
        {
          h2: "Quand un tableur ou un outil no-code reste le bon choix",
          body: [
            "Restez où vous êtes si votre processus change encore chaque mois. Un tableur est l'endroit le moins cher pour découvrir comment le travail doit se faire, et construire un système autour d'un processus qui n'est pas stabilisé, c'est de l'argent perdu.",
            "Restez-y si peu de personnes l'utilisent et qu'elles travaillent côte à côte. La plupart des problèmes de tableur viennent du nombre de mains et du nombre de copies, et une petite équipe peut éviter les deux.",
            "Un outil no-code est une bonne étape suivante quand le tableur est devenu plusieurs feuilles liées et que vous voulez des formulaires, des vues et des automatisations simples sans payer un développement.",
          ],
        },
        {
          h2: "Les signes qu'il ne suffit plus",
          body: [
            "La même donnée est saisie à deux endroits, et les deux ne correspondent pas toujours.",
            "Une automatisation a cessé de fonctionner et personne ne l'a remarqué pendant des jours, parce qu'elle a échoué sans prévenir.",
            "Une seule personne comprend comment la base est construite, et tout le monde a peur d'y toucher.",
            "Votre équipe sur le terrain en a besoin sur un téléphone, et les écrans ont été faits pour un bureau.",
            "Vous avez besoin que chacun voie des choses différentes, et l'outil partage tout ou rien.",
            "La facture augmente à chaque personne ajoutée, alors que la plupart n'ont qu'une case à cocher.",
          ],
        },
        {
          h2: "Quand un logiciel standard convient",
          body: [
            "Achetez un logiciel standard quand la tâche est la même dans toutes les entreprises comme la vôtre. La comptabilité, la paie et la messagerie sont les cas évidents. Des milliers d'entreprises ont déjà payé pour ces fonctions, et vous ne les construirez pas mieux.",
            "Testez-le sur une vraie semaine de travail avant de vous engager. Si votre équipe peut faire chaque étape dans le logiciel, gardez-le. Si elle exporte vers Excel pour finir le travail, le logiciel ne convient pas, et vous finirez par payer les deux.",
            "Le CRM est souvent le premier endroit où ce choix se pose. Notre page sur le prix d'un CRM sur mesure contient un calculateur qui compare les deux sur trois ans.",
          ],
        },
        {
          h2: "Quand votre propre système vaut son prix",
          body: [
            "Faites construire quand votre façon de prendre les commandes, de planifier les interventions ou de fixer les prix est la raison pour laquelle vos clients vous choisissent, et qu'aucun logiciel standard ne la suit.",
            "Faites construire quand plusieurs outils détiennent chacun une partie du travail et que votre équipe fait le lien entre eux, en recopiant de l'un à l'autre toute la journée.",
            "L'un de nos clients, la place de marché française du transport Expeditop, est passé d'Airtable et n8n à sa propre plateforme, avec environ 70 mises à jour en deux mois. Le no-code était la bonne façon de démarrer, et il a montré ce dont l'entreprise avait besoin avant que quoi que ce soit ne soit construit. Ce qu'il faut attendre d'un logiciel sur mesure pour une PME, et quoi demander à un prestataire, fait l'objet d'un guide à part.",
          ],
        },
        {
          h2: "Vous n'avez pas à choisir une seule option",
          body: [
            "Le meilleur résultat est en général un mélange. Gardez l'outil de comptabilité, le service de paiement et la messagerie que votre équipe connaît déjà. Faites construire un système pour le cœur du métier, et reliez-le au reste pour que la donnée soit saisie une seule fois.",
            "Cela permet aussi de garder une première version réduite. Un système qui gère un seul processus du début à la fin et envoie ses chiffres aux outils que vous avez déjà peut être en service bien plus tôt qu'un système qui essaie de tout remplacer. Notre guide du logiciel de gestion sur mesure montre le partage habituel, tâche par tâche.",
          ],
        },
        {
          h2: "Comment décider en deux semaines",
          body: [
            "Si vous ne savez pas de quel côté vous êtes, un Blueprint Sprint y répond. La première semaine, nous cartographions vos problèmes, vos données et vos outils et nous rédigeons le plan et la feuille de route. La deuxième semaine, nous construisons une démo fonctionnelle que vous pouvez tester.",
            "Il coûte 300 €, et vous gardez le plan, la feuille de route et la démo même si vous arrêtez. Parfois, le résultat honnête de la première semaine est qu'un logiciel standard ferait l'affaire, et nous vous le dirons.",
            "Avant de comparer des devis, écrivez la page que chaque prestataire doit recevoir : notre générateur gratuit de cahier des charges transforme six réponses courtes en fichier Word.",
            "Quand vous avez trois noms, notez-les sur vos propres besoins avec notre comparateur de logiciels.",
            "Pour garder les réponses côte à côte, prenez notre tableau comparatif de fournisseurs.",
            "Pour planifier les fours et les fournées à l'heure, essayez notre planning de production Excel.",
          ],
        },
      ],
      faq: [
        {
          q: "Faut-il passer d'Excel à Airtable ou à un logiciel métier sur mesure ?",
          a: "Passez à un outil no-code comme Airtable si votre processus change encore et qu'une petite équipe l'utilise. Choisissez un logiciel sur mesure quand la même donnée est saisie deux fois, que des automatisations échouent sans que personne le remarque, ou que l'équipe sur le terrain ne peut pas l'utiliser sur un téléphone.",
        },
        {
          q: "Quand un logiciel standard est-il le meilleur choix ?",
          a: "Quand la tâche est la même dans toutes les entreprises comme la vôtre, par exemple la comptabilité ou la paie. Testez le logiciel sur une vraie semaine de travail. Si l'équipe peut finir chaque étape sans revenir à Excel, il convient.",
        },
        {
          q: "Quels sont les signes qu'un outil no-code ne suffit plus ?",
          a: "Des données saisies à deux endroits, des automatisations qui cassent en silence, une seule personne qui comprend comment tout est construit, des écrans inutilisables sur un téléphone, aucun moyen de montrer des choses différentes à chacun, et une facture qui augmente avec chaque utilisateur.",
        },
        {
          q: "Faut-il remplacer tous nos outils si nous faisons construire un système sur mesure ?",
          a: "Non. Une bonne première version garde les outils qui fonctionnent, comme votre outil de comptabilité et votre service de paiement, et s'y connecte. Elle remplace seulement le processus où votre équipe recopie des données à la main.",
        },
        {
          q: "PRIONATION peut-il travailler avec les outils no-code que nous avons déjà ?",
          a: "Oui. Nous travaillons avec Google Sheets, Airtable, Notion, Stripe, Slack et WhatsApp. Un nouveau système peut les lire, leur envoyer des données, ou les remplacer étape par étape.",
        },
        {
          q: "Comment savoir quelle option nous convient ?",
          a: "Un Blueprint Sprint de deux semaines, pour 300 €, cartographie vos problèmes, vos données et vos outils et se termine par une démo fonctionnelle. Vous gardez le plan, la feuille de route et la démo, et si un logiciel standard ferait l'affaire, nous vous le disons.",
        },
      ],
    },
  },

  showcases: {
    epidom: {
      navLabel: "Epidom",
      seoTitle: "Logiciel de caisse café et restaurant : utilisé par 12 établissements · PRIONATION",
      metaDescription:
        "Parti du tableur d'un café qui plantait, Epidom sert chaque jour 12 cafés, boulangeries et restaurants en France et en Indonésie : caisse, stock et équipe.",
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
            "La leçon propre au connecteur Claude, c'est que le travail intéressant n'est pas le modèle. C'est le modèle de permissions, la prévisualisation, l'annulation et la piste d'audit qui l'entourent. Une IA capable de modifier un menu n'est utile que si le propriétaire peut voir ce qu'elle va faire, dire non, et revenir en arrière. Notre guide du logiciel pour un café ou un restaurant en tire une liste que tout gérant peut utiliser.",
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
      seoTitle: "Quitter Airtable et n8n : une marketplace de transport chez elle · PRIONATION",
      metaDescription:
        "Une marketplace de transport française quitte Airtable et n8n : paiements Stripe, demande assistée par IA, environ 70 mises à jour de septembre à novembre 2026.",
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
            "L'IA se place là où une personne faisait une transcription lente et sujette aux erreurs — un bordereau d'adjudication, ou la description d'un canapé par un client. Elle indique ce qu'elle a compris, une personne le confirme, et le tunnel continue de fonctionner quand elle échoue. C'est généralement la bonne forme pour une première fonctionnalité d'IA dans un métier opérationnel : étroite, vérifiable, et jamais seule sur le chemin critique. Nous en avons tiré un guide général : ce qu'un logiciel de livraison doit gérer, et ce qu'il doit laisser aux outils spécialisés.",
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
        "Automatiser la prospection immobilière : le cas The Lead Agent · PRIONATION",
      metaDescription:
        "Une plateforme qui automatise leads et prise de rendez-vous pour des agents immobiliers australiens, et comment savoir si votre pipeline bloque au même endroit.",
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
    "serrurier-paris-express": {
      navLabel: "Serrurier Paris Express",
      seoTitle: "Site de serrurier à Paris : prix affichés, zéro faux avis · PRIONATION",
      metaDescription:
        "Un site bilingue pour un serrurier indépendant à Paris : grille tarifaire publique, 68 pages par langue pour de vraies recherches et un formulaire de devis sécurisé.",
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
      seoTitle: "Site d'entreprise de nettoyage : 224 pages locales en Essonne · PRIONATION",
      metaDescription:
        "Le site bilingue de GLVitr'Clean : 224 pages pour les recherches locales, de vrais chantiers avant/après, un formulaire de devis et des mentions fiscales contrôlées.",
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
      seoTitle: "Clipbored : presse-papiers avec historique et to-do, gratuit · PRIONATION",
      metaDescription: "Notre application gratuite : un presse-papiers avec historique et une liste de tâches au même endroit. Hors ligne, sans compte, en 5 langues. Essayez-la sur la page.",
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
        "IA et logistique : 3 blocages qu'elle résout, et ses limites · PRIONATION",
      metaDescription:
        "Visibilité éclatée, coordination manuelle, données périmées : où l'IA se rentabilise en logistique, ce qu'elle ne règle pas et où l'automatisation doit s'arrêter.",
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
      seoTitle: "IA et génération de leads : ce qui marche, et ses limites · PRIONATION",
      metaDescription:
        "Le vrai gain de l'IA se situe entre le lead et le rendez-vous : qualification et coordination, pas plus de leads. Ce qui marche, ce qui échoue, quoi mesurer d'abord.",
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

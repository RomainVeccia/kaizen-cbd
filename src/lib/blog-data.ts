// Articles de blog — données statiques (seront remplacées par Supabase)

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  author: string;
  category: string;
  readTime: string;
  metaDescription: string;
}

export const blogPosts: BlogPost[] = [
  {
    slug: "quest-ce-quune-doula",
    title: "Qu'est-ce qu'une doula ?",
    excerpt:
      "Tu n'avais jusque-là peut-être jamais entendu parler de ce métier ! Découvre le rôle d'une doula et comment elle peut t'accompagner dans ton chemin de maternité.",
    date: "2024-12-15",
    author: "Joanne",
    category: "Découverte",
    readTime: "5 min",
    metaDescription:
      "Qu'est-ce qu'une doula ? Rôle, différences avec une sage-femme, et comment une doula accompagne les futures mamans à Châtillon (92).",
    content: `Tu n'avais jusque-là peut-être jamais entendu parler de ce métier !

Étymologiquement, le mot « doula » vient du grec ancien et signifie « femme esclave ». Aujourd'hui, le rôle des doulas a bien sûr évolué et pourrait se définir comme une personne au service de la femme enceinte, et même de sa famille : la doula est là pour apporter un soutien émotionnel et logistique au cours de la grossesse, pendant l'accouchement et durant plusieurs semaines après la naissance.

## Le rôle de la doula

La doula n'a pas de rôle médical. Elle ne remplace ni la sage-femme, ni le médecin, ni aucun autre professionnel de santé. Son rôle est complémentaire : elle apporte une présence continue, un soutien émotionnel et une écoute bienveillante.

**Écoute, présence, empathie et bienveillance** sont les maîtres mots de ma pratique.

Tu as souvent des interrogations ou des réflexions à partager. Je suis là pour accueillir tes doutes et répondre aux questions qui pourront éclairer tes choix, sans jugement.

Je ne te donnerai jamais d'avis médical. Mon rôle est d'être à l'écoute de tes besoins, d'accueillir de manière inconditionnelle ce qui se présente à toi, émotionnellement, et de soutenir tes choix.

## En pratique, comment se passe un rendez-vous ?

J'ai aussi dans ma boîte à outils des sujets à te proposer selon le stade de ta grossesse ou si tu es en post-partum. Je suis celle qui pourra t'apporter une aide logistique pour préparer des repas adaptés à tes besoins, pallier l'absence d'aide auprès des aînés, préparer la valise de maternité…

Nos rendez-vous peuvent aussi être l'occasion de te mobiliser, tester des positions pour soulager le poids du ventre, ou tout simplement profiter d'un moment dans mes rebozos…

L'objectif est que nos échanges te permettent de vivre plus sereinement cette période de transformation et de gagner confiance en toi.

## Doula vs sage-femme : quelle différence ?

La sage-femme assure le suivi médical de ta grossesse et de ton accouchement. Elle pratique des actes médicaux (examens, échographies, prescriptions). La doula, elle, se concentre sur le soutien émotionnel et pratique. Les deux sont complémentaires.

Mon accompagnement est non médical, non thérapeutique et complémentaire du suivi médical assuré par un professionnel de santé.

## Et on parle de quoi ?

La liste des sujets que l'on abordera ensemble est infinie et surtout imprévisible selon ce qui se présente à toi. Voici quelques sujets récurrents :

**En attendant bébé :** lieux d'accouchement, projet de naissance, questionnements et doutes, anticiper l'arrivée de bébé (logistique, fratrie, couple), physiologie de la grossesse et de l'accouchement.

**Quand bébé est là :** besoins du nouveau-né, alimentation de bébé et de maman, soutien à l'allaitement, organisation familiale, sommeil, difficultés maternelles potentielles.

**RDV Doula à domicile : 90€ pour 1h30**

Je suis signataire de la charte de l'association Doulas de France. J'interviens à domicile à Châtillon et dans les communes voisines.`,
  },
  {
    slug: "massage-rebozo-bienfaits-grossesse",
    title: "Le massage Rebozo : un moment de douceur et de lâcher prise",
    excerpt:
      "Le rebozo est un châle d'origine mexicaine utilisé traditionnellement par les sage-femmes. Découvre ses bienfaits pendant la grossesse et en post-partum.",
    date: "2024-11-20",
    author: "Joanne",
    category: "Bien-être",
    readTime: "4 min",
    metaDescription:
      "Découvre le massage Rebozo : enveloppement traditionnel mexicain pour femmes enceintes et jeunes mamans. Bienfaits, déroulement et tarifs à Châtillon (92).",
    content: `Le rebozo est un châle d'origine mexicaine utilisé traditionnellement par les sage-femmes. Son tissage particulier lui confère à la fois robustesse et souplesse : le combo parfait pour envelopper, bercer et détendre le corps.

## Présence, douceur, bercements, soutien

Un massage rebozo est selon moi la projection physique de ce que peut t'apporter une doula : je t'enveloppe et je te berce dans mes tissus avec douceur et lenteur pour t'apporter du soutien, de la bienveillance… et qu'enfin tu t'apaises, tu t'allèges de tout ce que tu portes (physiquement, mais pas que !).

Le massage commence par un temps d'échange et dure 1h30. Le massage se pratique habillée. C'est un réel moment de détente et de lâcher prise pour le corps et l'esprit, un temps pour toi.

Lors de mes accompagnements doula, je propose de tester les effets du rebozo (inclus dans le rdv). Resserrage simple du bassin sur demande.

## Pendant la grossesse

**Accompagner le corps dans sa transformation.**

Un massage rebozo pendant la grossesse permet d'apporter du confort et de la légèreté à ce corps qui se transforme : poids du ventre, bassin peu mobile, jambes lourdes… À l'approche de l'accouchement, il accompagne symboliquement la femme vers la grande ouverture du bassin.

Nous pouvons également explorer ensemble des positions qui te soulageront au cours de l'accouchement (prêt de rebozo offert !).

## Après la naissance

**Prendre soin de soi, se retrouver, se recentrer.**

Un massage rebozo en post-partum peut être proposé rapidement après l'accouchement, sauf en cas de césarienne. C'est souvent le premier temps pour soi que la femme s'accorde après la naissance de bébé.

Idéal pour un resserrage du bassin et détendre ces bras qui portent bébé en permanence ! Il est tout à fait possible de bercer maman et bébé ensemble pour un temps suspendu dans les rebozos.

## Et au-delà de la maternité

Je propose des moments de bien-être et de détente profonde dans mes rebozos. Un temps pour toi qui peut accompagner les étapes clés de ta maternité : avant ton accouchement, après la naissance, et plus globalement quand tu ressens le besoin de te recentrer, de fermer symboliquement un chapitre et être prête à en ouvrir un nouveau.

**Massage Rebozo à domicile : 110€ pour 1h30**`,
  },
  {
    slug: "recit-de-naissance-yemoya",
    title: "Récit de naissance : préserver les souvenirs de ta maternité",
    excerpt:
      "Le temps efface les souvenirs et les émotions. Découvre comment un récit de naissance audio peut préserver l'histoire de ton accouchement pour la vie.",
    date: "2024-10-08",
    author: "Joanne",
    category: "Services",
    readTime: "4 min",
    metaDescription:
      "Récit de naissance audio YEMOYA : enregistrement professionnel de ton histoire de maternité. Préserve tes souvenirs pour la vie. Doula à Châtillon (92).",
    content: `Qui n'a jamais imaginé enregistrer l'histoire de son accouchement au micro de Clémentine Galey, créatrice du podcast Bliss ?

En tant que doula, je propose d'enregistrer des récits intimes de naissance et de maternité, car le temps efface les souvenirs et les émotions.

## Pourquoi enregistrer ton récit ?

- **Préserver les souvenirs** avant qu'ils ne s'effacent
- **Créer un enregistrement** pour que ton enfant puisse écouter l'histoire de sa naissance
- **Permettre de verbaliser** et cheminer à travers ton parcours unique et tes émotions

Cet enregistrement, c'est pour la vie, comme le premier doudou de ton enfant que tu conserveras précieusement.

## YEMOYA : les voix des mères prennent vie

YEMOYA est le nom d'une divinité mythologique Yoruba associée à l'eau et à la maternité. La référence lie les eaux de la grossesse à la transformation maternelle.

## Les formules

### Enregistrement en visio — 250€
- Rendez-vous préparatoire
- Enregistrement sur plateforme professionnelle
- Coffret USB personnalisé livré à domicile

### Enregistrement à domicile — 300€
- Rendez-vous préparatoire (vidéo/téléphone)
- Matériel professionnel apporté à domicile
- Séance d'enregistrement à domicile
- Coffret USB personnalisé
- (+ frais de déplacement si >20km)

### Rebozo & Enregistrement à domicile — 360€
- Rendez-vous préparatoire
- Visite professionnelle à domicile
- Moment de bien-être rebozo
- Séance d'enregistrement
- Coffret USB personnalisé
- (+ frais de déplacement si >20km)

L'enregistrement du co-parent est disponible avec un tarif spécial. Le rebozo peut précéder l'enregistrement pour un recentrage émotionnel.`,
  },
  {
    slug: "cuisine-postnatale-prendre-soin-de-soi",
    title: "La cuisine postnatale : nourrir le corps et l'âme après la naissance",
    excerpt:
      "Après l'accouchement, ton corps a besoin de se restaurer. Découvre comment la cuisine postnatale peut t'aider à traverser cette période avec plus de douceur.",
    date: "2024-09-12",
    author: "Joanne",
    category: "Post-partum",
    readTime: "3 min",
    metaDescription:
      "Cuisine postnatale : repas chauds, nourrissants et réconfortants adaptés au post-partum. Service de doula à Châtillon (92).",
    content: `Après la naissance de ton bébé, ton corps a traversé un véritable marathon. Il a besoin d'être nourri, réchauffé, réconforté. C'est tout l'objectif de la cuisine postnatale.

## Pourquoi la cuisine postnatale ?

Dans de nombreuses traditions à travers le monde, les jeunes mères sont entourées et nourries pendant les premières semaines après la naissance. Des repas chauds, épicés, nourrissants sont préparés spécialement pour elles.

En France, on a un peu perdu cette tradition. Pourtant, bien manger en post-partum, c'est :

- **Favoriser la récupération** physique après l'accouchement
- **Soutenir la lactation** si tu allaites
- **Apporter de l'énergie** dans cette période de nuits courtes
- **S'offrir un moment de réconfort** dans le tourbillon des premiers jours

## Ce que je te propose

Pour échanger et cuisiner avec moi des plats sains et bios adaptés aux besoins du post-partum. Des repas chauds, nourrissants et réconfortants pour prendre soin de toi pendant cette période si particulière.

- Plats sains et bios adaptés au post-partum
- Compatibles avec l'allaitement si besoin
- Options sans PLV, sans gluten possibles
- Préparés à domicile avec toi ou pour toi
- Recettes inspirées des traditions du monde
- Un moment d'échange et de partage en cuisinant

## Un moment de partage

Au-delà de la nourriture, c'est aussi un moment pour toi. On échange, on cuisine ensemble (ou je cuisine pour toi), on prend le temps. Dans un post-partum souvent intense, ce temps suspendu fait du bien.

**Cuisine postnatale à domicile : sur devis (3h)**`,
  },
  {
    slug: "preparer-projet-naissance",
    title: "Comment réfléchir à ton projet de naissance ?",
    excerpt:
      "Le projet de naissance est un outil précieux pour communiquer tes souhaits à l'équipe médicale. Voici comment le rédiger.",
    date: "2024-08-05",
    author: "Joanne",
    category: "Grossesse",
    readTime: "6 min",
    metaDescription:
      "Guide complet pour rédiger ton projet de naissance avec l'aide d'une doula à Châtillon (92).",
    content: `Le projet de naissance est un document dans lequel tu exprimes tes souhaits pour l'accouchement et les premiers moments avec ton bébé. C'est un outil de communication avec l'équipe médicale, pas un contrat figé.

## Pourquoi rédiger un projet de naissance ?

Rédiger un projet de naissance te permet de :

- **T'informer** sur les différentes options possibles
- **Réfléchir** à ce qui est important pour toi
- **Communiquer** tes souhaits à l'équipe médicale
- **Te sentir actrice** de ton accouchement
- **Ouvrir le dialogue** avec ton/ta partenaire

## Que mettre dans son projet de naissance ?

### L'environnement
- Luminosité (tamisée, naturelle)
- Musique ou silence
- Personnes présentes dans la salle
- Liberté de mouvement

### La gestion de la douleur
- Tes préférences concernant la péridurale
- Méthodes naturelles souhaitées (respiration, bain, ballon, positions)
- Ton souhait d'être informée avant tout acte

### L'accouchement
- Positions souhaitées
- Contact peau à peau immédiat
- Clampage tardif du cordon
- Qui coupe le cordon

### Les premiers moments
- Mise au sein précoce
- Soins du bébé en ta présence
- Allaitement ou biberon

## Quelques pistes

1. **Reste flexible** : un projet de naissance n'est pas gravé dans le marbre. L'accouchement est imprévisible et c'est normal.
2. **Informe-toi** : plus tu seras informée, plus tes choix seront éclairés.
3. **Parles-en à ton/ta partenaire** : il ou elle sera ton premier soutien le jour J.
4. **Discutes-en avec ta sage-femme** : elle pourra te guider sur ce qui est possible dans ta maternité.
5. **Fais-toi accompagner** : c'est exactement le type de sujet que nous abordons lors de nos rendez-vous doula.

En tant que doula, je t'accompagne dans la rédaction de ton projet de naissance lors de nos rendez-vous à domicile.`,
  },
  {
    slug: "choisir-lieu-accouchement",
    title: "Maternité, maison de naissance ou domicile : comment choisir ?",
    excerpt:
      "Le choix du lieu d'accouchement est une décision importante. Tour d'horizon des options possibles pour faire un choix éclairé.",
    date: "2024-07-10",
    author: "Joanne",
    category: "Grossesse",
    readTime: "6 min",
    metaDescription:
      "Maternité, maison de naissance ou domicile : guide pour choisir ton lieu d'accouchement avec l'aide d'une doula à Châtillon (92).",
    content: `Le choix du lieu d'accouchement est une des premières grandes décisions de ta grossesse. Il n'y a pas de choix universel — seulement celui qui te correspond le mieux.

## Les différentes options

### La maternité (hôpital ou clinique)
C'est le choix le plus fréquent en France. Les maternités sont classées en 3 niveaux :

- **Niveau 1** : grossesses sans complications, ambiance souvent plus intime
- **Niveau 2** : dispose d'un service de néonatologie
- **Niveau 3** : dispose d'un service de réanimation néonatale

**Avantages** : sécurité médicale maximale, péridurale disponible, équipe médicale sur place 24h/24.

### La maison de naissance
En France, les maisons de naissance sont des structures gérées par des sage-femmes, attenantes à une maternité. Elles offrent un cadre plus intime et physiologique.

**Avantages** : environnement chaleureux, accompagnement personnalisé, respect du rythme physiologique, proximité d'une maternité en cas de besoin.

### L'accouchement à domicile (AAD)
L'accouchement à domicile est accompagné par une sage-femme libérale formée. C'est un choix qui demande une grossesse sans complications et une bonne préparation.

**Avantages** : environnement familier, intimité totale, liberté de mouvement, présence des aînés possible.

## Comment choisir ?

### Pose-toi les bonnes questions
- Qu'est-ce qui est le plus important pour moi ? (sécurité, intimité, liberté...)
- Comment j'imagine mon accouchement idéal ?
- Quelles sont mes peurs ?
- De quoi ai-je besoin pour me sentir en sécurité ?

### Visite les lieux
N'hésite pas à visiter plusieurs maternités. L'ambiance, l'accueil, les pratiques varient beaucoup d'un lieu à l'autre.

### Parles-en
Avec ta sage-femme, ton/ta partenaire, et ta doula. Nous pouvons explorer ensemble les différentes options lors de nos rendez-vous à domicile.

## Mon rôle en tant que doula

Quel que soit ton choix de lieu d'accouchement, je suis là pour t'accompagner. Mon rôle est de t'informer sur les options, de te soutenir dans ta réflexion, et de respecter ta décision. Jamais de jugement, toujours de l'écoute.`,
  },
];

export function getPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}

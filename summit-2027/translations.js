/**
 * NorthBridge CyberAI Summit 2027 — Bilingual dictionaries (FR primary / EN)
 * Source of facts: NorthBridge_CyberAI_Summit_2027_Dossier_Final (16 December 2026).
 * Every key must exist in both `fr` and `en`.
 */
window.NB_SUMMIT_TRANSLATIONS = {};

window.NB_SUMMIT_TRANSLATIONS.fr = {
  meta: {
    title: 'NorthBridge CyberAI Summit 2027 — L’avenir de la cybersécurité à l’ère de l’IA',
    description: 'NorthBridge CyberAI Summit 2027 : samedi 30 et dimanche 31 janvier 2027 à l’Hôtel Barceló Tanger. Conférences, Talk & Show Project, Hackathon « L’IA contre la fraude numérique » et CTF « Opération NorthBridge ».'
  },
  skip: 'Aller au contenu principal',
  brand: { name: 'NorthBridge', tagline: 'Tech that connects', summit: 'CyberAI Summit 2027' },
  nav: {
    home: 'Accueil',
    program: 'Programme',
    competitions: 'Compétitions',
    talkShow: 'Talk & Show',
    register: 'Inscription & Sélection',
    volunteers: 'Bénévoles',
    team: 'Équipe & Pôles',
    partners: 'Partenaires',
    venue: 'Lieu & Budget',
    faq: 'FAQ',
    speakers: 'Intervenants',
    back: '← Retour au site NorthBridge',
    menuOpen: 'Ouvrir le menu',
    menuClose: 'Fermer le menu',
    lang: 'Changer de langue',
    theme: 'Basculer le mode clair / sombre',
    instagram: 'Instagram NorthBridge',
    mainNav: 'Navigation principale'
  },
  notice: {
    label: 'Scénario de planification',
    text: 'Document établi le 16 décembre 2026. Projet événementiel simulé, élaboré dans des conditions réalistes d’organisation : les partenaires, sponsors et intervenants cités sont ceux visés dans le scénario du projet. Les annonces publiques restent conditionnées à la signature des conventions et à la confirmation du plan d’implantation de l’hôtel.'
  },
  hero: {
    badge: 'Tanger, Maroc · Samedi 30 & dimanche 31 janvier 2027',
    titleTop: 'NorthBridge',
    titleMain: 'CyberAI Summit 2027',
    headline: 'L’avenir de la cybersécurité à l’ère de l’IA',
    subtitle: 'Conférences, Talk & Show Project, Hackathon et CTF — Hôtel Barceló Tanger',
    desc: 'Deux jours à Tanger pour connecter étudiants, établissements et entreprises : conférences et table ronde le samedi, Hackathon « L’IA contre la fraude numérique » et CTF « Opération NorthBridge » le dimanche. 520 participants minimum, 24 équipes, 15 stands et 21 000 DH de prix.',
    dateLabel: 'Dates',
    dateValue: 'Samedi 30 & dimanche 31 janvier 2027',
    venueLabel: 'Lieu',
    venueValue: 'Hôtel Barceló Tanger — 43 Avenue Mohammed VI, Tanger',
    ctaRegister: 'S’inscrire maintenant',
    ctaProgram: 'Voir le programme',
    ctaVolunteer: 'Devenir bénévole',
    cdTitle: 'Ouverture des portes — 30 janvier 2027, 08:30 (heure du Maroc)',
    cdDays: 'Jours',
    cdHours: 'Heures',
    cdMin: 'Minutes',
    cdSec: 'Secondes',
    cdLive: 'L’événement a commencé — bienvenue !',
    emblemName: 'NorthBridge',
    emblemSub: 'Tech that connects · Where events become opportunities',
    chip1: 'CTF « Opération NorthBridge »',
    chip2: 'Hackathon « L’IA contre la fraude numérique »',
    chip3: '21 000 DH de prix',
    liveLabel: 'Temps forts',
    liveItems: [
      'Jour 1 — conférences, étude de cas et table ronde',
      'Talk & Show Project — 5 à 8 projets étudiants sur les stands',
      'Jour 2 — Hackathon (Salle 1) et CTF (Salle 2)',
      '18 000 DH de billetterie · 520 participants attendus',
      'Remise des prix — 21 000 DH financés par les sponsors'
    ]
  },
  stats: [
    { value: '520+', label: 'Participants prévus', sub: '400 le samedi + 120 le dimanche' },
    { value: '600', label: 'Capacité annoncée', sub: 'Format conférence · 4 espaces' },
    { value: '24', label: 'Équipes en compétition', sub: '12 Hackathon + 12 CTF · 120 participants' },
    { value: '21 000 DH', label: 'De prix à gagner', sub: 'Financés directement par les sponsors' },
    { value: '15', label: 'Stands & Talk & Show', sub: '5 à 8 projets étudiants · 2 stands inclus Gold' }
  ],
  program: {
    eyebrow: 'Programme',
    title: 'Programme interactif — Jour 1 & Jour 2',
    subtitle: 'Filtrez par jour et par parcours, puis ajoutez chaque session à votre calendrier (.ics). Le Jour 1 se déroule en grande salle ; le Jour 2 en parallèle entre la Salle 1 (Hackathon) et la Salle 2 (CTF).',
    filterDayLabel: 'Jour',
    filterTrackLabel: 'Parcours',
    dayAll: 'Tous les jours',
    day1: 'Jour 1 · Conférences',
    day2: 'Jour 2 · Compétitions',
    trackAll: 'Tous les parcours',
    trackAi: 'IA',
    trackCyber: 'Cyber',
    trackCore: 'Plénière',
    trackShow: 'Talk & Show',
    day1Label: 'Samedi 30 janvier 2027 · Conférences et Talk & Show Project',
    day1Venue: 'Grande salle',
    day2Label: 'Dimanche 31 janvier 2027 · Hackathon (Salle 1) et CTF (Salle 2)',
    day2Venue: 'Salle 1 · Hackathon — Salle 2 · CTF',
    empty: 'Aucune session ne correspond à ce filtre.',
    addCal: 'Ajouter au calendrier',
    addCalAria: 'Télécharger la session au format calendrier (.ics)',
    speakersCta: 'Voir les intervenants, jurys et mentors',
    sessions: [
      { id: 'd1-01', day: 'day1', date: '2027-01-30', start: '08:30', end: '09:00', track: 'core', sig: false, title: 'Accueil des participants', desc: 'Point d’accueil à l’entrée de l’hôtel, contrôle du QR Code et remise des badges.', speaker: '' },
      { id: 'd1-02', day: 'day1', date: '2027-01-30', start: '09:00', end: '09:30', track: 'core', sig: false, title: 'Cérémonie d’ouverture', desc: 'Ouverture officielle du NorthBridge CyberAI Summit 2027.', speaker: '' },
      { id: 'd1-03', day: 'day1', date: '2027-01-30', start: '09:30', end: '10:15', track: 'cyber', sig: false, title: 'Keynote — Les menaces en 2027, quand l’IA attaque', desc: 'Les menaces informatiques et les attaques pilotées par l’IA en 2027.', speaker: 'Représentant de la DGSSI' },
      { id: 'd1-04', day: 'day1', date: '2027-01-30', start: '10:15', end: '10:45', track: 'core', sig: false, title: 'Pause-café (offerte)', desc: 'Offerte pour environ 450 personnes, avec la contribution en nature d’un traiteur partenaire.', speaker: '' },
      { id: 'd1-05', day: 'day1', date: '2027-01-30', start: '10:45', end: '11:30', track: 'ai', sig: false, title: 'Conférence — L’IA au service de la défense (détection, SOC)', desc: 'Détection, SOC et IA appliquée à la défense.', speaker: 'Ali El Azzouzi · Dataprotect (ou un responsable de son SOC)' },
      { id: 'd1-06', day: 'day1', date: '2027-01-30', start: '11:30', end: '12:00', track: 'core', sig: false, title: 'Questions & Réponses', desc: 'Échanges ouverts avec les conférenciers.', speaker: '' },
      { id: 'd1-07', day: 'day1', date: '2027-01-30', start: '12:00', end: '13:00', track: 'core', sig: false, title: 'Pause déjeuner libre', desc: 'Déjeuner libre, à la charge des participants.', speaker: '' },
      { id: 'd1-08', day: 'day1', date: '2027-01-30', start: '13:00', end: '13:45', track: 'cyber', sig: false, title: 'Étude de cas — Attaques contre de grandes organisations', desc: 'Retour d’expérience sur des attaques réelles contre de grandes organisations.', speaker: 'Ali El Azzouzi · Dataprotect (ou un responsable de son SOC)' },
      { id: 'd1-09', day: 'day1', date: '2027-01-30', start: '13:45', end: '14:30', track: 'ai', sig: false, title: 'Table ronde — Université, entreprises et institutions face à l’IA', desc: 'Université, entreprises et institutions face aux transformations de l’IA.', speaker: 'Pr. Saiida Lazaar · ENSA Tanger' },
      { id: 'd1-10', day: 'day1', date: '2027-01-30', start: '14:30', end: '15:30', track: 'show', sig: false, title: 'Career Corner & Networking', desc: 'Rencontres entre recruteurs, entreprises et participants.', speaker: '' },
      { id: 'd1-11', day: 'day1', date: '2027-01-30', start: '15:30', end: '16:30', track: 'show', sig: true, title: 'Exposition des projets étudiants — Talk & Show Project (sur les stands)', desc: 'Entre 5 et 8 projets étudiants présentés sur les stands du foyer.', speaker: 'Foyer · 15 stands' },
      { id: 'd1-12', day: 'day1', date: '2027-01-30', start: '16:30', end: '17:00', track: 'core', sig: false, title: 'Remise des certificats et cadeaux aux conférenciers', desc: 'Certificat de reconnaissance, papier et numérique, remis aux conférenciers et intervenants.', speaker: '' },
      { id: 'd2-01', day: 'day2', date: '2027-01-31', start: '08:30', end: '09:00', track: 'core', sig: false, title: 'Accueil et installation', desc: 'Accueil des 120 compétiteurs : Hackathon (Salle 1) et CTF (Salle 2).', speaker: '' },
      { id: 'd2-02', day: 'day2', date: '2027-01-31', start: '09:00', end: '09:30', track: 'ai', sig: false, title: 'Hackathon — Lancement du défi', desc: '« L’IA contre la fraude numérique » : 12 équipes, 3 parcours.', speaker: 'Salle 1' },
      { id: 'd2-03', day: 'day2', date: '2027-01-31', start: '09:00', end: '09:30', track: 'cyber', sig: false, title: 'CTF — Ouverture de la plateforme CTFd', desc: '« Opération NorthBridge » : 12 équipes, environ 20 épreuves.', speaker: 'Salle 2' },
      { id: 'd2-04', day: 'day2', date: '2027-01-31', start: '09:30', end: '13:00', track: 'ai', sig: false, title: 'Hackathon — Développement avec mentors', desc: '7 mentors guident les équipes sans réaliser le projet à leur place.', speaker: 'Salle 1' },
      { id: 'd2-05', day: 'day2', date: '2027-01-31', start: '09:30', end: '13:00', track: 'cyber', sig: false, title: 'CTF — Épreuves (Web, Crypto, Forensics, IA)', desc: 'Épreuves de 09:30 à 13:00, puis suite à 14:00.', speaker: 'Salle 2' },
      { id: 'd2-06', day: 'day2', date: '2027-01-31', start: '13:00', end: '14:00', track: 'core', sig: false, title: 'Déjeuner sur place — box lunch offert', desc: 'Environ 155 repas : 120 participants + encadrement et organisation.', speaker: '' },
      { id: 'd2-07', day: 'day2', date: '2027-01-31', start: '14:00', end: '15:30', track: 'ai', sig: false, title: 'Hackathon — Développement et finalisation', desc: 'Dernière phase de développement avant les présentations.', speaker: 'Salle 1' },
      { id: 'd2-08', day: 'day2', date: '2027-01-31', start: '14:00', end: '15:30', track: 'cyber', sig: false, title: 'CTF — Suite des épreuves', desc: 'Suite des épreuves avant le gel du classement.', speaker: 'Salle 2' },
      { id: 'd2-09', day: 'day2', date: '2027-01-31', start: '15:30', end: '16:00', track: 'ai', sig: false, title: 'Hackathon — Préparation des présentations', desc: 'Préparation du pitch de 5 minutes et des questions du jury.', speaker: 'Salle 1' },
      { id: 'd2-10', day: 'day2', date: '2027-01-31', start: '15:30', end: '16:00', track: 'cyber', sig: false, title: 'CTF — Gel du classement', desc: 'Le classement est figé ; correction et validation des résultats.', speaker: 'Salle 2' },
      { id: 'd2-11', day: 'day2', date: '2027-01-31', start: '16:00', end: '18:00', track: 'ai', sig: false, title: 'Hackathon — Pitchs devant le jury (5 min + 3 min de questions)', desc: 'Chaque équipe présente son prototype puis répond aux questions du jury.', speaker: 'Salle 1' },
      { id: 'd2-12', day: 'day2', date: '2027-01-31', start: '16:00', end: '18:00', track: 'cyber', sig: false, title: 'CTF — Correction et validation des résultats', desc: 'Vérification des flags et validation du classement final.', speaker: 'Salle 2' },
      { id: 'd2-13', day: 'day2', date: '2027-01-31', start: '18:00', end: '18:30', track: 'core', sig: false, title: 'Délibération du jury', desc: 'Le jury du Hackathon délibère ; le classement CTF est validé.', speaker: '' },
      { id: 'd2-14', day: 'day2', date: '2027-01-31', start: '18:30', end: '19:00', track: 'core', sig: false, title: 'Remise des prix', desc: '21 000 DH de prix financés par les sponsors, trophées et certificats de victoire.', speaker: '' },
      { id: 'd2-15', day: 'day2', date: '2027-01-31', start: '19:00', end: '19:30', track: 'core', sig: false, title: 'Clôture', desc: 'Fin du NorthBridge CyberAI Summit 2027.', speaker: '' }
    ]
  },
  people: {
    eyebrow: 'Intervenants',
    title: 'Experts, jury, équipe CTF et mentors',
    subtitle: 'Trois experts pour les conférences du Jour 1, un jury de 3 membres pour le Hackathon, une équipe technique dédiée au CTF et 7 mentors pour les équipes.',
    note: 'Intervenants visés dans le scénario de planification — présence à confirmer avant toute annonce publique.',
    confirmBadge: 'À confirmer',
    tabs: { experts: 'Experts — Jour 1', jury: 'Jury du Hackathon', ctf: 'Équipe technique CTF', mentors: 'Mentors (7)' },
    groups: {
      experts: {
        title: 'Experts et conférenciers — Jour 1',
        sub: 'Grande salle · conférences, étude de cas et table ronde',
        items: [
          { name: 'Un représentant de la DGSSI', role: 'Expert 1 — Menaces & cyberdéfense', org: 'DGSSI', focus: 'Menaces informatiques, stratégies nationales et cyberdéfense au Maroc.', tag: 'À confirmer' },
          { name: 'Ali El Azzouzi', role: 'Expert 2 — Attaques réelles & IA défensive', org: 'Dataprotect (ou un responsable de son SOC)', focus: 'Attaques réelles, sécurité des systèmes et IA appliquée à la défense.', tag: '' },
          { name: 'Pr. Saiida Lazaar', role: 'Experte 3 — Formation & métiers', org: 'ENSA Tanger — coordinatrice de la filière Génie Cybersécurité', focus: 'Formation, parcours académiques et métiers de la cybersécurité.', tag: '' }
        ]
      },
      jury: {
        title: 'Jury du Hackathon (3 membres)',
        sub: 'Évaluation des pitchs du dimanche 16:00 – 18:00, délibération 18:00 – 18:30',
        items: [
          { name: 'Pr. Ikram Ben Abdel Ouahab', role: 'Présidente du jury', org: 'FST Tanger', focus: 'Superviser l’évaluation, apprécier la qualité scientifique et technique. Siège uniquement dans le jury, pas mentor.', tag: '' },
          { name: 'Professionnel de la cybersécurité', role: 'Membre du jury', org: 'Proposé par CIH Bank', focus: 'Évaluer la sécurité et la qualité technique des prototypes.', tag: 'À confirmer' },
          { name: 'Un représentant de Cires Technologies', role: 'Membre du jury', org: 'Cires Technologies', focus: 'Évaluer l’innovation, la faisabilité et la pertinence marché.', tag: 'À confirmer' }
        ]
      },
      ctf: {
        title: 'Équipe technique du CTF',
        sub: 'Plateforme CTFd, challenges et déroulement de la compétition (Salle 2)',
        items: [
          { name: 'Responsable technique', role: 'Responsable technique CTF', org: 'Club AKASEC', focus: 'Plateforme, organisation technique et déroulement de la compétition.', tag: '' },
          { name: 'Expert 1 — sécurité offensive / Web', role: 'Challenges Web', org: 'NearSecure ou Dataprotect', focus: 'Préparer et valider les challenges Web.', tag: '' },
          { name: 'Expert 2 — cryptographie & forensics', role: 'Épreuves crypto et forensics', org: 'SecDojo', focus: 'Préparer et valider les épreuves crypto et forensics.', tag: '' }
        ]
      },
      mentors: {
        title: 'Mentors du Hackathon (7)',
        sub: '4 enseignants universitaires + 3 experts d’entreprises sponsors, pour 12 équipes',
        items: [
          { name: 'Pr. Anouar Abdelhakim Boudhir', role: 'Enseignant mentor', org: 'FST Tanger', focus: 'Encadrement universitaire des équipes.', tag: '' },
          { name: 'Enseignant de la FST à désigner', role: 'Enseignant mentor', org: 'FST Tanger', focus: 'Second encadrant académique de la FST Tanger.', tag: 'À désigner' },
          { name: 'Pr. Manar Kassou', role: 'Enseignante mentor', org: 'EST Tétouan', focus: 'Encadrement universitaire des équipes.', tag: '' },
          { name: 'Pr. Saiida Lazaar', role: 'Enseignante mentor', org: 'ENSA Tanger', focus: 'Encadrement universitaire des équipes.', tag: '' },
          { name: 'Expert SOC / cybersécurité', role: 'Mentor expert', org: 'Dataprotect', focus: 'Conseils sécurité, détection et SOC.', tag: '' },
          { name: 'Expert sécurité offensive', role: 'Mentor expert', org: 'NearSecure', focus: 'Conseils en sécurité offensive et applicative.', tag: '' },
          { name: 'Expert développement & innovation', role: 'Mentor expert', org: 'Cires Technologies', focus: 'Conseils produit, développement et innovation.', tag: '' }
        ],
        rule: 'Règle de séparation : le jour 2, chaque personne n’a qu’un seul rôle — mentor, jury ou équipe CTF. Un jury n’a jamais mentoré les équipes qu’il évalue. Les mentors orientent sans réaliser le projet à la place des équipes.'
      }
    }
  },
  comp: {
    eyebrow: 'Compétitions',
    title: 'Deux compétitions, 24 équipes, 21 000 DH de prix',
    subtitle: 'Le dimanche 31 janvier, chaque participant choisit une seule compétition : Hackathon (Salle 1) ou CTF (Salle 2). 12 équipes de 5 par compétition, soit 120 participants.',
    ctf: {
      tag: 'Jour 2 · Salle 2 · 12 équipes × 5 = 60 participants',
      title: 'CTF « Opération NorthBridge »',
      desc: 'Scénario : une entreprise fictive de Tanger, NorthTech, a subi une cyberattaque. Chaque équipe enquête, exploite les failles et récupère des « flags » pour marquer des points sur CTFd.',
      facts: [
        { k: 'Équipes', v: '12 équipes × 5 participants (60 participants)' },
        { k: 'Durée', v: 'Épreuves 09:30 – 15:30 · gel du classement à 15:30' },
        { k: 'Épreuves', v: 'Environ 20 (5 par catégorie) : 40 % faciles, 40 % moyennes, 20 % difficiles' },
        { k: 'Plateforme', v: 'CTFd (logiciel libre), confirmée' },
        { k: 'Encadrement', v: 'Responsable technique (club AKASEC) + 2 experts' },
        { k: 'Égalité', v: 'L’équipe qui a validé sa dernière épreuve en premier gagne' }
      ],
      catsTitle: '4 catégories',
      cats: [
        { name: 'Web', desc: 'Trouver une faille dans le site de l’entreprise (ex. contourner une authentification).' },
        { name: 'Cryptographie', desc: 'Déchiffrer des messages : chiffrements simples, puis plus difficiles.' },
        { name: 'Forensics', desc: 'Analyser des journaux et une capture réseau pour reconstituer l’attaque.' },
        { name: 'IA', desc: 'Manipuler un assistant virtuel (injection de prompt).' }
      ],
      flagLabel: 'Format des flags',
      rulesTitle: 'Règles',
      rules: [
        'Attaques autorisées uniquement sur les machines de la compétition.',
        'Aucune collaboration entre équipes.',
        'Charte signée par chaque participant.',
        'Indices possibles avec pénalité de points.',
        'Classement calculé automatiquement ; en cas d’égalité, la dernière épreuve validée en premier gagne.'
      ]
    },
    hack: {
      tag: 'Jour 2 · Salle 1 · 12 équipes × 5 = 60 participants',
      title: 'Hackathon « L’IA contre la fraude numérique »',
      desc: 'Les équipes développent un prototype contre la fraude numérique. Bibliothèques libres autorisées ; données publiques et légales uniquement (aucune donnée réelle de personnes). 7 mentors guident les équipes sans réaliser le projet à leur place.',
      facts: [
        { k: 'Équipes', v: '12 équipes × 5 participants (60 participants), un seul parcours par équipe' },
        { k: 'Développement', v: '09:30 – 15:30 avec mentors' },
        { k: 'Rendu & pitchs', v: 'Préparation 15:30 – 16:00 · pitchs 16:00 – 18:00' },
        { k: 'Format du pitch', v: '5 minutes de présentation + 3 minutes de questions par équipe' },
        { k: 'Mentors', v: '7 mentors : 4 enseignants + 3 experts sponsors' },
        { k: 'Composition conseillée', v: 'Profil IA, développeur, profil sécurité, design/présentation, chef de projet' }
      ],
      tracksTitle: '3 parcours',
      problemLabel: 'Problème',
      deliverableLabel: 'Livrable',
      tracks: [
        { tag: 'Parcours A', name: 'Phishing', problem: 'Messages et liens frauduleux.', deliverable: 'Un prototype qui détecte un message frauduleux.' },
        { tag: 'Parcours B', name: 'Deepfake', problem: 'Images et voix truquées.', deliverable: 'Un prototype qui détecte la falsification.' },
        { tag: 'Parcours C', name: 'Sensibilisation', problem: 'Les utilisateurs ne savent pas se protéger.', deliverable: 'Une application ou un jeu qui enseigne les bons réflexes.' }
      ],
      evalTitle: 'Critères d’évaluation',
      eval: [
        { name: 'Innovation et créativité', weight: 25 },
        { name: 'Qualité technique', weight: 25 },
        { name: 'Pertinence du projet', weight: 20 },
        { name: 'Utilisation de l’IA et sécurité de la solution', weight: 15 },
        { name: 'Présentation et pitch', weight: 15 }
      ]
    },
    prizesEyebrow: 'Récompenses',
    prizesTitle: '21 000 DH de prix financés par les sponsors',
    prizesSubtitle: 'Chaque prix porte le nom du sponsor qui le finance, par exemple « Prix CIH Bank du Hackathon ».',
    prizes: [
      { place: '1er prix', comp: 'Hackathon', amount: '6 000 DH', sponsor: 'Prix CIH Bank', trophy: true },
      { place: '1er prix', comp: 'CTF', amount: '6 000 DH', sponsor: 'Prix Dataprotect', trophy: true },
      { place: '2e prix', comp: 'Hackathon', amount: '3 000 DH', sponsor: 'Prix Cires Technologies', trophy: false },
      { place: '2e prix', comp: 'CTF', amount: '3 000 DH', sponsor: 'Prix NearSecure', trophy: false },
      { place: '3e prix', comp: 'Hackathon', amount: '1 500 DH', sponsor: 'Prix GermanLinkIT', trophy: false },
      { place: '3e prix', comp: 'CTF', amount: '1 500 DH', sponsor: 'Prix GermanLinkIT', trophy: false }
    ],
    prizesNote: 'Les prix en argent sont financés directement par les sponsors, en plus de leur package : ils ne passent pas par le budget de NorthBridge. Chaque gagnant reçoit aussi un certificat de victoire ; les 1ers prix remportent un trophée.',
    certsTitle: 'Certificats',
    certs: [
      { who: 'Gagnants CTF et Hackathon', type: 'Certificat de victoire', how: 'Papier (cérémonie) + numérique par e-mail' },
      { who: 'Participants CTF et Hackathon', type: 'Certificat de participation', how: 'Numérique par e-mail' },
      { who: 'Présents aux conférences (Jour 1)', type: 'Certificat de présence', how: 'Numérique par e-mail' },
      { who: 'Conférenciers et intervenants', type: 'Certificat de reconnaissance', how: 'Papier + numérique par e-mail' }
    ]
  },
  talkShow: {
    eyebrow: 'Talk & Show Project',
    title: 'Talk & Show Project — les projets étudiants sur les stands',
    subtitle: 'Le Talk & Show Project met en avant les projets technologiques des étudiants. Ils sont présentés sur les stands du foyer pendant l’exposition du samedi (15:30 – 16:30).',
    badge: 'Jour 1 · Samedi 15:30 – 16:30 · Foyer',
    facts: [
      { k: 'Projets présentés', v: 'Entre 5 et 8, selon les stands réservés aux clubs étudiants' },
      { k: 'Lieu', v: 'Stands du foyer — 15 stands au total (entreprises et clubs étudiants)' },
      { k: 'Créneau', v: 'Samedi 30 janvier 2027 · 15:30 – 16:30' },
      { k: 'Stand', v: '500 DH par club ou entreprise · 2 stands inclus dans les packages Gold' }
    ],
    stepsTitle: 'Comment participer',
    steps: [
      { n: '01', text: 'Chaque club envoie une description de son projet aux organisateurs.' },
      { n: '02', text: 'Les organisateurs retiennent les projets selon leur sérieux et leur lien avec la cybersécurité et l’IA.' },
      { n: '03', text: 'Les projets retenus sont présentés sur les stands du foyer pendant l’exposition du samedi (15:30 – 16:30).' },
      { n: '04', text: 'Entreprises et clubs peuvent réserver un stand : 500 DH, tables, chaises et électricité fournies par l’hôtel.' }
    ],
    standTitle: 'Réserver un stand',
    standDesc: '15 stands au total, pour toute entreprise ou tout club étudiant qui souhaite échanger avec les participants, recruter ou exposer un projet. Hors package, sauf stand inclus pour les 2 sponsors Gold.',
    standPrice: '500 DH / stand',
    standCta: 'Demander un stand',
    note: 'Projets retenus : entre 5 et 8, selon les stands réservés aux clubs étudiants.'
  },
  reg: {
    eyebrow: 'Inscription & Sélection',
    title: 'Inscription, billetterie et badges',
    subtitle: 'Inscription et paiement en ligne sur la plateforme NorthBridge : choix du billet, paiement électronique, confirmation automatique, billet électronique avec QR Code, gestion des inscrits et scan à l’entrée.',
    phases: [
      { step: '01', dates: '20 décembre 2026', title: 'Annonce officielle', desc: 'Lancement de l’annonce officielle de l’événement.' },
      { step: '02', dates: '4 – 15 janvier 2027', title: 'Candidatures & pass Jour 1', desc: 'Dépôt des candidatures des équipes CTF et Hackathon (dossier collectif + CV de chaque membre) et achat des pass Conférences du Jour 1.' },
      { step: '03', dates: '19 janvier 2027', title: 'Résultats de sélection', desc: 'Les résultats de la sélection des équipes sont envoyés par e-mail.' },
      { step: '04', dates: '19 – 25 janvier 2027', title: 'Paiement des équipes retenues', desc: 'Les équipes retenues paient leur pass (50 DH par participant) ; une liste d’attente est prévue en cas de désistement.' },
      { step: '05', dates: '26 – 29 janvier 2027', title: 'Derniers rappels & pass Jour 1', desc: 'Derniers rappels ; les pass Conférences du Jour 1 (30 DH) restent en vente jusqu’au 29 janvier.' },
      { step: '06', dates: '30 – 31 janvier 2027', title: 'Couverture en direct', desc: 'L’événement a lieu à l’Hôtel Barceló Tanger : conférences, Talk & Show Project, Hackathon et CTF.' }
    ],
    timelineNote: 'Conférences du Jour 1 : accès sans sélection sur dossier (inscription et paiement). Compétitions du Jour 2 : sélection sur dossier, critères — compétences techniques, motivation, complémentarité des profils et travail en équipe.',
    pricingTitle: 'Billetterie',
    pricingSub: 'Trois pass, 520 participants attendus, 18 000 DH de recettes prévues',
    pricing: [
      { key: 'conf', name: 'Pass Conférences — Jour 1', price: '30 DH', desc: '400 billets payants minimum. Accès aux conférences, à la pause-café, au Career Corner et à l’exposition Talk & Show Project.', revenue: '12 000 DH prévus' },
      { key: 'hack', name: 'Pass Hackathon — Jour 2', price: '50 DH', desc: '60 participants (12 équipes × 5). Dossier collectif et CV de chaque membre requis ; paiement après sélection.', revenue: '3 000 DH prévus' },
      { key: 'ctf', name: 'Pass CTF — Jour 2', price: '50 DH', desc: '60 participants (12 équipes × 5). Dossier collectif et CV de chaque membre requis ; paiement après sélection.', revenue: '3 000 DH prévus' }
    ],
    pricingNote: 'Total billetterie : 520 participants · 18 000 DH prévus. Les 400 billets du Jour 1 sont payants ; les invités, speakers, partenaires, VIP et bénévoles entrent gratuitement en plus (capacité totale 600).',
    freeTitle: 'Entrée gratuite sur invitation & badges',
    freeNote: 'Invités NORTHBRIDGE, speakers, partenaires et VIP (personnalités invitées officiellement). Accueil à l’entrée de l’hôtel avec contrôle du QR Code. Badges nominatifs en papier pour les 120 compétiteurs, l’encadrement et l’organisation (environ 35 personnes : jury, mentors, équipe CTF, bénévoles, équipe NORTHBRIDGE) et les 3 experts, soit environ 160 badges (environ 700 DH). Le public du Jour 1 est identifié par le QR Code de son billet.',
    tabs: { conf: 'Pass Conférences 30 DH', ctf: 'Équipe CTF 50 DH', hack: 'Équipe Hackathon 50 DH', stand: 'Stand / Partenaire' },
    badges: {
      conf: 'Inscription ouverte — accès sans sélection sur dossier',
      ctf: 'Phase 1 · Candidature — sélection sur dossier',
      hack: 'Phase 1 · Candidature — sélection sur dossier',
      stand: 'Demande de stand ou de partenariat — réponse par e-mail'
    },
    conf: {
      title: 'Pass Conférences — Jour 1',
      price: '30 DH',
      desc: 'Samedi 30 janvier 2027 : conférences, pause-café offerte, Career Corner et exposition Talk & Show Project. Achat et paiement en ligne sur la plateforme NorthBridge ; billet électronique avec QR Code.',
      submit: 'Envoyer ma pré-inscription'
    },
    ctf: {
      title: 'Candidature équipe CTF — Jour 2',
      price: '50 DH / participant',
      desc: '« Opération NorthBridge » : 12 équipes de 5 membres (60 participants). Dossier collectif avec le CV de chaque membre ; paiement du pass après sélection (19 – 25 janvier).',
      submit: 'Envoyer la candidature de l’équipe'
    },
    hack: {
      title: 'Candidature équipe Hackathon — Jour 2',
      price: '50 DH / participant',
      desc: '« L’IA contre la fraude numérique » : 12 équipes de 5 membres (60 participants), un seul parcours par équipe. Dossier collectif avec le CV de chaque membre ; paiement après sélection.',
      submit: 'Envoyer la candidature de l’équipe'
    },
    stand: {
      title: 'Stand, club étudiant, invité ou partenaire',
      price: 'Stand : 500 DH',
      desc: '15 stands pour les entreprises et les clubs étudiants (500 DH par stand, 2 inclus dans les packages Gold). Club étudiant pour le Talk & Show Project, invité / VIP, conférencier ou partenaire.',
      submit: 'Envoyer la demande'
    },
    badgePreview: {
      title: 'Aperçu du badge numérique',
      hint: 'Tapez votre nom et votre organisation : le badge se met à jour en direct.',
      namePh: 'Votre nom',
      orgPh: 'Votre organisation',
      roleDefault: 'Participant',
      roles: { conf: 'Pass Conférences · Jour 1', ctf: 'Compétiteur CTF · Jour 2', hack: 'Compétiteur Hackathon · Jour 2', stand: 'Stand / Partenaire' },
      footer: '30–31 janvier 2027 · Hôtel Barceló Tanger',
      refLabel: 'Référence'
    }
  },
  vol: {
    eyebrow: 'Bénévoles',
    title: 'Bénévoles — les clubs des écoles partenaires',
    subtitle: 'Les bénévoles sont fournis par les clubs universitaires des écoles partenaires (ENSA Tanger, FST Tanger, EST Tétouan), coordonnés par un responsable NORTHBRIDGE.',
    sourcesTitle: 'Écoles partenaires',
    sources: ['ENSA Tanger', 'FST Tanger', 'EST Tétouan'],
    rolesTitle: '6 missions',
    roles: [
      { name: 'Accueil', desc: 'Recevoir les participants et vérifier les QR Codes.' },
      { name: 'Orientation', desc: 'Guider vers les salles.' },
      { name: 'Assistance logistique', desc: 'Aider à installer les salles, les stands et le matériel.' },
      { name: 'Assistance CTF', desc: 'Soutien logistique à l’équipe CTF.' },
      { name: 'Assistance Hackathon', desc: 'Organiser les équipes et les orienter.' },
      { name: 'Coordination', desc: 'Lien avec l’équipe NORTHBRIDGE.' }
    ],
    note: 'Règle : les bénévoles accueillent, orientent et soutiennent la logistique. Ils n’évaluent pas les équipes et ne prennent aucune décision technique.',
    badge: 'Recrutement ouvert · Bénévoles',
    formTitle: 'Formulaire bénévole',
    formDesc: 'Indiquez votre école ou club, vos disponibilités et votre mission préférée. Le responsable NORTHBRIDGE vous recontacte pour confirmer votre affectation.',
    submit: 'Envoyer ma candidature bénévole'
  },
  team: {
    eyebrow: 'Équipe & Pôles',
    title: 'L’équipe dirigeante et les 7 pôles',
    subtitle: 'NORTHBRIDGE (SARL initiative) — IT, IA, cybersécurité et robotique. Mission : connecter étudiants, établissements et entreprises.',
    leadersTitle: 'Équipe dirigeante',
    leaders: [
      { name: 'Majida Abdelouahab', role: 'CEO', dept: 'Département Tech & Plateforme Numérique', mission: 'Pilote la vision stratégique, la plateforme numérique Knowledge Hub et co-gère le département Finance & Administratif.' },
      { name: 'Raouia Bouajaj', role: 'Sous-CEO & RH', dept: 'Département Partenariats & Commercial', mission: 'Supervise les RH, les partenariats écoles/entreprises, les offres de sponsoring et co-gère Finance & Administratif.' },
      { name: 'Aya El Mtili', role: 'Marketing & Communication / Média', dept: 'Département Marketing & Communication', mission: 'Dirige l’image de marque, les campagnes digitales, la communauté @north.bridgeofficiel et la couverture média.' },
      { name: 'Mariam Ouattassi & Yasmina Sghiar', role: 'Événements & Compétitions · Formation & Contenu', dept: 'Départements Événements & Compétitions · Formation & Contenu', mission: 'Coordonnent le Département Événements & Compétitions et le Département Formation & Contenu (hackathons, CTF, ateliers IA / Cyber / Robotique).' }
    ],
    polesTitle: 'Organisation par pôles',
    poles: [
      { name: 'Coordination générale', mission: 'Calendrier, décisions, relations avec le lieu, coordination des pôles.' },
      { name: 'Programme et intervenants', mission: 'Experts, conférences, modération, table ronde, jurys.' },
      { name: 'CTF', mission: 'Plateforme, challenges, réseau isolé, règles, scoring, assistance.' },
      { name: 'Hackathon', mission: 'Brief, mentors, matériel, suivi des équipes, jury, remise des prix.' },
      { name: 'Partenariats et sponsoring', mission: 'Prospection, packages, négociation, conventions, suivi des contreparties.' },
      { name: 'Communication', mission: 'Identité visuelle, réseaux sociaux, inscriptions, presse, signalétique.' },
      { name: 'Logistique', mission: 'Salles, restauration, accueil, stands, matériel, sécurité, accessibilité.' }
    ],
    processTitle: 'Démarche de partenariat',
    process: [
      'Préparer le dossier de sponsoring et les packages.',
      'Cibler les bons contacts : direction, communication, RH.',
      'Envoyer une lettre personnalisée et présenter l’événement en réunion.',
      'Confirmer par écrit le montant et les contreparties.',
      'Signer une convention avant toute annonce publique.',
      'Assurer la visibilité promise, puis envoyer un bilan.'
    ],
    processNote: 'Canaux de communication : LinkedIn (entreprises, experts), Instagram (étudiants), Facebook (annonces, inscriptions), affiches numériques et relais des établissements partenaires — sans budget publicitaire.'
  },
  partners: {
    eyebrow: 'Partenaires & sponsoring',
    title: 'Trois niveaux de sponsoring, 37 500 DH en numéraire',
    subtitle: 'Gold, Silver et Bronze : des packages clairs, des contreparties concrètes et des prix de compétition associés au nom des sponsors.',
    tiers: [
      {
        key: 'gold', label: 'Gold', price: '10 000 DH',
        sponsorsTitle: 'Sponsors Gold',
        sponsors: [{ name: 'Dataprotect', sector: 'Cybersécurité' }, { name: 'CIH Bank', sector: 'Banque' }],
        benefits: [
          'Logo sur les supports',
          'Stand inclus (2 stands inclus dans les packages Gold)',
          'Présence au Career Corner',
          'Intervention ou mention lors de l’ouverture et de la remise des prix',
          'Prix des compétitions associé à leur nom (6 000 DH par Gold)'
        ]
      },
      {
        key: 'silver', label: 'Silver', price: '5 000 DH',
        sponsorsTitle: 'Sponsors Silver',
        sponsors: [{ name: 'NearSecure', sector: 'Cybersécurité' }, { name: 'Cires Technologies', sector: 'Technologie' }, { name: 'GermanLinkIT', sector: 'Technologie' }],
        benefits: [
          'Logo sur les supports de communication',
          'Remerciement officiel',
          'Visibilité sur place (stand en option payante, 500 DH)',
          'Prix associé à leur nom pour Cires, NearSecure et GermanLinkIT (3 000 DH par Silver)'
        ]
      },
      {
        key: 'bronze', label: 'Bronze', price: '2 500 DH',
        sponsorsTitle: 'Sponsors Bronze',
        sponsors: [{ name: 'OGSBC', sector: 'Locale' }, { name: 'Traiteur partenaire', sector: 'Restauration locale · en nature (valeur 2 500 DH)' }],
        benefits: [
          'Logo sur les supports numériques',
          'Mention dans les remerciements'
        ],
        note: 'La contribution du traiteur (valeur 2 500 DH) vient en déduction des dépenses de pause-café et de box lunch ; elle n’est pas comptée dans les recettes en numéraire.'
      }
    ],
    cashTotalLabel: 'Total en numéraire (2 Gold + 3 Silver + 1 Bronze)',
    cashTotalValue: '37 500 DH',
    cashTotalNote: 'Le traiteur partenaire est un Bronze en nature (valeur 2 500 DH), non compté dans les recettes en numéraire.',
    standTitle: 'Stand — 500 DH',
    standDesc: '15 stands : pour toute entreprise ou tout club étudiant qui souhaite échanger avec les participants, recruter ou exposer un projet. Hors package, sauf stand inclus pour les 2 Gold (13 stands payants × 500 DH = 6 500 DH).',
    academicTitle: 'Partenaires académiques et associatifs',
    academic: [
      { name: 'ENSA Tanger', type: 'Académique', contribution: 'Diffusion de l’appel à candidatures, mobilisation des étudiants, bénévoles.' },
      { name: 'FST Tanger', type: 'Académique', contribution: 'Relais de communication, mobilisation des enseignants et des étudiants, bénévoles.' },
      { name: 'EST Tétouan', type: 'Académique', contribution: 'Promotion auprès des étudiants, bénévoles.' },
      { name: 'AKASEC', type: 'Associatif / technique', contribution: 'Co-organisation, encadrement et supervision du CTF.' }
    ],
    technicalTitle: 'Partenaires techniques, logistiques et matériels',
    technical: [
      { name: 'Maroc Telecom', type: 'Technique', contribution: 'Contribution en nature : connexion Internet dédiée au Hackathon et au CTF ; contrepartie : logo, mention « partenaire technique », stand possible. Non comptée dans les recettes.' },
      { name: 'SecDojo', type: 'Technique', contribution: 'Propositions et validation de challenges CTF, licences pour les gagnants.' },
      { name: 'Barceló Tanger', type: 'Lieu / logistique', contribution: 'Salles, équipements, tables, chaises et électricité des stands (devis).' },
      { name: 'Sidi Ali', type: 'Logistique', contribution: 'Eau pour les deux journées.' },
      { name: 'LINX', type: 'Sponsor matériel', contribution: 'Boissons énergisantes pour les participants du Hackathon ; logo et stand possible.' }
    ],
    note: 'Scénario de planification du dossier du 16 décembre 2026 : les sponsors et partenaires cités sont ceux visés par le projet, sous réserve de la signature des conventions. Les dons en nature sont suivis à part et ne sont pas comptés comme recettes.',
    cta: 'Demander un stand ou un partenariat'
  },
  gallery: {
    eyebrow: 'Lieu & Budget',
    title: 'Hôtel Barceló Tanger — lieu, budget et cadre légal',
    subtitle: 'Hôtel Barceló Tanger : capacité annoncée de 600 personnes en format conférence, 4 espaces. Écran, sonorisation, régie son/lumière, Wi-Fi, climatisation, catering, parking privé.',
    venue: {
      addressLabel: 'Adresse',
      address: 'Hôtel Barceló Tanger, 43 Avenue Mohammed VI, Tanger 90000, Maroc',
      emailLabel: 'E-mail',
      instagramLabel: 'Instagram',
      mapCta: 'Ouvrir dans Google Maps',
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=H%C3%B4tel+Barcel%C3%B3+Tanger'
    },
    facts: [
      { k: 'Grande salle (samedi)', v: 'Conférences et table ronde · 400 places payantes + invités (capacité 600)' },
      { k: 'Salle 1 — Hackathon', v: 'Développement, mentorat, pitchs · 12 équipes × 5 = 60' },
      { k: 'Salle 2 — CTF', v: 'Compétition CTF · 12 équipes × 5 = 60 · Wi-Fi dédié' },
      { k: 'Foyer', v: 'Accueil, 15 stands, Talk & Show Project, networking, Career Corner' },
      { k: 'Point de vigilance', v: 'La capacité de 600 personnes combine plusieurs salles : plan d’implantation et devis de l’hôtel à confirmer (400+ places, 2 salles, 15 stands, Wi-Fi dédié, prises)' }
    ],
    badgeVenue: 'Le lieu',
    badgeAction: 'En action',
    items: {
      exterior: { title: 'Hôtel Barceló Tanger', desc: 'Façade et entrée principale, 43 Avenue Mohammed VI, Tanger.' },
      hall: { title: 'Grande salle — conférences', desc: 'Jour 1 — keynotes, conférence, étude de cas, table ronde et remise des certificats.' },
      room: { title: 'Salle de compétition', desc: 'Jour 2 — Hackathon (Salle 1) et CTF (Salle 2), avec Wi-Fi dédié au CTF.' },
      hackathon: { title: 'Hackathon', desc: '« L’IA contre la fraude numérique » — 12 équipes développent et pitchent leurs prototypes.' },
      ctf: { title: 'CTF « Opération NorthBridge »', desc: '12 équipes sur CTFd, environ 20 épreuves (Web, Crypto, Forensics, IA).' },
      workshops: { title: 'Conférences & échanges', desc: 'Experts nationaux, étude de cas, table ronde et networking.' }
    },
    budget: {
      eyebrow: 'Budget prévisionnel',
      title: 'Budget prévisionnel du sommet',
      subtitle: 'Recettes, dépenses et résultat prévisionnel — hors prix des compétitions (21 000 DH financés directement par les sponsors).',
      cards: [
        { label: 'Recettes', value: '62 000 DH', sub: 'Billetterie + sponsoring + stands', highlight: false },
        { label: 'Dépenses (réserve de 10 % comprise)', value: '53 735 DH', sub: '48 850 DH hors réserve + 4 885 DH de réserve', highlight: false },
        { label: 'Résultat prévisionnel', value: '≈ 8 265 DH', sub: '62 000 DH − 53 735 DH', highlight: true },
        { label: 'Résultat si la réserve n’est pas utilisée', value: '≈ 13 150 DH', sub: '62 000 DH − 48 850 DH', highlight: true }
      ],
      recettesTitle: 'Recettes',
      colLabel: 'Poste', colDetail: 'Détail', colAmount: 'Montant',
      recettes: [
        { label: 'Billetterie', detail: 'Pass Conférences 12 000 + Pass Hackathon 3 000 + Pass CTF 3 000', amount: '18 000 DH' },
        { label: 'Sponsoring (numéraire)', detail: '2 Gold + 3 Silver + 1 Bronze', amount: '37 500 DH' },
        { label: 'Stands', detail: '13 stands payants × 500 DH (15 stands, dont 2 inclus dans les packages Gold)', amount: '6 500 DH' }
      ],
      recettesTotal: { label: 'Total recettes', detail: '', amount: '62 000 DH' },
      depensesTitle: 'Dépenses',
      depenses: [
        { label: 'Hôtel Barceló Tanger', detail: 'Salles, équipements, tables, chaises et électricité pour 15 stands', amount: '30 000 DH' },
        { label: 'Pause-café (Jour 1)', detail: '450 × 15 DH = 6 750, moins 1 500 DH de contribution du traiteur', amount: '5 250 DH' },
        { label: 'Box lunch (Jour 2)', detail: '155 × 20 DH = 3 100, moins 1 000 DH de contribution du traiteur', amount: '2 100 DH' },
        { label: 'Badges', detail: 'Environ 160 badges papier', amount: '700 DH' },
        { label: 'Trophées', detail: 'Trophées des 1ers prix', amount: '800 DH' },
        { label: 'Certificats papier', detail: 'Impression (gagnants et conférenciers)', amount: '600 DH' },
        { label: 'Design et communication', detail: 'Identité visuelle, affiches, supports numériques', amount: '2 000 DH' },
        { label: 'Plateforme et machines CTF', detail: 'CTFd, hébergement, machines des challenges', amount: '2 500 DH' },
        { label: 'Réseau complémentaire', detail: 'Wi-Fi, câblage, équipements réseau', amount: '1 000 DH' },
        { label: 'Sécurité et assurance', detail: 'Sécurité sur place, assurance de l’événement', amount: '2 000 DH' },
        { label: 'Signalétique et impressions', detail: 'Panneaux, plan d’orientation, impressions', amount: '900 DH' },
        { label: 'Matériel et petit équipement', detail: 'Papeterie, rallonges, consommables', amount: '1 000 DH' }
      ],
      depensesTotal: { label: 'Total dépenses hors réserve', detail: '', amount: '48 850 DH' },
      reserve: { label: 'Réserve pour imprévus (10 %)', detail: '', amount: '4 885 DH' },
      depensesGrand: { label: 'Total dépenses', detail: '', amount: '53 735 DH' },
      notes: [
        'Les prix des compétitions (21 000 DH) sont financés directement par les sponsors, en plus de leur package : ils n’apparaissent pas dans ce budget.',
        'Les dons en nature (eau Sidi Ali, boissons LINX, Internet Maroc Telecom, licences SecDojo, lots, contribution du traiteur) sont suivis à part et ne sont pas comptés comme recettes.',
        'Les montants de certains postes de dépense (design, plateforme CTF, sécurité…) sont des estimations de planification, à ajuster avec les devis.'
      ],
      legalTitle: 'Protection des données et droit à l’image',
      legalText: 'Documents à rédiger avant l’ouverture des inscriptions : la politique de protection des données (loi 09-08, CNDP) et le droit à l’image, ainsi que le règlement du Hackathon et la charte du CTF. Les paiements et billets sont traités sur la plateforme NorthBridge avec QR Code.',
      nextTitle: 'Prochaines étapes',
      next: [
        'Obtenir le plan d’implantation et le devis de l’hôtel (400+ places, 2 salles de compétition, 15 stands, repas).',
        'Signer les conventions de sponsoring et confirmer la contribution du traiteur.',
        'Désigner le 2e mentor de la FST Tanger et fixer le nombre de bénévoles.',
        'Rédiger le règlement du Hackathon, la charte du CTF, la politique de protection des données (loi 09-08, CNDP) et le droit à l’image.',
        'Préparer l’organigramme, le maître de cérémonie et l’évaluation après l’événement (questionnaire de satisfaction et indicateurs).'
      ]
    }
  },
  footer: {
    mission: '« Where events become opportunities » — NorthBridge connecte les étudiants, les écoles et les entreprises autour de la tech, de l’IA, de la cybersécurité et de la robotique.',
    navTitle: 'Navigation',
    eventTitle: 'Événement',
    contactTitle: 'Contact',
    back: '← Retour au site NorthBridge',
    copyEmail: 'Copier',
    copied: 'Copié !',
    privacyTitle: 'Protection des données (loi 09-08 / CNDP)',
    privacy: 'Les données collectées via les formulaires servent uniquement à l’organisation du NorthBridge CyberAI Summit 2027. Elles sont traitées conformément à la loi marocaine 09-08 et aux règles de la CNDP. Vous pouvez demander l’accès, la rectification ou la suppression de vos données à contact@northbridge.ma.',
    legal: 'NorthBridge — initiative SARL · Tanger, Maroc',
    rights: 'Tous droits réservés.',
    motto: 'Tech that connects · Where events become opportunities',
    simulation: 'Scénario de planification — dossier du 16 décembre 2026. Partenaires, sponsors et intervenants visés sous réserve de conventions signées et du plan d’implantation de l’hôtel.'
  },
  modal: {
    title: 'Demande enregistrée',
    refLabel: 'Votre référence unique',
    note: 'Conservez cette référence. Votre place devient définitive après validation du dossier (pour les compétitions) et paiement du pass. Les tarifs : Pass Conférences 30 DH, Pass Hackathon ou CTF 50 DH par participant.',
    print: 'Imprimer le récapitulatif',
    download: 'Télécharger le récapitulatif',
    close: 'Fermer',
    summaryTitle: 'Récapitulatif — NorthBridge CyberAI Summit 2027',
    submittedOn: 'Envoyé le',
    downloadPrefix: 'Recapitulatif_'
  },
  faq: {
    eyebrow: 'Questions fréquentes',
    title: 'Foire aux questions',
    subtitle: 'Les réponses essentielles avant de vous inscrire, de candidater ou de venir sur place.',
    items: [
      { q: 'Comment fonctionne la sélection des équipes ?', a: 'Les équipes se forment à l’avance et déposent un dossier collectif avec le CV de chaque membre entre le 4 et le 15 janvier 2027. Les critères sont les compétences techniques, la motivation, la complémentarité des profils et le travail en équipe. Les résultats sont envoyés par e-mail le 19 janvier 2027 ; les équipes retenues paient leur pass entre le 19 et le 25 janvier. Une liste d’attente est prévue en cas de désistement.' },
      { q: 'Puis-je participer au Hackathon et au CTF ?', a: 'Non. Le dimanche, chaque participant choisit une seule compétition : une équipe de 5 membres pour le Hackathon (Salle 1) ou pour le CTF (Salle 2), soit 12 équipes et 60 participants par compétition, 24 équipes et 120 participants au total.' },
      { q: 'Faut-il être en informatique pour participer ?', a: 'Non. L’événement est ouvert aux étudiants en IT, cybersécurité et IA, ainsi qu’aux entreprises et professionnels du secteur. Le Hackathon conseille une équipe complémentaire (profil IA, développeur, sécurité, design/présentation, chef de projet) et le CTF comprend 40 % d’épreuves faciles pour les débutants.' },
      { q: 'Quel est le prix des billets ?', a: 'Pass Conférences (Jour 1) : 30 DH, sans sélection sur dossier. Pass Hackathon ou Pass CTF (Jour 2) : 50 DH par participant, après sélection sur dossier. Les invités NORTHBRIDGE, speakers, partenaires, VIP et bénévoles entrent gratuitement sur invitation.' },
      { q: 'Y a-t-il des certificats et des repas ?', a: 'Oui. Certificat de présence numérique pour les présents aux conférences du Jour 1, certificat de participation numérique pour les compétiteurs, certificat de victoire papier et numérique pour les gagnants, et certificat de reconnaissance pour les conférenciers. Pause-café offerte le Jour 1 (environ 450 personnes) et box lunch offert le Jour 2 (environ 155 repas).' },
      { q: 'Comment fonctionnent les badges et le QR Code ?', a: 'Après paiement, vous recevez un billet électronique avec un QR Code. À l’entrée de l’hôtel, le point d’accueil contrôle le QR Code. Les badges nominatifs en papier sont remis aux 120 compétiteurs, à l’encadrement et à l’organisation (environ 35 personnes) et aux 3 experts, soit environ 160 badges. Le public du Jour 1 est identifié par le QR Code de son billet.' },
      { q: 'Puis-je réserver un stand ?', a: 'Oui. 15 stands sont disponibles pour les entreprises et les clubs étudiants au tarif de 500 DH par stand (tables, chaises et électricité fournies par l’hôtel). 2 stands sont inclus dans les packages Gold. Les clubs étudiants peuvent aussi proposer un projet pour le Talk & Show Project (5 à 8 projets retenus).' },
      { q: 'Puis-je devenir bénévole ?', a: 'Oui. Les bénévoles sont fournis par les clubs des écoles partenaires (ENSA Tanger, FST Tanger, EST Tétouan) et coordonnés par un responsable NORTHBRIDGE. Ils n’évaluent pas les équipes et ne prennent aucune décision technique. Remplissez le formulaire bénévole : l’équipe vous recontacte pour confirmer votre mission.' }
    ]
  }
};

window.NB_SUMMIT_TRANSLATIONS.fr.form = {
  fullName: 'Nom complet', fullNamePh: 'Ex. : Youssef El Amrani',
  email: 'Adresse e-mail', emailPh: 'vous@exemple.com',
  phone: 'Téléphone', phonePh: '+212 6 00 00 00 00',
  org: 'Université / entreprise', orgPh: 'Ex. : ENSA Tanger',
  profile: 'Profil', selectPh: 'Choisir une option',
  profiles: { student: 'Étudiant(e)', pro: 'Professionnel(le)', guest: 'Invité(e)' },
  topicsLabel: 'Sujets d’intérêt', topicsHint: 'Facultatif — cochez ce qui vous intéresse.',
  topics: ['Cybersécurité & menaces 2027', 'IA pour la défense & SOC', 'Étude de cas & retours d’expérience', 'Table ronde université-entreprise', 'Career Corner & recrutement'],
  talkShow: 'Je souhaite assister au Career Corner & au Talk & Show Project (14:30 – 16:30)',
  talkShowHint: 'Exposition des projets étudiants sur les stands du foyer (15:30 – 16:30) et rencontres recruteurs.',
  teamName: 'Nom de l’équipe', teamNamePh: 'Ex. : ZeroDay Tanger',
  leaderLegend: 'Chef d’équipe (contact principal)',
  leaderName: 'Nom du chef d’équipe', leaderEmail: 'E-mail du chef d’équipe', leaderPhone: 'Téléphone du chef d’équipe',
  membersLegend: 'Les 5 membres de l’équipe', member: 'Membre',
  memberName: 'Nom complet', memberEmail: 'E-mail', memberRole: 'Rôle / profil',
  roles: { dev: 'Développeur(se)', ai: 'Profil IA / Data', sec: 'Profil sécurité', design: 'Design / présentation', pm: 'Chef de projet', analyst: 'Analyste / autre' },
  linksLabel: 'Lien du dossier collectif (CV de chaque membre)', linksPh: 'https://...', linksHint: 'Un lien commun suffit : dossier Drive, LinkedIn ou GitHub contenant le CV de chaque membre.', links: 'Ajoutez un lien valide vers le dossier collectif (CV de chaque membre).',
  level: 'Niveau d’expérience', levels: { beginner: 'Débutant(e)', intermediate: 'Intermédiaire', advanced: 'Avancé(e)' },
  charterLabel: 'Charte du CTF',
  charterText: 'Nous acceptons la charte du CTF : les attaques sont limitées aux machines de la compétition, aucune collaboration entre équipes n’est autorisée et chaque membre signe la charte.',
  track: 'Parcours choisi', trackHint: 'Chaque équipe choisit un seul parcours.',
  tracks: ['Parcours A — Phishing', 'Parcours B — Deepfake', 'Parcours C — Sensibilisation'],
  motivation: 'Motivation du projet', motivationPh: 'Décrivez brièvement l’idée de l’équipe, le problème visé et l’approche envisagée…',
  orgType: 'Type de demande',
  orgTypes: ['Stand entreprise (500 DH)', 'Club étudiant — Talk & Show Project', 'Invité(e) / VIP', 'Conférencier(ère) / partenaire'],
  message: 'Message', messagePh: 'Précisez votre demande, votre organisation et vos attentes…',
  university: 'École / club', universityPh: 'Ex. : ENSA Tanger — Club Cyber',
  availability: 'Disponibilité',
  avails: ['Jour 1 — Samedi 30 janvier', 'Jour 2 — Dimanche 31 janvier', 'Les deux jours'],
  mission: 'Mission préférée',
  missions: ['Accueil', 'Orientation', 'Assistance logistique', 'Assistance CTF', 'Assistance Hackathon', 'Coordination'],
  confirm: 'Je confirme l’exactitude de ces informations et j’accepte d’être contacté(e) par e-mail ou téléphone au sujet de l’événement.',
  errors: {
    required: 'Ce champ est obligatoire.',
    email: 'Entrez une adresse e-mail valide.',
    phone: 'Entrez un numéro de téléphone valide.',
    select: 'Choisissez une option.',
    links: 'Ajoutez un lien valide (dossier Drive, LinkedIn ou GitHub).',
    charter: 'Vous devez accepter la charte du CTF.',
    confirm: 'Merci de confirmer avant d’envoyer.',
    sendFail: 'L’envoi a échoué. Réessayez ou écrivez à contact@northbridge.ma.'
  },
  sending: 'Envoi en cours…'
};

window.NB_SUMMIT_TRANSLATIONS.en = {
  meta: {
    title: 'NorthBridge CyberAI Summit 2027 — The future of cybersecurity in the age of AI',
    description: 'NorthBridge CyberAI Summit 2027: Saturday 30 and Sunday 31 January 2027 at Hôtel Barceló Tanger. Talks, Talk & Show Project, the “AI against digital fraud” Hackathon and the “Operation NorthBridge” CTF.'
  },
  skip: 'Skip to main content',
  brand: { name: 'NorthBridge', tagline: 'Tech that connects', summit: 'CyberAI Summit 2027' },
  nav: {
    home: 'Home',
    program: 'Programme',
    competitions: 'Competitions',
    talkShow: 'Talk & Show',
    register: 'Registration & Selection',
    volunteers: 'Volunteers',
    team: 'Team & Units',
    partners: 'Partners',
    venue: 'Venue & Budget',
    faq: 'FAQ',
    speakers: 'Speakers',
    back: '← Back to NorthBridge',
    menuOpen: 'Open menu',
    menuClose: 'Close menu',
    lang: 'Switch language',
    theme: 'Toggle light / dark mode',
    instagram: 'NorthBridge Instagram',
    mainNav: 'Main navigation'
  },
  notice: {
    label: 'Planning scenario',
    text: 'Document dated 16 December 2026. Simulated event project, prepared under realistic organising conditions: the partners, sponsors and speakers listed are those targeted in the project scenario. Public announcements remain subject to signed agreements and to confirmation of the hotel floor plan.'
  },
  hero: {
    badge: 'Tangier, Morocco · Saturday 30 & Sunday 31 January 2027',
    titleTop: 'NorthBridge',
    titleMain: 'CyberAI Summit 2027',
    headline: 'The future of cybersecurity in the age of AI',
    subtitle: 'Talks, Talk & Show Project, Hackathon and CTF — Hôtel Barceló Tanger',
    desc: 'Two days in Tangier connecting students, schools and companies: talks and a panel on Saturday, the “AI against digital fraud” Hackathon and the “Operation NorthBridge” CTF on Sunday. 520+ participants, 24 teams, 15 stands and 21,000 DH in prizes.',
    dateLabel: 'Dates',
    dateValue: 'Saturday 30 & Sunday 31 January 2027',
    venueLabel: 'Venue',
    venueValue: 'Hôtel Barceló Tanger — 43 Avenue Mohammed VI, Tangier',
    ctaRegister: 'Register now',
    ctaProgram: 'View programme',
    ctaVolunteer: 'Apply as volunteer',
    cdTitle: 'Doors open — 30 January 2027, 08:30 (Morocco time)',
    cdDays: 'Days',
    cdHours: 'Hours',
    cdMin: 'Minutes',
    cdSec: 'Seconds',
    cdLive: 'The event has started — welcome!',
    emblemName: 'NorthBridge',
    emblemSub: 'Tech that connects · Where events become opportunities',
    chip1: 'CTF “Operation NorthBridge”',
    chip2: 'Hackathon “AI against digital fraud”',
    chip3: '21,000 DH in prizes',
    liveLabel: 'Highlights',
    liveItems: [
      'Day 1 — talks, case study and panel discussion',
      'Talk & Show Project — 5 to 8 student projects on the stands',
      'Day 2 — Hackathon (Room 1) and CTF (Room 2)',
      '18,000 DH in tickets · 520 expected participants',
      'Awards ceremony — 21,000 DH funded by the sponsors'
    ]
  },
  stats: [
    { value: '520+', label: 'Expected participants', sub: '400 on Saturday + 120 on Sunday' },
    { value: '600', label: 'Announced capacity', sub: 'Conference format · 4 spaces' },
    { value: '24', label: 'Competing teams', sub: '12 Hackathon + 12 CTF · 120 participants' },
    { value: '21,000 DH', label: 'In prizes', sub: 'Funded directly by the sponsors' },
    { value: '15', label: 'Stands & Talk & Show', sub: '5 to 8 student projects · 2 stands included with Gold' }
  ],
  program: {
    eyebrow: 'Programme',
    title: 'Interactive programme — Day 1 & Day 2',
    subtitle: 'Filter by day and track, then add any session to your calendar (.ics). Day 1 takes place in the main hall; Day 2 runs in parallel between Room 1 (Hackathon) and Room 2 (CTF).',
    filterDayLabel: 'Day',
    filterTrackLabel: 'Track',
    dayAll: 'All days',
    day1: 'Day 1 · Talks',
    day2: 'Day 2 · Competitions',
    trackAll: 'All tracks',
    trackAi: 'AI',
    trackCyber: 'Cyber',
    trackCore: 'Plenary',
    trackShow: 'Talk & Show',
    day1Label: 'Saturday 30 January 2027 · Talks and Talk & Show Project',
    day1Venue: 'Main hall',
    day2Label: 'Sunday 31 January 2027 · Hackathon (Room 1) and CTF (Room 2)',
    day2Venue: 'Room 1 · Hackathon — Room 2 · CTF',
    empty: 'No session matches this filter.',
    addCal: 'Add to Calendar',
    addCalAria: 'Download this session as a calendar file (.ics)',
    speakersCta: 'See speakers, juries and mentors',
    sessions: [
      { id: 'd1-01', day: 'day1', date: '2027-01-30', start: '08:30', end: '09:00', track: 'core', sig: false, title: 'Attendee check-in', desc: 'Welcome desk at the hotel entrance, QR Code check and badge pick-up.', speaker: '' },
      { id: 'd1-02', day: 'day1', date: '2027-01-30', start: '09:00', end: '09:30', track: 'core', sig: false, title: 'Opening ceremony', desc: 'Official opening of the NorthBridge CyberAI Summit 2027.', speaker: '' },
      { id: 'd1-03', day: 'day1', date: '2027-01-30', start: '09:30', end: '10:15', track: 'cyber', sig: false, title: 'Keynote — Threats in 2027, when AI attacks', desc: 'Cyber threats and AI-driven attacks in 2027.', speaker: 'DGSSI representative' },
      { id: 'd1-04', day: 'day1', date: '2027-01-30', start: '10:15', end: '10:45', track: 'core', sig: false, title: 'Coffee break (free)', desc: 'Offered to about 450 people, with the in-kind contribution of a catering partner.', speaker: '' },
      { id: 'd1-05', day: 'day1', date: '2027-01-30', start: '10:45', end: '11:30', track: 'ai', sig: false, title: 'Talk — AI at the service of defence (detection, SOC)', desc: 'Detection, SOC and AI applied to defence.', speaker: 'Ali El Azzouzi · Dataprotect (or a manager from its SOC)' },
      { id: 'd1-06', day: 'day1', date: '2027-01-30', start: '11:30', end: '12:00', track: 'core', sig: false, title: 'Questions & Answers', desc: 'Open discussion with the speakers.', speaker: '' },
      { id: 'd1-07', day: 'day1', date: '2027-01-30', start: '12:00', end: '13:00', track: 'core', sig: false, title: 'Lunch break (free time)', desc: 'Lunch at participants’ own expense.', speaker: '' },
      { id: 'd1-08', day: 'day1', date: '2027-01-30', start: '13:00', end: '13:45', track: 'cyber', sig: false, title: 'Case study — Attacks against large organisations', desc: 'Feedback on real attacks against large organisations.', speaker: 'Ali El Azzouzi · Dataprotect (or a manager from its SOC)' },
      { id: 'd1-09', day: 'day1', date: '2027-01-30', start: '13:45', end: '14:30', track: 'ai', sig: false, title: 'Panel — Universities, companies and institutions facing AI', desc: 'Universities, companies and institutions facing the changes brought by AI.', speaker: 'Pr. Saiida Lazaar · ENSA Tanger' },
      { id: 'd1-10', day: 'day1', date: '2027-01-30', start: '14:30', end: '15:30', track: 'show', sig: false, title: 'Career Corner & Networking', desc: 'Meetings between recruiters, companies and attendees.', speaker: '' },
      { id: 'd1-11', day: 'day1', date: '2027-01-30', start: '15:30', end: '16:30', track: 'show', sig: true, title: 'Student project showcase — Talk & Show Project (on the stands)', desc: 'Between 5 and 8 student projects presented on the foyer stands.', speaker: 'Foyer · 15 stands' },
      { id: 'd1-12', day: 'day1', date: '2027-01-30', start: '16:30', end: '17:00', track: 'core', sig: false, title: 'Certificates and gifts for the speakers', desc: 'Certificate of recognition, paper and digital, handed to speakers and contributors.', speaker: '' },
      { id: 'd2-01', day: 'day2', date: '2027-01-31', start: '08:30', end: '09:00', track: 'core', sig: false, title: 'Check-in and setup', desc: 'Check-in of the 120 competitors: Hackathon (Room 1) and CTF (Room 2).', speaker: '' },
      { id: 'd2-02', day: 'day2', date: '2027-01-31', start: '09:00', end: '09:30', track: 'ai', sig: false, title: 'Hackathon — Challenge launch', desc: '“AI against digital fraud”: 12 teams, 3 tracks.', speaker: 'Room 1' },
      { id: 'd2-03', day: 'day2', date: '2027-01-31', start: '09:00', end: '09:30', track: 'cyber', sig: false, title: 'CTF — CTFd platform opens', desc: '“Operation NorthBridge”: 12 teams, about 20 challenges.', speaker: 'Room 2' },
      { id: 'd2-04', day: 'day2', date: '2027-01-31', start: '09:30', end: '13:00', track: 'ai', sig: false, title: 'Hackathon — Build with mentors', desc: '7 mentors guide the teams without building the project for them.', speaker: 'Room 1' },
      { id: 'd2-05', day: 'day2', date: '2027-01-31', start: '09:30', end: '13:00', track: 'cyber', sig: false, title: 'CTF — Challenges (Web, Crypto, Forensics, AI)', desc: 'Challenges from 09:30 to 13:00, then continue at 14:00.', speaker: 'Room 2' },
      { id: 'd2-06', day: 'day2', date: '2027-01-31', start: '13:00', end: '14:00', track: 'core', sig: false, title: 'Lunch on site — free box lunch', desc: 'About 155 meals: 120 participants + staff and organisation.', speaker: '' },
      { id: 'd2-07', day: 'day2', date: '2027-01-31', start: '14:00', end: '15:30', track: 'ai', sig: false, title: 'Hackathon — Build and finalise', desc: 'Final build phase before the presentations.', speaker: 'Room 1' },
      { id: 'd2-08', day: 'day2', date: '2027-01-31', start: '14:00', end: '15:30', track: 'cyber', sig: false, title: 'CTF — Challenges continue', desc: 'Challenges continue before the leaderboard freeze.', speaker: 'Room 2' },
      { id: 'd2-09', day: 'day2', date: '2027-01-31', start: '15:30', end: '16:00', track: 'ai', sig: false, title: 'Hackathon — Presentation preparation', desc: 'Prepare the 5-minute pitch and the jury questions.', speaker: 'Room 1' },
      { id: 'd2-10', day: 'day2', date: '2027-01-31', start: '15:30', end: '16:00', track: 'cyber', sig: false, title: 'CTF — Leaderboard freeze', desc: 'The leaderboard is frozen; results are checked and validated.', speaker: 'Room 2' },
      { id: 'd2-11', day: 'day2', date: '2027-01-31', start: '16:00', end: '18:00', track: 'ai', sig: false, title: 'Hackathon — Pitches before the jury (5 min + 3 min Q&A)', desc: 'Each team presents its prototype and answers the jury questions.', speaker: 'Room 1' },
      { id: 'd2-12', day: 'day2', date: '2027-01-31', start: '16:00', end: '18:00', track: 'cyber', sig: false, title: 'CTF — Results check and validation', desc: 'Flag verification and validation of the final leaderboard.', speaker: 'Room 2' },
      { id: 'd2-13', day: 'day2', date: '2027-01-31', start: '18:00', end: '18:30', track: 'core', sig: false, title: 'Jury deliberation', desc: 'The Hackathon jury deliberates; the CTF leaderboard is validated.', speaker: '' },
      { id: 'd2-14', day: 'day2', date: '2027-01-31', start: '18:30', end: '19:00', track: 'core', sig: false, title: 'Awards ceremony', desc: '21,000 DH in prizes funded by the sponsors, trophies and victory certificates.', speaker: '' },
      { id: 'd2-15', day: 'day2', date: '2027-01-31', start: '19:00', end: '19:30', track: 'core', sig: false, title: 'Closing', desc: 'End of the NorthBridge CyberAI Summit 2027.', speaker: '' }
    ]
  },
  people: {
    eyebrow: 'Speakers',
    title: 'Experts, jury, CTF team and mentors',
    subtitle: 'Three experts for the Day 1 talks, a 3-member jury for the Hackathon, a dedicated CTF technical team and 7 mentors for the teams.',
    note: 'Speakers targeted in the planning scenario — presence to be confirmed before any public announcement.',
    confirmBadge: 'To be confirmed',
    tabs: { experts: 'Experts — Day 1', jury: 'Hackathon jury', ctf: 'CTF technical team', mentors: 'Mentors (7)' },
    groups: {
      experts: {
        title: 'Experts and speakers — Day 1',
        sub: 'Main hall · talks, case study and panel discussion',
        items: [
          { name: 'A DGSSI representative', role: 'Expert 1 — Threats & cyber defence', org: 'DGSSI', focus: 'Cyber threats, national strategies and cyber defence in Morocco.', tag: 'To be confirmed' },
          { name: 'Ali El Azzouzi', role: 'Expert 2 — Real attacks & defensive AI', org: 'Dataprotect (or a manager from its SOC)', focus: 'Real attacks, system security and AI applied to defence.', tag: '' },
          { name: 'Pr. Saiida Lazaar', role: 'Expert 3 — Education & careers', org: 'ENSA Tanger — head of the Cybersecurity Engineering programme', focus: 'Education, academic paths and cybersecurity careers.', tag: '' }
        ]
      },
      jury: {
        title: 'Hackathon jury (3 members)',
        sub: 'Assessment of Sunday pitches 16:00 – 18:00, deliberation 18:00 – 18:30',
        items: [
          { name: 'Pr. Ikram Ben Abdel Ouahab', role: 'Jury President', org: 'FST Tanger', focus: 'Supervise the assessment, appraise scientific and technical quality. Jury only, not a mentor.', tag: '' },
          { name: 'Cybersecurity professional', role: 'Jury member', org: 'Proposed by CIH Bank', focus: 'Assess the security and technical quality of the prototypes.', tag: 'To be confirmed' },
          { name: 'A Cires Technologies representative', role: 'Jury member', org: 'Cires Technologies', focus: 'Assess innovation, feasibility and market relevance.', tag: 'To be confirmed' }
        ]
      },
      ctf: {
        title: 'CTF technical team',
        sub: 'CTFd platform, challenges and competition run (Room 2)',
        items: [
          { name: 'Technical lead', role: 'CTF technical lead', org: 'AKASEC club', focus: 'Platform, technical organisation and competition run.', tag: '' },
          { name: 'Expert 1 — offensive security / Web', role: 'Web challenges', org: 'NearSecure or Dataprotect', focus: 'Prepare and validate the Web challenges.', tag: '' },
          { name: 'Expert 2 — cryptography & forensics', role: 'Crypto and forensics challenges', org: 'SecDojo', focus: 'Prepare and validate the crypto and forensics challenges.', tag: '' }
        ]
      },
      mentors: {
        title: 'Hackathon mentors (7)',
        sub: '4 university teachers + 3 experts from sponsor companies, for 12 teams',
        items: [
          { name: 'Pr. Anouar Abdelhakim Boudhir', role: 'Teacher mentor', org: 'FST Tanger', focus: 'Academic supervision of the teams.', tag: '' },
          { name: 'FST teacher to be designated', role: 'Teacher mentor', org: 'FST Tanger', focus: 'Second academic supervisor from FST Tanger.', tag: 'To be designated' },
          { name: 'Pr. Manar Kassou', role: 'Teacher mentor', org: 'EST Tétouan', focus: 'Academic supervision of the teams.', tag: '' },
          { name: 'Pr. Saiida Lazaar', role: 'Teacher mentor', org: 'ENSA Tanger', focus: 'Academic supervision of the teams.', tag: '' },
          { name: 'SOC / cybersecurity expert', role: 'Expert mentor', org: 'Dataprotect', focus: 'Security, detection and SOC advice.', tag: '' },
          { name: 'Offensive security expert', role: 'Expert mentor', org: 'NearSecure', focus: 'Offensive and application security advice.', tag: '' },
          { name: 'Development & innovation expert', role: 'Expert mentor', org: 'Cires Technologies', focus: 'Product, development and innovation advice.', tag: '' }
        ],
        rule: 'Separation rule: on Day 2, each person has only one role — mentor, jury or CTF team. A jury member never mentored the teams they assess. Mentors guide without building the project for the teams.'
      }
    }
  },
  comp: {
    eyebrow: 'Competitions',
    title: 'Two competitions, 24 teams, 21,000 DH in prizes',
    subtitle: 'On Sunday 31 January, each participant chooses one competition only: Hackathon (Room 1) or CTF (Room 2). 12 teams of 5 per competition, 120 participants in total.',
    ctf: {
      tag: 'Day 2 · Room 2 · 12 teams × 5 = 60 participants',
      title: 'CTF “Operation NorthBridge”',
      desc: 'Scenario: a fictional Tangier company, NorthTech, has suffered a cyberattack. Each team investigates, exploits flaws and captures “flags” to score points on CTFd.',
      facts: [
        { k: 'Teams', v: '12 teams × 5 participants (60 participants)' },
        { k: 'Duration', v: 'Challenges 09:30 – 15:30 · leaderboard freeze at 15:30' },
        { k: 'Challenges', v: 'About 20 (5 per category): 40% easy, 40% medium, 20% hard' },
        { k: 'Platform', v: 'CTFd (open-source software), confirmed' },
        { k: 'Support', v: 'Technical lead (AKASEC club) + 2 experts' },
        { k: 'Tie-break', v: 'The team that validated its last challenge first wins' }
      ],
      catsTitle: '4 categories',
      cats: [
        { name: 'Web', desc: 'Find a flaw in the company website (e.g. bypass authentication).' },
        { name: 'Cryptography', desc: 'Decrypt messages: simple ciphers first, then harder ones.' },
        { name: 'Forensics', desc: 'Analyse logs and a network capture to reconstruct the attack.' },
        { name: 'AI', desc: 'Manipulate a virtual assistant (prompt injection).' }
      ],
      flagLabel: 'Flag format',
      rulesTitle: 'Rules',
      rules: [
        'Attacks allowed only on the competition machines.',
        'No collaboration between teams.',
        'Charter signed by each participant.',
        'Hints possible with a point penalty.',
        'Leaderboard calculated automatically; in a tie, the team that validated its last challenge first wins.'
      ]
    },
    hack: {
      tag: 'Day 2 · Room 1 · 12 teams × 5 = 60 participants',
      title: 'Hackathon “AI against digital fraud”',
      desc: 'Teams build a prototype against digital fraud. Open-source libraries allowed; public and legal data only (no real personal data). 7 mentors guide the teams without building the project for them.',
      facts: [
        { k: 'Teams', v: '12 teams × 5 participants (60 participants), one track per team' },
        { k: 'Development', v: '09:30 – 15:30 with mentors' },
        { k: 'Deliverable & pitches', v: 'Preparation 15:30 – 16:00 · pitches 16:00 – 18:00' },
        { k: 'Pitch format', v: '5-minute presentation + 3 minutes of questions per team' },
        { k: 'Mentors', v: '7 mentors: 4 teachers + 3 sponsor experts' },
        { k: 'Suggested team', v: 'AI profile, developer, security profile, design/presentation, project lead' }
      ],
      tracksTitle: '3 tracks',
      problemLabel: 'Problem',
      deliverableLabel: 'Deliverable',
      tracks: [
        { tag: 'Track A', name: 'Phishing', problem: 'Fraudulent messages and links.', deliverable: 'A prototype that detects a fraudulent message.' },
        { tag: 'Track B', name: 'Deepfake', problem: 'Fake images and voices.', deliverable: 'A prototype that detects tampering.' },
        { tag: 'Track C', name: 'Awareness', problem: 'Users do not know how to protect themselves.', deliverable: 'An app or game that teaches the right reflexes.' }
      ],
      evalTitle: 'Evaluation criteria',
      eval: [
        { name: 'Innovation and creativity', weight: 25 },
        { name: 'Technical quality', weight: 25 },
        { name: 'Relevance of the project', weight: 20 },
        { name: 'Use of AI and solution security', weight: 15 },
        { name: 'Presentation and pitch', weight: 15 }
      ]
    },
    prizesEyebrow: 'Prizes',
    prizesTitle: '21,000 DH in prizes funded by the sponsors',
    prizesSubtitle: 'Each prize carries the name of the sponsor that funds it, for example “CIH Bank Hackathon Prize”.',
    prizes: [
      { place: '1st prize', comp: 'Hackathon', amount: '6,000 DH', sponsor: 'CIH Bank Prize', trophy: true },
      { place: '1st prize', comp: 'CTF', amount: '6,000 DH', sponsor: 'Dataprotect Prize', trophy: true },
      { place: '2nd prize', comp: 'Hackathon', amount: '3,000 DH', sponsor: 'Cires Technologies Prize', trophy: false },
      { place: '2nd prize', comp: 'CTF', amount: '3,000 DH', sponsor: 'NearSecure Prize', trophy: false },
      { place: '3rd prize', comp: 'Hackathon', amount: '1,500 DH', sponsor: 'GermanLinkIT Prize', trophy: false },
      { place: '3rd prize', comp: 'CTF', amount: '1,500 DH', sponsor: 'GermanLinkIT Prize', trophy: false }
    ],
    prizesNote: 'Cash prizes are funded directly by the sponsors, on top of their package: they do not go through the NorthBridge budget. Every winner also receives a victory certificate; first places win a trophy.',
    certsTitle: 'Certificates',
    certs: [
      { who: 'CTF and Hackathon winners', type: 'Victory certificate', how: 'Paper (ceremony) + digital by e-mail' },
      { who: 'CTF and Hackathon participants', type: 'Participation certificate', how: 'Digital by e-mail' },
      { who: 'Day 1 conference attendees', type: 'Attendance certificate', how: 'Digital by e-mail' },
      { who: 'Speakers and contributors', type: 'Certificate of recognition', how: 'Paper + digital by e-mail' }
    ]
  },
  talkShow: {
    eyebrow: 'Talk & Show Project',
    title: 'Talk & Show Project — student projects on the stands',
    subtitle: 'The Talk & Show Project showcases students’ technology projects. They are presented on the foyer stands during the Saturday exhibition (15:30 – 16:30).',
    badge: 'Day 1 · Saturday 15:30 – 16:30 · Foyer',
    facts: [
      { k: 'Projects presented', v: 'Between 5 and 8, depending on the stands reserved for student clubs' },
      { k: 'Location', v: 'Foyer stands — 15 stands in total (companies and student clubs)' },
      { k: 'Slot', v: 'Saturday 30 January 2027 · 15:30 – 16:30' },
      { k: 'Stand', v: '500 DH per club or company · 2 stands included in Gold packages' }
    ],
    stepsTitle: 'How to take part',
    steps: [
      { n: '01', text: 'Each club sends a description of its project to the organisers.' },
      { n: '02', text: 'The organisers select projects based on their seriousness and their link with cybersecurity and AI.' },
      { n: '03', text: 'Selected projects are presented on the foyer stands during the Saturday exhibition (15:30 – 16:30).' },
      { n: '04', text: 'Companies and clubs can book a stand: 500 DH, with tables, chairs and electricity provided by the hotel.' }
    ],
    standTitle: 'Book a stand',
    standDesc: '15 stands in total, for any company or student club that wants to meet participants, recruit or showcase a project. Outside packages, except the stand included for the 2 Gold sponsors.',
    standPrice: '500 DH / stand',
    standCta: 'Request a stand',
    note: 'Selected projects: between 5 and 8, depending on the stands reserved for student clubs.'
  },
  reg: {
    eyebrow: 'Registration & Selection',
    title: 'Registration, tickets and badges',
    subtitle: 'Online registration and payment on the NorthBridge platform: ticket choice, electronic payment, automatic confirmation, e-ticket with QR Code, attendee management and scan at the entrance.',
    phases: [
      { step: '01', dates: '20 December 2026', title: 'Official announcement', desc: 'Official announcement of the event.' },
      { step: '02', dates: '4 – 15 January 2027', title: 'Applications & Day 1 passes', desc: 'CTF and Hackathon team applications (joint file + CV of each member) and purchase of Day 1 Conference passes.' },
      { step: '03', dates: '19 January 2027', title: 'Selection results', desc: 'Team selection results are sent by e-mail.' },
      { step: '04', dates: '19 – 25 January 2027', title: 'Payment for selected teams', desc: 'Selected teams pay their pass (50 DH per participant); a waitlist is in place if a team withdraws.' },
      { step: '05', dates: '26 – 29 January 2027', title: 'Final reminders & Day 1 passes', desc: 'Final reminders; Day 1 Conference passes (30 DH) stay on sale until 29 January.' },
      { step: '06', dates: '30 – 31 January 2027', title: 'Live coverage', desc: 'The event takes place at Hôtel Barceló Tanger: talks, Talk & Show Project, Hackathon and CTF.' }
    ],
    timelineNote: 'Day 1 talks: access without file selection (registration and payment). Day 2 competitions: selection on file, criteria — technical skills, motivation, complementary profiles and teamwork.',
    pricingTitle: 'Tickets',
    pricingSub: 'Three passes, 520 expected participants, 18,000 DH in projected revenue',
    pricing: [
      { key: 'conf', name: 'Conference Pass — Day 1', price: '30 DH', desc: '400 minimum paid tickets. Access to the talks, the coffee break, the Career Corner and the Talk & Show Project showcase.', revenue: '12,000 DH projected' },
      { key: 'hack', name: 'Hackathon Pass — Day 2', price: '50 DH', desc: '60 participants (12 teams × 5). Joint file and CV of each member required; payment after selection.', revenue: '3,000 DH projected' },
      { key: 'ctf', name: 'CTF Pass — Day 2', price: '50 DH', desc: '60 participants (12 teams × 5). Joint file and CV of each member required; payment after selection.', revenue: '3,000 DH projected' }
    ],
    pricingNote: 'Total tickets: 520 participants · 18,000 DH projected. The 400 Day 1 tickets are paid; guests, speakers, partners, VIPs and volunteers enter free of charge in addition (total capacity 600).',
    freeTitle: 'Free entry by invitation & badges',
    freeNote: 'NORTHBRIDGE guests, speakers, partners and VIPs (officially invited personalities). Welcome desk at the hotel entrance with QR Code check. Paper named badges for the 120 competitors, staff and organisation (about 35 people: jury, mentors, CTF team, volunteers, NORTHBRIDGE team) and the 3 experts, about 160 badges (about 700 DH). Day 1 attendees are identified by the QR Code on their ticket.',
    tabs: { conf: 'Conference Pass 30 DH', ctf: 'CTF Team 50 DH', hack: 'Hackathon Team 50 DH', stand: 'Stand / Partner' },
    badges: {
      conf: 'Registration open — no file selection',
      ctf: 'Phase 1 · Application — selection on file',
      hack: 'Phase 1 · Application — selection on file',
      stand: 'Stand or partnership request — reply by e-mail'
    },
    conf: {
      title: 'Conference Pass — Day 1',
      price: '30 DH',
      desc: 'Saturday 30 January 2027: talks, free coffee break, Career Corner and Talk & Show Project showcase. Purchase and payment online on the NorthBridge platform; e-ticket with QR Code.',
      submit: 'Send my pre-registration'
    },
    ctf: {
      title: 'CTF team application — Day 2',
      price: '50 DH / participant',
      desc: '“Operation NorthBridge”: 12 teams of 5 members (60 participants). Joint file with the CV of each member; pass payment after selection (19 – 25 January).',
      submit: 'Send the team application'
    },
    hack: {
      title: 'Hackathon team application — Day 2',
      price: '50 DH / participant',
      desc: '“AI against digital fraud”: 12 teams of 5 members (60 participants), one track per team. Joint file with the CV of each member; payment after selection.',
      submit: 'Send the team application'
    },
    stand: {
      title: 'Stand, student club, guest or partner',
      price: 'Stand: 500 DH',
      desc: '15 stands for companies and student clubs (500 DH per stand, 2 included in Gold packages). Student club for the Talk & Show Project, guest / VIP, speaker or partner.',
      submit: 'Send the request'
    },
    badgePreview: {
      title: 'Digital badge preview',
      hint: 'Type your name and organisation: the badge updates live.',
      namePh: 'Your name',
      orgPh: 'Your organisation',
      roleDefault: 'Attendee',
      roles: { conf: 'Conference Pass · Day 1', ctf: 'CTF competitor · Day 2', hack: 'Hackathon competitor · Day 2', stand: 'Stand / Partner' },
      footer: '30–31 January 2027 · Hôtel Barceló Tanger',
      refLabel: 'Reference'
    }
  },
  vol: {
    eyebrow: 'Volunteers',
    title: 'Volunteers — clubs from partner schools',
    subtitle: 'Volunteers are provided by the student clubs of partner schools (ENSA Tanger, FST Tanger, EST Tétouan), coordinated by a NORTHBRIDGE lead.',
    sourcesTitle: 'Partner schools',
    sources: ['ENSA Tanger', 'FST Tanger', 'EST Tétouan'],
    rolesTitle: '6 missions',
    roles: [
      { name: 'Welcome', desc: 'Welcome participants and check QR Codes.' },
      { name: 'Orientation', desc: 'Guide visitors to the rooms.' },
      { name: 'Logistics support', desc: 'Help set up rooms, stands and equipment.' },
      { name: 'CTF support', desc: 'Logistics support for the CTF team.' },
      { name: 'Hackathon support', desc: 'Organise and guide the teams.' },
      { name: 'Coordination', desc: 'Liaison with the NORTHBRIDGE team.' }
    ],
    note: 'Rule: volunteers welcome, guide and support logistics. They do not assess teams and take no technical decisions.',
    badge: 'Recruitment open · Volunteers',
    formTitle: 'Volunteer form',
    formDesc: 'Give your school or club, availability and preferred mission. The NORTHBRIDGE lead will contact you to confirm your assignment.',
    submit: 'Send my volunteer application'
  },
  team: {
    eyebrow: 'Team & Units',
    title: 'Leadership team and the 7 units',
    subtitle: 'NORTHBRIDGE (SARL initiative) — IT, AI, cybersecurity and robotics. Mission: connect students, schools and companies.',
    leadersTitle: 'Leadership team',
    leaders: [
      { name: 'Majida Abdelouahab', role: 'CEO', dept: 'Tech & Digital Platform Department', mission: 'Leads the strategic vision, the Knowledge Hub digital platform and co-manages the Finance & Administration department.' },
      { name: 'Raouia Bouajaj', role: 'Deputy CEO & HR', dept: 'Partnerships & Sales Department', mission: 'Supervises HR, school/company partnerships, sponsorship offers and co-manages Finance & Administration.' },
      { name: 'Aya El Mtili', role: 'Marketing & Communication / Media', dept: 'Marketing & Communication Department', mission: 'Leads brand image, digital campaigns, the @north.bridgeofficiel community and media coverage.' },
      { name: 'Mariam Ouattassi & Yasmina Sghiar', role: 'Events & Competitions · Training & Content', dept: 'Events & Competitions · Training & Content Departments', mission: 'Coordinate the Events & Competitions and Training & Content departments (hackathons, CTF, AI / Cyber / Robotics workshops).' }
    ],
    polesTitle: 'Organisation by unit',
    poles: [
      { name: 'General coordination', mission: 'Schedule, decisions, venue relations, coordination of the units.' },
      { name: 'Programme and speakers', mission: 'Experts, talks, moderation, panel discussion, juries.' },
      { name: 'CTF', mission: 'Platform, challenges, isolated network, rules, scoring, support.' },
      { name: 'Hackathon', mission: 'Brief, mentors, equipment, team follow-up, jury, awards ceremony.' },
      { name: 'Partnerships and sponsorship', mission: 'Prospecting, packages, negotiation, agreements, follow-up of benefits.' },
      { name: 'Communication', mission: 'Visual identity, social media, registration, press, signage.' },
      { name: 'Logistics', mission: 'Rooms, catering, welcome desk, stands, equipment, security, accessibility.' }
    ],
    processTitle: 'Partnership process',
    process: [
      'Prepare the sponsorship file and packages.',
      'Target the right contacts: management, communication, HR.',
      'Send a personalised letter and present the event in a meeting.',
      'Confirm the amount and benefits in writing.',
      'Sign an agreement before any public announcement.',
      'Deliver the promised visibility, then send a report.'
    ],
    processNote: 'Communication channels: LinkedIn (companies, experts), Instagram (students), Facebook (announcements, registration), digital posters and partner schools — with no advertising budget.'
  },
  partners: {
    eyebrow: 'Partners & sponsorship',
    title: 'Three sponsorship levels, 37,500 DH in cash',
    subtitle: 'Gold, Silver and Bronze: clear packages, concrete benefits and competition prizes named after the sponsors.',
    tiers: [
      {
        key: 'gold', label: 'Gold', price: '10,000 DH',
        sponsorsTitle: 'Gold sponsors',
        sponsors: [{ name: 'Dataprotect', sector: 'Cybersecurity' }, { name: 'CIH Bank', sector: 'Banking' }],
        benefits: [
          'Logo on the materials',
          'Stand included (2 stands included in Gold packages)',
          'Presence at the Career Corner',
          'Speaking slot or mention at the opening and the awards ceremony',
          'Competition prize named after them (6,000 DH per Gold)'
        ]
      },
      {
        key: 'silver', label: 'Silver', price: '5,000 DH',
        sponsorsTitle: 'Silver sponsors',
        sponsors: [{ name: 'NearSecure', sector: 'Cybersecurity' }, { name: 'Cires Technologies', sector: 'Technology' }, { name: 'GermanLinkIT', sector: 'Technology' }],
        benefits: [
          'Logo on communication materials',
          'Official thank-you',
          'On-site visibility (stand as a paid option, 500 DH)',
          'Prize named after them for Cires, NearSecure and GermanLinkIT (3,000 DH per Silver)'
        ]
      },
      {
        key: 'bronze', label: 'Bronze', price: '2,500 DH',
        sponsorsTitle: 'Bronze sponsors',
        sponsors: [{ name: 'OGSBC', sector: 'Local' }, { name: 'Catering partner', sector: 'Local catering · in kind (value 2,500 DH)' }],
        benefits: [
          'Logo on digital materials',
          'Mention in the thank-you list'
        ],
        note: 'The catering contribution (value 2,500 DH) is deducted from the coffee-break and box-lunch expenses; it is not counted in cash revenue.'
      }
    ],
    cashTotalLabel: 'Total in cash (2 Gold + 3 Silver + 1 Bronze)',
    cashTotalValue: '37,500 DH',
    cashTotalNote: 'The catering partner is an in-kind Bronze (value 2,500 DH), not counted in cash revenue.',
    standTitle: 'Stand — 500 DH',
    standDesc: '15 stands: for any company or student club that wants to meet participants, recruit or showcase a project. Outside packages, except the stand included for the 2 Gold sponsors (13 paid stands × 500 DH = 6,500 DH).',
    academicTitle: 'Academic and association partners',
    academic: [
      { name: 'ENSA Tanger', type: 'Academic', contribution: 'Distribution of the call for applications, mobilisation of students, volunteers.' },
      { name: 'FST Tanger', type: 'Academic', contribution: 'Communication relay, mobilisation of teachers and students, volunteers.' },
      { name: 'EST Tétouan', type: 'Academic', contribution: 'Promotion to students, volunteers.' },
      { name: 'AKASEC', type: 'Association / technical', contribution: 'Co-organisation, supervision and oversight of the CTF.' }
    ],
    technicalTitle: 'Technical, logistics and equipment partners',
    technical: [
      { name: 'Maroc Telecom', type: 'Technical', contribution: 'In-kind contribution: dedicated Internet connection for the Hackathon and the CTF; benefit: logo, “technical partner” mention, stand possible. Not counted in revenue.' },
      { name: 'SecDojo', type: 'Technical', contribution: 'Proposal and validation of CTF challenges, licences for the winners.' },
      { name: 'Barceló Tanger', type: 'Venue / logistics', contribution: 'Rooms, equipment, tables, chairs and electricity for the stands (quote).' },
      { name: 'Sidi Ali', type: 'Logistics', contribution: 'Water for both days.' },
      { name: 'LINX', type: 'Equipment sponsor', contribution: 'Energy drinks for the Hackathon participants; logo and stand possible.' }
    ],
    note: 'Planning scenario from the 16 December 2026 dossier: the sponsors and partners listed are those targeted by the project, subject to signed agreements. In-kind donations are tracked separately and are not counted as revenue.',
    cta: 'Request a stand or partnership'
  },
  gallery: {
    eyebrow: 'Venue & Budget',
    title: 'Hôtel Barceló Tanger — venue, budget and legal framework',
    subtitle: 'Hôtel Barceló Tanger: announced capacity of 600 people in conference format, 4 spaces. Screen, sound system, sound/light desk, Wi-Fi, air conditioning, catering, private parking.',
    venue: {
      addressLabel: 'Address',
      address: 'Hôtel Barceló Tanger, 43 Avenue Mohammed VI, Tangier 90000, Morocco',
      emailLabel: 'E-mail',
      instagramLabel: 'Instagram',
      mapCta: 'Open in Google Maps',
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=H%C3%B4tel+Barcel%C3%B3+Tanger'
    },
    facts: [
      { k: 'Main hall (Saturday)', v: 'Talks and panel · 400 paid seats + guests (capacity 600)' },
      { k: 'Room 1 — Hackathon', v: 'Development, mentoring, pitches · 12 teams × 5 = 60' },
      { k: 'Room 2 — CTF', v: 'CTF competition · 12 teams × 5 = 60 · dedicated Wi-Fi' },
      { k: 'Foyer', v: 'Welcome desk, 15 stands, Talk & Show Project, networking, Career Corner' },
      { k: 'Point of attention', v: 'The 600-person capacity combines several rooms: hotel floor plan and quote to be confirmed (400+ seats, 2 rooms, 15 stands, dedicated Wi-Fi, power sockets)' }
    ],
    badgeVenue: 'The venue',
    badgeAction: 'In action',
    items: {
      exterior: { title: 'Hôtel Barceló Tanger', desc: 'Façade and main entrance, 43 Avenue Mohammed VI, Tangier.' },
      hall: { title: 'Main hall — talks', desc: 'Day 1 — keynotes, talk, case study, panel discussion and certificates.' },
      room: { title: 'Competition room', desc: 'Day 2 — Hackathon (Room 1) and CTF (Room 2), with dedicated Wi-Fi for the CTF.' },
      hackathon: { title: 'Hackathon', desc: '“AI against digital fraud” — 12 teams build and pitch their prototypes.' },
      ctf: { title: 'CTF “Operation NorthBridge”', desc: '12 teams on CTFd, about 20 challenges (Web, Crypto, Forensics, AI).' },
      workshops: { title: 'Talks & exchanges', desc: 'National experts, case study, panel discussion and networking.' }
    },
    budget: {
      eyebrow: 'Projected budget',
      title: 'Projected budget of the summit',
      subtitle: 'Revenue, expenses and projected result — excluding competition prizes (21,000 DH funded directly by the sponsors).',
      cards: [
        { label: 'Revenue', value: '62,000 DH', sub: 'Tickets + sponsorship + stands', highlight: false },
        { label: 'Expenses (10% reserve included)', value: '53,735 DH', sub: '48,850 DH without reserve + 4,885 DH reserve', highlight: false },
        { label: 'Projected result', value: '≈ 8,265 DH', sub: '62,000 DH − 53,735 DH', highlight: true },
        { label: 'Result if the reserve is not used', value: '≈ 13,150 DH', sub: '62,000 DH − 48,850 DH', highlight: true }
      ],
      recettesTitle: 'Revenue',
      colLabel: 'Item', colDetail: 'Detail', colAmount: 'Amount',
      recettes: [
        { label: 'Tickets', detail: 'Conference Pass 12,000 + Hackathon Pass 3,000 + CTF Pass 3,000', amount: '18,000 DH' },
        { label: 'Sponsorship (cash)', detail: '2 Gold + 3 Silver + 1 Bronze', amount: '37,500 DH' },
        { label: 'Stands', detail: '13 paid stands × 500 DH (15 stands, 2 included in Gold packages)', amount: '6,500 DH' }
      ],
      recettesTotal: { label: 'Total revenue', detail: '', amount: '62,000 DH' },
      depensesTitle: 'Expenses',
      depenses: [
        { label: 'Hôtel Barceló Tanger', detail: 'Rooms, equipment, tables, chairs and electricity for 15 stands', amount: '30,000 DH' },
        { label: 'Coffee break (Day 1)', detail: '450 × 15 DH = 6,750, minus 1,500 DH catering contribution', amount: '5,250 DH' },
        { label: 'Box lunch (Day 2)', detail: '155 × 20 DH = 3,100, minus 1,000 DH catering contribution', amount: '2,100 DH' },
        { label: 'Badges', detail: 'About 160 paper badges', amount: '700 DH' },
        { label: 'Trophies', detail: 'First-place trophies', amount: '800 DH' },
        { label: 'Paper certificates', detail: 'Printing (winners and speakers)', amount: '600 DH' },
        { label: 'Design and communication', detail: 'Visual identity, posters, digital materials', amount: '2,000 DH' },
        { label: 'CTF platform and machines', detail: 'CTFd, hosting, challenge machines', amount: '2,500 DH' },
        { label: 'Additional network', detail: 'Wi-Fi, cabling, network equipment', amount: '1,000 DH' },
        { label: 'Security and insurance', detail: 'On-site security, event insurance', amount: '2,000 DH' },
        { label: 'Signage and printing', detail: 'Signs, wayfinding plan, printing', amount: '900 DH' },
        { label: 'Equipment and small supplies', detail: 'Stationery, extension leads, consumables', amount: '1,000 DH' }
      ],
      depensesTotal: { label: 'Total expenses without reserve', detail: '', amount: '48,850 DH' },
      reserve: { label: 'Contingency reserve (10%)', detail: '', amount: '4,885 DH' },
      depensesGrand: { label: 'Total expenses', detail: '', amount: '53,735 DH' },
      notes: [
        'Competition prizes (21,000 DH) are funded directly by the sponsors, on top of their package: they do not appear in this budget.',
        'In-kind donations (Sidi Ali water, LINX drinks, Maroc Telecom Internet, SecDojo licences, prizes, catering contribution) are tracked separately and are not counted as revenue.',
        'Some expense amounts (design, CTF platform, security, etc.) are planning estimates, to be adjusted with quotes.'
      ],
      legalTitle: 'Data protection and image rights',
      legalText: 'Documents to draft before registration opens: the data protection policy (Law 09-08, CNDP) and the image rights policy, as well as the Hackathon rules and the CTF charter. Payments and tickets are handled on the NorthBridge platform with QR Code.',
      nextTitle: 'Next steps',
      next: [
        'Obtain the hotel floor plan and quote (400+ seats, 2 competition rooms, 15 stands, meals).',
        'Sign the sponsorship agreements and confirm the catering contribution.',
        'Designate the second FST Tanger mentor and set the number of volunteers.',
        'Draft the Hackathon rules, the CTF charter, the data protection policy (Law 09-08, CNDP) and the image rights policy.',
        'Prepare the organisation chart, the master of ceremonies and post-event evaluation (satisfaction survey and indicators).'
      ]
    }
  },
  footer: {
    mission: '“Where events become opportunities” — NorthBridge connects students, schools and companies around tech, AI, cybersecurity and robotics.',
    navTitle: 'Navigation',
    eventTitle: 'Event',
    contactTitle: 'Contact',
    back: '← Back to NorthBridge',
    copyEmail: 'Copy',
    copied: 'Copied!',
    privacyTitle: 'Data protection (Law 09-08 / CNDP)',
    privacy: 'Data collected through the forms is used only to organise the NorthBridge CyberAI Summit 2027. It is processed in line with Moroccan Law 09-08 and CNDP rules. You can request access, correction or deletion of your data at contact@northbridge.ma.',
    legal: 'NorthBridge — SARL initiative · Tangier, Morocco',
    rights: 'All rights reserved.',
    motto: 'Tech that connects · Where events become opportunities',
    simulation: 'Planning scenario — 16 December 2026 dossier. Partners, sponsors and speakers targeted subject to signed agreements and the hotel floor plan.'
  },
  modal: {
    title: 'Request saved',
    refLabel: 'Your unique reference',
    note: 'Keep this reference. Your place becomes final after file review (for competitions) and pass payment. Prices: Conference Pass 30 DH, Hackathon or CTF Pass 50 DH per participant.',
    print: 'Print summary',
    download: 'Download summary',
    close: 'Close',
    summaryTitle: 'Summary — NorthBridge CyberAI Summit 2027',
    submittedOn: 'Submitted on',
    downloadPrefix: 'Summary_'
  },
  faq: {
    eyebrow: 'Frequently asked questions',
    title: 'FAQ',
    subtitle: 'Key answers before you register, apply or come on site.',
    items: [
      { q: 'How does team selection work?', a: 'Teams form in advance and submit a joint file with the CV of each member between 4 and 15 January 2027. Criteria are technical skills, motivation, complementary profiles and teamwork. Results are sent by e-mail on 19 January 2027; selected teams pay their pass between 19 and 25 January. A waitlist is in place if a team withdraws.' },
      { q: 'Can I take part in both the Hackathon and the CTF?', a: 'No. On Sunday, each participant chooses one competition only: a 5-member team for the Hackathon (Room 1) or for the CTF (Room 2) — 12 teams and 60 participants per competition, 24 teams and 120 participants in total.' },
      { q: 'Do I need to be in IT to take part?', a: 'No. The event is open to IT, cybersecurity and AI students, as well as companies and professionals in the sector. The Hackathon recommends a complementary team (AI profile, developer, security, design/presentation, project lead) and the CTF includes 40% easy challenges for beginners.' },
      { q: 'What are the ticket prices?', a: 'Conference Pass (Day 1): 30 DH, no file selection. Hackathon Pass or CTF Pass (Day 2): 50 DH per participant, after file selection. NORTHBRIDGE guests, speakers, partners, VIPs and volunteers enter free by invitation.' },
      { q: 'Are there certificates and meals?', a: 'Yes. Digital attendance certificate for Day 1 attendees, digital participation certificate for competitors, paper and digital victory certificate for winners, and certificate of recognition for speakers. Free coffee break on Day 1 (about 450 people) and free box lunch on Day 2 (about 155 meals).' },
      { q: 'How do badges and the QR Code work?', a: 'After payment you receive an e-ticket with a QR Code. At the hotel entrance, the welcome desk checks the QR Code. Paper named badges are given to the 120 competitors, staff and organisation (about 35 people) and the 3 experts, about 160 badges. Day 1 attendees are identified by the QR Code on their ticket.' },
      { q: 'Can I book a stand?', a: 'Yes. 15 stands are available for companies and student clubs at 500 DH per stand (tables, chairs and electricity provided by the hotel). 2 stands are included in Gold packages. Student clubs can also propose a project for the Talk & Show Project (5 to 8 projects selected).' },
      { q: 'Can I become a volunteer?', a: 'Yes. Volunteers are provided by the clubs of partner schools (ENSA Tanger, FST Tanger, EST Tétouan) and coordinated by a NORTHBRIDGE lead. They do not assess teams and take no technical decisions. Fill in the volunteer form: the team will contact you to confirm your mission.' }
    ]
  }
};

window.NB_SUMMIT_TRANSLATIONS.en.form = {
  fullName: 'Full name', fullNamePh: 'e.g. Youssef El Amrani',
  email: 'E-mail address', emailPh: 'you@example.com',
  phone: 'Phone', phonePh: '+212 6 00 00 00 00',
  org: 'University / company', orgPh: 'e.g. ENSA Tanger',
  profile: 'Profile', selectPh: 'Choose an option',
  profiles: { student: 'Student', pro: 'Professional', guest: 'Guest' },
  topicsLabel: 'Topics of interest', topicsHint: 'Optional — tick what interests you.',
  topics: ['Cybersecurity & 2027 threats', 'AI for defence & SOC', 'Case studies & feedback', 'University–industry panel', 'Career Corner & recruitment'],
  talkShow: 'I want to attend the Career Corner & Talk & Show Project (14:30 – 16:30)',
  talkShowHint: 'Student project showcase on the foyer stands (15:30 – 16:30) and meetings with recruiters.',
  teamName: 'Team name', teamNamePh: 'e.g. ZeroDay Tanger',
  leaderLegend: 'Team leader (main contact)',
  leaderName: 'Team leader name', leaderEmail: 'Team leader e-mail', leaderPhone: 'Team leader phone',
  membersLegend: 'The 5 team members', member: 'Member',
  memberName: 'Full name', memberEmail: 'E-mail', memberRole: 'Role / profile',
  roles: { dev: 'Developer', ai: 'AI / Data profile', sec: 'Security profile', design: 'Design / presentation', pm: 'Project lead', analyst: 'Analyst / other' },
  linksLabel: 'Joint file link (CV of each member)', linksPh: 'https://...', linksHint: 'One shared link is enough: a Drive folder, LinkedIn or GitHub containing the CV of each member.', links: 'Add a valid link to the joint file (CV of each member).',
  level: 'Experience level', levels: { beginner: 'Beginner', intermediate: 'Intermediate', advanced: 'Advanced' },
  charterLabel: 'CTF charter',
  charterText: 'We accept the CTF charter: attacks are limited to competition machines, no collaboration between teams is allowed and each member signs the charter.',
  track: 'Chosen track', trackHint: 'Each team chooses one track only.',
  tracks: ['Track A — Phishing', 'Track B — Deepfake', 'Track C — Awareness'],
  motivation: 'Project motivation', motivationPh: 'Briefly describe the team idea, the problem targeted and the planned approach…',
  orgType: 'Request type',
  orgTypes: ['Company stand (500 DH)', 'Student club — Talk & Show Project', 'Guest / VIP', 'Speaker / partner'],
  message: 'Message', messagePh: 'Describe your request, your organisation and your expectations…',
  university: 'School / club', universityPh: 'e.g. ENSA Tanger — Cyber Club',
  availability: 'Availability',
  avails: ['Day 1 — Saturday 30 January', 'Day 2 — Sunday 31 January', 'Both days'],
  mission: 'Preferred mission',
  missions: ['Welcome', 'Orientation', 'Logistics support', 'CTF support', 'Hackathon support', 'Coordination'],
  confirm: 'I confirm this information is accurate and I agree to be contacted by e-mail or phone about the event.',
  errors: {
    required: 'This field is required.',
    email: 'Enter a valid e-mail address.',
    phone: 'Enter a valid phone number.',
    select: 'Choose an option.',
    links: 'Add a valid link (Drive folder, LinkedIn or GitHub).',
    charter: 'You must accept the CTF charter.',
    confirm: 'Please confirm before sending.',
    sendFail: 'Sending failed. Try again or write to contact@northbridge.ma.'
  },
  sending: 'Sending…'
};

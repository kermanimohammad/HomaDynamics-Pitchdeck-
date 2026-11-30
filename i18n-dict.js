/**
 * HomaDynamics EN/FR copy.
 * Source of truth for English text nodes must match the React UI exactly.
 * When you change any English string on the site, update the matching FR value here.
 */
window.HOMA_I18N = {
  meta: {
    en: {
      title: "HomaDynamics — AI for Energy-Optimized Buildings",
      description:
        "HomaDynamics builds the AI brain for buildings — a physics-informed digital twin that cuts HVAC energy by 20%+ and turns smart buildings into autonomous, energy-optimized buildings.",
    },
    fr: {
      title: "HomaDynamics — IA pour des bâtiments optimisés énergétiquement",
      description:
        "HomaDynamics construit le cerveau d’IA des bâtiments — un jumeau numérique fondé sur la physique qui réduit la consommation CVC de 20 %+ et transforme les bâtiments intelligents en bâtiments autonomes et optimisés énergétiquement.",
    },
  },
  // Exact text-node / attribute English → French
  fr: {
    // Nav
    Problem: "Problème",
    Solution: "Solution",
    "How it works": "Fonctionnement",
    Market: "Marché",
    Vision: "Vision",
    Team: "Équipe",
    Contact: "Contact",
    "Contact us": "Nous contacter",
    Menu: "Menu",

    // Hero
    "Deep-tech · Climate AI · Pre-seed": "Deep-tech · IA climat · Préamorçage",
    "From smart buildings to": "Des bâtiments intelligents aux",
    "autonomous, energy-optimized buildings.": "bâtiments autonomes et optimisés énergétiquement.",
    "HomaDynamics is the AI-powered digital brain for buildings. Our physics-informed digital twins cut HVAC energy consumption by":
      "HomaDynamics est le cerveau numérique propulsé par l’IA pour les bâtiments. Nos jumeaux numériques fondés sur la physique réduisent la consommation énergétique CVC de",
    " — without replacing a single piece of hardware.":
      " — sans remplacer le moindre équipement.",
    "View vision": "Voir la vision",
    "HVAC energy saved": "d’énergie CVC économisée",
    "Of global energy use": "de la consommation énergétique mondiale",
    "Hardware to replace": "équipement à remplacer",
    "Autonomous control": "contrôle autonome",
    Scroll: "Défiler",

    // Problem
    "The problem": "Le problème",
    "Buildings are": "Les bâtiments sont",
    "the climate crisis": "la crise climatique",
    " — and nobody's actually fixing them.": " — et personne ne les corrige vraiment.",
    "HVAC, lighting and controls in commercial real estate waste enormous amounts of energy every day. The tools meant to manage them haven't fundamentally changed in 30 years.":
      "Le CVC, l’éclairage et les contrôles dans l’immobilier commercial gaspillent d’énormes quantités d’énergie chaque jour. Les outils censés les gérer n’ont pas fondamentalement changé depuis 30 ans.",
    "Buildings devour the planet's energy": "Les bâtiments dévorent l’énergie de la planète",
    "The built environment accounts for roughly one-third of global energy consumption and a similar share of CO₂ emissions — making it the single largest decarbonization opportunity on Earth.":
      "L’environnement bâti représente environ un tiers de la consommation énergétique mondiale et une part similaire des émissions de CO₂ — c’est la plus grande opportunité de décarbonation sur Terre.",
    "Building Management Systems are stuck in time":
      "Les systèmes de gestion de bâtiment sont figés dans le temps",
    "Legacy BMS run on static rules and reactive schedules. They don't learn, don't predict, and can't adapt to weather, occupancy, or grid signals in real time.":
      "Les GTB héritées reposent sur des règles statiques et des horaires réactifs. Elles n’apprennent pas, ne prévoient pas et ne s’adaptent pas en temps réel à la météo, à l’occupation ou aux signaux du réseau.",
    Unaudited: "Non audité",
    "No trustworthy, auditable optimization": "Aucune optimisation fiable et auditable",
    "Operators and owners don't trust black-box AI controlling their critical infrastructure. The market needs explainable, physics-grounded systems that regulators and insurers can verify.":
      "Les opérateurs et propriétaires ne font pas confiance à une IA boîte noire qui contrôle leur infrastructure critique. Le marché a besoin de systèmes explicables, ancrés dans la physique, que les régulateurs et assureurs peuvent vérifier.",

    // Solution
    "The solution": "La solution",
    "A ": "Un ",
    "digital brain": "cerveau numérique",
    " for every building.": " pour chaque bâtiment.",
    "HomaDynamics is a physics-informed digital twin paired with AI optimization. It learns how your building actually behaves — then runs it better than any human or rule-based system can.":
      "HomaDynamics est un jumeau numérique fondé sur la physique, couplé à une optimisation par IA. Il apprend le comportement réel de votre bâtiment — puis le pilote mieux qu’un humain ou qu’un système à règles.",
    "Physics-informed digital twin": "Jumeau numérique fondé sur la physique",
    "We fuse first-principles thermodynamics with machine learning. The result: models that respect physical reality, generalize across buildings, and stay accurate even with sparse data.":
      "Nous fusionnons la thermodynamique des premiers principes avec l’apprentissage automatique. Résultat : des modèles qui respectent la réalité physique, se généralisent d’un bâtiment à l’autre et restent précis même avec peu de données.",
    "AI optimization & control": "Optimisation et contrôle par IA",
    "Reinforcement-learning agents run continuous what-if simulations against the twin, then push setpoints that minimize energy while honoring comfort, equipment and grid constraints.":
      "Des agents d’apprentissage par renforcement simulent en continu des scénarios sur le jumeau, puis appliquent des consignes qui minimisent l’énergie tout en respectant le confort, les équipements et les contraintes du réseau.",
    "Hardware-free control": "Contrôle sans matériel",
    "We connect over BACnet, Modbus and existing IoT to your current BMS. No rip-and-replace. Deployment in weeks, not years — and ROI from day one.":
      "Nous nous connectons via BACnet, Modbus et l’IoT existant à votre GTB actuelle. Pas de remplacement complet. Déploiement en semaines, pas en années — et ROI dès le premier jour.",
    "Auditable & explainable": "Auditable et explicable",
    "Every decision the system makes is traceable to a physical model and a measurable KPI. Built for engineers, regulators and insurers — not just data scientists.":
      "Chaque décision du système est traçable jusqu’à un modèle physique et un indicateur mesurable. Conçu pour les ingénieurs, régulateurs et assureurs — pas seulement pour les data scientists.",

    // How it works
    "From raw signals to": "Des signaux bruts au",
    "autonomous control": "contrôle autonome",
    ", in three layers.": ", en trois couches.",
    "Data ingestion": "Ingestion de données",
    "We stream live data from BMS, sub-meters, IoT sensors and weather APIs into a unified, time-series fabric — normalized and tagged automatically.":
      "Nous diffusons en direct les données de la GTB, des sous-compteurs, des capteurs IoT et des API météo dans un tissu unifié de séries temporelles — normalisé et étiqueté automatiquement.",
    "BACnet · Modbus · MQTT": "BACnet · Modbus · MQTT",
    "Weather & grid signals": "Signaux météo et réseau",
    "Occupancy & sub-metering": "Occupation et sous-comptage",
    "Digital twin modeling": "Modélisation du jumeau numérique",
    "A physics-informed model of every zone, system and piece of equipment is calibrated to your building. It predicts thermal behavior minutes to hours ahead.":
      "Un modèle fondé sur la physique de chaque zone, système et équipement est calibré sur votre bâtiment. Il prédit le comportement thermique de quelques minutes à plusieurs heures à l’avance.",
    "Thermodynamic first principles": "Premiers principes thermodynamiques",
    "Continuous online calibration": "Calibration en ligne continue",
    "Per-zone fidelity": "Fidélité par zone",
    "Predictive optimization": "Optimisation prédictive",
    "An AI agent searches thousands of control strategies against the twin every cycle and writes back the optimal setpoints — safely and explainably.":
      "Un agent d’IA explore des milliers de stratégies de contrôle sur le jumeau à chaque cycle et renvoie les consignes optimales — en toute sécurité et de façon explicable.",
    "Comfort & safety guardrails": "Garde-fous confort et sécurité",
    "Closed-loop or advisory": "Boucle fermée ou conseil",

    // Market
    "Market opportunity": "Opportunité de marché",
    "Canada first.": "Le Canada d’abord.",
    "A global wedge": "Un point d’entrée mondial",
    " into the built environment.": " dans l’environnement bâti.",
    "We launch into the Canadian market — where federal and provincial decarbonization mandates are creating immediate, regulation-driven demand — and expand into a global market measured in trillions of square feet.":
      "Nous lançons sur le marché canadien — où les mandats fédéraux et provinciaux de décarbonation créent une demande immédiate, portée par la réglementation — puis nous nous étendons à un marché mondial mesuré en billions de pieds carrés.",
    Beachhead: "Tête de pont",
    "Canada 🇨🇦": "Canada 🇨🇦",
    "Carbon pricing, building performance standards and net-zero retrofit incentives are forcing owners to act. Concentrated CRE portfolios mean a small number of decision makers can unlock thousands of buildings.":
      "La tarification du carbone, les normes de performance des bâtiments et les incitatifs au rétrofit net zéro forcent les propriétaires à agir. Des portefeuilles immobiliers concentrés permettent à peu de décideurs de débloquer des milliers de bâtiments.",
    "Retrofit incentives": "incitatifs au rétrofit",
    "Eligible buildings": "bâtiments admissibles",
    "Net-zero targets": "cibles net zéro",
    Expansion: "Expansion",
    Global: "Mondial",
    "EU, US and APAC follow the same regulatory curve. Our platform scales horizontally — one model architecture, every climate.":
      "L’UE, les É.-U. et l’APAC suivent la même courbe réglementaire. Notre plateforme s’étend horizontalement — une architecture de modèle, tous les climats.",
    "Commercial buildings": "Bâtiments commerciaux",
    "Offices, retail, mixed-use — the fastest payback and highest density of HVAC waste.":
      "Bureaux, commerce, usages mixtes — le retour sur investissement le plus rapide et la plus forte densité de gaspillage CVC.",
    "Multi-unit residential": "Résidentiel multi-logements",
    "Large MURB portfolios face escalating energy costs and tenant comfort complaints.":
      "Les grands portefeuilles d’immeubles à logements multiples font face à des coûts énergétiques croissants et à des plaintes de confort des locataires.",
    "Municipalities & campuses": "Municipalités et campus",
    "City-scale optimization across schools, hospitals and public buildings.":
      "Optimisation à l’échelle de la ville pour les écoles, hôpitaux et bâtiments publics.",

    // Vision
    "One building today.": "Un bâtiment aujourd’hui.",
    "Responsive neighborhoods": "Quartiers réactifs",
    " tomorrow.": " demain.",
    "Smart buildings are step one. Our long-term mission is portfolio-level and city-scale optimization — buildings that talk to each other and to the grid, balancing energy, comfort and emissions across entire districts.":
      "Les bâtiments intelligents sont la première étape. Notre mission à long terme est l’optimisation à l’échelle du portefeuille et de la ville — des bâtiments qui dialoguent entre eux et avec le réseau, en équilibrant énergie, confort et émissions à l’échelle de quartiers entiers.",
    Today: "Aujourd’hui",
    "Single building": "Bâtiment unique",
    "Autonomous HVAC optimization for one asset.":
      "Optimisation CVC autonome pour un actif.",
    Next: "Ensuite",
    Portfolio: "Portefeuille",
    "Cross-building coordination across an owner's full real estate portfolio.":
      "Coordination inter-bâtiments sur l’ensemble du portefeuille immobilier d’un propriétaire.",
    Future: "Futur",
    Neighborhood: "Quartier",
    "City-scale, grid-interactive control across districts and microgrids.":
      "Contrôle interactif avec le réseau à l’échelle de la ville, sur les districts et micro-réseaux.",

    // Traction
    Traction: "Traction",
    "Early signals,": "Signaux précoces,",
    "strong foundation": "base solide",
    Pilot: "Pilote",
    "Live pilot deployments": "Déploiements pilotes en cours",
    "Active proof-of-concept installations with commercial real estate partners validating energy savings.":
      "Installations de preuve de concept actives avec des partenaires immobiliers commerciaux qui valident les économies d’énergie.",
    Research: "Recherche",
    "Academic foundation": "Fondation académique",
    "Built on years of peer-reviewed research in physics-informed ML and building energy modeling.":
      "Fondé sur des années de recherche évaluée par les pairs en apprentissage automatique informé par la physique et en modélisation énergétique des bâtiments.",
    Partners: "Partenaires",
    "Early industry partners": "Premiers partenaires industriels",
    "Initial conversations with property owners, BMS integrators, and decarbonization consultants.":
      "Premières discussions avec des propriétaires, intégrateurs GTB et consultants en décarbonation.",

    // Team
    "Founders building ": "Des fondateurs à ",
    "at the edge": "la frontière",
    " of climate and AI.": " du climat et de l’IA.",
    "A small, technical founding team combining deep expertise in machine learning, building physics, and enterprise deployment.":
      "Une petite équipe fondatrice technique qui combine une expertise approfondie en apprentissage automatique, physique du bâtiment et déploiement en entreprise.",
    "CEO & Co-founder": "PDG et cofondatrice",
    "Strategy, fundraising, partnerships.": "Stratégie, financement, partenariats.",
    "CTO & Co-founder": "CTO et cofondateur",
    "AI architecture and digital twins.": "Architecture d’IA et jumeaux numériques.",
    "Chief Scientist": "Scientifique en chef",
    "Physics-informed ML and building science.":
      "Apprentissage automatique fondé sur la physique et science du bâtiment.",
    "Head of Engineering": "Responsable ingénierie",
    "Platform, deployment and integrations.": "Plateforme, déploiement et intégrations.",

    // Contact / funding
    Funding: "Financement",
    "We're raising a": "Nous levons un",
    "pre-seed round": "tour pre-seed",
    "We're talking to mission-aligned investors, accelerators and design partners who want to build the operating system for the decarbonized built environment.":
      "Nous échangeons avec des investisseurs alignés sur notre mission, des accélérateurs et des partenaires de conception qui veulent construire le système d’exploitation de l’environnement bâti décarboné.",
    "Pre-seed round open": "Tour pre-seed ouvert",
    "Pilot partners welcome": "Partenaires pilotes bienvenus",
    "Engineers — we're hiring": "Ingénieurs — nous embauchons",
    Name: "Nom",
    Email: "Courriel",
    Message: "Message",
    "Jane Investor": "Jane Investisseuse",
    "Tell us a little about your interest...": "Parlez-nous un peu de votre intérêt…",
    "Send message": "Envoyer le message",
    "Sending...": "Envoi…",
    "Message sent": "Message envoyé",
    "Thanks - we will get back to you within 48 hours.":
      "Merci — nous vous répondrons dans les 48 heures.",
    "Could not send": "Envoi impossible",
    "Please try again or email kermani_mohammad@hotmail.com directly.":
      "Veuillez réessayer ou écrire directement à kermani_mohammad@hotmail.com.",
    "Network error": "Erreur réseau",

    // Footer / alts
    " HomaDynamics Inc. — Building the AI brain for the decarbonized built environment.":
      " HomaDynamics Inc. — Construire le cerveau d’IA de l’environnement bâti décarboné.",
    "HomaDynamics logo": "Logo HomaDynamics",
    "Connected smart neighborhood with energy data flowing between buildings":
      "Quartier intelligent connecté avec des données énergétiques circulant entre les bâtiments",

    // Lang switcher
    Language: "Langue",
  },
};

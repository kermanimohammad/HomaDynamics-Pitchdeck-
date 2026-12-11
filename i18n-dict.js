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
    Product: "Produit",
    "Use cases": "Cas d’usage",
    "In action": "En action",
    "HomaDynamics in action": "HomaDynamics en action",
    "What you can do with HomaDynamics:": "Ce que vous pouvez faire avec HomaDynamics :",
    "We start with what matters most to owners and operators, and add each new capability once it is proven.":
      "Nous commençons par ce qui compte le plus pour les propriétaires et les opérateurs, et ajoutons chaque nouvelle capacité une fois qu’elle est prouvée.",
    "First release": "Première version",
    "Coming next": "À venir",
    "Lower energy costs": "Réduction des coûts énergétiques",
    "Plans heating and cooling hours ahead, so the building uses less energy for the same comfort.":
      "Planifie le chauffage et la climatisation des heures à l’avance, pour que le bâtiment consomme moins d’énergie pour le même confort.",
    "Comfort and air quality": "Confort et qualité de l’air",
    "Keeps temperature and air quality within the limits you set, with fewer complaints and service calls.":
      "Maintient la température et la qualité de l’air dans les limites que vous définissez, avec moins de plaintes et d’appels de service.",
    "Regulations and property value": "Réglementation et valeur immobilière",
    "Audit-ready records of energy savings and emissions help you meet building energy and emissions regulations. Lower operating costs support property value.":
      "Des dossiers prêts pour l’audit sur les économies d’énergie et les émissions vous aident à respecter les réglementations. Des coûts d’exploitation plus bas soutiennent la valeur du bien.",
    "Privacy and reliability": "Confidentialité et fiabilité",
    "Runs inside your building. Raw data stays on site, and control continues if the internet connection is lost.":
      "Fonctionne dans votre bâtiment. Les données brutes restent sur place, et le contrôle continue si la connexion Internet est perdue.",
    "Early fault detection": "Détection précoce des défauts",
    "When a zone does not respond the way the model expects, the system flags a possible fault, such as a stuck damper or a failed sensor.":
      "Lorsqu’une zone ne réagit pas comme le modèle l’attend, le système signale un défaut possible, tel qu’un registre coincé ou un capteur défaillant.",
    "Space use based on occupancy": "Usage des espaces selon l’occupation",
    "Heat, cool and ventilate only the spaces in use, and see how each floor is actually used.":
      "Chauffez, refroidissez et ventilez seulement les espaces utilisés, et voyez comment chaque étage est réellement occupé.",
    "Retrofit planning": "Planification de rétrofit",
    "Test upgrades such as new windows or heat pumps on your building's model before you spend money.":
      "Testez des améliorations comme de nouvelles fenêtres ou des thermopompes sur le modèle de votre bâtiment avant d’investir.",
    "Smarter data storage": "Stockage de données plus intelligent",
    "Keeps only the data that changes a decision. Less storage and lower cloud cost across a portfolio.":
      "Conserve seulement les données qui changent une décision. Moins de stockage et un coût cloud plus bas à l’échelle d’un portefeuille.",

    // Technology
    Technology: "Technologie",
    "The technology behind it:": "La technologie derrière :",
    "For engineers, researchers and investors who want the details.":
      "Pour les ingénieurs, chercheurs et investisseurs qui veulent les détails.",
    "Physics-informed AI": "IA informée par la physique",
    "Models combine building physics with measured data, so they learn from less data and stay physically consistent.":
      "Les modèles combinent la physique du bâtiment avec des données mesurées, pour apprendre avec moins de données et rester physiquement cohérents.",
    "Sparse, interpretable models": "Modèles parcimonieux et interprétables",
    "Each model keeps only the terms that matter. Each term has a physical meaning, such as heat stored in the floor or heat gained from the sun.":
      "Chaque modèle ne conserve que les termes qui comptent. Chaque terme a un sens physique, comme la chaleur stockée dans le plancher ou le gain solaire.",
    "Differentiable predictive control": "Contrôle prédictif différentiable",
    "The controller is trained through the calibrated building model, within comfort, air-quality and equipment limits, not by trial and error in the building.":
      "Le contrôleur est entraîné via le modèle calibré du bâtiment, dans les limites de confort, de qualité de l’air et d’équipement — pas par essai-erreur dans le bâtiment.",
    "Teacher twin": "Jumeau enseignant",
    "A detailed physics simulation of the building, calibrated to measured data. It provides data for conditions the measurements do not cover, tests scenarios such as retrofits, and trains and tests each model before it acts in the real building.":
      "Une simulation physique détaillée du bâtiment, calibrée sur les mesures. Elle fournit des données pour des conditions non couvertes, teste des scénarios comme les rétrofits, et entraîne et valide chaque modèle avant qu’il agisse dans le bâtiment réel.",
    "Open data model": "Modèle de données ouvert",
    "Building data is mapped to open standards (BiGG, SAREF, ASHRAE 223P), so each new building connects with less custom work.":
      "Les données du bâtiment sont mappées vers des normes ouvertes (BiGG, SAREF, ASHRAE 223P), pour connecter chaque nouveau bâtiment avec moins de travail sur mesure.",
    "Decision-based data selection": "Sélection de données basée sur la décision",
    "The model identifies which measurements carry new information, so only those are stored long term.":
      "Le modèle identifie quelles mesures apportent une information nouvelle, pour ne stocker à long terme que celles-là.",
    "Request the technical overview": "Demander l’aperçu technique",

    // Problem survey CTA
    "How energy-efficient are your buildings?":
      "Vos bâtiments sont-ils efficaces énergétiquement ?",
    "5 minutes · for owners and operators":
      "5 minutes · pour propriétaires et exploitants",

    // Use-case recommendation cards
    "What the system can recommend.": "Ce que le système peut recommander.",
    "In the advisory stage, HomaDynamics proposes actions with a physical reason your team can check — before anything runs automatically.":
      "À l’étape conseil, HomaDynamics propose des actions avec une raison physique que votre équipe peut vérifier — avant toute exécution automatique.",
    "Example recommendation": "Exemple de recommandation",
    "North zone, tomorrow": "Zone nord, demain",
    "Start heating at 6:20 instead of 7:00, at a lower rate.":
      "Démarrer le chauffage à 6 h 20 au lieu de 7 h 00, à un rythme plus bas.",
    "Reason:": "Raison :",
    "Tonight is forecast to be colder than usual, and the north side gets no morning sun. A slower, earlier start brings the zone to comfort by opening time without a sharp morning peak.":
      "La nuit s’annonce plus froide que d’habitude, et le côté nord n’a pas de soleil le matin. Un démarrage plus tôt et plus lent amène la zone au confort à l’ouverture, sans pic matinal abrupt.",
    "Comfort at opening": "Confort à l’ouverture",
    "Within your set range": "Dans la plage définie",
    "Peak heating demand": "Demande de chauffage de pointe",
    "Lower than a late start": "Plus basse qu’un démarrage tardif",
    Approve: "Approuver",
    Decline: "Refuser",
    "Illustrative example of the advisory stage.":
      "Exemple illustratif de l’étape conseil.",
    "Floor 3, this afternoon": "Étage 3, cet après-midi",
    "Reduce outdoor-air intake while the floor stays lightly occupied.":
      "Réduire l’apport d’air extérieur tant que l’étage reste peu occupé.",
    "Occupancy and CO₂ signals show the floor is underused. Holding ventilation closer to the minimum still keeps air quality within your limits and avoids conditioning unused air.":
      "Les signaux d’occupation et de CO₂ montrent que l’étage est peu utilisé. Garder la ventilation près du minimum maintient la qualité de l’air dans vos limites et évite de conditionner de l’air inutile.",
    "Air quality": "Qualité de l’air",
    "Stays within set limits": "Reste dans les limites définies",
    "Conditioned air volume": "Volume d’air conditionné",
    "Lower while underused": "Plus bas tant que peu utilisé",
    "Illustrative example for comfort and air quality.":
      "Exemple illustratif pour le confort et la qualité de l’air.",
    "West wing, overnight": "Aile ouest, nuit",
    "Hold a wider overnight setback; recover before first occupancy.":
      "Appliquer un setback nocturne plus large ; récupérer avant la première occupation.",
    "The building model expects a mild night and delayed morning arrival. A deeper setback cuts overnight energy use, then a controlled recovery restores comfort before people arrive.":
      "Le modèle du bâtiment prévoit une nuit douce et une arrivée matinale plus tardive. Un setback plus profond réduit l’énergie de nuit, puis une reprise contrôlée rétablit le confort avant l’arrivée des occupants.",
    "Overnight energy use": "Consommation énergétique nocturne",
    "Lower than fixed schedule": "Plus basse qu’un horaire fixe",
    "Morning comfort": "Confort du matin",
    "Ready before occupancy": "Prêt avant l’occupation",
    "Illustrative example for lower operating energy use.":
      "Exemple illustratif pour une moindre consommation d’exploitation.",

    // Hero
    "Deep-tech · Climate AI · Pre-seed": "Deep-tech · IA climat · Préamorçage",
    "Optimize HVAC decisions for": "Optimisez les décisions CVC pour",
    "your buildings.": "vos bâtiments.",
    "HomaDynamics connects AI to your existing building systems to cut HVAC energy waste, protect comfort, and improve operating returns — without replacing hardware.":
      "HomaDynamics connecte l’IA à vos systèmes de bâtiment existants pour réduire le gaspillage énergétique CVC, préserver le confort et améliorer le rendement d’exploitation — sans remplacer le matériel.",
    "View vision": "Voir la vision",
    "HVAC energy saved": "d’énergie CVC économisée",
    "Of global energy use": "de la consommation énergétique mondiale",
    "Hardware to replace": "équipement à remplacer",
    "Autonomous control": "contrôle autonome",
    Scroll: "Défiler",

    // Problem
    "The problem": "Le problème",
    "The biggest energy savings are in": "Les plus grandes économies d’énergie sont dans",
    "existing buildings.": "les bâtiments existants.",
    "HVAC systems consume more than 50% of the energy used in buildings. In countries such as Canada, most of the buildings that will exist in 2050 are already standing — yet HVAC and controls still waste energy every day, and the tools meant to manage them haven't fundamentally changed in 30 years.":
      "Les systèmes CVC consomment plus de 50 % de l’énergie utilisée dans les bâtiments. Dans des pays comme le Canada, la plupart des bâtiments qui existeront en 2050 sont déjà construits — pourtant le CVC et les contrôles gaspillent encore de l’énergie chaque jour, et les outils censés les gérer n’ont pas fondamentalement changé depuis 30 ans.",
    "Regulatory compliance": "Conformité réglementaire",
    "Building performance rules are spreading":
      "Les règles de performance des bâtiments se répandent",
    "Ontario and Montréal require large buildings to report energy use or emissions every year. In the U.S., 16 jurisdictions, including New York City and Boston, set performance standards.":
      "L’Ontario et Montréal obligent les grands bâtiments à déclarer chaque année leur consommation d’énergie ou leurs émissions. Aux É.-U., 16 administrations, dont New York et Boston, imposent des normes de performance.",
    "Clock-reactive": "Horloge-réactif",
    "Fixed schedules, data without decisions":
      "Horaires fixes, des données sans décisions",
    "Heating and cooling follow the clock, not the weather or the people inside. Building systems record large amounts of data that rarely change how the building runs.":
      "Le chauffage et la climatisation suivent l’horloge, pas la météo ni les personnes à l’intérieur. Les systèmes de bâtiment enregistrent d’énormes volumes de données qui changent rarement la façon dont le bâtiment fonctionne.",
    "Hard to\nAudit": "Difficile à\nauditer",
    "Hard to Audit": "Difficile à auditer",
    "No trustworthy, auditable optimization": "Aucune optimisation fiable et auditable",
    "Many operators hesitate to let an AI system they cannot inspect control their building. They need decisions with a physical explanation that operators, auditors and regulators can check.":
      "Beaucoup d’opérateurs hésitent à laisser une IA qu’ils ne peuvent pas inspecter contrôler leur bâtiment. Ils ont besoin de décisions avec une explication physique que les opérateurs, auditeurs et régulateurs peuvent vérifier.",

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
    "Our controller plans hours ahead using forecasts of weather, occupancy and energy prices, then adjusts only the HVAC settings you approve, reducing energy use while keeping comfort, air quality and equipment within safe limits.":
      "Notre contrôleur planifie plusieurs heures à l’avance à partir des prévisions météo, d’occupation et de prix de l’énergie, puis n’ajuste que les réglages CVC que vous approuvez, réduisant la consommation tout en maintenant confort, qualité de l’air et équipements dans des limites sûres.",
    "Hardware-free control": "Contrôle sans matériel",
    "We connect over BACnet, Modbus and existing IoT to your current BMS. No rip-and-replace. Deployment in weeks, not years — and ROI from day one.":
      "Nous nous connectons via BACnet, Modbus et l’IoT existant à votre GTB actuelle. Pas de remplacement complet. Déploiement en semaines, pas en années — et ROI dès le premier jour.",
    "Auditable & explainable": "Auditable et explicable",
    "Every decision the system makes is traceable to a physical model and a measurable KPI. Built for engineers, regulators and insurers — not just data scientists.":
      "Chaque décision du système est traçable jusqu’à un modèle physique et un indicateur mesurable. Conçu pour les ingénieurs, régulateurs et assureurs — pas seulement pour les data scientists.",

    // How it works
    "How it works:": "Fonctionnement :",
    "The system gains authority in stages. Your team stays in control at every stage, and your existing safety controls always take priority.":
      "Le système gagne de l’autorité par étapes. Votre équipe reste maître à chaque étape, et vos contrôles de sécurité existants ont toujours la priorité.",
    Monitor: "Surveiller",
    "We connect to your building system and learn how your building behaves. Nothing changes in its operation.":
      "Nous nous connectons à votre système de bâtiment et apprenons comment il se comporte. Rien ne change dans son fonctionnement.",
    Advise: "Conseiller",
    "We recommend actions and show the expected effect on energy, comfort and air quality. Your team decides.":
      "Nous recommandons des actions et montrons l’effet attendu sur l’énergie, le confort et la qualité de l’air. Votre équipe décide.",
    "Act within limits": "Agir dans les limites",
    "With your approval, the system acts within limits you set. Operators can override at any time, and every action is recorded.":
      "Avec votre accord, le système agit dans les limites que vous fixez. Les opérateurs peuvent intervenir à tout moment, et chaque action est enregistrée.",

    // Market
    "Market opportunity": "Opportunité de marché",
    "Canada first. ": "Le Canada d’abord. ",
    "Then the rest of the world.": "Puis le reste du monde.",
    "We start in Canada, where reporting rules and a legislated net-zero target create demand now. We then expand to the United States, Europe and other markets with similar rules.":
      "Nous commençons au Canada, où les règles de déclaration et une cible nette zéro inscrite dans la loi créent une demande dès maintenant. Nous élargissons ensuite aux États-Unis, à l’Europe et à d’autres marchés aux règles similaires.",
    "Global smart building market": "Marché mondial des bâtiments intelligents",
    "USD 548.5B": "548,5 G$ US",
    "Projected by 2032": "Projeté d’ici 2032",
    "Fortune Business Insights, 2025": "Fortune Business Insights, 2025",
    Beachhead: "Tête de pont",
    Canada: "Canada",
    "Ontario and Montréal already require large buildings to report energy use or emissions. Canada’s legislated 2050 net-zero target adds pressure. HVAC is the main controllable lever for commercial energy use.":
      "L’Ontario et Montréal exigent déjà que les grands bâtiments déclarent leur consommation d’énergie ou leurs émissions. La cible nette zéro 2050 du Canada accentue la pression. Le CVC est le principal levier contrôlable de l’énergie commerciale.",
    "584,000": "584 000",
    "Commercial and institutional buildings": "Bâtiments commerciaux et institutionnels",
    "$31.2B": "31,2 G$",
    "Spent on energy per year": "Dépensés en énergie par année",
    "18%": "18 %",
    "Of national emissions come from buildings": "Des émissions nationales viennent des bâtiments",
    Expansion: "Expansion",
    "Rest of the world": "Reste du monde",
    "Building performance rules are spreading. U.S. cities and states set standards, and the EU’s 2024 buildings directive pushes the same direction across Europe.":
      "Les règles de performance des bâtiments se répandent. Les villes et États américains fixent des normes, et la directive européenne 2024 sur les bâtiments pousse dans la même direction.",
    "30%": "30 %",
    "Of global final energy use": "De l’énergie finale mondiale",
    "26%": "26 %",
    "Of energy-related emissions": "Des émissions liées à l’énergie",
    "16": "16",
    "U.S. jurisdictions with performance standards": "Juridictions américaines avec normes de performance",
    "Where we start:": "Où nous commençons :",
    "Commercial buildings": "Bâtiments commerciaux",
    "Offices, retail and mixed-use make up about 70% of Canada’s commercial floor space — dense HVAC loads and the fastest path to measurable savings.":
      "Bureaux, commerce et usages mixtes représentent environ 70 % de la surface commerciale canadienne — charges CVC denses et voie la plus rapide vers des économies mesurables.",
    "Multi-unit residential": "Résidentiel multi-logements",
    "Large residential portfolios with central HVAC. Montréal already requires energy reporting for buildings with 25 or more dwellings.":
      "Grands portefeuilles résidentiels avec CVC central. Montréal exige déjà une déclaration énergétique pour les bâtiments de 25 logements ou plus.",
    "Municipalities and campuses": "Municipalités et campus",
    "Schools, universities and public buildings. Canadian campuses used about 46 million GJ of energy in 2024.":
      "Écoles, universités et bâtiments publics. Les campus canadiens ont consommé environ 46 millions de GJ d’énergie en 2024.",
    "Sources: Statistics Canada; Natural Resources Canada; International Energy Agency; Fortune Business Insights, 2025; and related public building-performance reporting.":
      "Sources : Statistique Canada ; Ressources naturelles Canada ; Agence internationale de l’énergie ; Fortune Business Insights, 2025 ; et déclarations publiques liées à la performance des bâtiments.",

    // Vision
    Vision: "Vision",
    "Our vision": "Notre vision",
    "From Smart Buildings to ": "Des bâtiments intelligents aux ",
    "Responsive Neighborhoods": "quartiers réactifs",
    "We start with one building at a time. Our edge-first design runs the intelligence inside each building, without depending on a central cloud. Buildings can then coordinate their energy demand across a portfolio or a district: reducing combined peak demand, taking part in utility demand-response programs, and planning for renewable energy and storage.":
      "Nous commençons bâtiment par bâtiment. Notre conception edge-first fait tourner l’intelligence à l’intérieur de chaque bâtiment, sans dépendre d’un cloud central. Les bâtiments peuvent ensuite coordonner leur demande d’énergie à l’échelle d’un portefeuille ou d’un district : réduire la pointe combinée, participer aux programmes de réponse à la demande des services publics, et planifier les énergies renouvelables et le stockage.",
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

    // Use-case prompt
    "Have a custom scenario in mind?": "Vous avez un scénario sur mesure ?",
    "Note your idea here, then continue to Contact us to send a message.":
      "Notez votre idée ici, puis continuez vers Contactez-nous pour envoyer un message.",
    "Your notes": "Vos notes",
    "Jot down a custom use case, pilot interest, or partnership idea…":
      "Notez un cas d’usage sur mesure, un intérêt pilote ou une idée de partenariat…",
    "Go to Contact": "Aller à Contact",
    "These notes stay on this page. The button only takes you to Contact us.":
      "Ces notes restent sur cette page. Le bouton vous amène seulement à Contactez-nous.",

    // Contact
    "Get in touch": "Contactez-nous",
    "Have a custom request or": "Vous avez une demande sur mesure ou",
    "want to partner": "souhaitez collaborer",
    "If you have a custom request, or would like to collaborate with us, send us a message. We read every note and will get back to you.":
      "Si vous avez une demande sur mesure, ou si vous souhaitez collaborer avec nous, envoyez-nous un message. Nous lisons chaque note et vous répondrons.",
    "Custom requests welcome": "Demandes sur mesure bienvenues",
    "Pilot partnerships": "Partenariats pilotes",
    "Collaboration inquiries": "Demandes de collaboration",
    Name: "Nom",
    Email: "Courriel",
    Message: "Message",
    "Jane Investor": "Jane Investisseuse",
    "Tell us a little about your interest...":
      "Parlez-nous de votre demande, collaboration ou intérêt…",
    "Send message": "Envoyer le message",
    "Sending...": "Envoi…",
    "Message sent": "Message envoyé",
    "Thanks - we will get back to you within 48 hours.":
      "Merci — nous vous répondrons dans les 48 heures.",
    "Could not send": "Envoi impossible",
    "Form not configured": "Formulaire non configuré",
    "Please email info@homadynamics.com directly.":
      "Veuillez écrire directement à info@homadynamics.com.",
    "Please try again or email info@homadynamics.com directly.":
      "Veuillez réessayer ou écrire directement à info@homadynamics.com.",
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

export const routes = {
    home: ['', ''],
    expertise: ['expertises/', 'expertise/'],
    industries: ['secteurs/', 'industries/'],
    approach: ['methode/', 'approach/'],
    about: ['a-propos/', 'about/'],
    contact: ['contact/', 'contact/'],
    projects: ['references/', 'projects/'],
    legal: ['mentions-legales/', 'legal/'],
    privacy: ['confidentialite/', 'privacy/'],
    tools: ['outils/', 'tools/'],
    resources: ['ressources/', 'resources/'],
    ot: ['expertises/cybersecurite-ot/', 'expertise/ot-cybersecurity/']
};

export const labels = {
    fr: {
        home: 'Accueil', expertise: 'Expertises', industries: 'Secteurs', approach: 'Méthode',
        about: 'À propos', contact: 'Contact', projects: 'Références', legal: 'Mentions légales',
        privacy: 'Confidentialité', tools: 'Outils', resources: 'Ressources', ot: 'Cybersécurité OT',
        soon: 'Bientôt', nav: 'Navigation principale', menu: 'Menu', skip: 'Aller au contenu',
        learn: 'En savoir plus', engineer: 'Parler à un ingénieur', need: 'Décrire mon besoin',
        booking: 'Réserver un appel de 30 min', faq: 'Questions fréquentes',
        issue: 'L’enjeu', services: 'Nos prestations', outputs: 'Vos livrables', standards: 'Outils et référentiels',
        related: 'Expertises complémentaires', story: 'Scénario déluge',
        scenario: 'Animation : détection d’un feu sur un bac de stockage et extinction par système déluge.',
        signature: 'Comprendre le risque. Concevoir la protection.',
        field: 'Ingénierie sécurité des procédés et protection incendie',
        hero: 'Des études de dangers à la détection feu et gaz, du réseau d’eau incendie au local de pompage : une seule équipe d’ingénieurs pour sécuriser vos installations pétrolières, gazières, énergétiques et industrielles.',
        integrated: 'Toute la chaîne de la sécurité, une seule équipe',
        integratedIntro: 'Un scénario d’accident se prévient, se détecte et se combat. Nous travaillons sur les trois, avec des équipes qui se parlent : les hypothèses de l’étude de dangers deviennent directement les données d’entrée de la protection incendie et de la détection.',
        flow: 'Du scénario à la protection installée',
        flowNote: 'Une seule base d’hypothèses, de la première étude au dernier plan : moins d’interfaces, moins d’erreurs, moins de délais.',
        stats: 'environnements d’intervention',
        industryTitle: 'Nous connaissons vos installations',
        final: 'Un projet, une mise en conformité, un doute sur votre protection incendie ?',
        finalBody: 'Décrivez-nous votre installation.',
        intro: 'Six expertises, une seule équipe d’ingénierie sécurité',
        expertiseIntro: 'La sécurité d’une installation ne se joue pas dans une seule étude. Elle dépend de la cohérence entre l’analyse des risques, la détection, les moyens de protection et leur réalisation sur le terrain. C’est pourquoi nos ingénieurs procédés, sécurité, instrumentation, tuyauterie et génie civil travaillent sur les mêmes projets, avec les mêmes hypothèses.'
    },
    en: {
        home: 'Home', expertise: 'Expertise', industries: 'Industries', approach: 'Approach',
        about: 'About', contact: 'Contact', projects: 'Projects', legal: 'Legal notice',
        privacy: 'Privacy', tools: 'Tools', resources: 'Resources', ot: 'OT cybersecurity',
        soon: 'Coming soon', nav: 'Main navigation', menu: 'Menu', skip: 'Skip to content',
        learn: 'Learn more', engineer: 'Talk to an engineer', need: 'Describe my requirements',
        booking: 'Book a 30-minute call', faq: 'Frequently asked questions',
        issue: 'The challenge', services: 'Our services', outputs: 'Your deliverables', standards: 'Tools and standards',
        related: 'Related expertise', story: 'Deluge sequence',
        scenario: 'Animation showing detection of a storage tank fire and suppression by a deluge system.',
        signature: 'Understand the risk. Engineer the protection.',
        field: 'Process safety and fire protection engineering',
        hero: 'From hazard studies to fire and gas detection, from fire-water networks to pump houses: one engineering team to make your oil, gas, energy and industrial facilities safe.',
        integrated: 'One team across the entire safety chain',
        integratedIntro: 'Accident scenarios must be prevented, detected and controlled. Our teams work across all three. The assumptions from the hazard study feed directly into the design of fire protection and detection systems.',
        flow: 'From accident scenario to installed protection',
        flowNote: 'One set of assumptions from the first study to the final drawing reduces interfaces, errors and delays.',
        stats: 'operating environments',
        industryTitle: 'We understand your facilities',
        final: 'Planning a project, addressing compliance or reviewing your fire protection?',
        finalBody: 'Tell us about your facility.',
        intro: 'Six disciplines, one safety engineering team',
        expertiseIntro: 'Facility safety depends on how risk assessment, detection, protection and implementation work together. Our process, safety, instrumentation, piping and civil engineers work on the same projects with the same assumptions.'
    }
};

export const flow = {
    fr: [['Identifier', 'HAZOP, HAZID'], ['Quantifier', 'Modélisation, QRA'], ['Détecter', 'Cartographie F&G'], ['Protéger', 'Eau incendie, déluge, mousse'], ['Réaliser', '3D, tuyauterie, génie civil']],
    en: [['Identify', 'HAZOP, HAZID'], ['Quantify', 'Modelling, QRA'], ['Detect', 'F&G mapping'], ['Protect', 'Fire water, deluge, foam'], ['Implement', '3D, piping, civil engineering']]
};

export const story = {
    fr: [
        ['Veille', 'Le réseau est en pression, la détection surveille le site.'],
        ['Détection', 'Le feu est détecté et confirmé par le système feu et gaz.'],
        ['Déclenchement', 'La vanne déluge s’ouvre, la pompe incendie démarre sur chute de pression.'],
        ['Extinction', 'Le bac en feu est refroidi et recouvert de mousse ; le bac voisin est protégé.'],
        ['Site protégé', 'Un incident maîtrisé se conçoit bien avant l’incident.']
    ],
    en: [
        ['Standby', 'The fire main is pressurised; detection is watching the site.'],
        ['Detection', 'The fire is detected and confirmed by the fire and gas system.'],
        ['Activation', 'The deluge valve opens; the fire pump starts on pressure drop.'],
        ['Suppression', 'The burning tank is cooled and blanketed with foam; the adjacent tank is protected.'],
        ['Site protected', 'A controlled incident is engineered long before it happens.']
    ]
};

export const industries = [
    {
        id: 'oil', related: ['process', 'risk', 'detection', 'fire'],
        fr: ['Pétrole et gaz', 'Centres de traitement, stations de compression, plateformes et unités flottantes (onshore, offshore et FPSO).', ['Feux torches et explosions', 'Dépressurisation d’urgence', 'Modifications sur site en exploitation']],
        en: ['Oil and gas', 'Processing centres, compression stations, platforms and floating production units (onshore, offshore and FPSO).', ['Jet fires and explosions', 'Emergency depressurisation', 'Modifications to operating sites']]
    },
    {
        id: 'storage', related: ['fire', 'risk', 'piping', 'civil'],
        fr: ['Stockage et dépôts', 'Dépôts pétroliers, terminaux, stations GPL et de pompage.', ['Feux de bacs et de cuvettes', 'BLEVE', 'Besoins en eau et en émulseur']],
        en: ['Storage and terminals', 'Oil depots, terminals, LPG and pumping stations.', ['Tank and bund fires', 'BLEVE', 'Water and foam concentrate demand']]
    },
    {
        id: 'power', related: ['fire', 'risk', 'process'],
        fr: ['Production d’électricité', 'Centrales thermiques, turbines et moteurs à gaz, conversion biomasse.', ['Alimentation en gaz combustible', 'Protection des transformateurs et turbines', 'Réseaux incendie étendus']],
        en: ['Power generation', 'Thermal power stations, gas turbines, gas engines and biomass conversion.', ['Fuel gas supply', 'Transformer and turbine protection', 'Extensive fire-water networks']]
    },
    {
        id: 'chemical', related: ['risk', 'process'],
        fr: ['Chimie et engrais', 'Usines chimiques et d’engrais, installations portuaires de produits chimiques.', ['Dispersion toxique', 'HAZID', 'Zones d’effets']],
        en: ['Chemicals and fertilisers', 'Chemical and fertiliser plants and port facilities handling chemicals.', ['Toxic dispersion', 'HAZID', 'Effect zones']]
    },
    {
        id: 'industry', related: ['fire', 'detection'],
        fr: ['Industrie et biomasse', 'Chaufferies biomasse, unités de valorisation, agroalimentaire, centres de tri.', ['Feux de stockage de combustibles solides', 'Détection précoce', 'Exigences assureurs (APSAD, FM Global)']],
        en: ['Industry and biomass', 'Biomass boiler plants, energy recovery units, food processing and sorting facilities.', ['Solid fuel storage fires', 'Early detection', 'Insurer requirements (APSAD, FM Global)']]
    },
    {
        id: 'water', related: ['risk', 'fire'],
        fr: ['Eau et assainissement', 'Stations d’épuration avec biogaz et cogénération.', ['Risque biogaz', 'ATEX', 'Plan d’urgence']],
        en: ['Water and wastewater', 'Wastewater treatment plants with biogas and cogeneration.', ['Biogas risk', 'ATEX', 'Emergency planning']]
    }
];

export const method = {
    fr: [
        ['Cadrage', 'Nous définissons avec vous le périmètre, les référentiels applicables et le planning.'],
        ['Collecte et visite de site', 'P&ID, plans, fiches de données, visite terrain : nous partons de l’installation telle qu’elle existe.'],
        ['Analyse', 'Ateliers et études : identification des scénarios, modélisation, évaluation des barrières.'],
        ['Conception', 'Dimensionnement, calculs, maquette 3D, plans et spécifications, chaque choix justifié par une norme.'],
        ['Vérification et remise', 'Nous vérifions les livrables et présentons les résultats à vos équipes.'],
        ['Accompagnement', 'Analyse des offres, suivi de réalisation, essais et clôture des recommandations.']
    ],
    en: [
        ['Scoping', 'We agree the scope, applicable standards and schedule with your team.'],
        ['Data collection and site visit', 'We use P&IDs, layouts, datasheets and site observations to understand the facility as it exists.'],
        ['Analysis', 'We identify scenarios, model consequences and assess safeguards in studies and workshops.'],
        ['Design', 'We produce calculations, 3D models, drawings and specifications, documenting the standards behind each decision.'],
        ['Verification and handover', 'We review the deliverables and present the results to your team.'],
        ['Implementation support', 'We support bid evaluation, implementation, testing and recommendation close-out.']
    ]
};

export const commitments = {
    fr: [['Indépendance', 'Nous spécifions le besoin. Vous choisissez le fabricant ou l’installateur.'], ['Traçabilité', 'Hypothèses, données d’entrée et calculs sont documentés et transmis.'], ['Confidentialité', 'Vos données restent les vôtres. Accord de confidentialité sur demande.'], ['Bilinguisme', 'Ateliers et livrables en français ou en anglais.']],
    en: [['Independence', 'We specify the requirements. You choose the manufacturer or installer.'], ['Traceability', 'Assumptions, inputs and calculations are documented and shared.'], ['Confidentiality', 'Your data stays yours. A non-disclosure agreement is available on request.'], ['Bilingual delivery', 'Workshops and deliverables in French or English.']]
};

export const software = [
    [['Modélisation et QRA', 'Consequence modelling and QRA'], ['DNV Phast', 'DNV Safeti', 'FLACS', 'in:Flux']],
    [['Réseaux incendie et hydraulique', 'Fire-water networks and hydraulics'], ['Pipenet', 'Pipe Flow Expert', 'AFT Fathom', 'AFT Impulse']],
    [['Simulation des procédés', 'Process simulation'], ['Aspen HYSYS', 'Aspen Flare System Analyzer']],
    [['3D et dessin', '3D modelling and drafting'], ['AutoCAD Plant 3D', 'Revit', 'AutoCAD']]
];

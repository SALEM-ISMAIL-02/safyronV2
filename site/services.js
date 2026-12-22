export const services = [
    {
        id: 'process',
        paths: ['securite-des-procedes', 'process-safety'],
        icon: 'process',
        fr: {
            name: 'Sécurité des procédés',
            summary: 'HAZOP, HAZID, SIL, arrêt d’urgence et dépressurisation : maîtriser le procédé à la source.',
            lead: 'Maîtriser le risque là où il naît : dans le procédé.',
            issue: 'Une déviation de pression, une vanne qui ne ferme pas, une modification mal évaluée : la plupart des accidents majeurs commencent dans le procédé. Nos ingénieurs identifient ces déviations avant qu’elles ne deviennent des incidents, et dimensionnent les barrières qui les arrêtent.',
            services: ['Ateliers HAZOP et HAZID : termes de référence, découpage en nœuds, animation, rapport et suivi des recommandations jusqu’à leur clôture', 'Classification et vérification SIL des fonctions instrumentées de sécurité (IEC 61511)', 'Philosophies d’isolement, d’arrêt d’urgence (ESD) et de dépressurisation', 'Simulation dynamique de dépressurisation (Aspen HYSYS) et dimensionnement des orifices de restriction', 'Dimensionnement des PSV, TRV, SDV et BDV ; réseaux de torche et ballons de purge selon l’API 521', 'Gestion des modifications (MOC), éléments critiques de sécurité (SCE) et plans de maintenance associés', 'Adéquation ATEX des équipements installés'],
            outputs: ['Rapport HAZOP / HAZID et registre des actions', 'Rapport SIL', 'Notes de calcul', 'P&ID annotés', 'Philosophies de sécurité'],
            faq: [['Combien de temps dure un HAZOP ?', 'Cela dépend du nombre de nœuds. Nous estimons la durée dès la réception des P&ID et la précisons dans les termes de référence.'], ['Pouvez-vous animer un HAZOP chez nous ou à distance ?', 'Oui, sur site ou en visioconférence, en français ou en anglais.'], ['Suivez-vous les recommandations après l’atelier ?', 'Oui, nous pouvons accompagner leur mise en œuvre et leur clôture.']],
            cta: 'Demander un atelier HAZOP',
            meta: ['HAZOP, HAZID et SIL | SAFYRON', 'Ateliers HAZOP et HAZID, SIL, philosophies ESD et dépressurisation, PSV et torches API 521, MOC. Sites onshore, offshore et FPSO.']
        },
        en: {
            name: 'Process safety',
            summary: 'HAZOP, HAZID, SIL, emergency shutdown and depressurisation to manage risk at its source.',
            lead: 'Control risk where it begins, in the process.',
            issue: 'Pressure deviations, valves that fail to close and inadequately assessed changes can all lead to major accidents. Our engineers identify deviations before they become incidents and design the barriers that stop them.',
            services: ['HAZOP and HAZID workshops: terms of reference, node definition, facilitation, reporting and follow-up through action close-out', 'SIL classification and verification of safety instrumented functions (IEC 61511)', 'Isolation, emergency shutdown (ESD) and depressurisation philosophies', 'Dynamic depressurisation simulation in Aspen HYSYS and restriction orifice sizing', 'PSV, TRV, SDV and BDV sizing; flare networks and knockout drums under API 521', 'Management of change (MOC), safety critical elements (SCE) and associated maintenance plans', 'ATEX suitability of installed equipment'],
            outputs: ['HAZOP / HAZID report and action register', 'SIL report', 'Calculation notes', 'Marked-up P&IDs', 'Safety philosophies'],
            faq: [['How long does a HAZOP take?', 'It depends on the number of nodes. We estimate the duration when we receive your P&IDs and specify it in the terms of reference.'], ['Can you facilitate a HAZOP on site or remotely?', 'Yes. We run workshops on site or by video in French or English.'], ['Do you follow up on recommendations?', 'Yes. We can support implementation and close-out.']],
            cta: 'Request a HAZOP workshop',
            meta: ['HAZOP, HAZID and SIL | SAFYRON', 'HAZOP and HAZID workshops, SIL, ESD, depressurisation, API 521 flare systems and management of change for onshore, offshore and FPSO facilities.']
        },
        tools: ['Aspen HYSYS', 'Aspen Flare System Analyzer', 'IEC 61511', 'API 521', 'ATEX']
    },
    {
        id: 'risk',
        paths: ['etudes-de-dangers', 'risk-assessment'],
        icon: 'risk',
        fr: {
            name: 'Études de dangers', title: 'Études de dangers et analyse de risques',
            summary: 'Études de dangers, QRA, FERA et modélisation des conséquences pour décider sur des bases solides.',
            lead: 'Des scénarios modélisés, des distances calculées, des décisions défendables.',
            issue: 'Autorités, assureurs et directions attendent une réponse claire : que peut-il arriver, avec quelles conséquences, et les barrières sont-elles suffisantes ? Nous y répondons avec des modèles reconnus et des résultats que vous pouvez présenter.',
            services: ['Études de dangers (EDD) réglementaires', 'Analyse nœud papillon (bow-tie) des scénarios et des barrières', 'Analyses quantitatives des risques (QRA) et analyses des risques incendie et explosion (FERA)', 'Modélisation des conséquences : feu torche, feu de nappe, feu de nuage, UVCE, BLEVE et boule de feu, dispersion de gaz', 'Distances d’effets thermiques et de surpression, implantation des bâtiments occupés', 'Conception de murs coupe-feu et anti-souffle', 'Études de dangers pour la préparation aux situations d’urgence'],
            outputs: ['Rapport d’étude', 'Cartes d’effets', 'Nœuds papillon', 'Matrice de criticité', 'Plan d’actions hiérarchisé'],
            faq: [['Quelle différence entre une étude de dangers et une QRA ?', 'L’étude de dangers identifie et évalue les scénarios. La QRA chiffre le risque (fréquence × conséquences) pour le comparer à des critères d’acceptabilité.'], ['Que faut-il vous fournir pour démarrer ?', 'Plans d’implantation, P&ID, inventaires et conditions opératoires. Nous vous envoyons une liste précise au lancement.']],
            cta: 'Lancer une étude de dangers',
            meta: ['Étude de dangers, QRA et FERA | SAFYRON', 'Études de dangers, bow-tie, QRA, FERA et modélisation des conséquences (Phast, Safeti, FLACS) pour sites industriels et énergétiques.']
        },
        en: {
            name: 'Hazard studies', title: 'Hazard studies and risk assessment',
            summary: 'Hazard studies, QRA, FERA and consequence modelling to support sound decisions.',
            lead: 'Modelled scenarios, calculated distances and defensible decisions.',
            issue: 'Regulators, insurers and site managers need clear answers. What could happen, what would the consequences be and are the safeguards adequate? We answer with established models and results you can present.',
            services: ['Regulatory hazard studies', 'Bow-tie analysis of scenarios and barriers', 'Quantitative risk assessment (QRA) and fire and explosion risk assessment (FERA)', 'Consequence modelling for jet fires, pool fires, flash fires, vapour cloud explosions, BLEVE, fireballs and gas dispersion', 'Thermal and overpressure effect distances, and occupied building siting', 'Fire and blast wall design', 'Hazard studies for emergency preparedness'],
            outputs: ['Study report', 'Effect maps', 'Bow-tie diagrams', 'Risk matrix', 'Prioritised action plan'],
            faq: [['How does a hazard study differ from a QRA?', 'A hazard study identifies and evaluates scenarios. A QRA quantifies risk using frequency and consequences so that it can be compared with acceptance criteria.'], ['What do you need to get started?', 'Site layouts, P&IDs, inventories and operating conditions. We send a detailed list at kickoff.']],
            cta: 'Start a hazard study',
            meta: ['Hazard studies, QRA and FERA | SAFYRON', 'Hazard studies, bow-tie analysis, QRA, FERA and consequence modelling with Phast, Safeti and FLACS for industry and energy.']
        },
        tools: ['DNV Phast', 'DNV Safeti', 'FLACS', 'Bow-tie']
    },
    {
        id: 'fire',
        paths: ['protection-incendie', 'fire-protection'],
        icon: 'fire',
        fr: {
            name: 'Protection incendie',
            summary: 'Stratégie, besoins en eau, réseaux, déluge, refroidissement et mousse, de l’avant-projet au CCTP.',
            lead: 'Le bon débit, au bon endroit, au bon moment.',
            issue: 'Un réseau incendie sous-dimensionné ne se découvre souvent que le jour où il sert. Nous partons des scénarios d’incendie réels de votre site pour définir la stratégie, calculer les besoins en eau et en émulseur, et concevoir des systèmes qui tiennent dans la durée.',
            services: ['Stratégie et philosophie de défense incendie du site', 'Analyse du risque incendie (FRA) et calcul des besoins en eau', 'Simulations hydrauliques des réseaux maillés, coups de bélier', 'Refroidissement et extinction des bacs de stockage ; refroidissement d’équipements (séparateurs, sphères)', 'Systèmes déluge, rideaux d’eau, mousse (bacs, cuvettes, postes de chargement)', 'Pomperies incendie et réserves d’eau', 'Diagnostic de systèmes existants et études de mise à niveau', 'Avant-projet détaillé (APD), CCTP et analyse technique des offres'],
            outputs: ['Note de stratégie incendie', 'Notes de calcul', 'Modèle hydraulique', 'P&ID', 'Fiches techniques', 'Plans d’implantation', 'CCTP'],
            faq: [['Pouvez-vous auditer un système existant ?', 'Oui : diagnostic sur site, vérification hydraulique, puis plan de mise à niveau chiffré.'], ['Travaillez-vous selon NFPA ou APSAD ?', 'Les deux, selon les exigences de votre assureur, de votre groupe et de la réglementation locale.'], ['Rédigez-vous le dossier d’appel d’offres travaux ?', 'Oui, CCTP et analyse technique des offres des installateurs.']],
            cta: 'Faire auditer mon système incendie',
            meta: ['Protection incendie, déluge et mousse | SAFYRON', 'Stratégie incendie, besoins en eau, réseaux incendie, déluge, refroidissement de bacs et mousse. NFPA, APSAD, FM Global. APD et CCTP.']
        },
        en: {
            name: 'Fire protection',
            summary: 'Fire strategy, water demand, networks, deluge, cooling and foam, from concept to tender specifications.',
            lead: 'The right flow, in the right place, at the right time.',
            issue: 'An undersized fire-water network may only be exposed when it is needed. We use your actual fire scenarios to define the strategy, calculate water and foam concentrate demand and design systems that can sustain the response.',
            services: ['Site fire protection strategy and philosophy', 'Fire risk assessment (FRA) and fire-water demand calculations', 'Hydraulic modelling of looped networks and surge analysis', 'Storage tank cooling and extinguishment, and cooling of equipment including separators and spheres', 'Deluge, water curtains and foam systems for tanks, bunds and loading bays', 'Fire pump houses and water reserves', 'Assessment and upgrade studies for existing systems', 'Detailed engineering, technical specifications and technical bid evaluation'],
            outputs: ['Fire strategy report', 'Calculation notes', 'Hydraulic model', 'P&IDs', 'Datasheets', 'Layout plans', 'Technical specifications'],
            faq: [['Can you audit an existing system?', 'Yes. We assess it on site, verify hydraulics and develop a costed upgrade plan.'], ['Do you work to NFPA or APSAD?', 'Both, depending on your insurer, corporate and local regulatory requirements.'], ['Can you prepare a works tender package?', 'Yes. We prepare technical specifications and evaluate installers’ bids.']],
            cta: 'Request a fire protection audit',
            meta: ['Fire protection, deluge and foam | SAFYRON', 'Fire strategy, fire-water demand, networks, deluge, tank cooling and foam. NFPA, APSAD and FM Global. Engineering and tender specifications.']
        },
        tools: ['Pipenet', 'Pipe Flow Expert', 'AFT Fathom', 'AFT Impulse', 'NFPA 11 / 15 / 20 / 24', 'APSAD', 'FM Global', 'API']
    },
    {
        id: 'detection',
        paths: ['detection-feu-gaz', 'fire-gas-detection'],
        icon: 'detection',
        fr: {
            name: 'Détection feu et gaz',
            summary: 'Philosophie F&G, cartographie 2D et 3D, choix et implantation des détecteurs de flamme et de gaz.',
            lead: 'Voir le feu et la fuite avant qu’ils ne grandissent.',
            issue: 'Un détecteur mal placé est un détecteur inutile. Notre équipe instrumentation définit la philosophie de détection, vérifie la couverture réelle par cartographie 2D et 3D, et relie chaque détection à l’action de sécurité qu’elle doit déclencher.',
            services: ['Philosophie feu et gaz (F&G) et matrices de causes à effets', 'Cartographie de détection : couverture géométrique et par scénario, en 2D et en 3D CFD', 'Choix et implantation des détecteurs de flamme, de gaz (ponctuels et linéaires) et de chaleur', 'Niveau d’intégrité (SIL) des fonctions de détection et d’arrêt d’urgence', 'Liaison avec la centrale incendie et le système d’arrêt d’urgence', 'Rénovation de systèmes F&G et ESD existants, mise en conformité avec les recommandations HAZOP / SIL'],
            outputs: ['Philosophie F&G', 'Rapport et cartes de couverture', 'Plans d’implantation des détecteurs', 'Matrice de causes à effets', 'Rapport SIL'],
            faq: [['Qu’est-ce qu’une cartographie F&G ?', 'Une simulation qui montre quelles zones de votre site sont réellement vues par les détecteurs, et quelles fuites ou quels feux pourraient passer inaperçus.'], ['Faut-il une maquette 3D ?', 'Non pour une première analyse 2D. Pour la 3D, notre équipe de modélisation peut créer la maquette à partir de vos plans ou d’un relevé.'], ['Proposez-vous une marque de détecteurs ?', 'Nous sommes indépendants des fabricants et spécifions le besoin. Vous choisissez le fournisseur.']],
            cta: 'Demander une cartographie F&G',
            meta: ['Détection feu et gaz, cartographie F&G | SAFYRON', 'Philosophie F&G, cartographie de détection 2D et 3D, implantation de détecteurs de flamme et de gaz, SIL.']
        },
        en: {
            name: 'Fire and gas detection',
            summary: 'F&G philosophy, 2D and 3D mapping, and flame and gas detector selection and placement.',
            lead: 'Detect fires and leaks before they escalate.',
            issue: 'Detector placement determines whether a hazard is seen. Our instrumentation team defines the detection philosophy, checks actual coverage through 2D and 3D mapping and links each detection event to its required safety action.',
            services: ['Fire and gas (F&G) philosophy and cause-and-effect matrices', 'Geometric and scenario-based detection mapping in 2D and 3D CFD', 'Selection and placement of flame, point gas, open-path gas and heat detectors', 'Safety integrity levels for detection and emergency shutdown functions', 'Interfaces with fire alarm and emergency shutdown systems', 'Upgrades of existing F&G and ESD systems to address HAZOP and SIL recommendations'],
            outputs: ['F&G philosophy', 'Mapping report and coverage maps', 'Detector layouts', 'Cause-and-effect matrix', 'SIL report'],
            faq: [['What is F&G mapping?', 'A simulation that shows which areas are covered by detectors and which leaks or fires might go unnoticed.'], ['Is a 3D model required?', 'A preliminary analysis can use 2D layouts. For a 3D study, our modelling team can build the model from your drawings or a survey.'], ['Do you specify a detector brand?', 'We are independent of manufacturers. We specify the requirements and you select the supplier.']],
            cta: 'Request an F&G mapping study',
            meta: ['Fire and gas detection, F&G mapping | SAFYRON', 'F&G philosophy, 2D and 3D detector coverage mapping, flame and gas detector placement and SIL.']
        },
        tools: ['DNV Phast (2D)', 'in:Flux (3D CFD)', 'IEC 61511']
    },
    {
        id: 'piping',
        paths: ['3d-tuyauterie', '3d-piping'],
        icon: 'piping',
        fr: {
            name: 'Modélisation 3D et tuyauterie', title: 'Modélisation 3D et études de tuyauterie',
            summary: 'Maquette 3D, implantation et études de tuyauterie des réseaux incendie.',
            lead: 'Concevoir en 3D ce qui sera construit sur le terrain.',
            issue: 'Un réseau incendie bien calculé doit aussi passer entre les équipements, les racks et les routes d’accès. Notre équipe 3D et tuyauterie traduit les calculs en implantation réelle, détecte les conflits avant le chantier et fournit les plans pour construire.',
            services: ['Maquette 3D des installations et des systèmes de protection', 'Implantation des équipements et des réseaux (plot plan, cheminements)', 'Études de tuyauterie des réseaux incendie, déluge et mousse : plans, isométriques, listes de matériel', 'Détection de conflits (clash) entre disciplines', 'Relevés et mise à jour des plans tels que construits (as-built)', 'Maquettes 3D pour la cartographie F&G et la modélisation des explosions'],
            outputs: ['Maquette 3D', 'Plans d’implantation', 'Isométriques', 'Nomenclatures (MTO)', 'Rapports de conflits'],
            cta: 'Discuter de mon projet',
            meta: ['Modélisation 3D et tuyauterie incendie | SAFYRON', 'Maquettes 3D, implantation et tuyauterie des réseaux incendie, déluge et mousse, détection de conflits et plans as-built.']
        },
        en: {
            name: '3D modelling and piping',
            summary: '3D models, layouts and piping studies for fire-water networks.',
            lead: 'Model in 3D what will be built on site.',
            issue: 'A fire-water network must fit around equipment, racks and access roads. Our 3D and piping team turns calculations into layouts, identifies clashes before construction and produces drawings for the field.',
            services: ['3D models of facilities and protection systems', 'Equipment layouts and network routing', 'Piping design for fire-water, deluge and foam systems, including plans, isometrics and material lists', 'Interdisciplinary clash detection', 'Surveys and as-built drawing updates', '3D models for F&G mapping and explosion modelling'],
            outputs: ['3D model', 'Layout drawings', 'Isometrics', 'Material take-offs (MTO)', 'Clash reports'],
            cta: 'Discuss my project',
            meta: ['3D modelling and fire-water piping | SAFYRON', '3D models, layouts and piping for fire-water, deluge and foam networks, plus clash detection and as-built drawings.']
        },
        tools: ['AutoCAD Plant 3D', 'Revit', 'AutoCAD']
    },
    {
        id: 'civil',
        paths: ['genie-civil-incendie', 'fire-civil-engineering'],
        icon: 'civil',
        fr: {
            name: 'Génie civil incendie', title: 'Génie civil dédié à la protection incendie',
            summary: 'Locaux de pompage incendie, réserves d’eau, murs coupe-feu et anti-souffle.',
            lead: 'Des ouvrages conçus pour fonctionner pendant l’incendie.',
            issue: 'Une pomperie incendie doit rester accessible, ventilée, protégée et opérationnelle au pire moment. Notre équipe génie civil conçoit les bâtiments et ouvrages de la défense incendie avec les contraintes propres à ce métier, en lien direct avec les ingénieurs incendie.',
            services: ['Locaux et bâtiments de pompage incendie : implantation, séparation coupe-feu, ventilation, drainage, accès, massifs de pompes', 'Réserves et bassins d’eau incendie', 'Murs coupe-feu et anti-souffle', 'Cuvettes de rétention et ouvrages de confinement des eaux d’extinction', 'Fondations d’équipements et supports de réseaux incendie'],
            cta: 'Discuter de mon projet',
            meta: ['Génie civil incendie et locaux de pompage | SAFYRON', 'Conception des locaux de pompage incendie, réserves d’eau, murs coupe-feu et anti-souffle, cuvettes de rétention.']
        },
        en: {
            name: 'Fire protection civil engineering',
            summary: 'Fire pump houses, water reserves, fire walls and blast walls.',
            lead: 'Design structures to function during a fire.',
            issue: 'A fire pump house must stay accessible, ventilated, protected and operational when it is needed most. Our civil engineering team designs fire protection structures in coordination with our fire protection engineers.',
            services: ['Fire pump buildings: layout, fire separation, ventilation, drainage, access and pump foundations', 'Fire-water storage and reservoirs', 'Fire and blast walls', 'Bunds and containment for firefighting runoff', 'Equipment foundations and fire-water pipe supports'],
            cta: 'Discuss my project',
            meta: ['Fire protection civil engineering | SAFYRON', 'Design of fire pump houses, fire-water storage, fire walls, blast walls and containment bunds.']
        },
        tools: ['NFPA 20']
    }
];

import { drawing } from './drawings.js';
import { routes, labels, flow, story, industries, method, commitments, software } from './content.js';
import { services } from './services.js';

export const escape = (value) => String(value).replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
})[c]);
const e = escape;
const list = (items) => '<ul class="content-list">' + items.map((item) => '<li>' + e(item) + '</li>').join('') + '</ul>';
const badges = (items) => '<ul class="badges">' + items.map((item) => '<li>' + e(item) + '</li>').join('') + '</ul>';
const section = (headline, body) => `<section class="section"><h2>${e(headline)}</h2>${body}</section>`;
const hero = (title, lead = '', category = '') => `<header class="page-hero"><div class="wrap">
    ${category ? `<p class="eyebrow">${e(category)}</p>` : ''}<h1>${e(title)}</h1>
    ${lead ? `<p class="lede">${e(lead)}</p>` : ''}</div></header>`;
const button = (url, text, secondary = false) => `<a class="button${secondary ? ' button-secondary' : ''}" href="${e(url)}">${e(text)}</a>`;

export function href(key, lang) {
    const index = lang === 'fr' ? 0 : 1;
    const service = services.find((item) => item.id === key);
    const path = service ? routes.expertise[index] + service.paths[index] + '/' : routes[key][index];
    return '/' + lang + '/' + path;
}

function questions(items) {
    return '<div class="faq">' + items.map(([q, a]) => `<details><summary>${e(q)}</summary><p>${e(a)}</p></details>`).join('') + '</div>';
}

export function buildPage(key, lang, config) {
    const t = labels[lang];
    const fr = lang === 'fr';
    const tx = (french, english) => fr ? french : english;
    const url = (id, locale = lang) => config.basePath + href(id, locale);
    const contact = (topic) => url('contact') + (topic ? '?need=' + encodeURIComponent(topic) : '');
    const service = services.find((item) => item.id === key);
    const booking = config.booking ? button(config.booking, t.booking, true) : '';

    function cta(title, body = '', action = t.engineer, topic, includeBooking = false) {
        return `<section class="section cta"><div><h2>${e(title)}</h2>${body ? `<p>${e(body)}</p>` : ''}</div>
            <div class="actions">${button(contact(topic), action)}${includeBooking ? booking : ''}</div></section>`;
    }

    function cards(items, expanded = false) {
        return '<div class="card-grid">' + items.map((item) => {
            const data = item[lang];
            return `<a class="service-card" href="${url(item.id)}">
                ${key === 'home' ? `<span class="service-icon icon-${item.icon}" aria-hidden="true"></span>` : drawing(item.id)}
                <h3>${e(data.name)}</h3><p>${e(data.summary)}</p>
                ${expanded ? list(data.services.slice(0, 3)) : ''}
                <span class="card-link">${e(t.learn)} <span aria-hidden="true">↗</span></span>
            </a>`;
        }).join('') + '</div>';
    }

    function timeline() {
        return section(t.flow, `<ol class="flow">${flow[lang].map(([title, note], i) =>
            `<li><span class="flow-index" aria-hidden="true">0${i + 1}</span><strong>${e(title)}</strong><span>${e(note)}</span></li>`).join('')}</ol>
            <p class="flow-note">${e(t.flowNote)}</p>`);
    }

    function home() {
        const stages = story[lang];
        const acts = [
            { id: 'network', beats: [
                { title: tx('Identifier et quantifier le risque', 'Identify and quantify the risk'),
                    body: tx('Les études HAZOP et HAZID identifient les scénarios. La modélisation en évalue les conséquences et guide les choix de protection.', 'HAZOP and HAZID identify the scenarios. Consequence modelling helps decide which safeguards the facility needs.'),
                    stage: 0, services: ['process', 'risk'] },
                { title: tx('Détecter avant que le feu ne se propage', 'Detect the fire before it spreads'),
                    body: tx('La cartographie feu et gaz vérifie la couverture des détecteurs. La matrice de causes à effets relie chaque signal à l’action attendue.', 'Fire and gas mapping checks detector coverage. A cause-and-effect matrix links each signal to its required action.'),
                    stage: 1, services: ['detection'] }
            ] },
            { id: 'command', beats: [
                { title: tx('Concevoir la protection incendie', 'Design the fire protection'),
                    body: tx('Les scénarios d’incendie déterminent les besoins en eau et en mousse. Les calculs hydrauliques guident la conception du réseau et du déluge.', 'Fire scenarios determine water and foam demand. Hydraulic calculations guide the network and deluge design.'),
                    stage: 2, services: ['fire'] }
            ] },
            { id: 'incident', beats: [
                { title: tx('Implanter le réseau en 3D', 'Route the network in 3D'),
                    body: tx('La maquette 3D permet de vérifier le passage des conduites autour des bacs et des accès. Les plans et isométriques préparent le chantier.', 'The 3D model checks pipe routes around tanks and access ways. Plans and isometrics prepare the design for construction.'),
                    stage: 3, services: ['piping'] }
            ] },
            { id: 'suppression', beats: [
                { title: tx('Concevoir les ouvrages incendie', 'Design the fire protection structures'),
                    body: tx('La protection dépend aussi des ouvrages qui la rendent possible : pomperie, réserve d’eau, rétention et murs coupe-feu.', 'Protection also depends on the structures that make it possible: the pump house, water storage, containment and fire walls.'),
                    stage: 3, services: ['civil'] }
            ] },
            { id: 'resolution', beats: [
                { title: t.integrated, body: t.flowNote, stage: 4, services: [] }
            ] }
        ];
        const totalBeats = acts.reduce((total, act) => total + act.beats.length, 0);
        let beatNumber = 0;
        function storyBeat(beat) {
            beatNumber += 1;
            const [stageTitle, stageDescription] = stages[beat.stage];
            const final = beat.services.length === 0;
            const links = final
                ? button(contact(), t.engineer) + button(url('industries'), t.industries, true)
                : beat.services.map((id) => button(url(id), services.find((item) => item.id === id)[lang].name, true)).join('');
            return `<div class="story-beat" data-story-beat>
                <article class="story-panel" data-story-panel>
                    <div class="story-panel-top">
                        <p class="eyebrow">${e(stageTitle)}</p>
                        <p class="story-panel-count"><span class="sr-only">${tx('Chapitre', 'Chapter')} </span>${String(beatNumber).padStart(2, '0')} / ${String(totalBeats).padStart(2, '0')}</p>
                    </div>
                    <div class="story-meter" aria-hidden="true">${Array.from({ length: totalBeats }, (_, i) => `<span${i < beatNumber ? ' class="filled"' : ''}></span>`).join('')}</div>
                    <h2 tabindex="-1">${e(beat.title)}</h2>
                    <p class="story-panel-body">${e(beat.body)}</p>
                    <p class="story-scene-note">${e(stageDescription)}</p>
                    ${final ? `<p class="story-environments">Onshore · Offshore · FPSO</p>
                        <ul class="story-sectors" aria-label="${e(t.industries)}">${industries.map((item) => `<li>${e(item[lang][0])}</li>`).join('')}</ul>` : ''}
                    <div class="story-links">${links}</div>
                </article>
            </div>`;
        }
        return `<div id="deluge" class="deluge">
            <canvas id="scene3d" aria-hidden="true"></canvas>
            <section class="hero" data-act="hero">
                <div class="hero-stick"><div class="hero-copy wrap">
                    <p class="eyebrow">${e(t.field)}</p>
                    <h1>${e(t.signature)}</h1><p class="lede">${e(t.hero)}</p>
                    <div class="actions">${button(contact(), t.engineer)}${button(url('expertise'), tx('Nos expertises', 'Our expertise'), true)}</div>
                    <div class="hero-story-links">
                        <a class="text-link" href="#act-network">${tx('Découvrir les étapes', 'Explore the stages')} <span aria-hidden="true">↓</span></a>
                    </div>
                </div></div>
            </section>
            <p class="sr-only">${e(t.scenario)}</p>
            <div class="story-acts wrap">
                ${acts.map(({ id, beats }) => `<div class="scene-act act-${id}" id="act-${id}" data-act="${id}">${beats.map(storyBeat).join('')}</div>`).join('')}
            </div>
            </div>
            <div class="trust"><div class="wrap"><span>Onshore</span><span>Offshore</span><span>FPSO</span></div></div>
            <div class="wrap">
                <section class="section" id="offre" tabindex="-1"><p class="eyebrow">${e(t.expertise)}</p><h2>${e(t.integrated)}</h2>
                    <p class="section-intro">${e(t.integratedIntro)}</p>${cards(services)}</section>
                ${timeline()}
                <section class="section stat"><strong>3</strong><div><h2>${e(t.stats)}</h2><p>Onshore · Offshore · FPSO</p></div></section>
                ${section(t.industries, `<div class="industry-links">${industries.map((item) => `<a href="${url('industries')}#${item.id}">${e(item[lang][0])}<span aria-hidden="true">↗</span></a>`).join('')}</div>`)}
                ${cta(t.final, t.finalBody, t.engineer, undefined, true)}
                <details class="story-transcript"><summary>${tx('Lire les cinq temps du scénario déluge', 'Read the five stages of the deluge sequence')}</summary>
                    <ol class="content-list">${stages.map(([name, body]) => `<li><strong>${e(name)}</strong> ${e(body)}</li>`).join('')}</ol></details>
            </div>`;
    }

    function contactPage() {
        const textField = (id, name, type = 'text', required = true, autocomplete = '') =>
            `<label for="${id}">${e(name)}<input id="${id}" name="${id}" type="${type}"${required ? ' required' : ''}${autocomplete ? ` autocomplete="${autocomplete}"` : ''}></label>`;
        const options = (items) => items.map(([value, label]) => `<option value="${e(value)}">${e(label)}</option>`).join('');
        const needs = [...services.map((item) => [item.id, item[lang].name]), ['audit', 'Audit'], ['ot', t.ot], ['other', tx('Autre', 'Other')]];
        const countryNames = new Intl.DisplayNames([lang], { type: 'region', fallback: 'none' });
        const countries = [];
        for (const first of 'ABCDEFGHIJKLMNOPQRSTUVWXYZ') {
            for (const second of 'ABCDEFGHIJKLMNOPQRSTUVWXYZ') {
                const code = first + second;
                const label = countryNames.of(code);
                if (label && !['EU', 'EZ', 'UN', 'XA', 'XB', 'ZZ', 'QO'].includes(code)) countries.push([code, label]);
            }
        }
        countries.sort((a, b) => a[1].localeCompare(b[1], lang));
        const field = (id, title, items) => `<label for="${id}">${e(title)}<select id="${id}" name="${id}" required>
            <option value="">${tx('Sélectionner', 'Select')}</option>${options(items)}</select></label>`;
        const error = tx('L’envoi a échoué. Réessayez dans un instant.', 'The request could not be sent. Please try again.');
        return `<div class="wrap contact-layout">
            <section class="section"><h2>${tx('Votre demande', 'Your enquiry')}</h2>
                ${!config.form ? `<p class="notice">${tx('Le formulaire de prise de contact sera disponible prochainement.', 'The enquiry form will be available soon.')}</p>` : ''}
                <form class="contact-form" id="enquiry"${config.form ? ` data-contact-form action="${e(config.form)}" method="post" enctype="multipart/form-data"` : ''}
                    data-error="${e(error)}" data-success="${tx('Merci. Votre demande a bien été envoyée.', 'Thank you. Your enquiry was sent.')}"
                    data-file-error="${tx('La pièce jointe doit faire au maximum 10 Mo.', 'The attachment must be 10 MB or smaller.')}"
                    data-need-error="${tx('Sélectionnez au moins un besoin.', 'Select at least one area of support.')}">
                <fieldset class="form-fields"${config.form ? '' : ' disabled'} aria-label="${tx('Vos coordonnées et votre projet', 'Your details and project')}">
                <div class="form-grid">
                    ${textField('name', tx('Nom et prénom', 'Full name'), 'text', true, 'name')}
                    ${textField('company', tx('Société', 'Company'), 'text', true, 'organization')}
                    ${textField('role', tx('Fonction (facultatif)', 'Job title (optional)'), 'text', false, 'organization-title')}
                    ${textField('email', tx('E-mail professionnel', 'Work email'), 'email', true, 'email')}
                    ${textField('phone', tx('Téléphone (facultatif)', 'Phone (optional)'), 'tel', false, 'tel')}
                    ${field('country', tx('Pays du site', 'Site country'), countries)}
                </div>
                ${field('facility', tx('Type d’installation', 'Facility type'), [...industries.map((item) => [item.id, item[lang][0]]), ['other', tx('Autre', 'Other')]])}
                <fieldset class="form-needs"><legend>${tx('Besoin', 'Area of support')}</legend><div class="check-grid">
                    ${needs.map(([id, label]) => `<label class="check"><input type="checkbox" name="need" value="${id}"> <span>${e(label)}</span></label>`).join('')}
                </div></fieldset>
                <label for="message">Message<textarea id="message" name="message" rows="6" required></textarea></label>
                <label for="attachment">${tx('Pièce jointe (facultatif, 10 Mo max.)', 'Attachment (optional, 10 MB max.)')}<input id="attachment" name="attachment" type="file"></label>
                <label class="check"><input type="checkbox" name="consent" value="yes" required><span>${tx('J’accepte que mes données soient utilisées pour traiter ma demande.', 'I agree to the use of my data to process my enquiry.')} <a class="text-link" href="${url('privacy')}">${e(t.privacy)}</a></span></label>
                <label hidden>Leave this blank<input name="_gotcha" tabindex="-1" autocomplete="off"></label>
                <button type="submit" class="button">${tx('Envoyer ma demande', 'Send my enquiry')}</button>
                </fieldset><p data-contact-status role="status" tabindex="-1"></p></form>
            </section>
            <aside class="section contact-aside"><h2>${tx('Coordonnées', 'Contact details')}</h2>
                ${companyLinks(config, t) || `<p>${tx('Interventions sur site ou à distance.', 'On-site and remote support.')}</p>`}
                ${booking ? `<div class="actions">${booking}</div>` : ''}
                <div class="contact-context"><p class="eyebrow">${tx('Environnements', 'Environments')}</p><p>Onshore · Offshore · FPSO</p></div>
            </aside></div>`;
    }

    if (service) {
        const data = service[lang];
        const title = data.title || data.name;
        return {
            title, meta: data.meta,
            body: hero(title, data.lead, t.expertise) + `<div class="wrap">
                <section class="section challenge"><div><h2>${e(t.issue)}</h2><p class="section-intro">${e(data.issue)}</p></div>${drawing(key)}</section>
                <div class="detail-columns">${section(t.services, list(data.services))}
                    ${data.outputs ? section(t.outputs, list(data.outputs)) : ''}</div>
                ${section(t.standards, badges(service.tools))}
                ${data.faq ? section(t.faq, questions(data.faq)) : ''}
                ${cta(tx('Parlons de votre installation', 'Let’s talk about your facility'), '', data.cta, key)}
                ${section(t.related, cards(relatedServices[key].map((id) => services.find((item) => item.id === id))))}
            </div>`
        };
    }

    switch (key) {
        case 'home':
            return { title: t.signature, meta: [tx('Sécurité des procédés et incendie | SAFYRON ENGINEERING', 'Process safety and fire protection | SAFYRON'), tx('Ingénierie sécurité : HAZOP, études de dangers, protection incendie, détection feu et gaz, 3D et génie civil pour l’énergie et l’industrie.', 'HAZOP, hazard studies, fire protection, fire and gas detection, 3D piping and civil engineering for high-risk industrial and energy facilities.')], body: home() };
        case 'expertise':
            return page(t.intro, t.expertiseIntro, section(t.expertise, cards(services, true) + `<div class="actions">${button(url('ot'), t.ot + ' · ' + t.soon, true)}</div>`) + timeline() + cta(tx('Quel est votre besoin ?', 'What are your project requirements?'), '', t.need), t.expertise, tx('Six expertises en sécurité industrielle | SAFYRON', 'Industrial safety engineering expertise | SAFYRON'), tx('Six expertises, une équipe : sécurité des procédés, études de dangers, incendie, détection F&G, 3D et tuyauterie, génie civil.', 'Six disciplines: process safety, hazard studies, fire protection, fire and gas detection, 3D piping and civil engineering.'));
        case 'industries': {
            const intro = tx('Chaque secteur a ses scénarios, ses normes et ses contraintes d’exploitation. Nos ingénieurs ont travaillé sur des sites en fonctionnement, pas seulement sur plans.', 'Each industry has its own scenarios, standards and operating constraints. Our engineers have worked on operating facilities.');
            const bands = industries.map((item) => {
                const [name, summary, issues] = item[lang];
                return `<section class="section industry-band" id="${item.id}">
                    <div>${drawing(item.id)}<h2>${e(name)}</h2><p>${e(summary)}</p></div><div>${list(issues)}
                    <div class="tag-links">${item.related.map((id) => button(url(id), services.find((entry) => entry.id === id)[lang].name, true)).join('')}</div></div></section>`;
            }).join('');
            return page(t.industryTitle, intro, bands + cta(tx('Votre secteur n’est pas listé ? Parlons-en.', 'Work in another industry? Let’s talk.')), t.industries,
                tx('Secteurs industriels et énergétiques | SAFYRON', 'Industrial and energy sectors | SAFYRON'),
                tx('Sécurité des installations pétrolières, gazières, de stockage, électriques, chimiques, industrielles et d’assainissement.', 'Safety engineering for oil, gas, storage, power, chemicals, industrial and wastewater facilities.'));
        }
        case 'approach': {
            const title = tx('Une méthode claire, des livrables vérifiables', 'A clear method and verifiable deliverables');
            const lead = tx('Nos clients nous confient des décisions qui engagent la sécurité de leurs équipes et de leurs installations. Notre méthode est conçue pour que chaque conclusion puisse être relue, vérifiée et défendue.', 'Clients trust us with decisions that affect their people and facilities. We document our work so each conclusion can be reviewed, verified and defended.');
            const steps = '<ol class="method-list">' + method[lang].map(([name, body]) => `<li><h3>${e(name)}</h3><p>${e(body)}</p></li>`).join('') + '</ol>';
            const toolGroups = '<div class="info-grid">' + software.map(([name, items]) => `<article><h3>${e(tx(...name))}</h3>${badges(items)}</article>`).join('') + '</div>';
            return page(title, lead, section(tx('Les six étapes', 'Six steps'), steps) +
                section(tx('Nos outils', 'Our tools'), toolGroups) +
                section(tx('Nos référentiels', 'Our standards'), badges(['NFPA', 'API', 'IEC 61511', 'APSAD', 'FM Global', 'DNV', 'ATEX'])) +
                section(tx('Nos engagements', 'Our commitments'), infoCards(commitments[lang])) +
                cta(tx('Parlons de votre projet', 'Let’s discuss your project'), '', tx('Demander une proposition', 'Request a proposal')), t.approach,
                tx('Notre méthode, nos outils, nos normes | SAFYRON', 'Our method, tools and standards | SAFYRON'),
                tx('Une méthode en six étapes, des outils de référence et des normes internationales pour des études vérifiables.', 'A six-step method, established tools and international standards for verifiable engineering studies.'));
        }
        case 'about': {
            const intro = tx('SAFYRON ENGINEERING est un bureau d’ingénierie spécialisé dans la sécurité des installations industrielles à risques. Notre équipe intervient en sécurité des procédés et en protection incendie sur des sites pétroliers, gaziers, énergétiques et industriels, onshore, offshore et sur FPSO.', 'SAFYRON ENGINEERING specialises in safety engineering for high-risk industrial facilities. Our team works in process safety and fire protection across oil, gas, energy and industry, onshore, offshore and on FPSOs.');
            const departments = [
                [tx('Sécurité des procédés et études de dangers', 'Process safety and hazard studies'), tx('HAZOP, SIL, études de dangers, modélisation et protection incendie.', 'HAZOP, SIL, hazard studies, modelling and fire protection.')],
                [tx('Instrumentation et détection feu et gaz', 'Instrumentation and fire and gas detection'), tx('Détection de flamme et de gaz, cartographie F&G, SIL et arrêt d’urgence.', 'Flame and gas detection, F&G mapping, SIL and emergency shutdown.')],
                [services[4][lang].name, services[4][lang].summary], [services[5][lang].name, services[5][lang].summary]
            ];
            const values = [
                [tx('Rigueur', 'Rigour'), tx('Chaque choix est justifié par un calcul ou un référentiel.', 'We document the calculation or standard behind each decision.')],
                [tx('Transparence', 'Transparency'), commitments[lang][1][1]],
                [tx('Terrain', 'Field experience'), tx('Nous partons des conditions réelles d’exploitation.', 'We start from actual operating conditions.')],
                commitments[lang][0]
            ];
            return page(tx('Une équipe d’ingénierie née sur le terrain', 'An engineering team built on field experience'), intro,
                section(tx('Nos pôles', 'Our teams'), `<p class="section-intro">${tx('Nous avons construit SAFYRON autour d’une conviction : la sécurité d’un site se décide à l’interface entre les métiers. C’est pourquoi nos pôles travaillent ensemble sur chaque projet.', 'Facility safety depends on how disciplines work together. Our teams collaborate throughout each project.')}</p>` + infoCards(departments)) +
                section(tx('Nos valeurs', 'Our values'), infoCards(values)) +
                section(tx('Où nous intervenons', 'Where we work'), `<p>${tx('Missions sur site ou à distance.', 'On-site and remote assignments.')}</p><div class="actions">${button(url('approach'), t.approach, true)}</div>`) +
                cta(tx('Échangeons sur votre installation', 'Let’s talk about your facility')), t.about,
                tx('À propos de SAFYRON ENGINEERING', 'About SAFYRON ENGINEERING'),
                tx('Bureau d’ingénierie sécurité : quatre pôles intégrés, une expérience terrain onshore, offshore et FPSO.', 'An integrated safety engineering consultancy with field experience onshore, offshore and on FPSOs.'));
        }
        case 'contact':
            return page(tx('Parlons de votre installation', 'Let’s talk about your facility'), tx('Décrivez votre besoin en quelques lignes.', 'Tell us briefly what you need.'), '', t.contact, tx('Contact | SAFYRON ENGINEERING', 'Contact | SAFYRON ENGINEERING'), '', contactPage());
        case 'projects':
            return { ...page(tx('Des projets réels, sur des sites en exploitation', 'Real projects at operating facilities'), '', cta(tx('Un projet similaire ? Parlons-en.', 'Planning a project? Let’s talk.')), t.projects), noindex: true };
        case 'legal':
            return { ...page(t.legal, '', section('SAFYRON ENGINEERING', companyLinks(config, t) || `<p>${tx('Informations légales en cours de publication.', 'The legal notice is being prepared.')}</p>`)), noindex: true };
        case 'privacy':
            return { ...page(t.privacy, tx('Les données communiquées dans le formulaire servent à traiter votre demande.', 'Information submitted through the enquiry form is used to respond to your request.'), config.email ? section(tx('Vos données', 'Your information'), `<p>${tx('Pour une demande d’accès ou de suppression, contactez SAFYRON ENGINEERING.', 'For access or deletion requests, contact SAFYRON ENGINEERING.')}</p>` + companyLinks(config, t)) : ''), noindex: true };
        case 'tools':
            return page(tx('Outils d’ingénierie', 'Engineering tools'), tx('Des outils d’aide au pré-dimensionnement pour les réseaux incendie et les bacs de stockage.', 'Preliminary sizing tools for fire-water networks and storage tanks.'),
                section(tx('Calculateurs en préparation', 'Calculators in preparation'), infoCards([
                    [tx('Besoins en eau et en émulseur', 'Water and foam concentrate demand'), tx('Estimation des besoins pour la protection des bacs de stockage.', 'Estimate demand for storage tank protection.')],
                    [tx('Pertes de charge Hazen-Williams', 'Hazen–Williams head loss'), tx('Estimation des pertes de charge d’un réseau incendie.', 'Estimate head loss in a fire-water network.')]
                ])) + `<div class="actions">${button(url('fire'), tx('Protection incendie', 'Fire protection'), true)}</div>`, t.tools);
        case 'resources':
            return page(tx('Ressources techniques', 'Technical resources'), tx('Réponses aux questions que se posent les exploitants et les ingénieurs.', 'Answers to common questions from operators and engineers.'),
                services.filter((item) => item[lang].faq).map((item) =>
                    section(item[lang].name, questions(item[lang].faq) + `<div class="actions">${button(url(item.id), t.learn, true)}</div>`)).join(''), t.resources);
        case 'ot':
            return page(tx('Cybersécurité des systèmes industriels (OT)', 'Industrial control systems cybersecurity (OT)'),
                tx('Les systèmes instrumentés de sécurité, la détection feu et gaz et le contrôle-commande sont de plus en plus reliés aux réseaux de l’entreprise.', 'Safety instrumented systems, fire and gas detection and process controls are increasingly connected to corporate networks.'),
                section(tx('Sécurité des procédés et cybersécurité industrielle', 'Process safety and industrial cybersecurity'), `<p>${tx('SAFYRON développe une offre qui relie analyse des risques procédés et cybersécurité industrielle, selon la série de normes IEC 62443.', 'SAFYRON is developing an offering that connects process risk assessment with industrial cybersecurity, with reference to the IEC 62443 series.')}</p>`) + cta(tx('Échanger sur vos besoins OT', 'Discuss your OT requirements'), '', t.contact, 'ot'), t.soon);
        default:
            throw new Error('Unknown page key: ' + key);
    }

    function page(title, lead, content, category = '', metaTitle = title + ' | SAFYRON', metaDescription = lead, extra = '') {
        return { title, meta: [metaTitle, metaDescription], body: hero(title, lead, category) + (content ? `<div class="wrap">${content}</div>` : '') + extra };
    }
}

const relatedServices = {
    process: ['risk', 'detection', 'fire'], risk: ['process', 'fire', 'detection'],
    fire: ['detection', 'piping', 'civil'], detection: ['process', 'risk', 'fire'],
    piping: ['fire', 'detection', 'civil'], civil: ['fire', 'piping', 'risk']
};

function infoCards(items) {
    return '<div class="info-grid">' + items.map(([title, body]) =>
        `<article><h3>${e(title)}</h3><p>${e(body)}</p></article>`).join('') + '</div>';
}

function companyLinks(config, t) {
    const links = [
        config.phone && `<a href="tel:${e(config.phone.replace(/[^+0-9]/g, ''))}">${e(config.phone)}</a>`,
        config.email && `<a href="mailto:${e(config.email)}">${e(config.email)}</a>`,
        config.linkedin && `<a href="${e(config.linkedin)}">LinkedIn</a>`,
        config.address && `<p>${e(config.address)}</p>`
    ].filter(Boolean);
    return links.length ? `<div class="company-links" aria-label="${e(t.contact)}">${links.join('')}</div>` : '';
}

export function document(key, lang, config) {
    const t = labels[lang];
    const page = buildPage(key, lang, config);
    const other = lang === 'fr' ? 'en' : 'fr';
    const url = (id, locale = lang) => config.basePath + href(id, locale);
    const navLink = (id, text = t[id], className = '') => `<a${className ? ` class="${className}"` : ''}${key === id ? ' aria-current="page"' : ''} href="${url(id)}">${e(text)}</a>`;
    const brand = `<a class="brand" href="${url('home')}"><img class="logo-on-dark" src="${config.basePath}/assets/safyron-logo.webp" alt="SAFYRON ENGINEERING" width="320" height="113"><img class="logo-on-light" src="${config.basePath}/assets/safyron-logo-light.webp" alt="SAFYRON ENGINEERING" width="320" height="110"></a>`;
    const current = config.origin + url(key);
    const [title, description] = page.meta;
    const canonical = config.origin ? `<link rel="canonical" href="${e(current)}"><meta property="og:url" content="${e(current)}">
    <meta property="og:image" content="${e(config.origin + config.basePath)}/assets/deluge-poster.webp">` : '';
    const alternates = ['fr', 'en'].map((locale) => `<link rel="alternate" hreflang="${locale}" href="${e(config.origin + url(key, locale))}">`).join('');
    const schema = { '@context': 'https://schema.org', '@type': 'Organization', name: 'SAFYRON ENGINEERING',
        ...(config.origin && { url: config.origin + config.basePath, logo: config.origin + config.basePath + '/assets/safyron-logo.webp' }),
        ...(config.email && { email: config.email }), ...(config.phone && { telephone: config.phone }),
        ...(config.linkedin && { sameAs: [config.linkedin] }) };
    const sceneImports = JSON.stringify({ imports: { three: config.basePath + '/vendor/three/build/three.module.js', 'three/addons/': config.basePath + '/vendor/three/examples/jsm/' } });
    return `<!doctype html>
<html lang="${lang}">
<head>
    <meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
    <title>${e(title)}</title><meta name="description" content="${e(description || page.title)}">
    <meta name="theme-color" content="#050b16">
    ${page.noindex ? '<meta name="robots" content="noindex, follow">' : ''}
    <meta property="og:type" content="website"><meta property="og:title" content="${e(title)}"><meta property="og:description" content="${e(description || page.title)}">
    ${canonical}${alternates}
    <link rel="icon" href="${config.basePath}/assets/favicon.png?v=2" type="image/png" sizes="64x64">
    <script src="${config.basePath}/theme.js"></script>
    <link rel="stylesheet" href="${config.basePath}/styles.css">
    <script type="application/ld+json">${JSON.stringify(schema).replaceAll('<', '\\u003c')}</script>
    ${key === 'home' ? `<script type="importmap">${sceneImports}</script>` : ''}
    <script type="module" src="${config.basePath}/script.js"></script>
</head>
<body class="${key === 'home' ? 'homepage' : 'inner'}">
    <a class="skip-link" href="#main">${e(t.skip)}</a>
    <header class="site-header">
        <div class="site-bar wrap">
            ${brand}
            <nav id="mobile-nav" class="site-nav" aria-label="${e(t.nav)}">
                ${navLink('expertise')}
                ${['industries', 'tools', 'resources', 'about'].map((id) => navLink(id)).join('')}
            </nav>
            <div class="header-actions">
                <a class="locale" href="${url(key, other)}" lang="${other}" hreflang="${other}" aria-label="${other === 'fr' ? 'Lire en français' : 'Read in English'}">${other.toUpperCase()}</a>
                ${navLink('contact', t.contact, 'button nav-contact')}
                <button class="theme-toggle" type="button" data-theme-toggle
                    data-light-label="${lang === 'fr' ? 'Passer en mode clair' : 'Switch to light mode'}"
                    data-dark-label="${lang === 'fr' ? 'Passer en mode sombre' : 'Switch to dark mode'}" hidden>
                    <span class="theme-sun" aria-hidden="true">☀</span>
                    <span class="theme-moon" aria-hidden="true">☾</span>
                </button>
                <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="mobile-nav" aria-label="${e(t.menu)}" hidden><span aria-hidden="true">☰</span></button>
            </div>
        </div>
    </header>
    <main id="main" tabindex="-1">${page.body}</main>
    <footer class="site-footer"><div class="wrap">
        <div class="footer-grid">
            <div>${brand}<p>${e(t.signature)}</p>${companyLinks(config, t)}</div>
            <div><h2>${e(t.expertise)}</h2>${services.map((item) => navLink(item.id, item[lang].name)).join('')}</div>
            <div><h2>SAFYRON ENGINEERING</h2>${['industries', 'approach', 'about', 'tools', 'resources', 'contact'].map((id) => navLink(id)).join('')}</div>
        </div>
        <div class="footer-bottom"><p>© 2026 SAFYRON ENGINEERING</p><div>${navLink('legal')}${navLink('privacy')}</div></div>
    </div></footer>
</body>
</html>`;
}

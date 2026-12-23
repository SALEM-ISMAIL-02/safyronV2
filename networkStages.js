/* Network expertise cards — scroll track drives one card + progress bar (UI only). */
(function (global) {
    'use strict';

    var STAGES = [
        {
            label: { en: 'Stage 01', fr: 'Étape 01' },
            title: { en: 'Infrared surveillance', fr: 'Surveillance infrarouge' },
            desc: {
                en: 'Two opposing cameras monitor the tank from both sides.',
                fr: 'Deux caméras opposées surveillent le bac depuis ses deux côtés.'
            }
        },
        {
            label: { en: 'Stage 02', fr: 'Étape 02' },
            title: { en: 'Fire detected', fr: 'Incendie détecté' },
            desc: {
                en: 'The front-facing infrared sensor identifies the flame at TK-001.',
                fr: 'Le capteur infrarouge avant détecte la flamme sur TK-001.'
            }
        },
        {
            label: { en: 'Stage 03', fr: 'Étape 03' },
            title: { en: 'Alarm signal to FACP-01', fr: "Signal d'alarme vers FACP-01" },
            desc: {
                en: 'The camera signal travels along the cable to the fire alarm control panel.',
                fr: "Le signal des caméras suit le câble jusqu'à la centrale de détection incendie."
            }
        },
        {
            label: { en: 'Stage 04', fr: 'Étape 04' },
            title: { en: 'V-102 actuates', fr: "V-102 s'actionne" },
            desc: {
                en: 'The panel commands the deluge sequence; the valve beside the panel opens first.',
                fr: "La centrale commande la séquence déluge ; la vanne près du panneau s'ouvre d'abord."
            }
        },
        {
            label: { en: 'Stage 05', fr: 'Étape 05' },
            title: { en: 'V-101 opens', fr: "V-101 s'ouvre" },
            desc: {
                en: 'The second deluge valve opens to supply the tank protection system.',
                fr: 'La seconde vanne déluge s\'ouvre pour alimenter la protection du bac.'
            }
        },
        {
            label: { en: 'Stage 06', fr: 'Étape 06' },
            title: { en: 'Water and foam ready', fr: 'Eau et mousse prêtes' },
            desc: {
                en: 'The overhead sprinkler and low-level foam systems are enabled at TK-001.',
                fr: 'Les sprinkleurs de toiture et les sorties basses de mousse sont activés sur TK-001.'
            }
        }
    ];

    function clamp01(n) {
        return n < 0 ? 0 : n > 1 ? 1 : n;
    }

    function docTop(el) {
        return el.getBoundingClientRect().top + global.scrollY;
    }

    global.SafyronNetworkStages = {
        STAGE_COUNT: STAGES.length,
        init: function initNetworkStages(options) {
            var getLanguage = options && options.getLanguage ? options.getLanguage : function () { return 'en'; };

            var section = document.getElementById('act-network');
            var track = document.getElementById('networkTrack');
            var labelEl = document.getElementById('networkStageLabel');
            var titleEl = document.getElementById('networkStageTitle');
            var descEl = document.getElementById('networkStageDesc');
            var cardEl = document.getElementById('networkCard');
            var progressBar = document.getElementById('networkProgressBar');

            if (!section || !track || !labelEl || !titleEl || !descEl || !progressBar) {
                return;
            }

            var stageIndex = -1;
            var sectionTop = 0;
            var sectionTravel = 1;
            var paintQueued = false;

            function measureSection() {
                sectionTop = docTop(section);
                sectionTravel = Math.max(1, section.offsetHeight - global.innerHeight);
            }

            /** 0→1 for the full pinned scrub (section height minus one viewport). */
            function scrollProgress() {
                return clamp01((global.scrollY - sectionTop) / sectionTravel);
            }

            function stageIndexForProgress(progress) {
                if (progress >= 1) return STAGES.length - 1;
                return Math.min(STAGES.length - 1, Math.floor(progress * STAGES.length));
            }

            function renderStage(index) {
                var lang = getLanguage() === 'fr' ? 'fr' : 'en';
                var stage = STAGES[index];
                if (!stage) return;

                labelEl.textContent = stage.label[lang];
                titleEl.textContent = stage.title[lang];
                descEl.textContent = stage.desc[lang];

                titleEl.setAttribute('data-en', stage.title.en);
                titleEl.setAttribute('data-fr', stage.title.fr);
                descEl.setAttribute('data-en', stage.desc.en);
                descEl.setAttribute('data-fr', stage.desc.fr);
            }

            function paint() {
                paintQueued = false;
                var progress = scrollProgress();
                var index = stageIndexForProgress(progress);

                if (index !== stageIndex) {
                    stageIndex = index;
                    if (cardEl) cardEl.classList.add('is-advancing');
                    renderStage(index);
                    global.requestAnimationFrame(function () {
                        if (cardEl) cardEl.classList.remove('is-advancing');
                    });
                }

                progressBar.style.transform = 'scaleX(' + progress.toFixed(4) + ')';
            }

            function queuePaint() {
                if (paintQueued) return;
                paintQueued = true;
                global.requestAnimationFrame(paint);
            }

            measureSection();
            renderStage(0);
            stageIndex = 0;
            paint();

            global.addEventListener('scroll', queuePaint, { passive: true });
            global.addEventListener('resize', function () {
                measureSection();
                queuePaint();
            });
            global.addEventListener('load', function () {
                measureSection();
                queuePaint();
            });
            global.addEventListener('safyron:language', function () {
                renderStage(stageIndex < 0 ? 0 : stageIndex);
            });
        }
    };
})(window);

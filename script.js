const header = document.querySelector('.site-header');
const menuToggle = document.querySelector('.menu-toggle');
const mobileNav = matchMedia('(max-width: 1023px)');

document.documentElement.classList.add('js');
menuToggle.hidden = false;
menuToggle.addEventListener('click', () => toggleMenu(!header.hasAttribute('data-menu-open')));
mobileNav.addEventListener('change', () => toggleMenu(false));
document.addEventListener('click', (event) => {
    if (!header.contains(event.target)) toggleMenu(false);
});
document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && header.hasAttribute('data-menu-open')) {
        toggleMenu(false);
        menuToggle.focus();
    }
});

function toggleMenu(open) {
    header.toggleAttribute('data-menu-open', open);
    menuToggle.setAttribute('aria-expanded', String(open));
}

const deluge = document.querySelector('#deluge');
if (deluge) loadDeluge(deluge);

function loadDeluge(root) {
    const display = matchMedia('(prefers-reduced-motion: no-preference)');
    const connection = navigator.connection;
    const limitedConnection = () => connection?.saveData;
    const hero = root.querySelector('.hero');
    const beats = [...root.querySelectorAll('[data-story-beat]')];
    const panels = beats.map((beat) => beat.querySelector('[data-story-panel]'));
    let activePanel = null;
    let storyFrame = 0;
    let startScene;
    let inView = false;
    let loading = false;
    let unavailable = false;

    const updateStory = () => {
        storyFrame = 0;
        const readingLine = window.innerHeight * .32;
        let nextPanel = null;
        if (root.dataset.scene === 'ready' && inView) {
            // Use the same boundaries for the fill and the card handoff.
            const bottom = root.getBoundingClientRect().bottom;
            let start, end = bottom;
            for (let i = 0; bottom > readingLine && i < beats.length; i++) {
                const top = beats[i].getBoundingClientRect().top;
                if (top > readingLine) {
                    end = top;
                    break;
                }
                start = top;
                nextPanel = panels[i];
            }
            if (nextPanel) {
                const progress = (readingLine - start) / (end - start);
                nextPanel.style.setProperty('--card-progress', (progress * 100).toFixed(2) + '%');
            }
        }
        if (nextPanel === activePanel) return;
        const focusWasInCard = activePanel?.contains(document.activeElement);
        for (const panel of panels) {
            panel.toggleAttribute('data-active', panel === nextPanel);
            panel.inert = panel !== nextPanel;
        }
        activePanel = nextPanel;
        if (focusWasInCard) {
            const focusTarget = nextPanel?.querySelector('h2') ??
                (hero.getBoundingClientRect().bottom > readingLine
                    ? hero.querySelector('.actions a:last-child')
                    : document.getElementById('offre'));
            focusTarget.focus({ preventScroll: true });
        }
    };
    const queueStoryUpdate = () => {
        if (!storyFrame && root.dataset.scene === 'ready') storyFrame = requestAnimationFrame(updateStory);
    };

    const syncVisibility = () => {
        root.toggleAttribute('data-offscreen', !inView);
        root.dispatchEvent(new Event('scenevisibility'));
        queueStoryUpdate();
    };
    const disable = () => {
        root.removeAttribute('data-scene');
        activePanel = null;
        for (const panel of panels) {
            panel.removeAttribute('data-active');
            panel.inert = false;
        }
        syncVisibility();
    };
    const ready = () => {
        if (!display.matches || !root.hasAttribute('data-scene')) return;
        root.dataset.scene = 'ready';
        for (const panel of panels) panel.inert = true;
        updateStory();
    };
    const handleError = () => {
        unavailable = true;
        disable();
    };

    window.addEventListener('safyron:ready', ready, { once: true });
    window.addEventListener('safyron:error', handleError);

    async function enable() {
        if (loading || unavailable || !display.matches || limitedConnection() || !inView || root.hasAttribute('data-scene')) return;
        loading = true;
        try {
            if (!startScene) {
                const probe = document.createElement('canvas').getContext('webgl2');
                if (!probe) { unavailable = true; return; }
                probe.getExtension('WEBGL_lose_context')?.loseContext();
                ({ startScene } = await import('./scene3d.js'));
            }
            if (!display.matches || limitedConnection() || !inView) return;
            root.dataset.scene = 'loading';
            startScene();
            if (root.dataset.scene === 'loading' && root.dataset.initialised) ready();
        } catch (error) {
            console.error('Unable to load the deluge scene', error);
            handleError();
        } finally {
            loading = false;
        }
    }

    const observer = new IntersectionObserver(([entry]) => {
        inView = entry.isIntersecting;
        syncVisibility();
        if (inView) requestAnimationFrame(() => setTimeout(enable, 0));
    }, { rootMargin: '-84px 0px 0px 0px' });
    observer.observe(root);
    window.addEventListener('scroll', queueStoryUpdate, { passive: true });
    window.addEventListener('resize', queueStoryUpdate);

    const cardObserver = new IntersectionObserver((entries) => {
        for (const entry of entries) {
            if (!entry.isIntersecting || root.hasAttribute('data-scene')) continue;
            entry.target.setAttribute('data-entered', '');
            cardObserver.unobserve(entry.target);
        }
    }, { threshold: .18 });
    panels.forEach((panel) => cardObserver.observe(panel));
    const reconcile = () => {
        if (display.matches && !limitedConnection()) enable();
        else disable();
    };
    display.addEventListener('change', reconcile);
    connection?.addEventListener('change', reconcile);
}

const contact = document.querySelector('#enquiry');
if (contact) {
    const needs = [...contact.querySelectorAll('input[name="need"]')];
    const topic = new URLSearchParams(location.search).get('need');
    const selected = needs.find((input) => input.value === topic);
    if (selected) selected.checked = true;

    if (contact.hasAttribute('data-contact-form')) {
        const status = contact.querySelector('[data-contact-status]');
        const submit = contact.querySelector('button[type="submit"]');
        const attachment = contact.elements.attachment;
        const validateNeeds = () => needs[0].setCustomValidity(
            needs.some((input) => input.checked) ? '' : contact.dataset.needError
        );
        const validateFile = () => attachment.setCustomValidity(
            attachment.files[0]?.size > 10 * 1024 * 1024 ? contact.dataset.fileError : ''
        );
        needs.forEach((input) => input.addEventListener('change', validateNeeds));
        attachment.addEventListener('change', validateFile);
        validateNeeds();

        contact.addEventListener('submit', async (event) => {
            event.preventDefault();
            validateNeeds();
            validateFile();
            if (!contact.reportValidity()) return;
            submit.disabled = true;
            status.textContent = '';
            try {
                const response = await fetch(contact.action, {
                    method: 'POST', headers: { Accept: 'application/json' }, body: new FormData(contact)
                });
                if (!response.ok) throw new Error('Form service rejected the enquiry');
                contact.reset();
                validateNeeds();
                status.textContent = contact.dataset.success;
            } catch {
                status.textContent = contact.dataset.error;
            } finally {
                submit.disabled = false;
                status.focus();
            }
        });
    }
}

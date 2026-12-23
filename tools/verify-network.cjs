// Validation harness for the scroll-driven network act (networkStages.js).
// Opens the page, scrolls through #act-network, and reports the card stage
// label/title/desc, progress-bar transform, and any console errors.
//
//   usage: node tools/verify-network.cjs <url>
// Requires Edge/Chrome with --remote-debugging-port=9222 and `node tools/serve.cjs`.
const http = require('http');

function getJSON(url, method) {
    return new Promise((res, rej) => {
        const req = http.request(url, { method: method || 'GET' }, r => {
            let d = ''; r.on('data', c => d += c); r.on('end', () => { try { res(JSON.parse(d)); } catch (e) { res(d); } });
        });
        req.on('error', rej);
        req.end();
    });
}
const sleep = ms => new Promise(r => setTimeout(r, ms));

(async () => {
    const url = process.argv[2] || 'http://127.0.0.1:8731/';
    for (let i = 0; i < 40; i++) {
        try { const t = await getJSON('http://127.0.0.1:9222/json'); if (t.length) break; } catch (e) { }
        await sleep(500);
    }
    // close stale page targets first (WebGL context exhaustion)
    try {
        const list = await getJSON('http://127.0.0.1:9222/json');
        for (const t of list) {
            if (t.type === 'page') await getJSON('http://127.0.0.1:9222/json/close/' + encodeURIComponent(t.id), 'GET');
        }
    } catch (e) { }
    let page;
    try {
        page = await getJSON('http://127.0.0.1:9222/json/new?about:blank', 'PUT');
    } catch (e) { page = null; }
    if (!page || !page.webSocketDebuggerUrl) {
        const targets = await getJSON('http://127.0.0.1:9222/json');
        page = targets.find(t => t.type === 'page');
    }
    if (!page) { console.error('no page target'); process.exit(1); }

    const ws = new WebSocket(page.webSocketDebuggerUrl);
    let id = 0; const pending = new Map();
    const consoleErrors = [];
    ws.onmessage = e => {
        const m = JSON.parse(e.data);
        if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); return; }
        if (m.method === 'Runtime.exceptionThrown') {
            consoleErrors.push('EXCEPTION: ' + JSON.stringify(m.params.exceptionDetails.exception || m.params.exceptionDetails.text));
        }
        if (m.method === 'Runtime.consoleAPICalled' && (m.params.type === 'error' || m.params.type === 'warning')) {
            consoleErrors.push(m.params.type.toUpperCase() + ': ' + m.params.args.map(a => a.value !== undefined ? a.value : a.description).join(' '));
        }
    };

    const send = (method, params) => new Promise(r => {
        const i = ++id; pending.set(i, r);
        ws.send(JSON.stringify({ id: i, method, params: params || {} }));
    });
    await new Promise(r => ws.onopen = r);
    await send('Page.enable');
    await send('Runtime.enable');

    await send('Page.navigate', { url });
    await sleep(9000);

    const evalJs = async expression => {
        const r = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
        if (r.result && r.result.exceptionDetails) return { error: r.result.exceptionDetails.text };
        return r.result && r.result.result ? r.result.result.value : null;
    };

    const setup = await evalJs(`(function(){
        if (!window.SafyronNetworkStages) return 'MISSING SafyronNetworkStages';
        if (!document.getElementById('networkCard')) return 'MISSING networkCard';
        // CSS scroll-behavior:smooth would animate scrollTo and get cut off between probes
        document.documentElement.style.scrollBehavior='auto';
        return 'ok';
    })()`);
    console.log('SETUP ' + JSON.stringify(setup));
    if (setup !== 'ok') { console.log('ERRORS ' + JSON.stringify(consoleErrors)); process.exit(1); }

    const fractions = [0, 0.2, 0.4, 0.6, 0.8, 0.99];
    for (const f of fractions) {
        await evalJs(`(function(){
            var el=document.querySelector('[data-act="network"]');
            var r=el.getBoundingClientRect();
            var top=r.top+window.scrollY;
            var travel=Math.max(1, r.height-window.innerHeight);
            window.scrollTo(0, Math.round(top + travel*${f}));
            return 'scrolled';
        })()`);
        await sleep(2500); // this headless renderer runs ~1.5fps — give rAF time to paint
        const snap = await evalJs(`JSON.stringify({
            y: Math.round(window.scrollY),
            label: (document.getElementById('networkStageLabel')||{}).textContent,
            title: (document.getElementById('networkStageTitle')||{}).textContent,
            desc: ((document.getElementById('networkStageDesc')||{}).textContent||'').slice(0,60),
            bar: (document.getElementById('networkProgressBar')||{}).style ? document.getElementById('networkProgressBar').style.transform : null,
            advancing: document.getElementById('networkCard').classList.contains('is-advancing')
        })`);
        console.log('STAGE@' + f + ' ' + snap);
    }

    // language toggle check: switch to fr, confirm the card text changes
    await evalJs(`(function(){var b=document.querySelector('[data-language="fr"]'); b && b.click(); return 'clicked';})()`);
    await sleep(400);
    const fr = await evalJs(`JSON.stringify({
        label: (document.getElementById('networkStageLabel')||{}).textContent,
        title: (document.getElementById('networkStageTitle')||{}).textContent,
        htmlLang: document.documentElement.lang
    })`);
    console.log('FRENCH ' + fr);
    await evalJs(`(function(){var b=document.querySelector('[data-language="en"]'); b && b.click(); return 'clicked';})()`);
    await sleep(300);

    // section geometry sanity: pin height vs track height
    const geo = await evalJs(`(function(){
        var sec=document.querySelector('[data-act="network"]');
        var pin=document.getElementById('networkPin');
        var track=document.getElementById('networkTrack');
        return JSON.stringify({
            sectionH: Math.round(sec.offsetHeight),
            pinH: Math.round(pin.offsetHeight),
            trackH: Math.round(track.offsetHeight),
            vh: window.innerHeight,
            overflowX: Math.max(document.documentElement.scrollWidth, document.body.scrollWidth)-window.innerWidth
        });
    })()`);
    console.log('GEOMETRY ' + geo);
    console.log('ERRORS ' + JSON.stringify(consoleErrors));
    ws.close();
    process.exit(0);
})();

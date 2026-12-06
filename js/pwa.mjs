// Hosted-only install, offline readiness and user-controlled updates.
export function setupPwa({ flushSession }) {
    const panel = document.getElementById('pwaInstallPanel');
    if (!panel || location.protocol === 'file:' || !window.isSecureContext ||
        !('serviceWorker' in navigator)) return;

    const status = document.getElementById('pwaStatus');
    const install = document.getElementById('pwaInstall');
    const help = document.getElementById('pwaInstallHelp');
    const updatePanel = document.getElementById('pwaUpdatePanel');
    const updateStatus = document.getElementById('pwaUpdateStatus');
    const update = document.getElementById('pwaUpdate');
    const worker = navigator.serviceWorker;
    let registration;
    let installEvent;
    let applying = false;
    let refreshAvailable = false;
    let currentController = worker.controller;
    let updateTimeout;
    panel.hidden = false;

    if (window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true) {
        help.hidden = true;
    }
    window.addEventListener('beforeinstallprompt', event => {
        event.preventDefault();
        installEvent = event;
        install.hidden = false;
    });
    window.addEventListener('appinstalled', () => {
        installEvent = undefined;
        install.hidden = true;
        help.hidden = true;
    });
    install.addEventListener('click', async () => {
        const event = installEvent;
        if (!event) return;
        installEvent = undefined;
        install.hidden = true;
        try {
            await event.prompt();
        } catch {
            help.open = true;
        }
    });

    function renderUpdate() {
        if (applying) return;
        const waiting = Boolean(registration?.waiting);
        updatePanel.hidden = !waiting && !refreshAvailable;
        update.disabled = false;
        update.textContent = waiting ? 'Update now' : 'Reload app';
        updateStatus.textContent = waiting
            ? 'An app update is ready. Your current phrase is saved before reloading.'
            : 'The app was updated in another tab. Reload when you’re ready.';
    }

    function watchInstalling(installing) {
        if (!installing) return;
        const changed = () => {
            renderUpdate();
            if (installing.state === 'redundant' && !registration.active &&
                !registration.waiting && !registration.installing) {
                status.textContent = 'Offline setup failed. Open the app online and reload to retry.';
            }
        };
        installing.addEventListener('statechange', changed);
        changed();
    }

    worker.addEventListener('controllerchange', () => {
        const previous = currentController;
        currentController = worker.controller;
        if (!currentController || currentController === previous) return;
        if (applying) {
            clearTimeout(updateTimeout);
            // Save again: the editor may have changed while activation was pending.
            flushSession();
            location.reload();
        } else if (previous) {
            refreshAvailable = true;
            renderUpdate();
        } else {
            // The first install starts serving the app without interrupting the editor.
            status.textContent = 'Ready to use offline on this device.';
        }
    });

    update.addEventListener('click', () => {
        flushSession();
        if (!registration?.waiting) {
            location.reload();
            return;
        }
        applying = true;
        update.disabled = true;
        updateStatus.textContent = 'Applying update…';
        updateTimeout = setTimeout(() => {
            applying = false;
            renderUpdate();
            if (!updatePanel.hidden) updateStatus.textContent = 'Update is taking longer than expected. Try again.';
        }, 10000);
        registration.waiting.postMessage({ type: 'HANGUL_ACTIVATE_UPDATE' });
    });

    worker.register(new URL('./sw.js', document.baseURI), { updateViaCache: 'none' })
        .then(result => {
            registration = result;
            renderUpdate();
            registration.addEventListener('updatefound', () => watchInstalling(registration.installing));
            watchInstalling(registration.installing);
            return worker.ready;
        })
        .then(() => { status.textContent = 'Ready to use offline on this device.'; })
        .catch(() => { status.textContent = 'Offline setup failed. Open the app online and reload to retry.'; });
}

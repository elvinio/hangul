import { offlineMatch, offlineLookup } from './dictionary.mjs';

export function createTranslation({ $, visiblePhrase, reportStorageFailure, onTranslation }) {
    // ============================================================================
    // Translation service and cache
    // Offline lookup first, then cache, then MyMemory. Request versions prevent stale asynchronous responses from updating the view.
    // ============================================================================
    const translationCache = new Map();
    const cacheKey = 'hangul-builder-v3-translations';
    let translationTimer = null, translationController = null, translationVersion = 0, lastTranslationQuery = null;

    function saveTranslation(query, result) {
        translationCache.delete(query);
        translationCache.set(query, result);
        while (translationCache.size > 200)
            translationCache.delete(translationCache.keys().next().value);
        try {
            localStorage.setItem(cacheKey, JSON.stringify([...translationCache]));
            reportStorageFailure('translation cache', false);
        }
        catch (e) {
            reportStorageFailure('translation cache', true);
        }
    }

    function decode(raw) {
        const decoder = document.createElement('textarea');
        const decoded = raw.replace(/&(?:#[0-9]+|#x[0-9a-f]+|[a-z][a-z0-9]+);/gi, entity => {
            decoder.innerHTML = entity;
            return decoder.value;
        });
        return decoded;
    }

    function showTranslation(raw, source = 'MyMemory', record = false) {
        const decoded = decode(raw);
        $('translationText').textContent = decoded;
        const query = visiblePhrase().trim();
        onTranslation(query, decoded, source, record);
    }

    function translationStatus(text) {
        $('translationStatus').textContent = text;
    }

    function cancelTranslation() {
        clearTimeout(translationTimer);
        translationTimer = null;
        translationVersion++;
        if (translationController) {
            translationController.abort();
            translationController = null;
        }
    }

    const offlineStatus = 'Offline. The local dictionary is available; online translation needs a connection.';

    function translationChanged() {
        const query = visiblePhrase().trim();
        $('translate').disabled = !query;
        $('translationFallback').hidden = !query;
        if (query)
            $('translationFallback').href = 'https://translate.google.com/?sl=ko&tl=en&text=' + encodeURIComponent(query) + '&op=translate';
        if (query === lastTranslationQuery)
            return;
        lastTranslationQuery = query;
        cancelTranslation();
        $('translationText').textContent = '';
        if (!query) {
            translationStatus('Add Korean characters to translate.');
            return;
        }
        const local = offlineMatch(query);
        if (local) {
            showTranslation(local.meaning, local.source);
            translationStatus(local.status);
            return;
        }
        if (translationCache.has(query)) {
            showTranslation(translationCache.get(query));
            translationStatus('Cached translation · MyMemory');
            return;
        }
        if (navigator.onLine === false) {
            translationStatus(offlineStatus);
            return;
        }
        if ($('autoTranslate').checked) {
            translationStatus('Waiting for you to finish typing…');
            translationTimer = setTimeout(() => translatePhrase(), 1500);
        }
        else
            translationStatus('Tap Translate to look up this phrase.');
    }

    async function translatePhrase({ forceOnline = false, record = false } = {}) {
        const query = visiblePhrase().trim();
        if (!query)
            return;
        cancelTranslation();
        const version = translationVersion;
        const local = forceOnline ? null : offlineMatch(query);
        if (local) {
            showTranslation(local.meaning, local.source, record);
            translationStatus(local.status);
            return;
        }
        if (translationCache.has(query)) {
            showTranslation(translationCache.get(query), 'MyMemory', record);
            translationStatus('Cached translation · MyMemory');
            return;
        }
        if (navigator.onLine === false) {
            translationStatus(offlineStatus);
            return;
        }
        if (new TextEncoder().encode(query).length > 500) {
            translationStatus('Phrase too long for MyMemory (500 UTF-8 bytes per request). Try a shorter phrase or open Google Translate.');
            return;
        }
        const controller = new AbortController();
        translationController = controller;
        const timeout = setTimeout(() => controller.abort(), 12000);
        const previous = $('translationText').textContent;
        translationStatus('Translating…');
        try {
            const url = 'https://api.mymemory.translated.net/get?q=' + encodeURIComponent(query) + '&langpair=ko%7Cen';
            const response = await fetch(url, { signal: controller.signal, credentials: 'omit' });
            if (!response.ok)
                throw Error('HTTP ' + response.status);
            const data = await response.json();
            if (Number(data.responseStatus) !== 200)
                throw Error(data.responseDetails || 'Translation service unavailable');
            const result = data.responseData?.translatedText;
            if (typeof result !== 'string' || !result.trim())
                throw Error('No translation returned');
            if (version !== translationVersion || query !== visiblePhrase().trim())
                return;
            saveTranslation(query, result);
            showTranslation(result, 'MyMemory', record);
            translationStatus('Machine translation · MyMemory');
        }
        catch (e) {
            if (version !== translationVersion)
                return;
            $('translationText').textContent = previous || offlineLookup(query) || '';
            translationStatus(e.name === 'AbortError' ? 'Translation timed out. Tap Translate to retry.' : 'Translation unavailable. Check your connection or daily API limit, then retry or open Google Translate.');
        }
        finally {
            clearTimeout(timeout);
            if (translationController === controller)
                translationController = null;
        }
    }

    function restoreTranslationCache() {
        try {
            const stored = JSON.parse(localStorage.getItem(cacheKey) || '[]');
            if (Array.isArray(stored))
                for (const pair of stored.slice(-200)) {
                    if (Array.isArray(pair) && typeof pair[0] === 'string' && typeof pair[1] === 'string')
                        translationCache.set(pair[0], pair[1]);
                }
        }
        catch (e) {
            reportStorageFailure('translation cache', true);
        }
    }

    return { cancelTranslation, translationChanged, translatePhrase, restoreTranslationCache, invalidateTranslationQuery: () => { lastTranslationQuery = null; } };
}

import { setupPwa } from './pwa.mjs';
import { INITIAL_LETTERS, INITIAL_ROMANIZATION, VOWEL_LETTERS, VOWEL_ROMANIZATION, FINAL_LETTERS, FINAL_ROMANIZATION, frequencyOrder, shapeOrder, decomposeSyllable, compoundInitial, compoundVowel } from './hangul.mjs';
import { compoundFinal, applyPhrasePronunciation, romanizeText } from './pronunciation.mjs';
import { norm, importedRows, setImportedRows, rebuildDictionary, dictionarySize, dictionaryStats, offlineLookup, predictionMatches, searchEnglish, parseImport } from './dictionary.mjs';
import { createTranslation } from './translation.mjs';

const importStorageKey = 'hangul-builder-dictionary-import-v1';

function restoreImportedDictionary(){try{const rows=JSON.parse(localStorage.getItem(importStorageKey)||'[]');if(Array.isArray(rows)){setImportedRows(rows.filter(r=>Array.isArray(r)&&r.length>=2&&r.every(x=>typeof x==='string')).slice(0,30000));if(importedRows.length)rebuildDictionary();}}catch(e){$('dictionaryImportStatus').textContent='Could not restore imported vocabulary.';}}
function refreshDictionaryUI(){rebuildDictionary();dictionaryLimit=80;renderEnglish();renderedSuggestionSignature=null;invalidateTranslationQuery();refreshEditor();}
async function importDictionaryFile(){
    const file=$('dictionaryFile').files[0];if(!file)return;
    try{if(file.size>12*1024*1024)throw Error('Maximum import file size is 12 MB.');const rows=parseImport(await file.text());if(!rows.length)throw Error('No valid Korean–English rows found.');
        const merged=new Map(importedRows.map(r=>[norm(r[0])+'\u0000'+r[1].trim(),r]));
        for(const r of rows)merged.set(norm(r[0])+'\u0000'+r[1].trim(),r);
        setImportedRows([...merged.values()].slice(0,30000));let persisted=true;try{localStorage.setItem(importStorageKey,JSON.stringify(importedRows));}catch(e){persisted=false;}
        refreshDictionaryUI();$('dictionaryImportStatus').textContent=`Read ${rows.length.toLocaleString()} valid rows; ${importedRows.length.toLocaleString()} unique imported rows retained (30,000 maximum).`+(persisted?' Saved on this device.':' Storage full or disabled; available for this session only.');
    }catch(e){$('dictionaryImportStatus').textContent='Import failed: '+e.message;}
    $('dictionaryFile').value='';
}
function clearImportedDictionary(){if(!importedRows.length)return;if(!confirm('Remove imported dictionary rows? Built-in vocabulary will remain.'))return;setImportedRows([]);let removed=true;try{localStorage.removeItem(importStorageKey);}catch(e){removed=false;}refreshDictionaryUI();$('dictionaryImportStatus').textContent=removed?'Imported rows removed.':'Removed for this session; device storage could not be updated.';}

// ============================================================================
// Editor state and operations
// A draft is separate from committedRows. editIndex is -1 when not editing; vowelIndex -1 means no vowel. Each committed row is [character, romanization].

// ============================================================================
let initialIndex = 11, vowelIndex = -1, finalIndex = 0, committedRows = [], draftPending = false, editIndex = -1, initialChosen = false;
const $ = id => document.getElementById(id);

function composeDraft() {
    return String.fromCharCode(0xac00 + (initialIndex * 21 + vowelIndex) * 28 + finalIndex);
}

function romanizeDraft() {
    return INITIAL_ROMANIZATION[initialIndex] + VOWEL_ROMANIZATION[vowelIndex] + FINAL_ROMANIZATION[finalIndex];
}

function hasCompleteDraft() {
    return vowelIndex >= 0 && (draftPending || editIndex >= 0);
}

function committedPhrase() {
    return committedRows.map(x => x[0]).join('');
}

function visibleRows() {
    if (editIndex >= 0 && vowelIndex >= 0) {
        const rows = committedRows.slice();
        rows[editIndex] = [composeDraft(), romanizeDraft()];
        return rows;
    }
    return draftPending && vowelIndex >= 0 && $('autoAdd').checked
        ? [...committedRows, [composeDraft(), romanizeDraft()]] : committedRows;
}

function visiblePhrase() {
    return visibleRows().map(x => x[0]).join('');
}

function rowFor(ch) {
    const n = decomposeSyllable(ch);
    return [ch, n ? INITIAL_ROMANIZATION[n[0]] + VOWEL_ROMANIZATION[n[1]] + FINAL_ROMANIZATION[n[2]] : ''];
}

function loadPhrase(t) {
    committedRows = [...t].map(rowFor);
    resetDraft();
    renderDraft();
    refreshEditor();
    setFeedback('Loaded ' + t);
}

function resetDraft() {
    initialIndex = 11;
    vowelIndex = -1;
    finalIndex = 0;
    draftPending = false;
    editIndex = -1;
    initialChosen = false;
}

function commitPending(force = false, refresh = true) {
    if (vowelIndex < 0 || (!force && !hasCompleteDraft()))
        return false;
    const ch = composeDraft(), row = [ch, romanizeDraft()];
    if (editIndex >= 0)
        committedRows[editIndex] = row;
    else
        committedRows.push(row);
    resetDraft();
    if (refresh) {
        refreshEditor();
        setFeedback('Added / saved ' + ch);
    }
    return true;
}

function editSyllable(index) {
    if (editIndex === index) {
        resetDraft();
        renderDraft();
        refreshEditor();
        return;
    }
    if (hasCompleteDraft())
        commitPending();
    const n = decomposeSyllable(committedRows[index]?.[0] || '');
    if (!n)
        return;
    [initialIndex, vowelIndex, finalIndex] = n;
    editIndex = index;
    draftPending = false;
    initialChosen = true;
    renderDraft();
    refreshEditor();
    setFeedback('Editing ' + committedRows[index][0] + ' — Save to replace, Cancel to discard.');
}

function selectKey(id, n) {
    const combine = $('compound').checked;
    if (id === 'initial') {
        if (hasCompleteDraft() && editIndex < 0 && $('autoAdd').checked)
            commitPending(false, false);
        const joined = combine && initialChosen && vowelIndex < 0 ? compoundInitial[INITIAL_LETTERS[initialIndex] + INITIAL_LETTERS[n]] : null;
        initialIndex = joined ? INITIAL_LETTERS.indexOf(joined) : n;
        initialChosen = true;
        if (!draftPending && editIndex < 0) {
            vowelIndex = -1;
            finalIndex = 0;
        }
    }
    else if (id === 'vowel') {
        const joined = combine && vowelIndex >= 0 ? compoundVowel[VOWEL_LETTERS[vowelIndex] + VOWEL_LETTERS[n]] : null;
        vowelIndex = joined ? VOWEL_LETTERS.indexOf(joined) : n;
        draftPending = true;
    }
    else {
        const joined = combine && finalIndex && n ? compoundFinal[FINAL_LETTERS[finalIndex] + FINAL_LETTERS[n]] : null;
        finalIndex = joined ? FINAL_LETTERS.indexOf(joined) : n;
        if (vowelIndex >= 0)
            draftPending = true;
    }
    refreshEditor();
}

// ============================================================================
// Editor view and keyboard
// refreshEditor coordinates derived UI, translation, suggestions and persistence. Layout slots remain fixed while typing.

// ============================================================================

function buildKeys() {
    for (const [id, letters, sounds] of [['initial', INITIAL_LETTERS, INITIAL_ROMANIZATION], ['vowel', VOWEL_LETTERS, VOWEL_ROMANIZATION], ['final', FINAL_LETTERS, FINAL_ROMANIZATION]]) {
        const el = $(id);
        el.replaceChildren();
        const sort = $('sort').value;
        const order = sort === 'frequency' ? frequencyOrder[id] : sort === 'shape' ? shapeOrder[id] : letters;
        for (const letter of order) {
            const n = letters.indexOf(letter), b = document.createElement('button'), big = document.createElement('span'), small = document.createElement('small');
            b.type = 'button';
            b.className = 'key';
            b.dataset.index = n;
            big.lang = 'ko';
            big.textContent = letter || '—';
            small.textContent = letter ? (sounds[n] || 'silent') : 'none';
            b.append(big, small);
            b.setAttribute('aria-label', (letter || 'No final consonant') + ', ' + small.textContent);
            b.onclick = () => selectKey(id, n);
            el.append(b);
        }
    }
}

function renderDraft() {
    const valid = vowelIndex >= 0;
    $('glyph').textContent = valid ? composeDraft() : INITIAL_LETTERS[initialIndex];
    $('roman').textContent = valid ? romanizeDraft() : (INITIAL_ROMANIZATION[initialIndex] || 'silent');
    $('parts').replaceChildren();
    [[INITIAL_LETTERS[initialIndex], 'initialPart'], [valid ? VOWEL_LETTERS[vowelIndex] : '…', 'vowelPart'], [FINAL_LETTERS[finalIndex], 'finalPart']].filter(x => x[0]).forEach(([t, k], n) => {
        if (n)
            $('parts').append(' + ');
        const el = document.createElement('span');
        el.className = 'part ' + k;
        el.textContent = t;
        $('parts').append(el);
    });
    let notes = [];
    if (!valid)
        notes.push('Choose a vowel.');
    else {
        if (initialIndex === 11)
            notes.push('Initial ㅇ is silent.');
        if (finalIndex)
            notes.push('Final ' + FINAL_LETTERS[finalIndex] + ' → ' + FINAL_ROMANIZATION[finalIndex] + ' in isolation.');
        if (finalIndex === 11)
            notes.push('ㄼ may sound like p in some words.');
        if (vowelIndex === 11)
            notes.push('ㅚ often sounds like we.');
        if (vowelIndex === 19)
            notes.push('ㅢ may sound like i or e.');
    }
    $('note').textContent = notes.join(' ');
    for (const [id, n] of [['initial', initialIndex], ['vowel', vowelIndex], ['final', finalIndex]])
        for (const b of $(id).children)
            b.setAttribute('aria-pressed', String(+b.dataset.index === n));
    $('add').textContent = editIndex >= 0 ? '✓ Save' : '+ Add';
    $('add').disabled = !valid;
    $('speak').disabled = !valid;
    $('reset').textContent = editIndex >= 0 ? 'Cancel' : 'Reset';
    $('copy').disabled = !committedPhrase().trim() && !hasCompleteDraft();
    $('translate').disabled = !committedPhrase().trim() && !hasCompleteDraft();
    $('speakWord').disabled = !committedPhrase().trim() && !hasCompleteDraft();
    $('onlineTranslate').disabled = $('translate').disabled;
    $('space').disabled = !hasCompleteDraft() && (!committedRows.length || committedRows.at(-1)[0] === ' ');
}

// Reuse unchanged phrase nodes; a vowel/final tap usually changes just one node.
let renderedPhraseSignature = null;
function renderPhraseRows(rows) {
    const w = $('word');
    const signature = JSON.stringify([rows, editIndex, committedRows.length]);
    if (signature === renderedPhraseSignature) return;
    renderedPhraseSignature = signature;
    if (!rows.length) {
        w.textContent = 'Your characters appear here';
        w.classList.add('wordPlaceholder');
        return;
    }
    if (w.classList.contains('wordPlaceholder')) w.replaceChildren();
    w.classList.remove('wordPlaceholder');
    rows.forEach(([ch], n) => {
        const kind = ch === ' ' ? 'wordSpace' : !decomposeSyllable(ch) ? 'wordLiteral' : 'wordChar';
        const className = kind + (kind === 'wordChar' && n === editIndex ? ' editing' : '')
            + (kind === 'wordChar' && n >= committedRows.length ? ' draft' : '');
        let node = w.children[n];
        if (!node || !node.classList.contains(kind)) {
            const next = document.createElement(kind === 'wordChar' ? 'button' : 'span');
            if (kind === 'wordChar') {
                next.type = 'button';
                next.lang = 'ko';
                next.onclick = () => {
                    if (n >= committedRows.length) {
                        setFeedback('Current syllable — change its letters below or tap + Add.');
                        return;
                    }
                    editSyllable(n);
                };
            }
            if (node) node.replaceWith(next); else w.append(next);
            node = next;
        }
        if (node.className !== className) node.className = className;
        if (node.textContent !== ch) node.textContent = ch;
        if (kind === 'wordChar') node.setAttribute('aria-label', 'Edit ' + ch + ' at position ' + (n + 1));
    });
    while (w.children.length > rows.length) w.lastElementChild.remove();
    if (editIndex < 0) w.scrollTop = w.scrollHeight;
}

function refreshEditor() {
    const rows = visibleRows();
    renderPhraseRows(rows);
    $('wordRoman').textContent = rows.reduce((s, x, n) => s + (x[0] === ' ' ? ' / ' : (n && rows[n - 1][0] !== ' ' ? ' · ' : '') + x[1]), '');
    const text = visiblePhrase().trim(), spoken = applyPhrasePronunciation(text);
    $('spoken').textContent = text ? 'Spoken (approx.): ' + spoken + ' · ' + romanizeText(spoken) : '';
    const count = rows.filter(x => decomposeSyllable(x[0])).length;
    $('count').textContent = count + ' syllable' + (count === 1 ? '' : 's');
    const hasDraft = initialChosen || vowelIndex >= 0 || finalIndex !== 0;
    $('back').disabled = $('clear').disabled = !rows.length && !hasDraft;
    $('fav').disabled = !text;
    $('fav').textContent = favorites.some(x => x.q === text) ? '★' : '☆';
    translationChanged();
    renderDraft();
    renderSuggestions();
    saveSession();
}

let renderedSuggestionSignature = null;
function renderSuggestions() {
    const signature = JSON.stringify([committedPhrase(), initialIndex, vowelIndex, finalIndex, initialChosen, editIndex]);
    if (signature === renderedSuggestionSignature) return;
    renderedSuggestionSignature = signature;
    const el = $('suggestions');
    el.replaceChildren();
    const hint = t => {
        const h = document.createElement('span');
        h.className = 'suggestionHint';
        h.textContent = t;
        el.append(h);
    };
    if (editIndex >= 0) {
        hint('Save or cancel to resume suggestions');
        return;
    }
    const text = committedPhrase(), prefix = text.split(/\s+/).at(-1), base = text.slice(0, text.length - prefix.length);
    const active = initialChosen || vowelIndex >= 0;
    const matches = predictionMatches(prefix, initialIndex, vowelIndex, finalIndex, active);
    if (!matches.length) {
        hint(active || prefix ? 'No more offline suggestions' : 'Select an initial to see suggestions');
        return;
    }
    for (const { k, meaning } of matches) {
        const b = document.createElement('button'), sm = document.createElement('small');
        b.textContent = k;
        sm.textContent = meaning;
        b.title = k + ' — ' + meaning;
        b.setAttribute('aria-label', k + ', ' + meaning);
        b.append(sm);
        b.onclick = () => {
            loadPhrase(base + k);
            setFeedback('Completed ' + k);
        };
        el.append(b);
    }
}

function setFeedback(t) {
    $('feedback').textContent = t + (storageFailures.size ? ' • Storage unavailable' : '');
}

function applyLayout() {
    $('resultPanel').dataset.layout = $('layout').value;
}

// ============================================================================
// Session storage, history and favourites
// Storage key and serialized field names are intentionally unchanged for v6.x compatibility.
// ============================================================================
const sessionKey = 'hangul-builder-v6-session';
let history = [], favorites = [];
let sessionSaveTimer = null, lastSavedSession = null;
const storageFailures = new Set();

function reportStorageFailure(kind, failed) {
    if (failed) storageFailures.add(kind); else storageFailures.delete(kind);
    const warning = $('storageWarning');
    warning.hidden = !storageFailures.size;
    if (storageFailures.size && !$('feedback').textContent.includes('Storage unavailable'))
        $('feedback').textContent += ' • Storage unavailable';
    if (!storageFailures.size)
        $('feedback').textContent = $('feedback').textContent.replace(' • Storage unavailable', '');
    warning.textContent = storageFailures.size ? 'Device storage unavailable (' + [...storageFailures].join(', ') + '). Changes may be lost when you close or reload this page.' : '';
}

function saveSession() {
    clearTimeout(sessionSaveTimer);
    sessionSaveTimer = setTimeout(flushSession, 250);
}

function flushSession() {
    clearTimeout(sessionSaveTimer);
    sessionSaveTimer = null;
    try {
        const snapshot = JSON.stringify({
            word: committedPhrase(),
            i: initialIndex,
            v: vowelIndex,
            f: finalIndex,
            pending: draftPending,
            editIndex,
            initialChosen,
            layout: $('layout').value,
            compound: $('compound').checked,
            sort: $('sort').value,
            autoAdd: $('autoAdd').checked,
            autoTranslate: $('autoTranslate').checked,
            slow: $('slow').checked,
            history,
            favorites
        });
        if (snapshot !== lastSavedSession) {
            localStorage.setItem(sessionKey, snapshot);
            lastSavedSession = snapshot;
        }
        reportStorageFailure('session', false);
    }
    catch (e) {
        reportStorageFailure('session', true);
    }
}

function restoreSession() {
    try {
        let s = JSON.parse(localStorage.getItem(sessionKey) || 'null');
        if (!s)
            return;
        if (typeof s.word === 'string')
            committedRows = [...s.word.normalize('NFC')].map(rowFor);
        if (Number.isInteger(s.i) && s.i >= 0 && s.i < INITIAL_LETTERS.length)
            initialIndex = s.i;
        if (Number.isInteger(s.v) && s.v >= -1 && s.v < VOWEL_LETTERS.length)
            vowelIndex = s.v;
        if (Number.isInteger(s.f) && s.f >= 0 && s.f < FINAL_LETTERS.length)
            finalIndex = s.f;
        draftPending = !!s.pending && vowelIndex >= 0;
        initialChosen = typeof s.initialChosen === 'boolean' ? s.initialChosen : (initialIndex !== 11 || vowelIndex >= 0);
        if (['compact', 'detailed'].includes(s.layout))
            $('layout').value = s.layout;
        if (typeof s.compound === 'boolean')
            $('compound').checked = s.compound;
        editIndex = Number.isInteger(s.editIndex) && s.editIndex >= 0 && s.editIndex < committedRows.length && decomposeSyllable(committedRows[s.editIndex][0]) ? s.editIndex : -1;
        if (['frequency', 'shape', 'alphabetical'].includes(s.sort))
            $('sort').value = s.sort;
        for (const k of ['autoAdd', 'autoTranslate', 'slow'])
            if (typeof s[k] === 'boolean')
                $(k).checked = s[k];
        const valid = x => x && typeof x.q === 'string' && typeof x.t === 'string';
        history = Array.isArray(s.history) ? s.history.filter(valid).slice(0, 200) : [];
        favorites = Array.isArray(s.favorites) ? s.favorites.filter(valid) : [];
    }
    catch (e) {
        reportStorageFailure('session', true);
    }
}

function recordTranslation(q, t, source) {
    if (!q)
        return;
    const row = { q, t, source };
    history = [row, ...history.filter(x => x.q !== q)].slice(0, 200);
    const fav = favorites.find(x => x.q === q);
    if (fav)
        Object.assign(fav, row);
    renderSaved();
    flushSession();
}

function renderSaved() {
    for (const [id, items] of [['history', history], ['favourites', favorites]]) {
        const el = $(id);
        el.replaceChildren();
        if (!items.length) {
            const p = document.createElement('div');
            p.className = 'savedEmpty';
            p.textContent = id === 'history' ? 'Translations appear here.' : 'Tap ☆ beside a phrase to save it.';
            el.append(p);
        }
        for (const item of items) {
            const row = document.createElement('div'), load = document.createElement('button'), sm = document.createElement('small'), star = document.createElement('button');
            row.className = 'savedRow';
            load.className = 'load';
            load.textContent = item.q;
            sm.textContent = item.t || 'Not translated yet';
            load.append(sm);
            load.onclick = () => loadPhrase(item.q);
            star.textContent = favorites.some(x => x.q === item.q) ? '★' : '☆';
            star.setAttribute('aria-label', 'Toggle favourite ' + item.q);
            star.onclick = () => toggleFavorite(item.q, item.t);
            row.append(load, star);
            el.append(row);
        }
    }
}

function toggleFavorite(q, t) {
    if (!q)
        return;
    if (favorites.some(x => x.q === q))
        favorites = favorites.filter(x => x.q !== q);
    else
        favorites.unshift({ q, t: t || offlineLookup(q) || '' });
    $('fav').textContent = favorites.some(x => x.q === visiblePhrase().trim()) ? '★' : '☆';
    renderSaved();
    flushSession();
}

// ============================================================================
// Speech playback
// Uses the browser Korean TTS voice; availability varies by device.

// ============================================================================

function speak(text) {
    if (!('speechSynthesis' in window) || !('SpeechSynthesisUtterance' in window)) {
        $('status').textContent = 'This browser does not support speech synthesis.';
        setFeedback($('status').textContent);
        return;
    }
    let voices = speechSynthesis.getVoices();
    let ko = voices.find(x => x.lang.toLowerCase().replace('_', '-').startsWith('ko'));
    if (voices.length && !ko) {
        $('status').textContent = 'No Korean voice found. Install or enable Korean text-to-speech on your device, then reopen this page.';
        setFeedback($('status').textContent);
        return;
    }
    speechSynthesis.cancel();
    let u = new SpeechSynthesisUtterance(text);
    u.lang = 'ko-KR';
    if (ko)
        u.voice = ko;
    u.rate = $('slow').checked ? 0.65 : 0.95;
    u.onstart = () => {
        $('status').textContent = 'Playing Korean audio…';
    };
    u.onend = () => {
        $('status').textContent = '';
    };
    u.onerror = e => {
        $('status').textContent = 'Audio unavailable (' + e.error + '). Check Korean text-to-speech settings.';
        setFeedback($('status').textContent);
    };
    $('status').textContent = 'Requesting Korean audio…';
    speechSynthesis.speak(u);
}

// ============================================================================
// Paste and English dictionary dialogs
// Normalize incoming text without stripping punctuation or non-Hangul characters.

// ============================================================================

function normalizePasted(t) {
    return t.normalize('NFC').replace(/\s+/g, ' ').trim();
}

function openDialog(id, focus) {
    const d = $(id);
    d.showModal();
    $(focus).focus();
}

function pastePhrase(append) {
    const text = normalizePasted($('pasteText').value);
    if (!text) {
        $('pasteStatus').textContent = 'Paste or enter text first.';
        return;
    }
    if (!/[\u1100-\u11ff\u3130-\u318f\uac00-\ud7a3]/u.test(text)) {
        $('pasteStatus').textContent = 'No Korean letters found.';
        return;
    }
    if (append)
        commitPending(false, false);
    const base = append ? committedPhrase().trimEnd() : '';
    loadPhrase(base ? base + ' ' + text : text);
    $('pasteText').value = '';
    $('pasteDialog').close();
    setFeedback(append ? 'Appended Korean text.' : 'Loaded Korean text. Tap a syllable to edit.');
}

let dictionaryLimit = 80;
function renderEnglish() {
    const q = $('englishQuery').value.trim(), el = $('englishResults');
    el.replaceChildren();
    const results = searchEnglish(q);
    $('searchCount').textContent = q ? results.length + ' match' + (results.length === 1 ? '' : 'es') + (results.length > dictionaryLimit ? ' · showing ' + dictionaryLimit : '') : 'Search ' + dictionarySize().toLocaleString() + ' offline forms.';
    $('dictionaryStats').textContent = dictionaryStats();
    $('moreDictionary').hidden = results.length <= dictionaryLimit;
    for (const { k, meaning, detail } of results.slice(0, dictionaryLimit)) {
        const b = document.createElement('button'), strong = document.createElement('strong'), rom = document.createElement('span'), sm = document.createElement('small');
        strong.lang = 'ko';
        strong.textContent = k;
        rom.className = 'notice';
        rom.textContent = romanizeText(k);
        sm.textContent = meaning + (detail ? " · " + detail : "");
        b.append(strong, rom, sm);
        b.onclick = () => {
            loadPhrase(k);
            $('searchDialog').close();
            setFeedback('Loaded ' + k + ' from the offline dictionary.');
        };
        el.append(b);
    }
}

// ============================================================================
// Bootstrap and DOM event wiring

// ============================================================================
function buildExamples() {
    for (const ch of ['민', '박', '얀', '제', '주', '한', '글', '닭', '밥', '꽃']) {
        let b = document.createElement('button');
        b.textContent = ch;
        b.lang = 'ko';
        b.onclick = () => {
            if (hasCompleteDraft() && editIndex < 0 && $('autoAdd').checked)
                commitPending();
            [initialIndex, vowelIndex, finalIndex] = decomposeSyllable(ch);
            draftPending = true;
            initialChosen = true;
            refreshEditor();
        };
        $('examples').append(b);
    }
}

function bindControls() {
    $('speak').onclick = () => {
        if (vowelIndex >= 0)
            speak(composeDraft());
    };
    $('reset').onclick = () => {
        resetDraft();
        renderDraft();
        refreshEditor();
        setFeedback('Syllable reset; phrase unchanged.');
    };
    $('add').onclick = () => commitPending(true);
    $('space').onclick = () => {
        commitPending();
        if (committedRows.length && committedRows.at(-1)[0] !== ' ') {
            committedRows.push([' ', '']);
            refreshEditor();
            setFeedback('Space added.');
        }
    };
    $('speakWord').onclick = () => {
        commitPending();
        if (committedPhrase().trim())
            speak(committedPhrase().trim());
    };
    $('back').onclick = () => {
        if (editIndex >= 0) {
            const [removed] = committedRows.splice(editIndex, 1);
            resetDraft();
            refreshEditor();
            setFeedback('Removed selected ' + removed[0] + '.');
            return;
        }
        if (initialChosen || vowelIndex >= 0 || finalIndex !== 0) {
            resetDraft();
            refreshEditor();
            setFeedback('Removed current syllable.');
            return;
        }
        resetDraft();
        const removed = committedRows.pop();
        refreshEditor();
        setFeedback(removed ? 'Removed ' + (removed[0] === ' ' ? 'space' : removed[0]) + '.' : '');
    };
    $('clear').onclick = () => {
        committedRows = [];
        resetDraft();
        refreshEditor();
        setFeedback('Phrase cleared.');
    };
    $('copy').onclick = async () => {
        commitPending();
        try {
            if (navigator.clipboard && navigator.clipboard.writeText) {
                await navigator.clipboard.writeText(committedPhrase());
            }
            else {
                const t = document.createElement('textarea');
                t.value = committedPhrase();
                document.body.append(t);
                t.select();
                const ok = document.execCommand('copy');
                t.remove();
                if (!ok)
                    throw Error('copy unavailable');
            }
            setFeedback('Copied your phrase.');
        }
        catch (e) {
            setFeedback('Copy unavailable. Select Korean text and copy manually.');
        }
    };
    $('sort').onchange = () => {
        buildKeys();
        renderDraft();
        saveSession();
    };
    $('layout').onchange = () => {
        applyLayout();
        saveSession();
    };
    $('compound').onchange = () => {
        saveSession();
        setFeedback($('compound').checked ? 'Combine letters enabled.' : 'Direct letter replacement enabled.');
    };
    $('autoAdd').onchange = refreshEditor;
    $('slow').onchange = saveSession;
    $('fav').onclick = () => toggleFavorite(visiblePhrase().trim(), $('translationText').textContent);
    $('clearHistory').onclick = () => {
        history = [];
        renderSaved();
        flushSession();
    };
    $('translate').onclick = () => {
        commitPending();
        translatePhrase({ record: true });
    };
    $('onlineTranslate').onclick = () => {
        commitPending();
        translatePhrase({ forceOnline: true, record: true });
    };
    $('autoTranslate').onchange = () => {
        saveSession();
        cancelTranslation();
        invalidateTranslationQuery();
        translationChanged();
    };
    $('pasteOpen').onclick = () => {
        $('pasteStatus').textContent = '';
        openDialog('pasteDialog', 'pasteText');
    };
    $('searchOpen').onclick = () => {
        renderEnglish();
        openDialog('searchDialog', 'englishQuery');
    };
    for (const b of document.querySelectorAll('[data-close]'))
        b.onclick = () => $(b.dataset.close).close();
    $('pasteReplace').onclick = () => pastePhrase(false);
    $('pasteAppend').onclick = () => pastePhrase(true);
    $('englishQuery').oninput = () => { dictionaryLimit = 80; renderEnglish(); };
    $('moreDictionary').onclick = () => { dictionaryLimit += 80; renderEnglish(); };
    $('dictionaryFile').onchange = importDictionaryFile;
    $('removeImported').onclick = clearImportedDictionary;
}

function initialize() {
    restoreTranslationCache();
    restoreImportedDictionary();
    bindControls();
    window.addEventListener('pagehide', flushSession);
    document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'hidden') flushSession();
    });
    buildExamples();
    restoreSession();
    applyLayout();
    buildKeys();
    if ('speechSynthesis' in window)
        speechSynthesis.getVoices();
    renderDraft();
    refreshEditor();
    renderSaved();
}

function onTranslation(query, decoded, source, record) {
    if (record) recordTranslation(query, decoded, source);
    // Keep existing favourites up to date without adding typing previews to history.
    else if (editIndex < 0 && !draftPending) {
        const fav = favorites.find(x => x.q === query);
        if (fav && !fav.t) {
            Object.assign(fav, { t: decoded, source });
            renderSaved();
            saveSession();
        }
    }
}

const { cancelTranslation, translationChanged, translatePhrase, restoreTranslationCache, invalidateTranslationQuery } =
    createTranslation({ $, visiblePhrase, reportStorageFailure, onTranslation });

initialize();
window.addEventListener('online', refreshTranslationConnection);
window.addEventListener('offline', refreshTranslationConnection);
setupPwa({ flushSession });

function refreshTranslationConnection() {
    invalidateTranslationQuery();
    translationChanged();
}

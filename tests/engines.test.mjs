import test from 'node:test';
import assert from 'node:assert/strict';
import { composeFromLetters, decomposeSyllable, INITIAL_LETTERS, VOWEL_LETTERS, FINAL_LETTERS } from '../js/hangul.mjs';
import { applyPhrasePronunciation } from '../js/pronunciation.mjs';
import { dictionaryStats, offlineMatch, parseImport, predictionMatches, rebuildDictionary, searchEnglish, setImportedRows } from '../js/dictionary.mjs';

test('all modern Hangul syllables round-trip, while non-syllables do not decompose', () => {
  for (let code = 0xac00; code <= 0xd7a3; code++) {
    const syllable = String.fromCharCode(code);
    const [i, v, f] = decomposeSyllable(syllable);
    assert.equal(composeFromLetters([INITIAL_LETTERS[i], VOWEL_LETTERS[v], FINAL_LETTERS[f]]), syllable);
  }
  assert.equal(decomposeSyllable('A'), null);
});

test('pronunciation handles nasal assimilation', () => {
  assert.equal(applyPhrasePronunciation('국물'), '궁물');
});

test('dictionary retains ranking data, spaced matching and generated forms', () => {
  assert.match(dictionaryStats().replaceAll(/[^a-z0-9]/gi, ''), /12720uniquelookupspellings/);
  assert.deepEqual(offlineMatch('무료주차'), offlineMatch('무료 주차'));
  assert.ok(offlineMatch('무료주차'));
  assert.match(offlineMatch('먹었어요').status, /먹다/);
  assert.ok(searchEnglish('學校').some(entry => entry.k === '학교'));
  assert.ok(searchEnglish('school').some(entry => entry.k === '학교'));
  assert.ok(searchEnglish('제주').some(entry => entry.k === '제주'));
  assert.ok(predictionMatches('제', 12, -1, 0, true).some(entry => entry.k === '제주'));
});

test('CSV imports retain optional metadata and can be removed cleanly', () => {
  const rows = parseImport('korean,english,hanja,pos,rank\r\n밤하늘시험,"sample, sky",夜空,N,25\r\n');
  assert.deepEqual(rows, [['밤하늘시험', 'sample, sky', '夜空', 'N', '25']]);
  try {
    setImportedRows(rows);
    rebuildDictionary();
    assert.equal(offlineMatch('밤하늘시험').meaning, 'sample, sky');
    assert.ok(searchEnglish('夜空').some(entry => entry.k === '밤하늘시험'));
  } finally {
    setImportedRows([]);
    rebuildDictionary();
  }
  assert.equal(offlineMatch('밤하늘시험')?.meaning === 'sample, sky', false);
});

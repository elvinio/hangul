// ============================================================================
// Hangul tables and Unicode composition
// The letter arrays must remain in Unicode order. Keyboard display order is independent.
// ============================================================================
const INITIAL_LETTERS = [...'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ'];
const INITIAL_ROMANIZATION = ['g', 'kk', 'n', 'd', 'tt', 'r', 'm', 'b', 'pp', 's', 'ss', '', 'j', 'jj', 'ch', 'k', 't', 'p', 'h'];
const VOWEL_LETTERS = [...'ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ'];
const VOWEL_ROMANIZATION = ['a', 'ae', 'ya', 'yae', 'eo', 'e', 'yeo', 'ye', 'o', 'wa', 'wae', 'oe', 'yo', 'u', 'wo', 'we', 'wi', 'yu', 'eu', 'ui', 'i'];
const FINAL_LETTERS = ['', ...'ㄱㄲㄳㄴㄵㄶㄷㄹㄺㄻㄼㄽㄾㄿㅀㅁㅂㅄㅅㅆㅇㅈㅊㅋㅌㅍㅎ'];
const FINAL_ROMANIZATION = ['', 'k', 'k', 'k', 'n', 'n', 'n', 't', 'l', 'k', 'm', 'l', 'l', 'l', 'p', 'l', 'm', 'p', 'p', 't', 't', 'ng', 't', 't', 'k', 't', 'p', 't'];
const frequencyOrder = { initial: ["ㅇ", "ㄱ", "ㅈ", "ㅅ", "ㅎ", "ㅂ", "ㄷ", "ㅁ", "ㄹ", "ㅊ", "ㄴ", "ㅍ", "ㅌ", "ㄲ", "ㅋ", "ㄸ", "ㅉ", "ㅆ", "ㅃ"], vowel: ["ㅏ", "ㅣ", "ㅓ", "ㅗ", "ㅜ", "ㅐ", "ㅕ", "ㅡ", "ㅘ", "ㅔ", "ㅚ", "ㅛ", "ㅟ", "ㅑ", "ㅢ", "ㅝ", "ㅠ", "ㅖ", "ㅙ", "ㅒ", "ㅞ"], final: ["", "ㄴ", "ㅇ", "ㄱ", "ㄹ", "ㅁ", "ㅂ", "ㅅ", "ㄷ", "ㅎ", "ㅈ", "ㅌ", "ㅍ", "ㅊ", "ㅄ", "ㄺ", "ㄲ", "ㄶ", "ㄼ", "ㄻ", "ㅀ", "ㅆ", "ㄵ", "ㅋ", "ㄳ", "ㄽ", "ㄾ", "ㄿ"] };
const shapeOrder = { initial: [...'ㄱㅋㄲㄴㄷㅌㄸㄹㅁㅂㅍㅃㅅㅆㅈㅊㅉㅇㅎ'], vowel: [...'ㅏㅑㅐㅒㅓㅕㅔㅖㅗㅛㅘㅙㅚㅜㅠㅝㅞㅟㅡㅢㅣ'], final: ['', ...'ㄱㅋㄲㄳㄴㄵㄶㄷㅌㄹㄺㄻㄼㄽㄾㄿㅀㅁㅂㅍㅄㅅㅆㅈㅊㅇㅎ'] };

function decomposeSyllable(ch) {
    const n = ch.charCodeAt(0) - 44032;
    return n >= 0 && n < 11172 ? [Math.floor(n / 588), Math.floor(n % 588 / 28), n % 28] : null;
}

function composeFromLetters(c) {
    return c[0] === null ? c[1] : String.fromCharCode(44032 + (INITIAL_LETTERS.indexOf(c[0]) * 21 + VOWEL_LETTERS.indexOf(c[1])) * 28 + FINAL_LETTERS.indexOf(c[2]));
}
const compoundInitial = {
    'ㄱㄱ': 'ㄲ',
    'ㄷㄷ': 'ㄸ',
    'ㅂㅂ': 'ㅃ',
    'ㅅㅅ': 'ㅆ',
    'ㅈㅈ': 'ㅉ'
};
const compoundVowel = {
    'ㅏㅣ': 'ㅐ',
    'ㅑㅣ': 'ㅒ',
    'ㅓㅣ': 'ㅔ',
    'ㅕㅣ': 'ㅖ',
    'ㅗㅏ': 'ㅘ',
    'ㅗㅐ': 'ㅙ',
    'ㅗㅣ': 'ㅚ',
    'ㅘㅣ': 'ㅙ',
    'ㅜㅓ': 'ㅝ',
    'ㅜㅔ': 'ㅞ',
    'ㅜㅣ': 'ㅟ',
    'ㅝㅣ': 'ㅞ',
    'ㅡㅣ': 'ㅢ'
};

export { INITIAL_LETTERS, INITIAL_ROMANIZATION, VOWEL_LETTERS, VOWEL_ROMANIZATION, FINAL_LETTERS, FINAL_ROMANIZATION, frequencyOrder, shapeOrder, decomposeSyllable, composeFromLetters, compoundInitial, compoundVowel };

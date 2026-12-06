import { INITIAL_LETTERS, INITIAL_ROMANIZATION, VOWEL_LETTERS, VOWEL_ROMANIZATION, FINAL_LETTERS, FINAL_ROMANIZATION, decomposeSyllable, composeFromLetters } from './hangul.mjs';

// ============================================================================
// Pronunciation engine
// Approximate phonology, not a complete Korean pronunciation model.
// ============================================================================
const exceptions = {
    '국물': '궁물',
    '한국말': '한궁말',
    '한국어': '한구거',
    '같이': '가치',
    '굳이': '구지',
    '읽어요': '일거요',
    '읽다': '익따',
    '읽고': '일꼬',
    '좋아요': '조아요',
    '좋다': '조타',
    '놓다': '노타',
    '많다': '만타',
    '많이': '마니',
    '않아': '아나',
    '학교': '학꾜',
    '숙제': '숙쩨',
    '식당': '식땅',
    '식료품': '싱뇨품',
    '신라': '실라',
    '설날': '설랄',
    '감사합니다': '감사함니다',
    '안녕하세요': '안녕하세요',
    '꽃잎': '꼰닙',
    '깻잎': '깬닙',
    '나뭇잎': '나문닙',
    '밥물': '밤물',
    '국수': '국쑤',
    '꽃집': '꼳찝',
    '입구': '입꾸',
    '출구': '출구',
    '해수욕장': '해수욕짱',
    '편의점': '펴늬점',
    '육류': '융뉴',
    '독립': '동닙',
    '백리': '뱅니',
    '밟다': '밥따',
    '밟히다': '발피다',
    '밟히고': '발피고',
    '값이': '갑씨',
    '넓다': '널따',
    '외국': '외국',
    '의사': '의사',
    '의견': '의견',
    '흑돼지': '흑뙈지',
    '옷이': '오시',
    '밭이': '바치',
    '민박': '민박',
    '제주': '제주'
};
const neutral = {
    'ㄱ': 'ㄱ',
    'ㄲ': 'ㄱ',
    'ㄳ': 'ㄱ',
    'ㄴ': 'ㄴ',
    'ㄵ': 'ㄴ',
    'ㄶ': 'ㄴ',
    'ㄷ': 'ㄷ',
    'ㄹ': 'ㄹ',
    'ㄺ': 'ㄱ',
    'ㄻ': 'ㅁ',
    'ㄼ': 'ㄹ',
    'ㄽ': 'ㄹ',
    'ㄾ': 'ㄹ',
    'ㄿ': 'ㅂ',
    'ㅀ': 'ㄹ',
    'ㅁ': 'ㅁ',
    'ㅂ': 'ㅂ',
    'ㅄ': 'ㅂ',
    'ㅅ': 'ㄷ',
    'ㅆ': 'ㄷ',
    'ㅇ': 'ㅇ',
    'ㅈ': 'ㄷ',
    'ㅊ': 'ㄷ',
    'ㅋ': 'ㄱ',
    'ㅌ': 'ㄷ',
    'ㅍ': 'ㅂ',
    'ㅎ': 'ㄷ',
    '': ''
};
const doubleFinal = {
    'ㄳ': ['ㄱ', 'ㅅ'],
    'ㄵ': ['ㄴ', 'ㅈ'],
    'ㄶ': ['ㄴ', 'ㅎ'],
    'ㄺ': ['ㄹ', 'ㄱ'],
    'ㄻ': ['ㄹ', 'ㅁ'],
    'ㄼ': ['ㄹ', 'ㅂ'],
    'ㄽ': ['ㄹ', 'ㅅ'],
    'ㄾ': ['ㄹ', 'ㅌ'],
    'ㄿ': ['ㄹ', 'ㅍ'],
    'ㅀ': ['ㄹ', 'ㅎ'],
    'ㅄ': ['ㅂ', 'ㅅ']
};
const compoundFinal = { ...Object.fromEntries(Object.entries(doubleFinal).map(([k, p]) => [p.join(''), k])), 'ㄱㄱ': 'ㄲ', 'ㅅㅅ': 'ㅆ' };

function applyWordPronunciation(text) {
    if (Object.hasOwn(exceptions, text))
        return exceptions[text];
    const characters = [...text];
    const arr = characters.map(ch => {
        const n = decomposeSyllable(ch);
        return n ? [INITIAL_LETTERS[n[0]], VOWEL_LETTERS[n[1]], FINAL_LETTERS[n[2]]] : [null, ch, ''];
    });
    const aspirate = {
        'ㄱ': 'ㅋ',
        'ㄷ': 'ㅌ',
        'ㅂ': 'ㅍ',
        'ㅈ': 'ㅊ'
    }, tense = {
        'ㄱ': 'ㄲ',
        'ㄷ': 'ㄸ',
        'ㅂ': 'ㅃ',
        'ㅅ': 'ㅆ',
        'ㅈ': 'ㅉ'
    }, nasal = { 'ㄱ': 'ㅇ', 'ㄷ': 'ㄴ', 'ㅂ': 'ㅁ' };
    for (let j = 0; j < arr.length - 1; j++) {
        const a = arr[j], b = arr[j + 1];
        if (a[0] === null || b[0] === null || !a[2])
            continue;
        let c = a[2], d = b[0], pair = doubleFinal[c];
        if (d === 'ㅇ' && c !== 'ㅇ') {
            if (c === 'ㅎ' || c === 'ㄶ' || c === 'ㅀ') {
                a[2] = pair ? pair[0] : '';
                if (a[2]) {
                    b[0] = a[2];
                    a[2] = '';
                }
                continue;
            }
            let move = pair ? pair[1] : c;
            a[2] = pair ? pair[0] : '';
            if (b[1] === 'ㅣ' && ['ㄷ', 'ㅌ'].includes(move))
                move = move === 'ㄷ' ? 'ㅈ' : 'ㅊ';
            if (pair && move === 'ㅅ')
                move = 'ㅆ';
            b[0] = move;
            continue;
        }
        if ((c === 'ㅎ' || c === 'ㄶ' || c === 'ㅀ') && aspirate[d]) {
            a[2] = pair ? pair[0] : '';
            b[0] = aspirate[d];
            continue;
        }
        if (d === 'ㅎ' && aspirate[neutral[c]]) {
            a[2] = '';
            b[0] = neutral[c] === 'ㄷ' && b[1] === 'ㅣ' ? 'ㅊ' : aspirate[neutral[c]];
            continue;
        }
        a[2] = c === 'ㄼ' && characters[j] === '밟' ? 'ㅂ' : neutral[c];
        if (a[2] === 'ㄴ' && d === 'ㄹ') {
            a[2] = 'ㄹ';
            continue;
        }
        if (a[2] === 'ㄹ' && d === 'ㄴ') {
            b[0] = 'ㄹ';
            continue;
        }
        if (d === 'ㄹ' && ['ㅁ', 'ㅇ', 'ㄱ', 'ㄷ', 'ㅂ'].includes(a[2])) {
            b[0] = 'ㄴ';
            d = 'ㄴ';
        }
        if (['ㄴ', 'ㅁ'].includes(d) && nasal[a[2]])
            a[2] = nasal[a[2]];
        else if (['ㄱ', 'ㄷ', 'ㅂ'].includes(a[2]) && tense[d])
            b[0] = tense[d];
    }
    for (const [index, a] of arr.entries())
        if (a[0] !== null)
            a[2] = a[2] === 'ㄼ' && characters[index] === '밟' ? 'ㅂ' : neutral[a[2]];
    return arr.map(composeFromLetters).join('');
}

function applyPhrasePronunciation(t) {
    return t.split(/(\s+)/).map(applyWordPronunciation).join('');
}

function romanizeText(t) {
    return [...t].map((ch, j, chars) => {
        let n = decomposeSyllable(ch);
        if (!n)
            return ch;
        let r = INITIAL_ROMANIZATION[n[0]];
        let prev = decomposeSyllable(chars[j - 1] || '');
        if (n[0] === 5 && prev && FINAL_LETTERS[prev[2]] === 'ㄹ')
            r = 'l';
        return r + VOWEL_ROMANIZATION[n[1]] + FINAL_ROMANIZATION[n[2]];
    }).join('');
}

export { compoundFinal, applyPhrasePronunciation, romanizeText };

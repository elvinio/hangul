import { decomposeSyllable } from './hangul.mjs';
import { offlineDictionary } from '../data/tourist.mjs';
import { baseVocabulary } from '../data/vocabulary.mjs';
import { predicateVocabulary } from '../data/predicates.mjs';

const POS_NAMES = {N:'noun', V:'verb', A:'adjective', Adv:'adverb', Pron:'pronoun', Det:'determiner', Conj:'conjunction', Interj:'interjection', Phrase:'phrase', Particle:'particle'};
const localEntries = new Map();
let dictionaryEntries = [], prefixBuckets = new Map(), initialBuckets = new Map(), englishIndex = new Map(), spaceIndex = new Map();
let importedRows = [];
const norm = s => s.normalize('NFC').trim().replace(/\s+/g, ' ');
const noSpace = s => norm(s).replace(/\s+/g, '');
const unique = a => [...new Set(a.filter(Boolean))];
function addLocal(k, meaning, {pos='',hanja='',root='',form='',rank=50000, imported=false}={}) {
    k=norm(k); meaning=meaning.trim();
    if (!k || !meaning || !/[가-힣]/.test(k)) return;
    let entry=localEntries.get(k);
    if (!entry) {
        entry={k, senses:[], rank, order:localEntries.size, base:!form, imported};
        localEntries.set(k,entry);
    }
    entry.rank=Math.min(entry.rank,rank);
    entry.base ||= !form;
    entry.imported ||= imported;
    const found=entry.senses.find(s=>s.meaning.toLowerCase()===meaning.toLowerCase() && s.root===root && s.form===form);
    if(found){ if(!found.pos)found.pos=pos; if(!found.hanja)found.hanja=hanja; }
    else entry.senses.push({meaning,pos,hanja,root,form});
}
function withFinal(s, final) { const n=s.charCodeAt(s.length-1)-44032; return s.slice(0,-1)+String.fromCharCode(44032+n-n%28+final); }
function inflections(root, casual, pos) {
    const stem=root.slice(0,-1), last=decomposeSyllable(stem.at(-1)||''), p=decomposeSyllable(casual.at(-1)||'');
    if(!last || !p || p[2]) return [];
    const formalStem=last[2]===8?withFinal(stem,0):stem;
    const vowelEnding=last[2]===0 || last[2]===8;
    const formal=vowelEnding?withFinal(formalStem,17)+'니다':stem+'습니다';
    const formalQuestion=vowelEnding?withFinal(formalStem,17)+'니까':stem+'습니까';
    const past=withFinal(casual,20);
    return [[casual,'casual present'],[casual+'요','polite present'],[formal,'formal present'],[formalQuestion,'formal question'],[past+'어','casual past'],[past+'어요','polite past'],[past+'습니다','formal past'],[stem+'고','connective: and'],[stem+'지만','connective: but'],[stem+'지','confirmation / connective'],[stem+'죠','polite confirmation'],[stem+'지요','polite confirmation'],[formalStem+'네요','realization / observation'],[stem+'겠다','intention / supposition'],[stem+'겠어요','polite intention / supposition'],[stem+'겠습니다','formal intention / supposition'],[stem+'기','nominalized form']];
}
function rebuildDictionary() {
    localEntries.clear();
    for (const [k,m] of Object.entries(offlineDictionary)) addLocal(k,m,{rank:1000+localEntries.size});
    baseVocabulary.split('\n').forEach((line,i)=>{const [k,m,pos,hanja='']=line.split('|'); addLocal(k,m,{pos,hanja,rank:i+1});});
    const predicates=predicateVocabulary.split('\n').map(line=>line.split('|'));
    predicates.forEach(([k,c,m,pos,hanja=''],i)=>addLocal(k,m,{pos,hanja,rank:i*2+1}));
    predicates.forEach(([k,c,m,pos,hanja=''],i)=>{
        for(const [surface,form] of inflections(k,c,pos)) addLocal(surface,m,{pos,hanja,root:k,form,rank:4000+i*2});
    });
    for (const [k,m,hanja='',pos='',rank=''] of importedRows) addLocal(k,m,{hanja,pos,rank:rank && Number.isFinite(Number(rank))?Number(rank):12000, imported:true});
    dictionaryEntries=[]; prefixBuckets=new Map(); initialBuckets=new Map(); englishIndex=new Map(); spaceIndex=new Map();
    function bucket(map,key,value) { if(!map.has(key))map.set(key,[]);map.get(key).push(value); }
    for(const entry of localEntries.values()) {
        entry.meaning=unique(entry.senses.map(s=>s.meaning)).join(' / ');
        entry.detail=unique(entry.senses.flatMap(s=>[POS_NAMES[s.pos]||s.pos,s.hanja,s.root? s.root+' · '+s.form:''])).join(' · ');
        entry.search=entry.meaning.toLowerCase();
        entry.hanja=unique(entry.senses.map(s=>s.hanja)).join(' ');
        dictionaryEntries.push(entry);
        const compact=noSpace(entry.k);
        if(!spaceIndex.has(compact)||(!entry.form && entry.k===compact)) spaceIndex.set(compact,entry);
        // Prefix buckets are limited to 3 syllables; longer prefixes are filtered in the bucket.
        for(let n=1;n<=Math.min(3,entry.k.length);n++)bucket(prefixBuckets,entry.k.slice(0,n),entry);
        const syllable=decomposeSyllable(entry.k[0]);
        if(syllable)bucket(initialBuckets,syllable[0],entry);
        const grams=new Set();
        for(let n=0;n+3<=entry.search.length;n++) grams.add(entry.search.slice(n,n+3));
        for(const gram of grams)bucket(englishIndex,gram,entry);
    }
}
rebuildDictionary();
function dictionaryStats(){const roots=dictionaryEntries.filter(e=>e.base).length;const forms=dictionaryEntries.length-roots;return `${roots.toLocaleString()} base entries + ${forms.toLocaleString()} additional inflected forms = ${dictionaryEntries.length.toLocaleString()} unique lookup spellings. ${dictionaryEntries.filter(e=>e.hanja).length.toLocaleString()} spellings with Hanja metadata. ${importedRows.length.toLocaleString()} imported rows.`;}
function exactEntry(t){return localEntries.get(norm(t)) || spaceIndex.get(noSpace(t));}
function entryMatch(e){return {meaning:e.meaning,source:'Offline dictionary',status:'Offline · '+(e.detail||'dictionary')};}
const particleSuffixes=['에게서','한테서','으로부터','까지','부터','에게','한테','에서','으로','처럼','마다','밖에','이랑','이나','은','는','이','가','을','를','에','의','와','과','로','도','만','랑'];
function componentMatch(t) {
    const e=exactEntry(t);
    if(e)return {meaning:e.meaning,parts:[e.k]};
    for(const suffix of particleSuffixes)if(t.endsWith(suffix)&&t.length>suffix.length){
        const root=t.slice(0,-suffix.length), base=localEntries.get(root), particle=localEntries.get(suffix);
        if(base&&particle&&base.senses.some(s=>['N','Pron'].includes(s.pos)))return {meaning:base.meaning+' + '+suffix+' (particle)',parts:[root,suffix]};
    }
    // Only segment into known nominal components of at least two syllables.
    // Avoid presenting arbitrary single-syllable splits as translations.
    if(t.length<4||t.length>32||!/^[가-힣]+$/.test(t))return null;
    const dp=Array(t.length+1).fill(null); dp[t.length]=[];
    for(let i=t.length-2;i>=0;i--){
        for(let j=t.length;j>=i+2;j--){
            const part=t.slice(i,j), hit=localEntries.get(part);
            if(!dp[j]||!hit||!hit.base||!hit.senses.some(s=>s.pos==='N'))continue;
            const path=[hit,...dp[j]];
            if(!dp[i]||path.length<dp[i].length)dp[i]=path;
        }
    }
    if(dp[0]?.length>=2)return {meaning:dp[0].map(e=>e.meaning).join(' + '),parts:dp[0].map(e=>e.k)};
    return null;
}
function offlineMatch(t){
    t=norm(t);if(!t)return null;
    const exact=exactEntry(t);if(exact)return entryMatch(exact);
    const words=t.split(' '), matches=words.map(componentMatch);
    if(matches.every(Boolean))return {meaning:matches.map(m=>m.meaning).join(' / '),source:'Offline components (approx.)',status:'Offline components (approx.) · '+matches.flatMap(m=>m.parts).join(' + ')};
    return null;
}
function offlineLookup(t){return offlineMatch(t)?.meaning||null;}
function predictionMatches(committed, initial, vowel, final, active) {
    const candidates=committed?(prefixBuckets.get(committed.slice(0,3))||[]):active?(initialBuckets.get(initial)||[]):[];
    const results=[];
    for(const e of candidates){
        const {k,meaning}=e;if(!k.startsWith(committed))continue;
        if(!active){if(k!==committed)results.push({...e,rankMatch:0});continue;}
        const n=decomposeSyllable(k[committed.length]||'');
        if(!n||n[0]!==initial||(vowel>=0&&n[1]!==vowel)||(final&&n[2]!==final))continue;
        const exact=vowel>=0&&n[2]===final;
        if(exact&&k.length===committed.length+1)continue;
        results.push({...e,rankMatch:exact?0:1});
    }
    return results.sort((a,b)=>a.rankMatch-b.rankMatch||Number(b.base)-Number(a.base)||a.rank-b.rank||a.k.length-b.k.length||a.order-b.order).slice(0,8);
}
function searchEnglish(q){
    q=norm(q).toLowerCase();if(!q)return [];
    const tokens=q.split(/\s+/), korean=/[가-힣]/.test(q), hanja=/[\u3400-\u9fff]/.test(q);
    let candidates=dictionaryEntries;
    if(!korean&&!hanja){
        const grams=tokens.filter(t=>t.length>=3).flatMap(t=>Array.from({length:t.length-2},(_,i)=>t.slice(i,i+3)));
        if(grams.length){const lists=grams.map(g=>englishIndex.get(g)||[]).sort((a,b)=>a.length-b.length); candidates=lists[0];}
    }
    const results=[];
    for(const e of candidates){
        const m=korean?noSpace(e.k):hanja?e.hanja:e.search, query=korean?noSpace(q):q;
        if(!(korean||hanja?m.includes(query):tokens.every(t=>m.includes(t))))continue;
        const terms=m.split(/\s*[/;,()]\s*/).filter(Boolean);
        const rankMatch=m===query||terms.includes(query)?0:m.startsWith(query)?1:m.includes(query)?2:3;
        results.push({...e,rankMatch});
    }
    return results.sort((a,b)=>a.rankMatch-b.rankMatch||Number(b.base)-Number(a.base)||a.rank-b.rank||a.k.length-b.k.length||a.order-b.order);
}
function parseDelimited(text){
    text=text.replace(/^\uFEFF/,''); const first=text.split(/\r?\n/)[0]; const delimiter=first.includes('\t')?'\t':first.includes('|')?'|':',';
    const rows=[];let row=[],field='',quoted=false;
    for(let i=0;i<text.length;i++){
        const c=text[i];
        if(c==='"'){if(quoted&&text[i+1]==='"'){field+='"';i++;}else if(quoted||!field)quoted=!quoted;else field+=c;}
        else if(c===delimiter&&!quoted){row.push(field);field='';}
        else if((c==='\n'||c==='\r')&&!quoted){if(c==='\r'&&text[i+1]==='\n')i++;row.push(field);rows.push(row);row=[];field='';}
        else field+=c;
    }
    if(quoted)throw Error('Unclosed CSV quotation');
    if(field||row.length){row.push(field);rows.push(row);}
    return rows;
}
function parseImport(text){
    const rows=parseDelimited(text).filter(r=>r.some(x=>x.trim()));if(!rows.length)return [];
    const h=rows[0].map(x=>x.trim().toLowerCase());
    const find=(...names)=>h.findIndex(x=>names.includes(x));
    const ki=find('word','korean','headword','surface','hangul','한국어'), mi=find('meaning','english','gloss','definition','translation','english_meaning');
    const header=ki>=0&&mi>=0, hi=find('hanja','origin','한자'), pi=find('pos','part_of_speech','part of speech'), ri=find('freq_rank','rank','frequency_rank');
    return (header?rows.slice(1):rows).map(r=>[r[header?ki:0],r[header?mi:1],r[header?hi:2]||'',header?(r[pi]||''):'',header?(r[ri]||''):'']).filter(r=>typeof r[0]==='string'&&typeof r[1]==='string'&&/[가-힣]/.test(r[0])&&r[0].length<=100&&r[1].trim()&&r[1].length<=1000).slice(0,30000);
}

function setImportedRows(rows) { importedRows = rows; }
function dictionarySize() { return dictionaryEntries.length; }

export { norm, importedRows, setImportedRows, rebuildDictionary, dictionarySize, dictionaryStats, offlineMatch, offlineLookup, predictionMatches, searchEnglish, parseImport };

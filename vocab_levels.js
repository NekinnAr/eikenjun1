// Approximate practice levels; these labels are not an official Eiken word list.
const easyVocabKeys=new Set(newPairs.map(([word])=>word.toLowerCase()));
const levelInfo={advanced:{label:'難しい',description:'発展的な語彙と文脈問題を中心に出題します。'},easy:{label:'やさしめ',description:'基礎的な単語を中心に出題します。'},all:{label:'すべて',description:'発展的な単語と基礎的な単語の両方から出題します。'}};
if(!levelInfo[state.vocabLevel])state.vocabLevel='advanced';
function vocabularyLevel(q){return q.wordKey && easyVocabKeys.has(q.wordKey.toLowerCase())?'easy':'advanced'}
function vocabFitsLevel(q,level){return level==='all'||vocabularyLevel(q)===level}
const newSetBeforeLevels=newSet;
newSet=function(){
 if(page==='mock'){
  const original=data.vocab;data.vocab=original.filter(q=>vocabularyLevel(q)==='advanced');
  try{newSetBeforeLevels()}finally{data.vocab=original}return;
 }
 if(page!=='vocab'){newSetBeforeLevels();return}
 const level=state.vocabLevel||'advanced';const groups=new Map();
 for(const q of data.vocab){if(!vocabFitsLevel(q,level))continue;let key=vocabKey(q);if(!groups.has(key))groups.set(key,[]);groups.get(key).push(q)}
 let seen=new Set(state.seenVocab||[]);let unseen=shuffle([...groups.keys()].filter(k=>!seen.has(k)));let old=shuffle([...groups.keys()].filter(k=>seen.has(k)));let keys=unseen.slice(0,20);
 if(keys.length<20){let groupKeys=new Set(groups.keys());state.seenVocab=(state.seenVocab||[]).filter(k=>!groupKeys.has(k));save();keys.push(...old.slice(0,20-keys.length))}
 currentSet=keys.map(key=>{let options=groups.get(key);return options[Math.floor(Math.random()*options.length)]});
};
function removeVocabLevelPicker(){document.getElementById('vocabLevelPicker')?.remove()}
function addVocabLevelPicker(){
 removeVocabLevelPicker();const panel=document.getElementById('questionArea');const picker=document.createElement('div');picker.id='vocabLevelPicker';picker.style.cssText='background:#fff;border:1px solid #e8ede7;border-radius:12px;padding:16px 20px;margin-top:22px;display:flex;gap:12px;flex-wrap:wrap;align-items:center;';
 const label=document.createElement('label');label.htmlFor='vocabLevelSelect';label.style.fontWeight='700';label.textContent='単語のレベル';picker.appendChild(label);
 const select=document.createElement('select');select.id='vocabLevelSelect';select.style.cssText='border:1px solid #dce6da;border-radius:8px;background:#fff;color:#244a38;padding:9px 12px;font:inherit;';
 for(const [value,item] of Object.entries(levelInfo)){let o=document.createElement('option');o.value=value;o.textContent=item.label;select.appendChild(o)}select.value=state.vocabLevel;
 select.onchange=()=>{const value=select.value;if((idx>0||answered)&&!confirm('レベルを変更すると、このセットの途中経過はリセットされます。変更しますか？')){select.value=state.vocabLevel;return}state.vocabLevel=value;save();idx=0;answered=false;sessionCorrect=0;newSet();render();document.getElementById('vocabLevelDescription').textContent=levelInfo[value].description+' 分類は目安で、厳密な難易度判定ではありません。'};
 picker.appendChild(select);let desc=document.createElement('span');desc.id='vocabLevelDescription';desc.className='notice';desc.textContent=levelInfo[state.vocabLevel].description+' 分類は目安で、厳密な難易度判定ではありません。';picker.appendChild(desc);panel.before(picker);
}
const goBeforeVocabLevels=go;
go=function(destination){removeVocabLevelPicker();goBeforeVocabLevels(destination);if(destination==='vocab')addVocabLevelPicker()};

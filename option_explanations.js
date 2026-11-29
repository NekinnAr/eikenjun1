// Choice-by-choice vocabulary notes. Labels use the shuffled on-screen order.
const vocabularyGlossary=new Map();
for(const [word,meaning] of allWordPairs){if(!vocabularyGlossary.has(word))vocabularyGlossary.set(word,[]);if(!vocabularyGlossary.get(word).includes(meaning))vocabularyGlossary.get(word).push(meaning)}
const extraGlosses=`
substantiate|裏付ける
disperse|散らす
obstruct|妨げる
discard|捨てる
replicate|再現する
coincide|同時に起こる
evacuate|避難させる
scatter|散らす
commence|開始する
assemble|集める
vacant|空いている
remarkable|注目すべき
redundant|不要な
exhaust|使い尽くす
identical|同一の
alleviate|軽減する
manufacture|製造する
draw|引く
install|設置する
invest|投資する
indigenous|固有の
abrupt|突然の
contradict|矛盾する
resemble|似ている
comprehensive|包括的な
vague|曖昧な
precaution|予防措置
coincidence|偶然の一致
privilege|特権
shortage|不足
place|場所
notice|通知
comment|コメントする
consist|成り立つ
depend|頼る
specialize|専門とする
standards|基準
appetites|食欲
narratives|物語
rumors|うわさ
surplus|余剰
sequence|順序
boundary|境界
restrain|抑える
permanent|永続的な
account|説明
obstacle|障害
verdict|評決
fortune|財産
dependence|依存
hesitation|ためらい
exception|例外
disposal|処分
opposed|反対した
inherited|相続した
exceeded|超えた
absorbed|吸収した
differ|異なる
consent|同意する
immediate|即座の
hollow|中空の
precise|正確な
generous|気前のよい
convict|有罪にする
surrender|降伏する
raise|上げる
sink|沈む
eligible|資格のある
fertile|肥沃な
cautious|慎重な
potential|潜在的な
remote|遠く離れた
predict|予測する
grounds|理由
borders|境界
occasions|機会
manners|作法
identified|特定した
overlooked|見落とした
withheld|差し控えた
abolished|廃止した
misleading|誤解を招く
compassionate|思いやりのある
merit|長所
welfare|福祉
heritage|遺産
deliberation|審議
extinction|絶滅
scarcity|不足
migration|移動
dispose|処分する
effectiveness|有効性
objection|反対
outage|供給停止
prospect|見通し
object|反対する
resort|頼る
concessions|譲歩
predictions|予測
inventions|発明
restrictions|制限
consideration|検討
obligation|義務
possession|所有
occupation|職業
extensive|広範囲の
meet|満たす
donations|寄付
distortions|歪曲
prohibitions|禁止
misuse|不正使用
survival|生存
arrival|到着
departure|出発
resistance|抵抗
ignorance|無知
waive|免除する
mitigate|和らげる
provoke|引き起こす
distort|歪める
abundant|豊富な
stimulate|促進する
hinder|妨げる
suspend|一時停止する
withhold|差し控える
sustainable|持続可能な
excessive|過度の
reluctant|気が進まない
mutual|相互の
fragile|壊れやすい
hostile|敵意のある
random|無作為の
preserve|保存する
consume|消費する
dismiss|退ける
consistent|一致した
occupied|占有された
equipped|装備された
dependent|依存した
postpone|延期する
exaggerate|誇張する
distribute|分配する
derive|得る
`.trim().split('\n').map(x=>x.split('|'));
for(const [word,meaning] of extraGlosses){if(!vocabularyGlossary.has(word))vocabularyGlossary.set(word,[]);if(!vocabularyGlossary.get(word).includes(meaning))vocabularyGlossary.get(word).push(meaning)}
const answerBeforeGloss=answer;
answer=function(i){
 if(answered)return;
 const q=currentSet[idx],isVocabulary=q&&q._category==='vocab';
 answerBeforeGloss(i);
 if(!isVocabulary||page==='mock')return;
 const host=document.getElementById('result');if(!host)return;
 const box=document.createElement('div');box.className='feedback';box.style.background='#f7f9f6';
 const title=document.createElement('strong');title.textContent='選択肢の意味';box.appendChild(title);
 const list=document.createElement('div');list.style.marginTop='8px';
 choiceOrder.forEach((original,index)=>{
  const option=q.o[original];let detail='';
  if(/^[A-Za-z][A-Za-z -]*$/.test(option)){const meanings=vocabularyGlossary.get(option.toLowerCase());detail=meanings?meanings.join('、'):'意味の登録がありません';}
  else {let matches=allWordPairs.filter(x=>x[1]===option).map(x=>x[0]);if(original===q.a&&q.wordKey)matches=[q.wordKey,...matches.filter(w=>w!==q.wordKey)];detail=matches.length?matches.slice(0,4).join('、')+(matches.length>4?' など':''):'対応する英単語の登録がありません';}
  const row=document.createElement('div');row.textContent=`${String.fromCharCode(65+index)}. ${option}：${detail}${original===q.a?'（正解）':''}`;list.appendChild(row);
 });box.appendChild(list);const next=host.querySelector('button');host.insertBefore(box,next);
};

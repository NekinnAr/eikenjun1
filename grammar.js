// Original grammar practice. Correct answers are shuffled by the shared quiz interface.
const grammarBank=[
['If I (　　　) more time, I would study another language.',['had','have','will have','am having'],0,'仮定法過去です。現在の事実に反する仮定は if + 過去形、主節は would + 動詞の原形を使います。'],
['If she had left earlier, she (　　　) the train.',['would have caught','will catch','catches','would catch'],0,'過去の事実に反する仮定なので、if + had + 過去分詞、主節は would have + 過去分詞です。'],
['By the time we arrived, the movie (　　　).',['had already started','has already started','already starts','will already start'],0,'到着より前に映画が始まっていたので、過去完了 had started を使います。'],
['I have lived in this city (　　　) 2019.',['since','for','during','until'],0,'since は「〜以来」で、2019のような起点と使います。for は期間と使います。'],
['She has worked at the hospital (　　　) five years.',['for','since','from','until'],0,'for は「〜の間」で、five years のような期間と使います。'],
['This is the book (　　　) I borrowed from the library.',['that','what','whose','where'],0,'borrowed の目的語となる関係代名詞 that が適切です。先行詞があるため what は使えません。'],
['The woman (　　　) bicycle was stolen reported it to the police.',['whose','who','which','where'],0,'bicycle の所有者を表すので、所有格の関係代名詞 whose を使います。'],
['The town (　　　) I grew up has changed considerably.',['where','which','whose','who'],0,'場所を表す先行詞 town に対し、関係副詞 where を使います。'],
['The report must (　　　) by Friday.',['be submitted','submit','be submitting','have submit'],0,'レポートが提出「される」ので、助動詞 + be + 過去分詞の受動態です。'],
['The bridge (　　　) in 1920 is still in use.',['built','building','builds','was building'],0,'built in 1920 は the bridge を後ろから修飾する過去分詞句で、「1920年に建てられた橋」を意味します。'],
['I look forward to (　　　) from you.',['hearing','hear','heard','be heard'],0,'look forward to の to は前置詞なので、その後には動名詞 hearing を置きます。'],
['She avoided (　　　) the question directly.',['answering','answer','to answer','answered'],0,'avoid の後には通常、動名詞を置きます。avoid answering で「答えることを避ける」です。'],
['The manager asked us (　　　) the documents by noon.',['to send','sending','send','sent'],0,'ask 人 to do で「人に〜するよう頼む」です。'],
['He suggested (　　　) the meeting until next week.',['postponing','postpone','to postpone','postponed'],0,'suggest の後に動詞を続ける場合は、動名詞を使えます。suggest postponing は「延期を提案する」です。'],
['Neither the students nor the teacher (　　　) aware of the change.',['was','were','are','have been'],0,'neither A nor B では、動詞を近い方の主語 B に合わせることが一般的です。ここでは単数の teacher なので was。'],
['Each of the participants (　　　) a name tag.',['receives','receive','have received','are receiving'],0,'主語の中心は単数扱いの each なので、現在形なら receives です。'],
['The number of visitors (　　　) increased this year.',['has','have','are','were'],0,'the number of ... は「〜の数」で単数扱いです。has increased を使います。'],
['A number of students (　　　) volunteering at the event.',['are','is','was','has'],0,'a number of + 複数名詞 は「多くの〜」で複数扱いです。students に合わせて are を使います。'],
['The lecture was (　　　) interesting that everyone stayed until the end.',['so','such','too','enough'],0,'so + 形容詞 + that ... で「とても〜なので…」を表します。'],
['It was (　　　) a difficult question that few people could answer it.',['such','so','too','enough'],0,'such + a + 形容詞 + 名詞 + that ... の形です。'],
['Despite (　　　) tired, she continued working.',['being','be','was','is'],0,'despite は前置詞なので、後ろには名詞または動名詞を置きます。'],
['(　　　) it was raining, the game continued.',['Although','Despite','Because of','In spite of'],0,'although は接続詞で、後ろに主語 + 動詞が続きます。despite などは前置詞です。'],
['The more you practice, the (　　　) you will become.',['more confident','most confident','confident','more confidently'],0,'the + 比較級 ..., the + 比較級 ... で「〜すればするほど、ますます…」です。become の後は形容詞が自然です。'],
['This problem is not as difficult (　　　) it appears.',['as','than','that','to'],0,'as ... as で「〜と同じくらい…」です。否定形では「〜ほど…ではない」となります。'],
['You (　　　) wear a seat belt while driving; it is required by law.',['must','might','would','could'],0,'法律で義務付けられているので、義務を表す must が適切です。'],
['You (　　　) park here. The sign says parking is prohibited.',['must not','do not have to','may','ought'],0,'must not は禁止です。do not have to は「する必要がない」で、禁止ではありません。'],
['She (　　　) be at home; the lights are off and her car is gone.',['may not','must','has to','should'],0,'明かりが消え車もないことから、may not「いないかもしれない」という控えめな推量が適切です。'],
['The package (　　　) delivered yesterday, but it has not arrived yet.',['should have been','should be','will be','has been'],0,'過去に配達されるはずだったことを表す受動態なので、should have been delivered を使います。'],
['I wish I (　　　) speak French fluently.',['could','can','will','am'],0,'現在実現していない願望を表す I wish の後で could を使います。'],
['It is essential that every applicant (　　　) the form.',['complete','completes','completed','completing'],0,'要求・必要性を表す essential that の後では、動詞の原形 complete を使う形式があります。'],
['Not only the students but also their teacher (　　　) attending the event.',['is','are','were','have'],0,'not only A but also B の動詞は、近い B に合わせることが一般的です。teacher は単数なので is。'],
['Hardly had I sat down (　　　) the phone rang.',['when','than','that','as'],0,'hardly ... when は「〜するとすぐに…」という表現です。文頭の hardly により had I と倒置しています。'],
['No sooner had the meeting started (　　　) the fire alarm went off.',['than','when','that','as'],0,'no sooner ... than は「〜するとすぐに…」です。文頭の no sooner により倒置が起きます。'],
['The book is worth (　　　) if you are interested in history.',['reading','to read','read','to reading'],0,'be worth doing は「〜する価値がある」という表現です。'],
['The new policy will take effect (　　　) April 1.',['on','in','at','for'],0,'特定の日付には前置詞 on を使います。'],
['He is responsible (　　　) organizing the event.',['for','to','at','with'],0,'be responsible for は「〜に責任がある」。前置詞 for の後には名詞・動名詞が続きます。'],
['She is one of the most talented musicians I (　　　) ever heard.',['have','has','am','was'],0,'主語 I に対応する現在完了は have heard です。'],
['The company made the instructions easy (　　　).',['to understand','understand','understood','understanding'],0,'make + 目的語 + 形容詞 + to do の形で「〜を…しやすくする」を表せます。'],
['There is little (　　　) that the plan will succeed.',['evidence','evidences','an evidence','a evidences'],0,'evidence は通常、不可算名詞なので little evidence とします。'],
['The meeting was canceled, (　　　) surprised many participants.',['which','what','where','whose'],0,'コンマ + which は、前の節全体を受け「そのことが…」を表せます。'],
['Please let me know as soon as the results (　　　) available.',['are','will be','would be','have been being'],0,'未来のことでも、時を表す as soon as の節では通常現在形を使います。'],
['Unless you (　　　) now, you will miss the bus.',['leave','will leave','left','had left'],0,'unless は「〜しなければ」。未来の条件を表す節では通常現在形を使います。'],
['The teacher had the students (　　　) their essays.',['revise','to revise','revised','revising'],0,'使役の have + 人 + 動詞の原形 で「人に〜してもらう・させる」です。'],
['I had my laptop (　　　) at a repair shop.',['repaired','repair','repairing','to repair'],0,'have + 物 + 過去分詞 は「物を〜してもらう」。ノートパソコンを修理してもらいました。'],
['The woman, (　　　) lives next door, is a doctor.',['who','that','what','where'],0,'コンマで区切る非制限用法では、人を受ける主格の関係代名詞 who を使います。'],
['She speaks English more fluently (　　　) I do.',['than','as','that','from'],0,'比較級 more fluently と対になるのは than です。'],
['I am not sure (　　　) he will attend the meeting.',['whether','that','what','which'],0,'whether は「〜かどうか」。出席するかどうか確信がないという意味です。'],
['The teacher explained the problem so clearly (　　　) everyone understood it.',['that','than','what','which'],0,'so + 副詞 + that ... で「とても〜なので…」を表します。'],
['There were (　　　) people at the concert than we expected.',['fewer','less','little','much'],0,'people は数えられる複数名詞なので fewer を使います。less は主に不可算名詞に使います。'],
['There is (　　　) water in this bottle than in that one.',['less','fewer','few','many'],0,'water は不可算名詞なので、比較には less を使います。']
].map(([q,o,a,e])=>({q,o,a,e,_category:'grammar'}));
data.grammar=grammarBank;
titles.grammar=['GRAMMAR','文法','英文の形や意味を考えて、適切な選択肢を選びましょう。'];
nameByCat.grammar='文法';
const baseGrammarSet=newSet;newSet=function(){if(page==='grammar'){currentSet=shuffle([...data.grammar]).slice(0,20);return}baseGrammarSet()};
// Include grammar in the same persistent category tracking as the other skills.
categoryResults=function(){return ['vocab','grammar','reading','listening'].map(cat=>{let a=state.byCategory[cat]||{total:0,correct:0};return `<div class="analysis-row"><strong>${nameByCat[cat]}</strong><span>${a.total?`${a.correct} / ${a.total} 問　正答率 ${Math.round(a.correct/a.total*100)}%`:'まだ記録がありません'}</span></div>`}).join('')};
const grammarNav=document.createElement('button');grammarNav.className='nav';grammarNav.dataset.page='grammar';grammarNav.innerHTML='<span>✓</span>文法';grammarNav.onclick=()=>go('grammar');document.querySelector('aside').insertBefore(grammarNav,document.querySelector('[data-page="reading"]'));
const grammarCard=document.createElement('button');grammarCard.className='card';grammarCard.onclick=()=>go('grammar');grammarCard.innerHTML='<div class="icon" style="background:#f0edfa">✓</div><h3>文法</h3><p>英文の正しい形を選んで、<br>ルールを身につける。</p><div class="card-foot">問題に挑戦 <span>↗</span></div>';document.querySelector('.cards').appendChild(grammarCard);

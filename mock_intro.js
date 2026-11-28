// Show instructions before starting the timed practice test.
let mockStarted=false;
const goBeforeMockIntro=go;
go=function(destination){
 mockStarted=false;
 goBeforeMockIntro(destination);
 const resetButton=document.querySelector('.practice-head > button');
 if(resetButton)resetButton.textContent=destination==='mock'?'説明へ戻る':'最初から';
 if(destination==='mock')showMockIntro();
};
function showMockIntro(){
 stopExam();mockStarted=false;
 if(window.speechSynthesis)speechSynthesis.cancel();
 const area=document.getElementById('questionArea');
 area.innerHTML=`<span class="pill">BEFORE YOU START</span><h2 class="question">ミニ模試をはじめよう。</h2><p style="color:#708379">本番を意識して、時間を決めて取り組もう。準備ができたらスタートを押してください。</p><div class="feedback"><strong>試験の内容</strong><br>問題数：全20問（語彙8問・読解6問・リスニング6問）<br>制限時間：20分<br>得点：1問1点・20点満点。未解答は0点<br>リスニング：1問につき音声再生は2回まで</div><p class="notice">・タイマーは「模試をスタート」を押した時点から始まります。<br>・回答後は前の問題に戻れません。正誤は終了後に確認できます。<br>・ページを離れる、再読み込みする、または「説明へ戻る」を押すと模試は中断されます。途中から再開はできません。<br>・公式の試験形式や合否・CSEスコアを再現するものではありません。</p><button class="next" onclick="beginMock()">模試をスタート　→</button> <button class="outline" onclick="go('home')">ホームに戻る</button>`;
}
function beginMock(){
 if(page!=='mock'||mockStarted)return;
 mockStarted=true;idx=0;answered=false;sessionCorrect=0;
 newSet();render();startExam();window.scrollTo(0,0);
}
const resetBeforeMockIntro=resetSet;
resetSet=function(){if(page==='mock'){showMockIntro();return}resetBeforeMockIntro()};

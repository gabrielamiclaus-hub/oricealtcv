/* DeutschStart — versiune frontend A1 cu salvare locală */
const STORAGE_KEY = 'deutschstart_state_v1';
const initialState = {username:'DeutschStar',avatar:'🌷',score:0,lessonsCompleted:[],gamesCompleted:{easy:[],medium:[],hard:[]},history:[]};
let state = loadState();
let activeLevel = 'easy', currentGame = 0, timeLeft = 15, timerId = null, answered = false, wrongStreak = 0, sessionScore = 0;

const levelInfo = {
  easy:{label:'Ușor',time:15,questions:[
    ['Ce articol are „Haus”?',['der','die','das'],'das'],
    ['Ce articol are „Mutter”?',['der','die','das'],'die'],
    ['Ce articol are „Vater”?',['der','die','das'],'der'],
    ['Ce articol are „Mädchen”?',['der','die','das'],'das'],
    ['Ce articol are „Frau”?',['der','die','das'],'die'],
    ['Ce articol are „Ball”?',['der','die','das'],'der'],
    ['Ce articol are „Fenster”?',['der','die','das'],'das'],
    ['Ce articol are „Stuhl”?',['der','die','das'],'der'],
    ['Ce articol are „Frühling”?',['der','die','das'],'der'],
    ['Ce articol are „Buch”?',['der','die','das'],'das'],
    ['Ce articol are „Apfel”?',['der','die','das'],'der'],
    ['Ce articol are „Schule”?',['der','die','das'],'die'],
    ['Ce articol are „Kind”?',['der','die','das'],'das'],
    ['Ce articol are „Tisch”?',['der','die','das'],'der'],
    ['Ce articol are „Blume”?',['der','die','das'],'die'],
    ['Ce articol are „Auto”?',['der','die','das'],'das'],
    ['Ce articol are „Hund”?',['der','die','das'],'der'],
    ['Ce articol are „Katze”?',['der','die','das'],'die'],
    ['Ce articol are „Brot”?',['der','die','das'],'das'],
    ['Ce articol are „Name”?',['der','die','das'],'der']
  ]},
  medium:{label:'Mediu',time:20,questions:[
    ['Completează: Ich ___ Anna.',['bin','bist','ist'],'bin'],
    ['Completează: Du ___ nett.',['bin','bist','sind'],'bist'],
    ['Completează: Er ___ zwölf Jahre alt.',['bin','ist','sind'],'ist'],
    ['Completează: Wir ___ Freunde.',['seid','sind','ist'],'sind'],
    ['Completează: Ich ___ einen Bruder.',['habe','hat','haben'],'habe'],
    ['Completează: Sie (ea) ___ eine Katze.',['habe','hat','haben'],'hat'],
    ['Alege salutul potrivit pentru dimineață.',['Guten Morgen','Gute Nacht','Tschüss'],'Guten Morgen'],
    ['Ce înseamnă „Danke”?',['Te rog','Mulțumesc','La revedere'],'Mulțumesc'],
    ['Alege pluralul uzual pentru „das Kind”.',['die Kinder','die Kinds','der Kinder'],'die Kinder'],
    ['Completează: Wie ___ du?',['heiße','heißt','heißen'],'heißt'],
    ['Completează: Ich ___ aus Rumänien.',['komme','kommt','kommen'],'komme'],
    ['Ce înseamnă „rot”?',['albastru','roșu','verde'],'roșu'],
    ['Alege articolul: ___ Schule.',['Der','Die','Das'],'Die'],
    ['Completează: Das ist ___ Buch.',['ein','eine','einen'],'ein'],
    ['Completează: Das ist ___ Frau.',['ein','eine','einen'],'eine'],
    ['Alege pronumele pentru „Mutter und Vater”.',['wir','sie','es'],'sie'],
    ['Ce înseamnă „Wasser”?',['lapte','apă','pâine'],'apă'],
    ['Completează: Ich ___ Deutsch.',['lerne','lernt','lernen'],'lerne'],
    ['Alege ziua după Montag.',['Sonntag','Dienstag','Freitag'],'Dienstag'],
    ['Ce înseamnă „klein”?',['mic','mare','nou'],'mic']
  ]},
  hard:{label:'Avansat A1',time:30,questions:[
    ['Alege propoziția corectă.',['Ich bin müde.','Ich bist müde.','Ich ist müde.'],'Ich bin müde.'],
    ['Completează: ___ wohnst du?',['Wo','Wer','Wie viel'],'Wo'],
    ['Completează: Ich gehe ___ Schule.',['in die','in der','im die'],'in die'],
    ['Alege forma corectă: Wir ___ Deutsch.',['lernt','lernen','lerne'],'lernen'],
    ['Alege întrebarea potrivită pentru nume.',['Wie heißt du?','Woher heißt du?','Was heißt du?'],'Wie heißt du?'],
    ['Completează: Am Montag ___ ich Fußball.',['spiele','spielt','spielen'],'spiele'],
    ['Alege articolul: Ich sehe ___ Hund.',['einen','eine','ein'],'einen'],
    ['Completează: Meine Schwester ___  zehn Jahre alt.',['bin','ist','sind'],'ist'],
    ['Alege traducerea pentru „Ich habe Hunger”.',['Mi-e foame.','Mi-e sete.','Sunt obosit.'],'Mi-e foame.'],
    ['Completează: Wir fahren ___ Berlin.',['nach','zu die','in dem'],'nach'],
    ['Alege forma corectă: Du ___ einen Stift.',['habe','hat','hast'],'hast'],
    ['Ce întrebare cere vârsta?',['Wie alt bist du?','Wo bist du?','Wie heißt du?'],'Wie alt bist du?'],
    ['Completează: Das ist ___ Vater.',['mein','meine','meinen'],'mein'],
    ['Alege propoziția corectă.',['Heute lerne ich Deutsch.','Heute ich lerne Deutsch.','Heute Deutsch ich lerne.'],'Heute lerne ich Deutsch.'],
    ['Completează: Ich trinke ___ Wasser.',['ein','eine','—'],'—'],
    ['Alege forma corectă: Ihr ___ nett.',['seid','sind','ist'],'seid'],
    ['Ce înseamnă „Entschuldigung”?',['Scuze','Poftă bună','Bun venit'],'Scuze'],
    ['Completează: Er kommt ___ Deutschland.',['aus','nach','zu'],'aus'],
    ['Alege propoziția corectă.',['Wir haben zwei Bücher.','Wir hat zwei Bücher.','Wir habe zwei Bücher.'],'Wir haben zwei Bücher.'],
    ['Completează: Ich möchte ___ Tee.',['einen','eine','ein'],'einen']
  ]}
};

function loadState(){try{return {...initialState,...JSON.parse(localStorage.getItem(STORAGE_KEY)||'{}')}}catch(e){return {...initialState}}}
function saveState(){localStorage.setItem(STORAGE_KEY,JSON.stringify(state));renderAll()}
function $(id){return document.getElementById(id)}
function stopTimer(){if(timerId){clearInterval(timerId);timerId=null}}
function showView(view){stopTimer();document.querySelectorAll('.view').forEach(v=>v.classList.toggle('active',v.id===`view-${view}`));document.querySelectorAll('.nav-item').forEach(b=>b.classList.toggle('active',b.dataset.view===view));$('quiz-panel').classList.add('hidden');$('quiz-result').classList.add('hidden')}
document.querySelectorAll('.nav-item').forEach(b=>b.addEventListener('click',()=>showView(b.dataset.view)));

function renderLessons(){
 const topics=['Saluturi','Articole der, die, das','Numere și culori','Familia','Obiecte școlare','Animale','Mâncare și băuturi','Rutina zilnică','Casa','Recapitulare A1'];
 $('lesson-grid').innerHTML=Array.from({length:100},(_,i)=>{
   const n=i+1, chapter=Math.floor(i/10), topic=topics[chapter];
   const complete=state.lessonsCompleted.includes(n), unlocked=n===1||state.lessonsCompleted.includes(n-1);
   return `<button class="lesson-card ${complete?'completed':''}" data-lesson="${n}" ${unlocked?'':'disabled'} style="${unlocked?'':'opacity:.55;cursor:not-allowed'}"><span class="lesson-number">${complete?'✓':n}</span><span class="lesson-copy"><b>Lecția ${n}</b><small>${topic} · A1</small></span><span class="lesson-status">${complete?'✓':unlocked?'→':'🔒'}</span></button>`;
 }).join('');
 document.querySelectorAll('[data-lesson]').forEach(btn=>btn.addEventListener('click',()=>openLesson(Number(btn.dataset.lesson))));
}
function openLesson(n){
 const topics=['Saluturi','Articole der, die, das','Numere și culori','Familia','Obiecte școlare','Animale','Mâncare și băuturi','Rutina zilnică','Casa','Recapitulare A1'];
 const topic=topics[Math.floor((n-1)/10)];
 const modal=document.createElement('div');modal.className='lesson-modal-backdrop';modal.innerHTML=`<article class="lesson-modal"><button class="modal-close" aria-label="Închide">×</button><p class="eyebrow">LECȚIA ${n} · NIVEL A1</p><h2>${topic}</h2><p>Teorie: învață cuvinte și expresii simple despre tema „${topic}”. În germană, exersează vocabularul împreună cu articolul și folosește propoziții scurte.</p><div class="theory-examples"><span><b>der</b> Mann</span><span><b>die</b> Frau</span><span><b>das</b> Kind</span></div><p class="modal-note">Exersează și repetă. Lecțiile sunt structurate progresiv în cadrul nivelului A1.</p><button class="primary-button complete-lesson">${state.lessonsCompleted.includes(n)?'Lecție deja completată':'Marchează lecția completată'}</button></article>`;
 document.body.appendChild(modal);modal.querySelector('.modal-close').onclick=()=>modal.remove();modal.onclick=e=>{if(e.target===modal)modal.remove()};
 modal.querySelector('.complete-lesson').onclick=()=>{if(!state.lessonsCompleted.includes(n)){state.lessonsCompleted.push(n);state.score+=20;state.history.unshift({label:`Lecția ${n} completată`,delta:20,date:new Date().toLocaleDateString('ro-RO')});state.history=state.history.slice(0,30);saveState()}modal.remove()};
}
function startQuiz(level){
 activeLevel=level;currentGame=0;wrongStreak=0;sessionScore=0;
 $('quiz-panel').classList.remove('hidden');$('quiz-result').classList.add('hidden');
 $('quiz-level').textContent=levelInfo[level].label;renderQuestion();
 $('quiz-panel').scrollIntoView({behavior:'smooth',block:'start'});
}
function renderQuestion(){
 stopTimer();answered=false;timeLeft=levelInfo[activeLevel].time;
 const q=levelInfo[activeLevel].questions[currentGame];
 $('timer').textContent=timeLeft;$('question-meta').textContent=`Jocul ${currentGame+1} din 20`;
 $('question-text').textContent=q[0];$('feedback').textContent='';$('feedback').className='feedback';
 $('quiz-score').textContent=state.score;$('streak').textContent=wrongStreak;
 $('quiz-progress').style.width=`${currentGame/20*100}%`;
 $('next-question').classList.add('hidden');
 const options=$('answer-options');options.innerHTML='';
 q[1].forEach(opt=>{const b=document.createElement('button');b.className='answer-option';b.textContent=opt;b.addEventListener('click',()=>answer(opt,b));options.appendChild(b)});
 timerId=setInterval(()=>{timeLeft--; $('timer').textContent=timeLeft;if(timeLeft<=5)$('timer').parentElement.style.background='#ffe4e6';if(timeLeft<=0){stopTimer();answer(null,null,true)}},1000);
}
function answer(choice,button,timeout=false){
 if(answered)return;answered=true;stopTimer();
 const q=levelInfo[activeLevel].questions[currentGame],correct=q[2],buttons=[...$('answer-options').children];
 buttons.forEach(b=>{b.disabled=true;if(b.textContent===correct)b.classList.add('correct')});
 const fb=$('feedback');
 // Conform descrierii: răspuns corect +3 puncte, răspuns greșit −2 puncte.
 const points = choice===correct ? 3 : -2;
  state.score+=points;sessionScore+=points;
 state.history.unshift({label:`Joc completat (${levelInfo[activeLevel].label}) · ${choice===correct?'răspuns corect':'răspuns greșit'}`,delta:points,date:new Date().toLocaleDateString('ro-RO')});
 if(choice===correct){
   wrongStreak=0;
   fb.textContent='Răspuns corect! +3 puncte';fb.className='feedback good';
   if(button)button.classList.add('correct');
 }else{
   wrongStreak++;fb.className='feedback bad';
   if(button)button.classList.add('wrong');
   fb.textContent=timeout?'Timp expirat! Răspuns greșit, −2 puncte. Răspuns corect: '+correct:'Greșit! Răspuns greșit, −2 puncte. Răspuns corect: '+correct;
   if(wrongStreak>=3){state.score-=10;sessionScore-=10;wrongStreak=0;state.history.unshift({label:'Penalizare pentru 3 greșeli consecutive',delta:-10,date:new Date().toLocaleDateString('ro-RO')});fb.textContent+=' Penalizare: −10 puncte.';fb.className='feedback penalty'}
 }
 state.history=state.history.slice(0,30);state.gamesCompleted[activeLevel].push(currentGame+1);saveState();
 $('quiz-score').textContent=state.score;$('streak').textContent=wrongStreak;$('next-question').classList.remove('hidden');
 $('next-question').textContent=currentGame===19?'Vezi rezultatul →':'Următorul joc →';
 $('quiz-progress').style.width=`${(currentGame+1)/20*100}%`;
}
$('next-question').addEventListener('click',()=>{if(!answered)return;if(currentGame===19){finishQuiz();return}currentGame++;$('timer').parentElement.style.background='';renderQuestion()});
function finishQuiz(){stopTimer();$('quiz-panel').classList.add('hidden');$('quiz-result').classList.remove('hidden');$('result-title').textContent='Bravo!';$('result-summary').textContent=`Ai terminat cele 20 de jocuri la nivelul ${levelInfo[activeLevel].label}. Scorul sesiunii: ${sessionScore} puncte. Scorul total: ${state.score} puncte.`;$('quiz-result').scrollIntoView({behavior:'smooth',block:'center'})}
$('exit-quiz').addEventListener('click',()=>{stopTimer();$('quiz-panel').classList.add('hidden')});
$('back-challenges').addEventListener('click',()=>{$('quiz-result').classList.add('hidden');$('quiz-panel').classList.add('hidden')});
document.querySelectorAll('[data-level]').forEach(b=>b.addEventListener('click',()=>startQuiz(b.dataset.level)));

function renderProfile(){
 $('username').value=state.username;$('avatar-choice').value=state.avatar;$('avatar-preview').textContent=state.avatar;
 $('profile-score').textContent=state.score+' p';$('profile-lessons').textContent=state.lessonsCompleted.length;
 $('profile-games').textContent=Object.values(state.gamesCompleted).reduce((a,b)=>a+b.length,0);
}
$('avatar-choice').addEventListener('change',()=>{$('avatar-preview').textContent=$('avatar-choice').value});
$('save-profile').addEventListener('click',()=>{state.username=$('username').value.trim()||'DeutschStar';state.avatar=$('avatar-choice').value;saveState();$('profile-feedback').textContent='Profilul a fost salvat!'});
function renderLeaderboard(){
 const name=state.username||'DeutschStar';$('leaderboard-list').innerHTML=`<div class="leader-row"><div class="leader-person"><span class="rank">1</span><span class="leader-avatar">${state.avatar}</span><span>${escapeHTML(name)} (tu)</span></div><span class="leader-points">${state.score} p</span></div>`;
 $('score-history').innerHTML=state.history.length?state.history.map(h=>`<div class="history-row"><span>${escapeHTML(h.label)}<br><small>${escapeHTML(h.date)}</small></span><b class="${h.delta<0?'negative':''}">${h.delta>0?'+':''}${h.delta} p</b></div>`).join(''):'<p class="empty-state">Încă nu ai terminat niciun joc.</p>';
}
function escapeHTML(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
$('clear-history').addEventListener('click',()=>{if(confirm('Ștergi istoricul scorurilor? Scorul total nu va fi modificat.')){state.history=[];saveState()}});
function renderAll(){
 $('header-score').textContent=state.score;$('lesson-score').textContent=state.score+' p';$('profile-score').textContent=state.score+' p';
 $('lesson-progress').textContent=`${state.lessonsCompleted.length} / 100`;$('games-done').textContent=Object.values(state.gamesCompleted).reduce((a,b)=>a+b.length,0);
 renderLessons();renderProfile();renderLeaderboard();
}
renderAll();

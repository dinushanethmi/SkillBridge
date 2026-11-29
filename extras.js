'use strict';
// Educational, local-first features. No AI, backend, or live job-market API.
(() => {
 const DATA_KEY='skillbridge-2-features';
 const today=()=>new Date().toLocaleDateString('en-CA');
 const weekKey=()=>{const d=new Date();const day=(d.getDay()+6)%7;d.setDate(d.getDate()-day);return d.toLocaleDateString('en-CA')};
 const roleIds=Object.keys(CAREERS);
 const interests={
  design:{label:'Visual creativity',roles:{frontend:2,uiux:3}},
  coding:{label:'Building with code',roles:{frontend:3,data:2,cyber:1}},
  numbers:{label:'Finding patterns in data',roles:{data:3,cyber:1}},
  people:{label:'Understanding user needs',roles:{uiux:3,frontend:1}},
  security:{label:'Protecting systems',roles:{cyber:4}},
  solving:{label:'Solving technical problems',roles:{frontend:2,data:2,cyber:2}},
  storytelling:{label:'Explaining insights',roles:{data:2,uiux:2}},
  systems:{label:'Networks and computer systems',roles:{cyber:3,frontend:1}}
 };
 const quizBank={
 frontend:[
  {q:'Which HTML element is best for the main content of a page?',a:['<main>','<div>','<span>'],correct:0,why:'<main> semantically identifies the primary page content.'},
  {q:'Which CSS feature helps rearrange a layout for small screens?',a:['Media queries','Text shadows','Font smoothing'],correct:0,why:'Media queries apply rules based on viewport conditions.'},
  {q:'What does addEventListener() do?',a:['Deletes an element','Registers a response to an event','Makes a page responsive'],correct:1,why:'It attaches a function to events such as clicks or input.'}
 ],
 data:[
  {q:'Which SQL clause groups rows for aggregation?',a:['GROUP BY','ORDER BY','LIMIT'],correct:0,why:'GROUP BY combines rows with matching values into groups.'},
  {q:'What is a median?',a:['The largest value','The central value of ordered data','The sum of all values'],correct:1,why:'Median is the middle value (or middle-pair average) after sorting.'},
  {q:'Which chart is commonly useful for a trend over time?',a:['Line chart','Pie chart only','Word cloud'],correct:0,why:'A line chart shows a sequence and makes trends easier to see.'}
 ],
 uiux:[
  {q:'What is a wireframe mainly used for?',a:['Exploring page structure','Hosting web pages','Compressing images'],correct:0,why:'Wireframes communicate layout and content hierarchy early.'},
  {q:'Which method helps observe usability problems?',a:['Task-based user testing','Only choosing colors','Counting CSS classes'],correct:0,why:'Watching people attempt realistic tasks reveals friction.'},
  {q:'What does contrast help improve?',a:['Visual accessibility','Database speed','Server uptime'],correct:0,why:'Appropriate contrast helps users distinguish important content.'}
 ],
 cyber:[
  {q:'What does the “I” in the CIA security triad stand for?',a:['Interface','Integrity','Internet'],correct:1,why:'CIA stands for confidentiality, integrity, and availability.'},
  {q:'Which protocol typically provides encrypted website transport?',a:['HTTPS','HTTP without TLS','FTP'],correct:0,why:'HTTPS uses TLS to protect data in transit.'},
  {q:'What is the principle of least privilege?',a:['Give everyone admin access','Grant only required permissions','Avoid password managers'],correct:1,why:'Limiting access reduces exposure if an account is compromised.'}
 ]
 };
 let feature={interests:[],quiz:{},goal:4,weekly:{},days:[]};
 try{const loaded=JSON.parse(localStorage.getItem(DATA_KEY));if(loaded&&typeof loaded==='object'){feature={...feature,...loaded};if(!Array.isArray(feature.interests))feature.interests=[];if(!Array.isArray(feature.days))feature.days=[];if(!feature.weekly||typeof feature.weekly!=='object')feature.weekly={};if(!feature.quiz||typeof feature.quiz!=='object')feature.quiz={}}}catch{}
 const E=id=>document.getElementById(id);
 function persist(){try{localStorage.setItem(DATA_KEY,JSON.stringify(feature))}catch{} }
 function activity(){if(!feature.days.includes(today()))feature.days.push(today());persist()}
 const clear=el=>el.replaceChildren();
 const node=(tag,cls,txt)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(txt!==undefined)n.textContent=txt;return n};
 function setupInterests(){const target=E('interestChoices');Object.entries(interests).forEach(([key,item])=>{const label=node('label','interest-pill');const cb=document.createElement('input');cb.type='checkbox';cb.value=key;cb.checked=feature.interests.includes(key);cb.addEventListener('change',()=>{feature.interests=[...target.querySelectorAll('input:checked')].map(x=>x.value);activity()});label.append(cb,node('span','',item.label));target.append(label)});E('discoverBtn').addEventListener('click',()=>{renderDiscovery();activity()});if(feature.interests.length)renderDiscovery()}
 function renderDiscovery(){const target=E('discoveryResults');clear(target);if(!feature.interests.length){target.append(node('p','empty','Select at least one interest to see suggestions.'));return}const scores=roleIds.map(id=>({id,score:feature.interests.reduce((sum,int)=>sum+(interests[int]?.roles[id]||0),0)})).sort((a,b)=>b.score-a.score);scores.forEach((result,idx)=>{if(!result.score)return;const card=node('div','result-item');card.append(node('span','result-meta',`MATCH #${idx+1} · ${result.score} interest points`),node('strong','',CAREERS[result.id].name),node('p','',CAREERS[result.id].description));const b=node('button','','Assess this career ↗');b.type='button';b.addEventListener('click',()=>chooseRole(result.id));card.append(b);target.append(card)});if(!target.children.length)target.append(node('p','empty','No strong matches found for these selections.'))}
 function roleScore(id){const r=state.ratings[id]||{};const skills=CAREERS[id].skills;const max=skills.reduce((s,x)=>s+x.target,0);const earned=skills.reduce((s,x)=>s+Math.min(safeLevel(r[x.id]??0),x.target),0);return Math.round(earned/max*100)}
 function chooseRole(id){state.career=id;state.analyzed=true;renderInputs();analyze();save();renderQuiz();renderCompare();renderDashboard();E('workspace').scrollIntoView({behavior:'smooth'});activity()}
 function renderCompare(){const target=E('careerCompareBody');clear(target);roleIds.map(id=>({id,pct:roleScore(id)})).sort((a,b)=>b.pct-a.pct).forEach(({id,pct})=>{const skill=CAREERS[id].skills.map(s=>({s,gap:s.target-safeLevel(state.ratings[id]?.[s.id]??0)})).sort((a,b)=>b.gap-a.gap)[0];const tr=node('tr');[CAREERS[id].name,`${pct}%`,skill?.gap>0?skill.s.name:'Sample targets met'].forEach(v=>tr.append(node('td','',v)));const td=node('td');const b=node('button','','Explore ↗');b.addEventListener('click',()=>chooseRole(id));td.append(b);tr.append(td);target.append(tr)})}
 function renderQuiz(){E('quizHeading').textContent=`${CAREERS[state.career].name} · Mini knowledge check`;const target=E('quizQuestions');clear(target);quizBank[state.career].forEach((q,i)=>{const field=node('fieldset','quiz-question');const legend=node('legend','',`${i+1}. ${q.q}`);field.append(legend);q.a.forEach((answer,j)=>{const label=node('label','quiz-option');const input=document.createElement('input');input.type='radio';input.name=`quiz-${i}`;input.value=j;label.append(input,document.createTextNode(answer));field.append(label)});target.append(field)});const result=feature.quiz[state.career];const output=E('quizFeedback');clear(output);if(result){output.append(node('p','result-meta',`Last attempt: ${result.score}/3 correct · ${result.date}`))}else output.append(node('p','empty','Submit your answers for feedback.'))}
 function submitQuiz(){const questions=quizBank[state.career];const answers=questions.map((q,i)=>E('quizQuestions').querySelector(`input[name="quiz-${i}"]:checked`));if(answers.some(a=>!a)){E('quizFeedback').textContent='Please answer all three questions before submitting.';return}let score=0;const output=E('quizFeedback');clear(output);questions.forEach((q,i)=>{const choice=Number(answers[i].value),correct=choice===q.correct;if(correct)score++;const div=node('div','result-item');div.append(node('strong','',`Question ${i+1}: ${correct?'Correct ✓':'Review this answer'}`),node('p','',`Correct answer: ${q.a[q.correct]}. ${q.why}`));output.append(div)});const headline=node('p','result-meta',`YOUR RESULT: ${score} / ${questions.length}`);output.prepend(headline);feature.quiz[state.career]={score,date:today()};activity();renderDashboard()}
 const wk=()=>feature.weekly[weekKey()]||0;
 function renderDashboard(){const assessed=roleIds.filter(id=>Object.keys(state.ratings[id]||{}).length||Object.keys(state.done).some(k=>k.startsWith(id+':')));let total=0,completed=0;assessed.forEach(id=>CAREERS[id].skills.forEach(s=>{if(s.target>safeLevel(state.ratings[id]?.[s.id]??0)){total++;if(state.done[`${id}:${s.id}`])completed++}}));E('metricDone').textContent=`${completed} / ${total}`;const q=feature.quiz[state.career];E('metricQuiz').textContent=q?`${q.score}/3`:'—';E('metricQuizDesc').textContent=q?`${CAREERS[state.career].name} · ${q.date}`:'No quiz attempt for selected career';E('metricDays').textContent=feature.days.length;E('goalTarget').value=feature.goal;const sessions=wk();E('goalStatus').textContent=`${sessions} / ${feature.goal} sessions this week`;E('goalBar').style.width=`${Math.min(100,100*sessions/feature.goal)}%`;renderReport()}
 function renderReport(){const out=E('reportBody');clear(out);const title=node('p','',`Career path: ${CAREERS[state.career].name}`);const score=node('p','',`Self-rated match: ${roleScore(state.career)}% (illustrative target levels)`);const desc=node('p','',`Latest mini quiz: ${feature.quiz[state.career]?.score??'Not attempted'}/3`);const sessions=node('p','',`Weekly self-logged sessions: ${wk()} / ${feature.goal}`);const ul=node('ul');CAREERS[state.career].skills.forEach(s=>{const v=safeLevel(state.ratings[state.career]?.[s.id]??0);const done=Boolean(state.done[`${state.career}:${s.id}`]);ul.append(node('li','',`${s.name}: ${v}/4 (target ${s.target}/4)${done?' · practice step marked complete':''}`))});out.append(title,score,desc,sessions,node('h4','','Skills and learning gaps'),ul,node('p','soft','Educational self-assessment, based on sample role targets. No certification or live job market data.'))}
 E('quizSubmit').addEventListener('click',submitQuiz);
 E('saveGoal').addEventListener('click',()=>{const n=Number(E('goalTarget').value);if(!Number.isInteger(n)||n<1||n>30){E('goalStatus').textContent='Choose a goal from 1 to 30 sessions.';return}feature.goal=n;activity();renderDashboard()});
 E('logSession').addEventListener('click',()=>{feature.weekly[weekKey()]=wk()+1;activity();renderDashboard()});
 E('exportBtn').addEventListener('click',()=>{renderReport();window.print()});
 E('career').addEventListener('change',()=>{renderQuiz();renderCompare();renderDashboard()});
 E('analyzeBtn').addEventListener('click',()=>{activity();renderCompare();renderDashboard()});
 E('resetBtn').addEventListener('click',()=>{setTimeout(()=>{renderCompare();renderDashboard();renderQuiz()},0)});
 E('skillInputs').addEventListener('input',()=>{renderCompare();renderDashboard()});
 E('roadmapList').addEventListener('change',()=>setTimeout(renderDashboard,0));
 setupInterests();renderQuiz();renderCompare();renderDashboard();
})();

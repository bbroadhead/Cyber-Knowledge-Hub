// Dependency-free smoke tests for the static Security+ study hub.
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const html=fs.readFileSync('index.html','utf8');
const source=JSON.parse(fs.readFileSync('data/source-questions.json','utf8'));
const lessonsIndex=JSON.parse(fs.readFileSync('data/lessons.json','utf8'));
const messer=JSON.parse(fs.readFileSync('data/messer-questions.json','utf8'));
for(const exam of ['A','B','C'])assert.deepEqual(messer.questions.filter(q=>q.exam===exam).map(q=>q.number),Array.from({length:85},(_,i)=>i+6));
assert.equal(lessonsIndex.lessons.length,16,'Expected 16 indexed course lessons');
assert.equal(lessonsIndex.textbook.chapters.filter(x=>x.level===1).length,16,'Textbook index includes a link for each lesson');
const script=[...html.matchAll(/<script>([\s\S]*?)<\/script>/gi)].find(([,code])=>code.includes('function startQuiz('));
assert(script,'Inline application script is present');
new vm.Script(script[1],{filename:'index.html'});
assert(source.questions.length>=80,'Expected at least 80 slide-referenced questions');
const normalizedPrompts=new Set();
const domainCounts=new Map();
for(const [i,q] of source.questions.entries()){
 const normalized=q.prompt.toLowerCase().replace(/[^a-z0-9]/g,'');
 assert(!normalizedPrompts.has(normalized),'Duplicate question prompt at '+i);
 normalizedPrompts.add(normalized);
 assert(q.options.every(o=>typeof o==='string'&&o.trim().length>=3),'Nonempty distractors at '+i);
 assert(new Set(q.options.map(o=>o.trim().toLowerCase())).size===4,'Case-insensitive unique distractors at '+i);
 domainCounts.set(String(q.domain),(domainCounts.get(String(q.domain))||0)+1);
}
for(let domain=1;domain<=5;domain++)assert((domainCounts.get(String(domain))||0)>=15,'At least 15 source questions in domain '+domain);
const lessons=new Set();
for(const [i,q] of source.questions.entries()){
  assert(Number.isInteger(q.lesson)&&q.lesson>=1&&q.lesson<=16,'Valid lesson at '+i);
  assert(Number.isInteger(q.slide)&&q.slide>0,'Valid slide at '+i);
  const indexed=lessonsIndex.lessons.find(l=>l.lesson===q.lesson);
  assert(indexed&&indexed.slides.some(sl=>sl.number===q.slide),'Source slide exists for question '+i);
  assert(/^[1-5]$/.test(String(q.domain)),'Valid domain at '+i);
  assert(typeof q.prompt==='string'&&q.prompt.trim().length>=10,'Prompt at '+i);
  assert(Array.isArray(q.options)&&q.options.length===4,'Four options at '+i);
  assert(new Set(q.options).size===4,'Unique options at '+i);
  assert(Number.isInteger(q.answer)&&q.answer>=0&&q.answer<4,'Correct answer at '+i);
  assert(typeof q.explanation==='string'&&q.explanation.trim().length>=10,'Explanation at '+i);
  lessons.add(q.lesson);
}
assert.equal(lessons.size,16,'All 16 lessons represented');
const memory=new Map();
const nodes=new Map();
function node(id){if(!nodes.has(id))nodes.set(id,{value:{count:'10',pool:'all',timer:'0',feedback:'end'}[id]||'',innerHTML:'',textContent:'',classList:{toggle(){},remove(){}},addEventListener(){},dataset:{}});return nodes.get(id)}
const document={getElementById:node,querySelectorAll(){return []},createElement(){return {click(){}}}};
const localStorage={getItem:k=>memory.get(k)||null,setItem:(k,v)=>memory.set(k,v),removeItem:k=>memory.delete(k)};
const deferred=[];
const fetch=(url)=>new Promise(resolve=>deferred.push({url,resolve}));
const intervals=[];
function createApp(){const ctx=vm.createContext({document,localStorage,fetch,setInterval:fn=>intervals.push(fn),alert:msg=>{throw Error(msg)},Date,Math,JSON,Blob,URL,console});for(const file of ['objective-review.js','pbq-practice.js','progress-backup.js'])vm.runInContext(fs.readFileSync('scripts/'+file,'utf8'),ctx);vm.runInContext(script[1],ctx);return vm.runInContext('({startQuiz,startMockExam,answer,nextQuestion,render,finishQuiz,quiz,startTargetedPractice,setPbqAnswer,questionAnswered,reviewQuiz,returnToQuiz,normalizedQuestions,objectiveQuestionPool,objectiveStats,objectiveDrillQuestions,objectiveReviewRows,objectiveReading,startObjectiveDrill,questionKey,validMesserBank,getMesserBank:()=>messerBank,getState:()=>({session,state,tab})})',ctx)}
async function flush(){for(let pass=0;pass<8;pass++){while(deferred.length){const {url,resolve}=deferred.shift();resolve({ok:true,json:async()=>url.includes('source-questions')?source:url.includes('messer-questions')?messer:lessonsIndex})}await Promise.resolve();await Promise.resolve();await Promise.resolve()}}
(async()=>{
 let app=createApp();await flush();
 assert(app.validMesserBank(messer),'Published Messer bank passes schema validation');
 assert.equal(app.getMesserBank().length,255,'Published bank autoloads in a fresh browser');
 assert.equal(app.normalizedQuestions().length,20+source.questions.length,'20 starter plus source questions');
 assert(node('view').innerHTML.includes('Study progress'),'Dashboard renders');
 const objectivePool=app.objectiveQuestionPool();
 const rows=app.objectiveReviewRows();
 assert.equal(rows.length,28);
 assert(rows.every(r=>r.status==='untested'&&r.available>=2),'Every untested objective has more than one question');
 assert(rows.every(r=>app.objectiveReading(r.id).includes('#page=')),'Every objective has a related textbook reference');
 const sample=objectivePool.find(q=>q.objective==='1.2');
 const historical={question:sample.text,lesson:sample.lesson,slide:sample.slide,correct:false,selected:'Wrong'};
 const good={...historical,correct:true};
 const scored=app.objectiveStats(objectivePool,[{answers:[good,historical,{...good,selected:'Not answered'}]}]);
 assert.equal(scored.stats.get('1.2').total,1,'Repeated questions and blanks do not inflate coverage');
 assert.equal(scored.stats.get('1.2').correct,0,'Only the latest scored answer counts');
 const followup=app.objectiveDrillQuestions(objectivePool,[{answers:[historical]}],['1.2']);
 assert(followup.length>0&&followup.every(q=>q.objective==='1.2'&&app.questionKey(q)!==app.questionKey(sample)),'Follow-up excludes the most recent quiz question');

 app.startQuiz();
 assert.equal(app.getState().session.questions.length,10);
 app.answer(0);
 assert(memory.has('secplus-active-quiz-v1'),'Active quiz saved');
 let resumed=createApp();await flush();
 assert.equal(resumed.getState().session.answers.length,1,'Answer restored');
 for(let i=0;i<10;i++){if(i>0)resumed.answer(0);resumed.nextQuestion()}
 assert.equal(resumed.getState().session.reviewing,true,'Final question opens review');
 resumed.finishQuiz(false);
 assert.equal(resumed.getState().state.history.length,1,'Completed quiz saved');
 assert(!memory.has('secplus-active-quiz-v1'),'Active session cleared');
 const firstDomain=resumed.getState().state.history.at(-1).answers[0].domain;
 resumed.startTargetedPractice(firstDomain,false);
 assert(resumed.getState().session.questions.every(q=>String(q.domain)===String(firstDomain)),'Targeted practice restricts domain');
 resumed.finishQuiz(false);
 node('pool').value='all';node('count').value='3';node('timer').value='60';
 resumed.startQuiz();resumed.answer(0);
 const active=JSON.parse(memory.get('secplus-active-quiz-v1'));active.deadline=Date.now()-1000;memory.set('secplus-active-quiz-v1',JSON.stringify(active));
 let expired=createApp();await flush();expired.render();
 assert.equal(expired.getState().state.history.length,3,'Expired quiz saved');
 assert.equal(expired.getState().state.history.at(-1).timedOut,true,'Timeout marked');
 assert.equal(expired.getState().state.history.at(-1).answers.filter(a=>a.selected==='Not answered').length,2);
 node('timer').value='0';node('pool').value='all';node('count').value='10';
 expired.startMockExam();assert.equal(expired.getState().session.questions.length,90,'Exam simulator selects 90 questions');
 assert.equal(expired.getState().session.mode,'exam','Exam mode recorded');
 const counts=[1,2,3,4,5].map(d=>expired.getState().session.questions.filter(q=>Number(q.domain)===d).length);
 assert.equal(counts.reduce((a,b)=>a+b,0),90,'Exam domains sum to 90');
 assert(counts.every(n=>n>0),'Every domain represented');
 const mockResumed=createApp();await flush();
 assert.equal(mockResumed.getState().session?.questions.length,90,'Mixed mock exam reload preserves the active session');

 assert(expired.getState().session.deadline>Date.now(),'Mock exam is timed');
 const evidenceKinds=expired.getState().session.questions.filter(q=>q.type==='pbq').map(q=>q.kind);
 assert(evidenceKinds.includes('firewall')&&evidenceKinds.includes('logs'),'PBQ evidence types preserved in exam session');
 const pbqIndex=expired.getState().session.questions.findIndex(q=>q.type==='pbq');
 assert(pbqIndex>=0,'Exam includes a PBQ');
 expired.getState().session.index=pbqIndex;
 const pbq=expired.getState().session.questions[pbqIndex];
 expired.setPbqAnswer(0,0);
 assert.equal(expired.questionAnswered(pbq,expired.getState().session.answers[pbqIndex]),false,'Partial PBQ remains unanswered');
 for(let j=1;j<pbq.tasks.length;j++)expired.setPbqAnswer(j,(pbq.tasks[j].correct+1)%pbq.tasks[j].choices.length);
 assert.equal(expired.questionAnswered(pbq,expired.getState().session.answers[pbqIndex]),true,'Fully selected PBQ counts as answered even if incorrect');
 expired.nextQuestion();
 assert.notEqual(expired.getState().session.index,pbqIndex,'Incorrect but complete PBQ permits navigation');

 console.log('PASS: syntax, source questions with valid slide references, 16 lessons, loading, quiz, resume, timeout, mock exam');
})().catch(e=>{console.error(e);process.exitCode=1});

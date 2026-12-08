// Objective review uses the general Security+ bank and history only.
const starterObjectiveTags=['1.2','1.1','1.4','2.5','2.2','4.3','2.4','2.5','3.4','4.5','3.4','4.2','4.8','4.4','4.8','4.8','5.1','5.2','5.6','5.3'];
const objectiveTextbookTopics={
 '1.1':'1B','1.2':'1A','1.3':'14B','1.4':'3A',
 '2.1':'2A','2.2':'2B','2.3':'8A','2.4':'13A','2.5':'10A',
 '3.1':'6A','3.2':'5A','3.3':'16A','3.4':'7B',
 '4.1':'9A','4.2':'7A','4.3':'8D','4.4':'12D','4.5':'9B','4.6':'4C','4.7':'14C','4.8':'12A','4.9':'12C',
 '5.1':'14A','5.2':'15A','5.3':'15B','5.4':'16A','5.5':'15C','5.6':'16B'
};
// Original review questions, kept out of the mock exam and the Messer bank.
const objectiveSupplement=[
 ['4.3','A monthly scan finds the same flaw on a server after a ticket marked it fixed. What should the analyst do next?',['Verify the affected version and rescan after remediation','Close the ticket again','Raise the logging retention period','Accept the finding without checking it'],'Validate scanner evidence, then verify remediation with a follow-up scan.'],
 ['4.3','A patch fixes a high-severity flaw, but deploying it tonight would interrupt a critical service. Which action best manages the finding?',['Document a temporary mitigation and schedule the patch','Suppress the finding permanently','Treat the maintenance delay as proof the flaw is false','Patch unrelated systems first to close the ticket'],'A documented interim mitigation reduces exposure while the remediation remains tracked.'],
 ['4.4','A SIEM rule pages the team every time an authorized scanner runs. What change best keeps the alert useful?',['Tune for the approved scanner and scheduled window','Stop collecting authentication logs','Ignore the entire alert category','Increase severity on every event'],'A narrow, time-bound exception reduces false positives without dropping unrelated detections.'],
 ['4.4','Similar failures appear in application, identity, and network logs. Which capability makes it easier to see them as one event?',['Event correlation','Tokenization','Load balancing','Patch rollback'],'Correlation combines related observations across sources and time.'],
 ['4.7','A team wants a high-confidence alert to trigger enrichment automatically but requires sign-off before isolating a laptop. Which design best fits?',['A playbook with an approval step','Automatic isolation for every alert','A monthly manual report as the only response','A playbook that discards evidence after enrichment'],'Orchestration can automate repetitive enrichment while preserving approval for disruptive actions.'],
 ['4.7','An automated script should create a ticket only if no open ticket exists for the finding. What is the main benefit of that check?',['Safe reruns without duplicate tickets','Automatic vulnerability remediation','Higher risk scores','Elimination of permissions checks'],'Checking for an existing ticket makes repeated runs safer and avoids duplicate work.'],
 ['4.9','Which source best shows whether a named user signed in with MFA from an unfamiliar location?',['Identity provider sign-in logs','DHCP lease history','A public certificate transparency log','A hardware inventory'],'Identity logs usually record authentication method, source, timestamp, and outcome.'],
 ['4.9','A defender needs a summary of communication pairs, byte counts, and timestamps, but not payloads. Which source fits?',['Network flow records','Password vault entries','Server purchase records','File integrity baselines'],'Flow records summarize observed network connections without storing full payloads.'],
 ['5.5','Which activity best gives outside assurance that a control operated for the entire review period?',['An independent audit of dated control evidence','A single approval from the control owner','A ticket showing the control was purchased','A self-assertion without evidence'],'An independent audit examines evidence against criteria across the stated period.'],
 ['5.5','A team wants to evaluate whether people, process, and technology can respond together without disrupting production. Which assessment fits?',['A tabletop exercise with a facilitator','A live production outage','A vendor purchase review','An inventory of licenses only'],'A tabletop lets participants rehearse decisions and reveal gaps without making production changes.'],
 ['5.6','Employees frequently miss targeted phishing reports. Which training change would help most?',['Give role-specific examples and practice using the report button','Require a single annual slide acknowledgment only','Remove reporting so staff can focus on detection','Publish the names of employees who made mistakes'],'Relevant examples and a rehearsed reporting path make correct behavior easier under pressure.'],
 ['5.6','Which metric is most useful for improving a phishing awareness exercise?',['How quickly and how often employees report the simulation','The number of firewalls installed','The total number of all emails sent','The amount of network bandwidth used'],'Reporting rate and time to report give actionable feedback on the behavior the exercise is meant to improve.']
].map(([objective,text,options,explanation])=>({domain:objective[0],objective,text,options,explanation,answer:0}));

function objectiveQuestionPool(){return normalizedQuestions().concat(objectiveSupplement)}
function reviewAnswerKey(a){return a.key||questionKey({lesson:a.lesson,slide:a.slide,text:a.question})}
function objectiveStats(pool,records){
 const byKey=new Map(pool.map(q=>[questionKey(q),q]));
 const latest=new Map();
 for(const record of records)for(const a of record.answers||[]){
  if(a.type==='pbq'||a.selected==='Not answered'||typeof a.correct!=='boolean')continue;
  const key=reviewAnswerKey(a),q=byKey.get(key);
  if(q?.objective)latest.set(key,{objective:q.objective,correct:a.correct});
 }
 const stats=new Map();
 for(const result of latest.values()){
  const counts=stats.get(result.objective)||{correct:0,total:0};
  counts.total++;counts.correct+=Number(result.correct);stats.set(result.objective,counts);
 }
 return {stats,latest};
}
function objectiveDrillQuestions(pool,records,ids,count=5,retry=false){
 const matching=pool.filter(q=>ids.includes(q.objective));
 const last=new Set((records.at(-1)?.answers||[]).map(reviewAnswerKey));
 const distinct=matching.filter(q=>!last.has(questionKey(q)));
 const {latest}=objectiveStats(pool,records);
 const available=retry?matching:distinct;
 const buckets=ids.map(id=>shuffle(available.filter(q=>q.objective===id)).sort((a,b)=>Number(latest.has(questionKey(a)))-Number(latest.has(questionKey(b)))));
 const picked=[];
 while(picked.length<count&&buckets.some(b=>b.length)){
  for(const bucket of buckets){if(bucket.length&&picked.length<count)picked.push(bucket.shift())}
 }
 return picked;
}
function objectiveReviewRows(){
 const pool=objectiveQuestionPool(),records=state.history,{stats}=objectiveStats(pool,records);
 const recent=new Set((records.at(-1)?.answers||[]).map(reviewAnswerKey));
 return officialObjectiveOutline.map(o=>{
  const v=stats.get(o.id)||{correct:0,total:0};
  const status=!v.total?'untested':v.correct/v.total<.75?'weak':'practiced';
  const qs=pool.filter(q=>q.objective===o.id);
  return {...o,...v,status,available:qs.length,fresh:qs.filter(q=>!recent.has(questionKey(q))).length};
 });
}
function objectiveReading(id){
 const ch=(lessonIndex?.textbook?.chapters||[]).find(c=>c.title.startsWith('Topic '+objectiveTextbookTopics[id]+':'));
 return ch?'<a target="_blank" rel="noopener" href="'+encodeURI(lessonIndex.textbook.path)+'#page='+ch.page+'">'+esc(ch.title)+' (PDF p. '+ch.page+') ↗</a>':'';
}
let objectiveReviewFilter='all';
function setObjectiveReviewFilter(filter){if(['all','weak','untested','practiced'].includes(filter)){objectiveReviewFilter=filter;render()}}
function objectiveReview(){
 const rows=objectiveReviewRows();
 const labels={all:'All objectives',weak:'Needs review',untested:'Not tested',practiced:'Practiced'};
 const v=rows.filter(r=>objectiveReviewFilter==='all'||r.status===objectiveReviewFilter);
 const weak=rows.filter(r=>r.status==='weak').sort((a,b)=>(b.total-b.correct)-(a.total-a.correct)||a.correct/a.total-b.correct/b.total);
 const fresh=weak.some(r=>r.fresh);
 return '<h1>Study next</h1><div class="card"><h2>Objective review</h2><p>Based on your latest scored answer to each question in regular Security+ practice. An objective needs review below 75% on the questions you’ve answered. Untested objectives are not counted as weak. Messer results stay separate. This is not a readiness score.</p><div class="flex">'+(weak.length?'<button class="btn primary" '+(session||!fresh?'disabled':'')+' onclick="startObjectiveDrill()">Drill weak objectives</button>':'')+(session?'<button class="btn" onclick="navigate(\'quiz\')">Resume active quiz</button>':'')+'</div>'+(weak.length&&!fresh?'<p class="muted small">No different questions remain for these weak objectives after your latest quiz. Use the readings or retry individual objectives below.</p>':'')+'</div><div class="card"><div class="flex" aria-label="Filter objectives">'+Object.entries(labels).map(([k,label])=>'<button class="btn '+(k===objectiveReviewFilter?'primary':'')+'" aria-pressed="'+(k===objectiveReviewFilter)+'" onclick="setObjectiveReviewFilter(\''+k+'\')">'+label+(k==='all'?'':' ('+rows.filter(r=>r.status===k).length+')')+'</button>').join('')+'</div>'+v.map(r=>'<div class="sub"><div><strong>'+esc(r.id+' '+r.title)+'</strong> <span class="pill">'+labels[r.status]+'</span><p class="muted small">'+(r.total?r.correct+' / '+r.total+' correct on latest attempts':'No scored answers yet')+' · '+r.available+' practice questions</p><p>'+objectiveReading(r.id)+'</p></div>'+(r.available?'<button class="btn" '+(session?'disabled':'')+' onclick="startObjectiveDrill(\''+r.id+'\','+String(!r.fresh)+')">'+(r.fresh?'Practice ':'Retry ')+r.id+'</button>':'')+'</div>').join('')+(!v.length?'<p>No objectives in this group.</p>':'')+'</div>';
}
function startObjectiveDrill(id,retry=false){
 if(session){navigate('quiz');return}
 const rows=objectiveReviewRows().filter(r=>r.status==='weak').sort((a,b)=>(b.total-b.correct)-(a.total-a.correct)||a.correct/a.total-b.correct/b.total);
 const ids=id?[id]:rows.map(r=>r.id);
 const questions=objectiveDrillQuestions(objectiveQuestionPool(),state.history,ids,5,retry);
 if(!questions.length)return;
 session={questions:questions.map(q=>({...q,key:questionKey(q),options:shuffle(q.options.map((text,i)=>({text,correct:i===q.answer,rationale:q.rationales?.[i]})))})),answers:[],index:0,feedback:'immediate',mode:'objective',locked:false,deadline:null};
 saveSession();navigate('quiz');
}

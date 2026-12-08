// Standalone Security+ scenario practice. Does not mutate regular quiz sessions.
const pbqPracticeOrder = [
 {label:'Contain',action:'Isolate the affected workstation while preserving evidence.',why:'Containment limits spread after the alert is validated.'},
 {label:'Review',action:'Record lessons learned and update the playbook.',why:'After restoring service, review what worked and what needs to change.'},
 {label:'Recover',action:'Return the rebuilt workstation to service and monitor it.',why:'Restore service after removing the cause and verifying the system is clean.'},
 {label:'Identify',action:'Validate the alert and establish which device is affected.',why:'Start by confirming this is an incident and scoping it.'},
 {label:'Eradicate',action:'Remove the malicious software and address its entry point.',why:'Remove the cause after containing the affected system, before recovery.'}
];
const pbqPracticeOrderKey=[3,0,4,2,1];
const pbqPracticeNew=[
 {id:'incident-order', title:'Order an incident response',type:'order',
  text:'An endpoint alert comes in during a normal shift. The team has a five-step playbook: confirm scope first, limit spread before cleanup, restore only after cleanup, and review once service is back.',
  explanation:'For this playbook: identify → contain → eradicate → recover → review. Real-world activities may overlap; use the scenario’s stated dependencies.'},
 {id:'access-selection', title:'Choose access controls',type:'match',
  text:'A payroll portal has three roles. Give each role just the permission needed for its job. No one should approve their own changes.',
  overview:['Payroll clerk · prepares a record','Payroll manager · approves a record','Auditor · verifies records'],
  tasks:[
   {label:'Payroll clerk',choices:['Manage all user roles','Create and edit drafts only','Approve and issue payments'],correct:1,why:'Editing drafts is enough to prepare records. Approval belongs to a different role.'},
   {label:'Payroll manager',choices:['Approve another person’s draft','Edit and approve own drafts','Read audit logs only'],correct:0,why:'A separate approver enforces separation of duties without allowing self-approval.'},
   {label:'Auditor',choices:['Delete closed records','Reset payroll staff passwords','View records and audit logs only'],correct:2,why:'Read-only access supports verification without changing the records or their evidence.'}
  ],
  explanation:'Role-based permissions help implement least privilege. Splitting preparation from approval limits the risk that any one role can submit and approve the same transaction.'}
];
const pbqPracticeLegacyWhy=[
 ['HTTPS to a public web server normally uses TCP port 443; the explicitly required rule permits it.',
  'Telnet uses TCP port 23. Deny it to block this legacy plaintext service.',
  'This task specifies a conventional DNS query over UDP; the relevant port is 53.'],
 ['Attempts across many accounts are characteristic of password spraying rather than a single-account guessing pattern.',
  'A deceptive email leading to a fake sign-in form is phishing.',
  'The evidence describes untrusted data changing a database query, which identifies SQL injection.'],
 ['Segmentation keeps guest and production traffic on distinct networks.',
  'Full-disk encryption helps protect the data at rest even if the physical device is stolen.',
  'A redundant service can take over when the primary server fails.']
];
let pbqPracticeRun=null;
function pbqPracticeScenarios(){
 return pbqBank.map((p,i)=>({...p,id:'existing-'+i,title:['Configure firewall rules','Classify security events','Match architecture controls'][i],type:'match',existing:true,
  tasks:p.tasks.map((t,j)=>({...t,why:pbqPracticeLegacyWhy[i][j]}))})).concat(pbqPracticeNew);
}
function pbqPracticeStart(id){
 const scenario=pbqPracticeScenarios().find(q=>q.id===id);if(!scenario)return;
 pbqPracticeRun={scenario,selected:[],order:[0,1,2,3,4],graded:false};
 render();document.getElementById('pbqp-heading')?.focus();
}
function pbqPracticeBack(){
 pbqPracticeRun=null;render();document.getElementById('pbqp-heading')?.focus();
}
function pbqPracticeChoose(task,value){
 const r=pbqPracticeRun;
 if(!r||r.graded||!r.scenario.tasks?.[task]||!Number.isInteger(value)||value< -1||value>=r.scenario.tasks[task].choices.length)return;
 r.selected[task]=value;
 const check=document.getElementById('pbqp-check');
 if(check)check.disabled=!r.scenario.tasks.every((_,i)=>r.selected[i]>=0);
}
function pbqPracticeMove(index,step){
 const r=pbqPracticeRun,next=index+step;
 if(!r||r.graded||r.scenario.type!=='order'||!Number.isInteger(index)||index<0||index>=r.order.length||![-1,1].includes(step)||next<0||next>=r.order.length)return;
 [r.order[index],r.order[next]]=[r.order[next],r.order[index]];
 render();
 const direction=r.order[next+step]===undefined?-step:step;
 document.getElementById('pbqp-move-'+next+'-'+direction)?.focus();
}
function pbqPracticeGrade(){
 const r=pbqPracticeRun;
 if(!r||r.graded||(r.scenario.type==='match'&&!r.scenario.tasks.every((_,i)=>r.selected[i]>=0)))return;
 r.graded=true;
 render();document.getElementById('pbqp-grade')?.focus();
}
function pbqPracticeFeedback(right, expected, why){
 return '<div class="pbq-review-task small"><strong>'+(right?'Correct':'Needs review')+'</strong> · Expected: '+esc(expected)+'<p>'+esc(why)+'</p></div>';
}
function renderPbqPractice(){
 const r=pbqPracticeRun;
 if(!r)return '<h1 id="pbqp-heading" tabindex="-1">PBQ Practice</h1><p class="muted">Practice individual performance-based scenarios at your own pace. Feedback covers each part; the timed mock exam and its scores are unchanged.</p><div class="grid">'+pbqPracticeScenarios().map(q=>'<div class="card"><h2>'+esc(q.title)+'</h2><p>'+esc(q.text)+'</p><button type="button" class="btn primary" onclick="pbqPracticeStart(&quot;'+esc(q.id)+'&quot;)" aria-label="Start '+esc(q.title)+'">Start scenario</button></div>').join('')+'</div>';
 const q=r.scenario,isOrder=q.type==='order';
 const status=isOrder?r.order.map((n,i)=>n===pbqPracticeOrderKey[i]):q.tasks.map((t,i)=>r.selected[i]===t.correct);
 const rows=isOrder?'<ol aria-label="Incident response sequence">'+r.order.map((n,i)=>{
  const row=pbqPracticeOrder[n],expected=pbqPracticeOrder[pbqPracticeOrderKey[i]];
  const controls=[[-1,'Move earlier','↑'],[1,'Move later','↓']].map(([step,label,mark])=>'<button type="button" id="pbqp-move-'+i+'-'+step+'" class="btn" '+(i+step<0||i+step>=r.order.length?'disabled ':'')+'aria-label="'+label+': '+esc(row.label)+'" onclick="pbqPracticeMove('+i+','+step+')">'+mark+'</button>').join('');
  return '<li class="pbq-review-task"><strong>'+esc(row.label)+'</strong><p>'+esc(row.action)+'</p>'+(r.graded?pbqPracticeFeedback(status[i],expected.label,expected.why):'<div class="flex">'+controls+'</div>')+'</li>';
 }).join('')+'</ol>':q.tasks.map((t,i)=>'<div class="pbq-task"><label for="pbqp-task-'+i+'">'+esc(t.label)+'</label><select id="pbqp-task-'+i+'" '+(r.graded?'disabled':'')+' onchange="pbqPracticeChoose('+i+',Number(this.value))"><option value="-1">Choose an action</option>'+t.choices.map((c,j)=>'<option value="'+j+'" '+(r.selected[i]===j?'selected':'')+'>'+esc(c)+'</option>').join('')+'</select>'+(r.graded?'<div class="small">'+pbqPracticeFeedback(status[i],t.choices[t.correct],t.why)+'</div>':'')+'</div>').join('');
 return '<button type="button" class="btn" onclick="pbqPracticeBack()">All scenarios</button><h1 id="pbqp-heading" tabindex="-1">'+esc(q.title)+'</h1><div class="card"><p>'+esc(q.text)+'</p>'+(q.existing?pbqDiagram(q)+pbqEvidence(q):q.overview?'<div class="pbq-topology" aria-label="Payroll roles"><div class="pbq-endpoints">'+q.overview.map(x=>'<div class="pbq-node">'+esc(x)+'</div>').join('')+'</div></div>':'')+(isOrder?'<p class="muted small">Use the arrow buttons to arrange the phases from first to last.</p>':'')+(r.graded?'<h2 id="pbqp-grade" tabindex="-1">'+status.filter(Boolean).length+' / '+status.length+' parts correct</h2>':'')+rows+(r.graded?'<p>'+esc(q.explanation)+'</p><button type="button" class="btn primary" onclick="pbqPracticeStart(&quot;'+esc(q.id)+'&quot;)">Try again</button>':'<button type="button" id="pbqp-check" class="btn primary" '+(!isOrder&&!q.tasks.every((_,i)=>r.selected[i]>=0)?'disabled ':'')+'onclick="pbqPracticeGrade()">Check scenario</button>')+'</div>';
}

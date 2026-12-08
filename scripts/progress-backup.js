/* Browser-local export/import for Security+ progress. No quiz banks or other sections. */
const ProgressBackup=(()=>{
 const format='cyber-knowledge-hub/security-plus-progress',version=1;
 const maps=['completed','flagged','reviewed','objectiveReviewed'];
 const reject=()=>{throw new Error('This file is not a valid Security+ progress backup.')};
 const record=(v)=>v!==null&&typeof v==='object'&&!Array.isArray(v);
 const list=(v,max)=>{if(!Array.isArray(v)||v.length>max)reject();return v};
 const str=(v,max=20000)=>{if(typeof v!=='string'||v.length>max)reject();return v};
 const int=(v,min,max)=>{if(!Number.isSafeInteger(v)||v<min||v>max)reject();return v};
 const bool=(v)=>{if(typeof v!=='boolean')reject();return v};
 const date=(v)=>{let t=Date.parse(str(v,64));if(!Number.isFinite(t))reject();return new Date(t).toISOString()};
 const objective=(v)=>{if(!/^[1-5]\.[1-9]\d?$/.test(str(v,4)))reject();return v};
 const optional=(out,incoming,key,validate)=>{if(incoming[key]!==undefined&&incoming[key]!==null)out[key]=validate(incoming[key])};
 function marks(v){
  if(!record(v)||Object.keys(v).length>12000)reject();
  const out=Object.create(null);
  for(const [k,value] of Object.entries(v)){
   if(!k||k.length>1000||['__proto__','constructor','prototype'].includes(k))reject();
   out[k]=bool(value);
  }
  return out;
 }
 function quizAnswer(v){
  if(!record(v)||!(/^[1-5]$/.test(String(v.domain))))reject();
  const out={domain:Number(v.domain),question:str(v.question),selected:str(v.selected),correctAnswer:str(v.correctAnswer),correct:bool(v.correct),explanation:str(v.explanation??'')};
  optional(out,v,'key',str);
  optional(out,v,'lesson',x=>int(x,1,16));
  optional(out,v,'slide',x=>int(x,1,10000));
  optional(out,v,'objective',objective);
  optional(out,v,'difficulty',x=>str(x,50));
  optional(out,v,'type',x=>str(x,50));
  optional(out,v,'tasks',x=>list(x,100).map(t=>{
   if(!record(t))reject();
   return {label:str(t.label),selected:str(t.selected),correct:str(t.correct),isCorrect:bool(t.isCorrect)};
  }));
  optional(out,v,'choiceRationales',x=>list(x,30).map(r=>{
   if(!record(r))reject();
   const item={text:str(r.text)};optional(item,r,'rationale',str);return item;
  }));
  return out;
 }
 function quizAttempt(v){
  if(!record(v))reject();
  const out={id:int(v.id,0,Number.MAX_SAFE_INTEGER),date:date(v.date),mode:str(v.mode??'practice',40),answers:list(v.answers,500).map(quizAnswer)};
  out.total=int(v.total,1,500);out.correct=int(v.correct,0,out.total);
  if(out.total!==out.answers.length||out.correct!==out.answers.filter(a=>a.correct).length)reject();
  optional(out,v,'timedOut',bool);optional(out,v,'timed',bool);
  return out;
 }
 function exam(v,allowAll=false){
  if(!(v==='A'||v==='B'||v==='C'||(allowAll&&v==='all')))reject();return v;
 }
 function messerAttempt(v){
  if(!record(v))reject();
  const out={date:date(v.date),exam:exam(v.exam,true),total:int(v.total,1,500),correct:int(v.correct,0,v.total),answers:list(v.answers,500).map(a=>{
   if(!record(a))reject();
   return {exam:exam(a.exam),number:int(a.number,1,1000),right:bool(a.right)};
  })};
  if(out.total!==out.answers.length||out.correct!==out.answers.filter(a=>a.right).length||out.answers.some(a=>out.exam!=='all'&&a.exam!==out.exam))reject();
  return out;
 }
 function build(regular,messer){
  const securityPlus={history:list(regular.history,10000).map(quizAttempt)};
  for(const key of maps)securityPlus[key]=marks(regular[key]??{});
  return {format,version,exportedAt:new Date().toISOString(),securityPlus,messerHistory:list(messer,10000).map(messerAttempt)};
 }
 function parse(payload){
  if(!record(payload)||payload.format!==format)reject();
  if(payload.version!==version)throw Error('This backup version is not supported by this app.');
  if(!record(payload.securityPlus))reject();
  return build(payload.securityPlus,payload.messerHistory);
 }
 function mergeRows(local,imported,key){
  const seen=new Set(local.map(key));const added=[];
  for(const row of imported){
   const k=key(row);if(!seen.has(k)){added.push(row);seen.add(k)}
  }
  return {all:added.length?[...local,...added].sort((a,b)=>Date.parse(a.date)-Date.parse(b.date)):local,added:added.length};
 }
 const quizKey=(v)=>JSON.stringify([v.id,date(v.date),v.answers.map(a=>[a.question,a.selected,!!a.correct])]);
 const messerKey=(v)=>JSON.stringify([date(v.date),v.exam,v.answers.map(a=>[a.exam,a.number,!!a.right])]);
 function merge(regular,messer,backup){
  const next={...regular};
  let marksAdded=0;
  for(const key of maps){
   const target=Object.assign(Object.create(null),regular[key]||{});
   for(const [id,checked] of Object.entries(backup.securityPlus[key])){
    if(checked&&!target[id]){target[id]=true;marksAdded++}
   }
   next[key]=target;
  }
  const quiz=mergeRows(regular.history,backup.securityPlus.history,quizKey);
  const practice=mergeRows(messer,backup.messerHistory,messerKey);
  next.history=quiz.all;
  return {regular:next,messer:practice.all,quizAdded:quiz.added,messerAdded:practice.added,marksAdded};
 }
 function writeBoth(store,firstKey,first,secondKey,second){
  const a=JSON.stringify(first),b=JSON.stringify(second),before=store.getItem(firstKey);
  store.setItem(firstKey,a);
  try{store.setItem(secondKey,b)}catch(error){
   if(before===null)store.removeItem(firstKey);else store.setItem(firstKey,before);
   throw error;
  }
 }
 return {build,parse,merge,writeBoth};
})();

let progressBackupPending=null,progressBackupStatus='',progressBackupReadId=0;
function progressBackupPanel(){
 const pending=progressBackupPending;
 const preview=pending?'<p>Ready to merge: '+pending.securityPlus.history.length+' regular quiz sessions and '+pending.messerHistory.length+' Messer sessions.</p><div class="flex"><button class="btn primary" onclick="mergeProgressBackup()">Merge backup</button><button class="btn" onclick="cancelProgressBackup()">Cancel</button></div>':'';
 return '<div class="card"><h2>Progress backup</h2><p>Move your completed topics, study flags, review marks and quiz history to another device. The file does not include active quizzes, question banks, Drive data or other sections.</p><p class="muted small">Restoring merges both devices’ progress and skips duplicate quiz sessions. A topic marked complete or flagged on either device stays marked.</p><div class="flex"><button class="btn" onclick="downloadProgressBackup()">Download progress backup</button></div><label>Choose a backup to restore <input type="file" accept=".json,application/json" onchange="chooseProgressBackup(this)"></label><p role="status" aria-live="polite">'+esc(progressBackupStatus)+'</p>'+preview+'</div>';
}
function downloadProgressBackup(){
 try{
  const backup=ProgressBackup.build(state,messerHistory);
  const url=URL.createObjectURL(new Blob([JSON.stringify(backup,null,2)+'\n'],{type:'application/json'}));
  const link=document.createElement('a');
  link.href=url;link.download='Security-Plus-progress-'+backup.exportedAt.slice(0,10)+'.json';
  // Appending anchors before clicking also works on older versions of mobile Safari.
  document.body.appendChild(link);link.click();link.remove();
  setTimeout(()=>URL.revokeObjectURL(url),3000);
 }catch{progressBackupStatus='Could not create a backup from this browser’s saved progress.';render()}
}
async function chooseProgressBackup(input){
 const file=input.files?.[0];if(!file)return;
 const readId=++progressBackupReadId;
 progressBackupPending=null;
 progressBackupStatus='Reading backup…';render();
 try{
  if(file.size>8*1024*1024)throw Error('Choose a progress backup no larger than 8 MB.');
  const parsed=ProgressBackup.parse(JSON.parse(await file.text()));
  if(readId!==progressBackupReadId)return;
  progressBackupPending=parsed;progressBackupStatus='Backup validated. No progress has been changed yet.';
 }catch(error){
  if(readId!==progressBackupReadId)return;
  progressBackupStatus=error instanceof SyntaxError?'This file is not a valid JSON backup.':error.message;
 }
 render();
}
function cancelProgressBackup(){progressBackupReadId++;progressBackupPending=null;progressBackupStatus='Restore canceled. Your progress is unchanged.';render()}
function mergeProgressBackup(){
 if(!progressBackupPending)return;
 try{
  const result=ProgressBackup.merge(state,messerHistory,progressBackupPending);
  if(result.quizAdded||result.messerAdded||result.marksAdded){
   ProgressBackup.writeBoth(localStorage,KEY,result.regular,messerHistoryKey,result.messer);
   state=result.regular;messerHistory=result.messer;
  }
  progressBackupPending=null;
  progressBackupStatus='Restored '+result.quizAdded+' regular quiz sessions, '+result.messerAdded+' Messer sessions and '+result.marksAdded+' study marks. Existing progress was kept.';
 }catch{progressBackupStatus='Unable to restore. Your browser’s storage may be full or unavailable.'}
 render();
}
function progressCsvCell(value){
 const raw=String(value),safe=/^[\t\r\n]|^\s*[=+\-@]/.test(raw)?"'"+raw:raw;
 return '"'+safe.replace(/"/g,'""')+'"';
}

// Scope: practice rendering, ordering, feedback and standalone state.
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');

const html=fs.readFileSync('index.html','utf8');
const bank=html.match(/const pbqBank=\[[\s\S]*?\n\];/);
assert(bank,'Standalone practice uses the existing mock bank');
const nodes=new Map();
const ctx=vm.createContext({
 document:{getElementById(id){if(!nodes.has(id))nodes.set(id,{focus(){}});return nodes.get(id)}},
 render(){},esc:s=>String(s),
 pbqDiagram:()=>'',pbqEvidence:()=>''
});
vm.runInContext(bank[0]+'\n'+fs.readFileSync('scripts/pbq-practice.js','utf8'),ctx);
const js=code=>vm.runInContext(code,ctx);
const baseline=js('JSON.stringify(pbqBank)');
assert.equal(js('pbqPracticeScenarios().length'),5);
assert.match(js('renderPbqPractice()'),/Order an incident response/);
js("pbqPracticeStart('existing-0');pbqPracticeChoose(0,0);pbqPracticeGrade()");
assert.equal(js('pbqPracticeRun.graded'),false,'Partial match cannot be submitted');
js('pbqPracticeChoose(1,1);pbqPracticeChoose(2,0);pbqPracticeGrade()');
assert.match(js('renderPbqPractice()'),/3 \/ 3 parts correct/);
assert.match(js('renderPbqPractice()'),/TCP port 443/);
js("pbqPracticeStart('incident-order');pbqPracticeMove(0,-1);pbqPracticeMove(3,-1);pbqPracticeMove(2,-1);pbqPracticeMove(1,-1);pbqPracticeMove(4,-1);pbqPracticeMove(3,-1);pbqPracticeMove(4,-1);pbqPracticeGrade()");
assert.match(js('renderPbqPractice()'),/5 \/ 5 parts correct/);
js("pbqPracticeStart('access-selection');pbqPracticeChoose(0,1);pbqPracticeChoose(1,1);pbqPracticeChoose(2,2);pbqPracticeGrade()");
assert.match(js('renderPbqPractice()'),/2 \/ 3 parts correct/);
assert.match(js('renderPbqPractice()'),/Needs review/);
assert.match(js('renderPbqPractice()'),/Approve another person’s draft/);
js('pbqPracticeBack()');
assert.equal(js('pbqPracticeRun'),null);
assert.equal(js('JSON.stringify(pbqBank)'),baseline);
console.log('PASS: five standalone PBQ scenarios, ordering, per-part grading, replay and unchanged mock bank');

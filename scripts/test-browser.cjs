// Chromium end-to-end checks for the published static app.
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({headless:true,...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{})});
 try{
  for(const viewport of [{width:1280,height:800},{width:390,height:844}]){
   const page=await browser.newPage({viewport});
   const errors=[];
   page.on('pageerror',e=>errors.push(e.message));
   await page.route('https://accounts.google.com/**',route=>route.fulfill({status:200,contentType:'text/javascript',body:''}));
   await page.goto(process.env.HUB_URL||'http://127.0.0.1:8765/',{waitUntil:'networkidle'});
   await page.getByText('Study progress').waitFor();
   assert.deepEqual(await page.locator('[data-hub]').allTextContents(),['Security+','CNAB Exam Prep','Knowledge Base ']);
   assert(await page.locator('[data-hub=kb]').isDisabled());
   assert.equal(await page.locator('[data-hub=kb] svg').count(),1);
   await page.getByRole('button',{name:'Practice Quiz',exact:true}).click();
   await page.getByText(/Question bank: \d+ questions/).waitFor();
   await page.locator('#count').fill('2');
   await page.getByRole('button',{name:'Start quiz',exact:true}).click();
   await page.getByText('Question 1 of 2').waitFor();
   await page.getByRole('button',{name:'Flag for review'}).click();
   await page.getByRole('button',{name:'Unflag question'}).waitFor();
   await page.locator('button.option').first().click();
   await page.getByRole('button',{name:'Next question'}).click();
   await page.reload({waitUntil:'networkidle'});
   await page.getByText('Question 2 of 2').waitFor();
   await page.getByRole('button',{name:'Go to question 1'}).click();
   await page.getByRole('button',{name:'Unflag question'}).waitFor();
   await page.getByRole('button',{name:'Go to question 2'}).click();
   await page.locator('button.option').first().click();
   await page.getByRole('button',{name:'Finish quiz'}).click();
   await page.getByRole('heading',{name:'Review before submission'}).waitFor();
   page.once('dialog',dialog=>dialog.accept());
   await page.getByRole('button',{name:'Submit quiz'}).click();
   await page.getByRole('heading',{name:'Quiz complete'}).waitFor();
   // Source-only quiz: validate that loaded lesson questions render and finish.
   await page.getByRole('button',{name:'Practice Quiz',exact:true}).click();
   await page.locator('#pool').selectOption('source');
   await page.locator('#count').fill('1');
   await page.getByRole('button',{name:'Start quiz',exact:true}).click();
   await page.getByText('Question 1 of 1').waitFor();
   await page.locator('button.option').first().click();
   await page.getByRole('button',{name:'Finish quiz'}).click();
   await page.getByRole('heading',{name:'Review before submission'}).waitFor();
   page.once('dialog',dialog=>dialog.accept());
   await page.getByRole('button',{name:'Submit quiz'}).click();
   await page.getByRole('heading',{name:'Quiz complete'}).waitFor();
   // Every slide-sourced question should provide an indexed textbook topic link.
   await page.locator("details.topic > summary").first().click();
   const textbookLink=page.getByRole('link',{name:/Read (?:Topic \d+[A-Z]|Lesson \d+): .*PDF p\. \d+/}).first();
   await textbookLink.waitFor();
   assert.match(await textbookLink.getAttribute('href'),/CompTIA.*Student\.pdf#page=\d+$/,'Textbook topic links point to PDF pages');
   // History should retain both completed sessions.
   await page.getByRole('button',{name:'History & Export'}).click();
   await page.getByRole('heading',{name:'Quiz history & export'}).waitFor();
   assert.equal(await page.locator('.sub').count()>=2,true,'Quiz history contains both sessions');
   // Study Next uses past general answers and has a dedicated follow-up drill.
   const nav=page.getByRole('navigation',{name:'Main navigation'});
   await nav.getByRole('button',{name:'Study Next',exact:true}).click();
   await page.getByRole('heading',{name:'Objective review'}).waitFor();
   await page.getByRole('button',{name:/Not tested \(\d+\)/}).click();
   await page.getByText('No scored answers yet',{exact:false}).first().waitFor();
   await page.getByRole('button',{name:'Practice 4.7',exact:true}).click();
   await page.getByRole('heading',{name:'Objective follow-up drill'}).waitFor();
   await page.getByText(/Objective 4\.7/).waitFor();
   await page.locator('button.option').first().click();
   // The PBQ laboratory leaves the regular active quiz intact.
   await nav.getByRole('button',{name:'PBQ Practice',exact:true}).click();
   await page.getByRole('button',{name:'Start Order an incident response'}).click();
   await page.getByRole('button',{name:'Move earlier: Identify'}).click();
   await page.getByRole('button',{name:'Check scenario'}).click();
   await page.getByRole('heading',{name:/[0-5] \/ 5 parts correct/}).waitFor();
   await page.getByRole('button',{name:'All scenarios'}).click();
   await page.getByRole('button',{name:'Start Choose access controls'}).click();
   await page.getByLabel('Payroll clerk').selectOption('1');
   await page.getByLabel('Payroll manager').selectOption('0');
   await page.getByLabel('Auditor').selectOption('2');
   await page.getByRole('button',{name:'Check scenario'}).click();
   await page.getByRole('heading',{name:'3 / 3 parts correct'}).waitFor();
   await nav.getByRole('button',{name:'Practice Quiz',exact:true}).click();
   await page.getByRole('heading',{name:'Objective follow-up drill'}).waitFor();
   // End the follow-up using the normal review-and-submit flow.
   await page.getByRole('button',{name:'Next question'}).click();
   await page.locator('button.option').first().click();
   await page.getByRole('button',{name:'Finish quiz'}).click();
   page.once('dialog',dialog=>dialog.accept());
   await page.getByRole('button',{name:'Submit quiz'}).click();
   await page.getByRole('heading',{name:'Quiz complete'}).waitFor();
   await nav.getByRole('button',{name:'History & Export'}).click();
   const saveFile=page.waitForEvent('download');
   await page.getByRole('button',{name:'Download progress backup'}).click();
   const downloaded=await saveFile;
   await page.getByLabel('Choose a backup to restore').setInputFiles(await downloaded.path());
   await page.getByRole('button',{name:'Merge backup'}).click();
   await page.getByText(/Restored 0 regular quiz sessions/).waitFor();
   // Verify local-only Messer import, grading, reload and independent history.
   await page.getByRole('button',{name:'Messer Practice Quiz',exact:true}).click();
   await page.getByText('255 questions loaded',{exact:true}).waitFor();
   await page.locator('#messer-exam').selectOption('C');
   await page.getByText('(85 available)',{exact:true}).waitFor();
   await page.locator('#messer-count').fill('1');
   await page.getByRole('button',{name:'Start Messer quiz'}).click();
   await page.getByText(/Question 1 of 1 · Exam C/).waitFor();
   page.once('dialog',dialog=>dialog.accept());
   await page.getByRole('button',{name:'End quiz'}).click();
   const fixture={source:"materials/Messer_J._Professor_Messer's_SY0-701_CompTIA_Security_+_Practice_Exams_2024.pdf",questions:[
    {exam:'A',number:6,prompt:'Which control is preventive?',options:['A door lock','An audit log'],answers:[0],explanation:'A door lock prevents entry.',answerPage:52},
    {exam:'B',number:6,prompt:'Choose two recovery measures.',options:['Restores','Backups','Password rotation'],answers:[0,1],explanation:'Restores and backups support recovery.',answerPage:177}
   ]};
   await page.locator('input[type=file]').setInputFiles({name:'fixture.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(fixture))});
   await page.getByText('Imported 2 questions. Saved on this device.').waitFor();
   await page.locator('#messer-exam').selectOption('B');
   await page.getByRole('button',{name:'Start Messer quiz'}).click();
   await page.getByLabel('Restores',{exact:true}).check();
   assert(await page.getByRole('button',{name:'Check answer'}).isDisabled());
   await page.getByLabel('Password rotation',{exact:true}).check();
   await page.reload({waitUntil:'domcontentloaded'});
   await page.getByRole('button',{name:'Messer Practice Quiz',exact:true}).click();
   assert(await page.getByLabel('Password rotation',{exact:true}).isChecked());
   await page.getByRole('button',{name:'Check answer'}).click();
   await page.getByText('Incorrect',{exact:true}).waitFor();
   await page.getByRole('button',{name:'See results'}).click();
   await page.getByRole('heading',{name:'0 / 1 correct'}).waitFor();
   await page.getByRole('button',{name:'New Messer quiz'}).click();
   await page.getByRole('heading',{name:'Messer history'}).waitFor();
   await page.getByRole('button',{name:'Retry missed (1)'}).click();
   await page.getByText('Choose two recovery measures.').waitFor();
   assert(!(await page.evaluate(()=>document.documentElement.scrollWidth>window.innerWidth+2)));
   // Mock exam should include every loaded question and have an active timer.
   await page.getByRole('button',{name:'Practice Quiz',exact:true}).click();
   await page.getByRole('button',{name:/Start 90-question exam simulation/}).click();
   await page.getByText('Question 1 of 90').waitFor();
   await page.locator('#quiz-clock').waitFor();
   assert.equal(errors.length,0,'No uncaught page errors: '+errors.join('; '));
   const overflow=await page.evaluate(()=>document.documentElement.scrollWidth>window.innerWidth+2);
   assert(!overflow,'No horizontal overflow at '+viewport.width+'px');
   await page.close();
   console.log('PASS Chromium viewport '+viewport.width+'x'+viewport.height+': load, question bank, quiz, reload, results, layout');
  }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});

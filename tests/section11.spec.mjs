import {test,expect} from '@playwright/test';
test('section 11 prediction, parameter limits, reading, retry and lab links',async({page})=>{
 await page.goto('/AIagentsinSTEM/lesson-11/archive.html',{waitUntil:'domcontentloaded'});
 await page.getByRole('button',{name:'Compare matched replays'}).click();
 await expect(page.locator('#proposal-outcome')).toContainText('PROMOTE. Correct cases: 1 → 3');
 await page.locator('#field').selectOption('extra_review');
 await page.locator('#predict').selectOption('reject');
 await page.getByRole('button',{name:'Compare matched replays'}).click();
 await expect(page.locator('#proposal-outcome')).toContainText('REJECT. Correct cases: 3 → 3');
 await expect(page.locator('#result')).toBeHidden();
 await page.getByLabel('It slides immediately.').check();
 await page.getByRole('button',{name:'Test my prediction'}).click();
 await expect(page.locator('#readout')).toContainText('static · a = 0.000');
 for(let i=0;i<4;i++)await page.locator('#parameter').press('ArrowRight');
 await expect(page.locator('#readout')).toContainText('kinetic · a = 3.046');
 await page.locator('#case').selectOption('angles');
 await page.getByLabel('30° from vertical.').check();
 await page.getByRole('button',{name:'Test my prediction'}).click();
 await page.locator('#parameter').press('End');
 await expect(page.locator('#readout')).toContainText('7.515');
 await page.locator('#case').selectOption('pulley');
 await page.getByLabel('Hanging side.').check();
 await page.getByRole('button',{name:'Test my prediction'}).click();
 await expect(page.locator('#readout')).toContainText('3.270');
 await page.locator('#parameter').press('Home');
 await expect(page.locator('#readout')).toContainText('3.924');
 await page.getByRole('button',{name:'Try the prediction again'}).click();
 await expect(page.locator('#result')).toBeHidden();
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBeTruthy();
 await page.getByRole('link',{name:'Read the undergraduate lecture notes'}).click();
 await expect(page.getByRole('heading',{name:/27\. Research literature/})).toBeAttached();
});
for(const notebook of ['build-scientific-team','frozen-scientific-agents']) test('section 11 executes '+notebook+' in a fresh Pyodide kernel',async({page},info)=>{
 test.skip(info.project.name!=='desktop');test.setTimeout(200000);
 await page.goto('/AIagentsinSTEM/lite/lab/index.html?path='+notebook+'.ipynb');
 const idle=page.getByRole('button',{name:/^Python \(Pyodide\)\s*\|\s*Idle$/});
 await expect.poll(async()=>{
  const dialog=page.locator('.jp-Dialog').filter({hasText:'Select Kernel'});
  if(await dialog.isVisible()){await dialog.locator('select').selectOption({label:'Python (Pyodide)'});await dialog.getByRole('button',{name:/^Select/}).click();}
  return idle.isVisible();
 },{timeout:105000}).toBe(true);
 await page.getByRole('menuitem',{name:'Run',exact:true}).click();
 await page.getByRole('menuitem',{name:'Run All Cells',exact:true}).click();
 await expect(page.locator('.jp-OutputArea-output').filter({hasText:'REPLAY_COMPLETE'})).toBeVisible({timeout:65000});
 const output=(await page.locator('.jp-OutputArea-output').allTextContents()).join(' ');
 if(notebook.startsWith('build')){expect(output).toContain('promote');expect(output).toContain('reject');}else{expect(output).toContain('3.27');expect(output).toContain('extra calls');}expect(output).not.toContain('Traceback');
});


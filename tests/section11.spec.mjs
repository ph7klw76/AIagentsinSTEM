import {test,expect} from '@playwright/test';
test('section 11 prediction, parameter limits, reading, retry and lab links',async({page})=>{
 await page.goto('/AIagentsinSTEM/lesson-11/',{waitUntil:'domcontentloaded'});
 await expect(page.locator('#result')).toBeHidden();
 await page.getByLabel('They give the same rate').check();
 await page.getByRole('button',{name:'Test my prediction'}).click();
 await expect(page.locator('#readout')).toContainText('20.0%');
 await page.locator('#spread').press('Home');
 await expect(page.locator('#readout')).toContainText('Shortfall: 0.0%');
 await page.locator('#spread').press('End');
 await expect(page.locator('#readout')).toContainText('800 meV²');
 await page.getByRole('button',{name:'Try the prediction again'}).click();
 await expect(page.locator('#result')).toBeHidden();
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBeTruthy();
 await page.getByRole('link',{name:'Read the full graduate lecture notes'}).click();
 await expect(page.getByRole('heading',{name:/20\. Seminar problems/})).toBeAttached();
});
test('section 11 notebook executes in a fresh Pyodide kernel',async({page},info)=>{
 test.skip(info.project.name!=='desktop');test.setTimeout(200000);
 await page.goto('/AIagentsinSTEM/lite/lab/index.html?path=frozen-scientific-agents.ipynb');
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
 expect(output).toContain('0.105');expect(output).toContain("conditional");expect(output).not.toContain('Traceback');
});


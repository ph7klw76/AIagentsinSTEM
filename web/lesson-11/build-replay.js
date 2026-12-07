const report = await fetch('example-report.json').then(response=>response.json());
const form = document.querySelector('#replay-proposal');
const result = document.querySelector('#proposal-outcome');
form.addEventListener('submit',event=>{
 event.preventDefault();
 const data=new FormData(form);
 const change=report.events.find(e=>e.field===data.get('field'));
 const verdict=change.decision===data.get('predict')?'Your prediction matches the release gate.':'The measured result changes this decision.';
 result.textContent=verdict+' '+change.decision.toUpperCase()+'. Correct cases: '+change.before.correct+' → '+change.after.correct+' of '+change.after.total+'. Calls: '+change.before.calls+' → '+change.after.calls+'. Protected case: passed. Active release: '+change.active.slice(0,10)+'.';
});
form.addEventListener('change',()=>{result.textContent='';});


document.querySelector('#copy-master').addEventListener('click',async()=>{
 const prompt=document.querySelector('#master-text');
 const status=document.querySelector('#copy-status');
 try{
  await navigator.clipboard.writeText(prompt.textContent);
  status.textContent='Complete prompt copied.';
 }catch{
  const range=document.createRange();range.selectNodeContents(prompt);
  const selection=window.getSelection();selection.removeAllRanges();selection.addRange(range);
  status.textContent='Prompt selected. Use your device’s Copy command.';
 }
});

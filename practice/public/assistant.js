import {api} from './coding.js'
const rubric=[
 ['Problem understanding',[/\b(input|read|given|array|string|integers?|readings?|times?|pairs?|numbers?)\b/i,/\b(output|return|print|find|compute|longest|minimum|maximum)\b/i,/constraint|bound|limit|at most|up to|[0-9]{3}|≤/i],'Describe the input, required result and limits.'],
 ['Clarity',[/explain|propose|suggest|provide|write|show|compare|give|review/i,/c\+\+|pseudocode|step.by.step|bullets|brief|format/i,/first|then|before|only|without|avoid/i],'Specify the action, format and order of work.'],
 ['Approach',[/algorithm|approach|strategy|plan|pseudocode/i,/complexity|efficient|linear|runtime|O\(|space|memory/i,/why|justify|invariant|trade.off|compare|prove/i],'Ask for a plan, its cost and why it works.'],
 ['Checking output',[/test|check|verify|validate|trace|dry.run/i,/edge|corner|empty|single|zero|duplicate|negative|tie|overflow/i,/expected|actual|failed|mismatch|counterexample|incorrect/i],'Ask for tests, boundary cases and expected versus actual output.']
]
export function ratings(messages){
 const text=messages.filter(m=>m.role==='user').map(m=>m.content).join('\n')
 return rubric.map(([label,rules,tip])=>({label,points:rules.filter(rule=>rule.test(text)).length,tip}))
}
export async function assistant(ctx){
 const {$,button:b,esc:e,current,save}=ctx
 let mode,pending=false
 const names={apple:'Apple Intelligence · On this Mac',openai:'OpenAI',manual:'Copy-paste mode'}
 function provider(s){
  if(s.manual||s.provider==='manual')return 'manual'
  if(s.provider==='openai'&&mode?.openai)return 'openai'
  return mode?.apple?.available?'apple':'manual'
 }
 function status(){
  const el=$('#ai-status')
  if(el)el.textContent=!mode?'Checking Apple Intelligence…':mode.apple?.available?'Apple Intelligence is ready on this Mac. Choose a task to chat with the on-device tutor.':(mode.apple?.reason||'Apple Intelligence is unavailable.')+' Copy-paste is available.'
 }
 async function check(){
  mode=null
  try{mode=await api('mode',{})}
  catch{mode={apple:{available:false,reason:'Could not check Apple Intelligence. Check the local server.'}}}
  status()
  const s=current()
  if(s?.kind==='ai'&&$('#assistant'))draw(s)
 }
 function draw(s,notice=''){
  const selected=provider(s),manual=selected==='manual'
  const info={
   manual:'Save a prompt and copy the task, code and conversation to another assistant. Paste the reply below.',
   apple:'Your task, editor and recent messages stay on this Mac. Long code and conversations may be shortened.',
   openai:'Send shares the task, current editor and conversation with OpenAI. API charges may apply.'
  }
  const toggle=Object.keys(names).filter(k=>k!==selected&&(k==='manual'||(k==='apple'?mode?.apple?.available:mode?.openai))).map(k=>b('provider:'+k,'Use '+(k==='apple'?'Apple Intelligence':k==='manual'?'copy-paste':'OpenAI'),'link',pending)).join(' ')
  $('#assistant').innerHTML=`<div class="box"><div class="row"><b>AI assistant</b><strong id="provider" class="${selected==='apple'?'pass':''}">${mode?names[selected]:'Checking Apple Intelligence…'}</strong></div>
  ${mode?.apple?.reason?'<small>'+e(mode.apple.reason)+'</small>'+b('check','Check again','link',pending):''}
  <p>${mode?info[selected]:'Preparing on-device chat. You can draft your question now.'}</p>
  <div id="log">${s.messages.map(m=>'<b>'+(m.role==='user'?'You':e(names[m.provider]||'Assistant'))+'</b><pre>'+e(m.content)+'</pre>').join('')}</div>
  <textarea aria-label="Prompt" id="prompt" maxlength="4000" placeholder="Ask for an approach, constraints or tests…">${e(s.draft)}</textarea>
  <div class="chat-controls">${b('ask',!mode?'Checking…':manual?'Save & copy prompt':'Send','primary',!mode||pending)} ${manual&&mode?b('copy','Copy conversation'):''}${toggle}</div>
  <p id="notice" role="status">${e(notice)}</p>
  ${manual&&mode?'<textarea id="reply" maxlength="16000" placeholder="Paste the assistant’s reply here">'+e(s.reply)+'</textarea>'+b('reply','Add reply'):''}
  <small>Prompt ratings use your saved prompts only. Review code before running it.</small></div>`
  $('#log').scrollTop=$('#log').scrollHeight
  $('#prompt').oninput=ev=>{s.draft=ev.target.value;save()}
  if($('#reply'))$('#reply').oninput=ev=>{s.reply=ev.target.value;save()}
 }
 async function act(s,key,v){
  if(pending)return
  if(key==='check'){check();draw(s);return}
  if(key==='provider'){s.provider=v;s.manual=v==='manual';draw(s);return}
  const selected=provider(s)
  if(key==='reply'){
   if(!s.reply?.trim())return
   s.messages.push({role:'assistant',content:s.reply});s.reply='';draw(s);return
  }
  if(key==='ask'){
   if(!s.draft?.trim()){$('#notice').textContent='Enter a prompt first.';return}
   s.messages.push({role:'user',content:s.draft});s.draft='';save();draw(s)
  }
  if(selected==='manual'){
   const text=['C++17 · '+s.task.description,JSON.stringify(s.task.samples),s.code,...s.messages.map(m=>m.role+' → '+m.content)].join('\n\n')
   try{await navigator.clipboard.writeText(text);if(s===current())$('#notice').textContent='Copied. Paste into your external assistant.'}
   catch{if(s===current())$('#notice').innerHTML='Copy this text manually<textarea readonly>'+e(text)+'</textarea>'}
  }else{
   pending=true;draw(s,'Waiting for '+names[selected]+'…')
   try{
    const {answer}=await api('chat',{id:Number(s.id),code:s.code,messages:s.messages,provider:selected})
    if(s!==current())return
    s.messages.push({role:'assistant',content:answer,provider:selected})
   }catch(err){
    if(s!==current())return
    s.chatError=err.message+' Your prompt was saved. You can try again or select copy-paste.'
   }finally{
    pending=false
    const live=current()
    if(live===s){
     draw(s,s.chatError);delete s.chatError;save()
    }else if(live?.kind==='ai')draw(live)
   }
  }
 }
 function review(s,topics){
  return '<div class="box"><h2>Prompt feedback</h2><p>Local keyword rubric · One point per signal, up to three per area. Separate from code correctness.</p>'+ratings(s.messages).map(({label,points,tip})=>{
   topics.push([label,points===3])
   return '<div class="row"><span>'+label+'<small>'+tip+'</small></span><b>'+points+' / 3</b></div>'
  }).join('')+'<details><summary>Conversation</summary>'+s.messages.map(m=>'<b>'+e(m.role)+'</b><pre>'+e(m.content)+'</pre>').join('')+'</details></div>'
 }
 check()
 await ctx.register('ai',{draw,act,review,status})
}

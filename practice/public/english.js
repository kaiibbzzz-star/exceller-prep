import {transcribe,feedback} from './feedback.js'
import {pictures} from './pictures.js'
const words=text=>text?.trim().split(/\s+/).filter(Boolean).length||0
const audio=(url,label)=>`<audio controls preload="metadata" aria-label="${label}" src="${url}"></audio>`
const hasAnswer=(s,p)=>p.questions?p.questions.every(q=>s.answers[q.id]!=null):p.seconds?(s.spoken[p.title]>0||words(s.transcripts?.[p.title])>0):words(s.drafts[p.title])>0
const count=(s,panels)=>panels.filter(p=>hasAnswer(s,p)).length
const check=(text,p)=>`${words(text)} words · Aim for ${p.range}`
export async function english({main,$,history,weak,rows,chrome,button:b,back,esc:e,start,modules,actions,current,save,render}){
 const bank=await fetch('/english.json').then(r=>r.json())
 const mount=feedback({esc:e,button:b,actions,history},bank)
 const clips=new Map(),pending=new Map(),issues=new Map()
 let pipeline=Promise.resolve()
 let submitting=false
 let active=null,request=0
 const panels=s=>bank[s.set]
 actions.english=v=>{
  if(v==null){
   chrome('english')
   document.title='English communication · Exceller'
   const list=history().filter(a=>a.kind==='english')
   main.innerHTML=`<section class="narrow">${back()}<div><div class="eyebrow">Stage 01 · Standalone practice</div><h1>English communication</h1>
   <p>Each 30-minute test covers reading, listening, speaking and writing. Use headphones for the clips. Record your voice or type a transcript. Apple Intelligence reviews open responses on this Mac after submission. Your English scores and progress stay separate from the five main mocks.</p></div>
   <div class="box">${bank.map((_,n)=>{
    const attempts=list.filter(a=>a.set===n)
    return '<div class="row"><span><b>English test 0'+(n+1)+'</b><small>'+(attempts.length?'Last score · '+attempts[0].points+' / '+attempts[0].total:'30 min · 25 MCQs · 7 practice tasks')+'</small></span>'+b('english:'+n,attempts.length?'Retake →':'Start test →','primary')+'</div>'
   }).join('')}</div>
   <div class="split"><div class="box"><h2>English history</h2>${rows(list)}</div><div class="box"><h2>Weak topics</h2><p>Below 80% across English attempts</p>${weak(list)}</div></div></section>`
   window.scrollTo(0,0)
   return
  }
  start('english','English communication · Set 0'+(+v+1),30,{set:+v,page:0,answers:{},drafts:{},spoken:{},transcripts:{},edited:{}})
 }
 function player(s,p){
  return p.sound?audio('/'+p.sound+'-'+s.set+'.mp3',p.title):''
 }
 function stimulus(s,p){
  return (p.text?'<div class="passage">'+e(p.text)+'</div>':'')+player(s,p)+(p.scene!=null?pictures(p.scene):'')
 }
 function speaking(s,p){
  const url=clips.get(p.title)
  return `<div class="speech">
   <div class="row"><b id="elapsed">${s.spoken[p.title]||0} / ${p.seconds} seconds</b>
   ${active?b('stop','Finish speaking','primary'):b('speak','Start timer')+b('record','Record & time','primary')}</div>
   <p id="micnote" role="status">Record for on-device transcription or use the timer and type your words. Audio is discarded on submission or reload. Transcripts and feedback are saved locally.</p>
   ${url?audio(url,'Your recording')+b('discard','Delete recording and transcript','link'):''}
   ${active?'':pending.has(p.title)?'<p role="status">Transcribing on this Mac… You can continue.</p>':
   `<p class="fail">${e(issues.get(p.title))}</p><label for="transcript"><b>Your transcript</b></label>
   <textarea id="transcript" rows="4" maxlength="5000" placeholder="Record above or enter what you said…">${e(s.transcripts[p.title])}</textarea><small>Check the words before submitting. Timing alone cannot be evaluated. Feedback covers the transcript, without pronunciation or accent scoring.</small>`}</div>`
 }
 function choice(s,q,i){
  return `<fieldset><legend>${i+1}. ${e(q.prompt)}</legend>${q.options.map((o,j)=>`<label><input type="radio" name="${q.id}" value="${j}" ${s.answers[q.id]===j?'checked':''}>${e(o)}</label>`).join('')}</fieldset>`
 }
 function navigation(s){
  const pages=panels(s)
  return pages.map((p,i)=>b('part:'+i,'<span>'+String(i+1).padStart(2,'0')+'　'+e(p.title)+'</span>'+(hasAnswer(s,p)?'✓':''),'row '+(i===s.page?'picked':''))).join('')
 }
 function update(s){
  $('#parts').innerHTML=navigation(s)
  $('#completed').textContent=count(s,panels(s))+' / '+panels(s).length+' parts complete'
 }
 function show(s){
  s.transcripts??={};s.edited??={}
  const pages=panels(s),p=pages[s.page]
  const content=p.questions?p.questions.map((q,i)=>choice(s,q,i)).join(''):p.seconds?speaking(s,p):
   `<textarea aria-label="${e(p.title)}" id="writing" rows="10" maxlength="5000" placeholder="Write your response here…">${e(s.drafts[p.title])}</textarea><small id="words">${check(s.drafts[p.title],p)}</small>`
  main.innerHTML=`<div class="quiz english-layout"><section class="box eng">
   <div class="eyebrow">English · Set 0${s.set+1} · ${e(p.skill)}</div><h2>${e(p.title)}</h2>
   <p>${e(p.instruction)}</p>${stimulus(s,p)}${content}
   <div class="row">${b('part:'+(s.page-1),'← Previous','',!s.page)}${s.page===pages.length-1?b('submit','Submit English','primary'):b('part:'+(s.page+1),'Next →','primary')}</div>
   </section><aside class="box eng-nav"><h2 id="completed"></h2><p>One 30-minute timer. Only the 25 multiple-choice answers count towards your score. Recorded or typed answers get separate on-device feedback after submission.</p><div id="parts"></div></aside></div>`
  update(s)
  $('.eng').onchange=ev=>{
   if(ev.target.type!=='radio'||current()!==s||Date.now()>=s.end)return
   s.answers[ev.target.name]=+ev.target.value;save();update(s)
  }
  if($('#transcript'))$('#transcript').oninput=ev=>{
   if(current()!==s||Date.now()>=s.end)return
   s.transcripts[p.title]=ev.target.value;s.edited[p.title]=true;save();update(s)
  }
  if($('#writing'))$('#writing').oninput=ev=>{
   if(current()!==s||Date.now()>=s.end)return
   s.drafts[p.title]=ev.target.value;$('#words').textContent=check(ev.target.value,p);save();update(s)
  }
 }
 function discard(title){
  if(clips.has(title))URL.revokeObjectURL(clips.get(title))
  clips.delete(title)
 }
 function capture(s,p,recorder){
  const title=p.title,chunks=[]
  let complete
  const finished=new Promise(resolve=>{complete=resolve})
  recorder.ondataavailable=ev=>{if(ev.data.size)chunks.push(ev.data)}
  recorder.onstop=()=>complete(chunks.length?new Blob(chunks,{type:recorder.mimeType}):null)
  recorder.onerror=()=>complete(null)
  recorder.start()
  discard(title);issues.delete(title);delete s.transcripts[title];delete s.edited[title]
  const valid=()=>pending.get(title)===job
  const refresh=()=>{
   if(current()!==s||submitting)return
   if(panels(s)[s.page]===p)show(s)
   else update(s)
  }
  const job=finished.then(async blob=>{
   if(!valid())return
   if(!blob)throw Error('No audio recorded. Record again or type your words.')
   clips.set(title,URL.createObjectURL(blob));refresh()
   const recognise=async()=>{
    if(!valid())return
    const text=await transcribe(blob)
    if(valid())s.transcripts[title]=text
   }
   const result=pipeline.then(recognise)
   pipeline=result.catch(()=>{})
   await result
  }).catch(err=>{if(valid())issues.set(title,err.message)}).finally(()=>{
   if(!valid())return
   pending.delete(title);save();refresh()
  })
  pending.set(title,job)
 }
 function stop(s){
  request++
  if(!active)return
  const {p,begin,recorder}=active
  s.spoken[p.title]=Math.max(1,Math.min(p.seconds,Math.ceil((Date.now()-begin)/1000)))
  active=null
  if(recorder){
   if(recorder.state!=='inactive')recorder.stop()
   recorder.stream.getTracks().forEach(track=>track.stop())
  }
  save()
 }
 async function begin(s,p,record){
  const id=++request
  let stream,recorder
  if(record){
   try{
    $('#micnote').textContent='Allow microphone access or choose Start timer to speak without recording.'
    stream=await navigator.mediaDevices.getUserMedia({audio:true})
    if(current()!==s||id!==request||Date.now()>=s.end){stream.getTracks().forEach(t=>t.stop());return}
    recorder=new MediaRecorder(stream)
    capture(s,p,recorder)
   }catch{
    stream?.getTracks().forEach(t=>t.stop())
    if(current()===s&&id===request)$('#micnote').textContent='Microphone unavailable. Choose Start timer and speak aloud without recording.'
    return
   }
  }
  active={p,recorder,begin:Date.now()};save();show(s)
  if(record)$('#micnote').textContent='Recording on this device. Finish speaking to listen back.'
  tick(s)
 }
 function tick(s){
  if(!active)return
  const {begin,p}=active,left=p.seconds-Math.floor((Date.now()-begin)/1000)
  if(left<=0){stop(s);show(s);return}
  $('#elapsed').textContent=left+' seconds left'
 }
 function act(s,key,v){
  const p=panels(s)[s.page]
  if(key==='part'){stop(s);s.page=+v;render()}
  if(key==='speak'||key==='record')begin(s,p,key==='record')
  if(key==='stop'){stop(s);show(s)}
  if(key==='discard'){
   pending.delete(p.title);issues.delete(p.title);discard(p.title)
   delete s.transcripts[p.title];delete s.edited[p.title];delete s.spoken[p.title];show(s)
  }
 }
 async function grade(s){
  submitting=true
  stop(s)
  if(pending.size){
   $('#status').textContent='Finishing transcription…'
   await Promise.allSettled([...pending.values()])
  }
  submitting=false
  for(const title of clips.keys())discard(title)
  const topics=[],evaluations=[]
  const review=panels(s).map((p,page)=>{
   let body=stimulus(s,p)
   if(p.transcript)body+='<p><b>Transcript</b> · '+e(p.transcript)+'</p>'
   if(p.questions){
    body+=p.questions.map(q=>{
     const ok=s.answers[q.id]===q.answer
     topics.push([q.topic,ok])
     return `<div class="feedback"><b class="${ok?'pass':'fail'}">${ok?'✓':'✗'} ${e(q.prompt)}</b><p>Your answer · ${e(q.options[s.answers[q.id]]??'Skipped')}<br>Correct · ${e(q.options[q.answer])}</p>${e(q.explanation)}</div>`
    }).join('')
   }else{
    body+='<p>'+e(p.instruction)+'</p>'
    body+=p.seconds?'<b>'+ (s.spoken[p.title]||0)+' of '+p.seconds+' seconds practised</b>':'<pre>'+e(s.drafts[p.title]||'Skipped')+'</pre><small>'+check(s.drafts[p.title],p)+'</small>'
    const response=(p.seconds?s.transcripts[p.title]:s.drafts[p.title])?.trim()
    if(response)evaluations.push({page,response,edited:!!s.edited[p.title],duration:s.spoken[p.title]})
    else if(p.seconds)body+='<p>'+e(issues.get(p.title)||'No transcript to evaluate. Record or type your words next time.')+'</p>'
    body+='<p><b>Self-review</b> · '+e(p.tip)+'</p>'
   }
   return '<div class="box"><h2>'+e(p.title)+'</h2>'+body+'</div>'
  }).join('')
  issues.clear()
  return {set:s.set,evaluations,review:'<div id="feedback-'+s.begin+'" class="english-results"></div><h2>Answer key and practice notes</h2>'+review,topics,points:topics.filter(t=>t[1]).length,total:topics.length}
 }
 modules.english={show,act,tick,grade,mount}
}

import {api} from './coding.js'

// Decode recorded audio locally and send raw mono samples only to the loopback server.
export async function transcribe(blob){
 const decoder=new OfflineAudioContext(1,1,16000)
 const decoded=await decoder.decodeAudioData(await blob.arrayBuffer())
 const samples=decoded.getChannelData(0)
 const pcm=Int16Array.from(samples,v=>Math.round(Math.max(-1,Math.min(1,v))*32767))
 const res=await fetch('/transcribe',{method:'POST',headers:{'Content-Type':'application/octet-stream'},body:pcm})
 const result=await res.json()
 if(!res.ok)throw Error(result)
 return result.text
}

export function feedback({esc:e,button:b,actions,history},bank){
 const jobs=new Map()
 let chain=Promise.resolve()
 function card(a,item){
  const {page,response,result:r,error}=item,p=bank[a.set][page]
  const status=error?'<p class="fail">'+e(error)+'</p>'+b('retryEnglish:'+a.begin,'Retry unfinished feedback','link'):'<p role="status">Reviewing on this Mac…</p>'
  const marks=r?.match?`<strong>${r.match.accuracy}% word match</strong><p>${r.match.edits.map(e).join(' · ')}${r.match.editCount>8?' · …':''}</p>`:
    r?`<div class="marks">${[['Task coverage',r.coverage],['Organisation',r.organisation],['Language',r.language]].map(([name,n])=>'<span>'+name+' <b>'+n+'/3</b></span>').join('')}</div>`:''
  const speed=item.duration>=10&&!item.edited?' · About '+Math.round(response.trim().split(/\s+/).length*60/item.duration)+' words/min':''
  return `<article class="box assessment"><div class="eyebrow">${p.skill} · ${p.text||p.transcript?'Word comparison':'Apple Intelligence'}</div>
    <h2>${e(p.title)}</h2>
    <details><summary>${p.seconds?(item.edited?'Entered or edited transcript':'Apple Speech transcript'):'Your writing'}${speed}</summary><pre>${e(response)}</pre></details>
    ${r?marks+'<p>'+e(r.observation)+'</p><b>Next step</b><p>'+e(r.nextStep)+'</p>':status}</article>`
 }
 function paint(a){
  const target=document.getElementById('feedback-'+a.begin)
  if(!target)return
  const items=a.evaluations
  const done=items.filter(i=>i.result).length
  const summary=target.querySelector('small')
  summary.textContent=done+' of '+items.length+' responses reviewed'
  for(const item of items){
   const slot=target.querySelector('[data-slot="'+item.page+'"]')
   const state=item.result?'done':item.error?'error':'pending'
   if(slot.dataset.state===state)continue
   slot.dataset.state=state
   slot.innerHTML=card(a,item)
  }
 }
 function mount(a){
  if(!a.evaluations?.length)return
  const target=document.getElementById('feedback-'+a.begin)
  if(!target)return
  target.innerHTML=`<div class="box"><h2>Speaking and writing feedback</h2><small></small>
  <p>Practice estimates stay separate from the MCQ score. Apple Intelligence reviews your words. It cannot judge pronunciation or accent. Check its suggestions against the task.</p>
  <small>0 · Missing　1 · Needs work　2 · Mostly effective　3 · Strong</small></div>`+
  a.evaluations.map(i=>'<div data-slot="'+i.page+'"></div>').join('')
  if(jobs.has(a.begin)){paint(jobs.get(a.begin));return}
  paint(a)
  if(!a.evaluations.some(i=>!i.result&&!i.error))return
  jobs.set(a.begin,a)
  chain=chain.then(async()=>{
   for(const item of a.evaluations){
    if(item.result||item.error)continue
    try{
     item.result=await api('english-feedback',{set:a.set,page:item.page,response:item.response})
    }catch(err){item.error=err.message}
    const key='exceller:result:'+a.begin
    if(!localStorage.getItem(key))break
    try{localStorage.setItem(key,JSON.stringify(a))}catch{
     const title=document.querySelector('#feedback-'+a.begin+' small')
     if(title)title.textContent='Storage full. Feedback could not be saved.'
     break
    }
    paint(a)
   }
  }).catch(()=>{}).finally(()=>jobs.delete(a.begin))
 }
 actions.retryEnglish=v=>{
  const a=jobs.get(+v)||history().find(x=>x.begin===+v)
  if(!a)return
  for(const item of a.evaluations)delete item.error
  if(jobs.has(a.begin)){chain.finally(()=>mount(a));return}
  mount(a)
 }
 return mount
}

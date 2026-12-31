import {illustration,icon} from './art.js'
const $=s=>document.querySelector(s), main=$('main')
const esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const button=(name,label,cls='',disabled=false)=>`<button data-do="${name}" class="${cls}" ${disabled?'disabled':''}>${label}</button>`
const back=()=>button('home','← Dashboard','link')
const stages=[
 ['English communication','Listening, speaking, reading and writing','4 skills','30 min','english'],
 ['Technical module','AI literacy and computer science','40 questions','45 min','tech'],
 ['Cognitive assessment','Motion, memory, reasoning and behaviour','4 exercises','42 min','cog'],
 ['Debugging','Find and fix a bug in C++','1 problem','20 min','debug'],
 ['AI-assisted coding','Solve a problem with an AI assistant','1 task','45 min','ai']
]
const modules={}, actions={}
let pendingMock
const history=()=>Object.keys(localStorage).filter(k=>k.startsWith('exceller:result:')).map(k=>JSON.parse(localStorage[k])).sort((a,b)=>b.begin-a.begin)
let s=JSON.parse(localStorage.getItem('exceller:session')),busy=false,failed=false
function save(){if(s)localStorage.setItem('exceller:session',JSON.stringify(s))}
function start(kind,title,min,extra){
  if(s||busy)return
  const begin=Date.now()
  s={mock:pendingMock,kind,title,min,begin,end:begin+min*60000,...extra}
  pendingMock=null;save();render()
}
function chrome(page){
  if(!s){
    const hash=page==='english'?'#english':page==='ai'?'#ai':''
    if(hash!==location.hash)window.history.replaceState(null,'',location.pathname+hash)
  }
  document.title='Exceller · Practice'
  $('nav').innerHTML=s?'':[['home','Practice'],['english','English'],['mocks','Mock tests'],['history','History'],['weak','Weak topics']].map(([k,n])=>button(k,n,page===k?'active':'')).join('')
  $('#status').innerHTML=s?`<strong id="timer"></strong>${button('submit','Submit','primary')}`:'<i></i> Saved locally'
  window.scrollTo(0,0)
}
const date=t=>new Date(t).toLocaleString('en-IN',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})
const score=a=>a.total==null?'Unscored':a.points+' / '+a.total
function rows(list){return list.map(a=>button('review:'+a.begin,`<span>${a.mock?"Test "+(a.mock.number+1)+" · ":""}${esc(a.title)}<small>${date(a.date)}</small></span><b>${score(a)} ›</b>`,'row')).join('')||'<p>Submit a practice session to see your results here.</p>'}
function weak(list,n){
  const counts=new Map()
  for(const a of list)for(const [key,ok] of a.topics||[]){
    const v=counts.get(key)||[0,0];v[0]+=ok?0:1;v[1]++;counts.set(key,v)
  }
  return [...counts].filter(([,v])=>v[0]/v[1]>.2).sort((a,b)=>b[1][0]/b[1][1]-a[1][0]/a[1][1]).slice(0,n).map(([k,[bad,total]])=>`<div class="row"><span>${esc(k)}<small>${bad} missed of ${total}</small></span><b>${Math.round(100*(total-bad)/total)}%</b></div>`).join('')||'<p>No weak topics yet.</p>'
}
function home(page='home'){
  chrome(page)
  const list=history().filter(a=>a.kind!=='english'), scored=list.filter(a=>a.total>0)
  if(page==='mocks')return mockList(list)
  if(page!=='home'){
    main.innerHTML=`<section class="narrow">${back()}<h1>${page==='weak'?'Weak topics':'Attempt history'}</h1><div class="box">${page==='weak'?'<p>Topics below 80% accuracy across all attempts. Skipped questions count as missed.</p>'+weak(list):rows(list)}</div></section>`;return
  }
  const avg=scored.length?Math.round(100*scored.reduce((sum,a)=>sum+a.points/a.total,0)/scored.length):0
  main.innerHTML=`<div class="headline"><div><div class="eyebrow">Capgemini Exceller 2027</div><h1>Practice dashboard</h1></div>${button('mocks','Explore 5 mock tests　→','primary')}</div>
  <div class="dashboard"><div class="cards">${stages.map(([title,desc,num,time,kind],i)=>`<article class="box ${kind}">
  <div class="art">${illustration(i)}<small>Stage 0${i+1}</small></div>
  <section><h2>${title}</h2><p>${desc}</p><div class="facts">${icon('clock')}${time}<em></em>${num}</div>
  ${button(kind,(kind==='english'?'5 English tests':kind==='cog'?'Choose exercise':'Start practice')+' <span>→</span>','start')}</section></article>`).join('')}</div>
  <aside><div class="box"><h2>Stages 2–5</h2><div class="progress"><div class="ring" style="--angle:${avg*3.6}deg"><b>${scored.length?avg+'%':'—'}</b></div><div>Average score<small>${scored.length} scored attempts</small></div></div>
  <div class="row">Sessions completed<b>${list.length}</b></div><div class="row">Time practised<b>${Math.round(list.reduce((t,a)=>t+a.seconds,0)/60)} min</b></div></div>
  <div class="box"><h2>Recent attempts · 2–5</h2>${list.length?rows(list.slice(0,3))+button('history','View history →','link'):`<div class="empty">${icon('history')}<b>No attempts yet</b><p>Finish your first session to see your score and review your answers.</p></div>`}</div></aside></div>`
}
function review(a){
  chrome(a.kind==='english'?'english':'history')
  main.innerHTML=`<section class="narrow">${a.kind==="english"?button("english","← English tests","link"):back()}<h1>${esc(a.title)}</h1><div class="box row"><div>${a.expired?'Time expired · ':''}${date(a.date)}<small>${Math.floor(a.seconds/60)}m ${a.seconds%60}s spent</small></div><h2>${score(a)}</h2></div>${a.mock?mockNext(a.mock):''}<h2>Session review</h2>${a.review}</section>`
  if(a.kind==="english")modules.english.mount(a)
}
async function finish(){
  if(!s||busy)return
  busy=true;failed=false
  const now=Date.now()
  $('#status').innerHTML='Submitting…';main.inert=true
  try{
    const result=await modules[s.kind].grade(s)
    const a={...result,kind:s.kind,mock:s.mock,title:s.title,begin:s.begin,date:Math.min(now,s.end),seconds:Math.round((Math.min(now,s.end)-s.begin)/1000),expired:now>=s.end}
    localStorage.setItem('exceller:result:'+s.begin,JSON.stringify(a))
    localStorage.removeItem('exceller:session');s=null;review(a)
  }catch(e){$('#status').innerHTML=button('submit','Retry submission');main.innerHTML='<p>Submission failed. '+esc(e.message)+'</p>';failed=true}
  finally{busy=false;main.inert=false}
}
function tick(){
  if(!s||busy||failed)return
  const r=Math.ceil((s.end-Date.now())/1000)
  if(r<=0)return finish()
  document.title='Exceller · '+s.title
  $('#timer').textContent=[Math.floor(r/60),r%60].map(v=>String(v).padStart(2,'0')).join(':')
  $('#timer').style.color=r<=60?'#be3737':''
  modules[s.kind].tick?.(s)
}
function render(){
  chrome();modules[s.kind].show(s);tick()
}
document.addEventListener('click',e=>{
  const el=e.target.closest('[data-do]')
  if(!el||busy)return
  const [key,v]=el.dataset.do.split(':')
  if(s){
    if(key==='submit'||Date.now()>=s.end)return finish()
    modules[s.kind].act(s,key,v);if(s)save()
  }else if(key==='review')review(history().find(a=>a.begin==v))
  else if(actions[key])actions[key](v)
  else home(key)
})
const ctx={$,history,weak,rows,main,button,esc,back,start,chrome,save,render,modules,actions,finish,current:()=>busy?null:s}
import {quiz} from "./quiz.js"
await quiz(ctx)
import {coding} from "./coding.js"
await coding(ctx)
import {cognitive} from "./cognitive.js"
await cognitive(ctx)
import {assistant} from "./assistant.js"
await assistant(ctx)
import {english} from './english.js'
await english(ctx)
const sequence=['tech','motion','grid','logic','behaviour','debugTask','aiTask']
const names=['Technical module','Motion','Grid','Reasoning','Behaviour','Debugging','AI-assisted coding']
function progress(list,number){
 const attempts=list.filter(a=>a.mock?.number===number)
 return attempts.filter(a=>a.mock.run===attempts[0]?.mock.run).reverse()
}
function mockList(list){
 main.innerHTML=`<section class="narrow">${back()}<div class="eyebrow">Stages 2–5 · 152 minutes per test</div><div><h1>Full mock tests</h1><p>Each mock covers Technical, Cognitive, Debugging and AI-assisted coding. English has its own 30-minute tests and scores.</p>${button("english","Open English tests →","link")}</div>
 ${Array.from({length:5},(_,n)=>{
  const results=progress(list,n),step=results.length
  return `<div class="box"><div class="row"><h2>Mock test 0${n+1}</h2>${bMock(n,step)}</div><div class="steps">${names.map((k,i)=>'<span class="'+(i<step?'done':'')+'">'+(i<step?'✓ ':'')+k+'</span>').join('')}</div>
  ${step?'<small>'+step+' of 7 sections complete</small>':''}${step===7?button('report:'+results[0].mock.run,'View report →','link'):''}</div>`
 }).join('')}</section>`
}
function bMock(n,step){
 return button('test:'+n,step===7?'Retake test':step?'Continue →':'Start test →','primary')
}
function mockNext(mock){
 const results=progress(history(),mock.number)
 return `<div class="box row"><b>Mock test 0${mock.number+1} · Section ${mock.step+1} of 7</b>${results[0]?.mock.run!==mock.run||results.length===7?button('report:'+mock.run,'View report →','primary'):button('test:'+mock.number,'Next · '+names[results.length]+' →','primary')}</div>`
}
actions.test=v=>{
 const number=+v,results=progress(history(),number)
 const step=results.length%7
 pendingMock={number,step,run:step?results[0].mock.run:Date.now()}
 actions[sequence[step]](step===5?[0,3,6,10,11][number]:number)
}
actions.report=run=>{
 const list=history().filter(a=>a.mock?.run==run).reverse()
 const graded=list.filter(a=>a.total)
 const mean=Math.round(graded.reduce((x,a)=>x+a.points/a.total,0)*100/graded.length)
 chrome('mocks')
 main.innerHTML=`<section class="narrow">${button('mocks','← Mock tests','link')}<h1>Mock test 0${list[0].mock.number+1} · ${mean}%</h1><div class="box"><h2>Section results</h2><p>Average of six scored sections. Behaviour and prompt feedback are separate.</p>${rows(list)}</div><div class="box"><h2>Weak topics</h2>${weak(list)}</div></section>`
}
setInterval(tick,200)
window.addEventListener('storage',event=>{
  if(event.key==='exceller:session'&&!busy&&s&&!event.newValue)location.reload()
})
function route(){
 if(s)return
 if(location.hash==='#ai')actions.ai()
 else if(location.hash==='#english')actions.english()
 else home()
}
window.addEventListener('hashchange',route)
if(s)render();else route()

export async function api(url,data){
 const res=await fetch('/'+url,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)})
 const result=await res.json()
 if(!res.ok)throw Error(result)
 return result
}
export async function coding(ctx){
 const {main,button:b,esc:e,start,modules,actions,$,back,save,current}=ctx
 async function register(kind,ai){
  const catalog=await api('catalog',{kind}),name=ai?'AI-assisted coding':'Debugging',min=ai?45:20
  function begin(id){
   const task=catalog[id]
   start(kind,name+' · '+task.title,min,{id,task,code:task.starter,messages:[]})
  }
  actions[kind]=()=>{
   if(ai)ctx.chrome('ai')
   main.innerHTML=`<section class="narrow">${back()}<div><h1>${name}</h1>${ai?'<p id="ai-status"></p>':''}<p>Choose one C++17 exercise. The ${min}-minute timer starts when you select a task. Only run code you trust on this Mac.</p></div><div class="box">${catalog.map((t,i)=>b(kind+'Task:'+i,'<span>'+String(i+1).padStart(2,'0')+'　'+e(t.title)+'</span>→','row')).join('')}</div></section>`
   ai?.status();window.scrollTo(0,0)
  }
  actions[kind+'Task']=begin
  function output(s){
   const r=s.result
   if(!r)return 'Run the code to check samples and hidden cases.'
   return `<strong class="${r.total===r.points?'pass':'fail'}">${r.points} / ${r.total} passed</strong>
   ${r.error?'<pre>'+e(r.error)+'</pre>':''}
   ${r.visible.map(({ok,actual},i)=>'<div>Sample '+(i+1)+(ok?' ✓':' ✗ · received '+e(actual||'(empty)'))+'</div>').join('')}
   ${r.visible.length===2?'<div>Hidden · '+(r.points-r.visible.filter(v=>v.ok).length)+' / '+(r.total-2)+'</div>':''}`
  }
  const payload=s=>({kind,id:s.id,code:s.code})
  modules[kind]={
   show(s){
    const t=s.task
    main.innerHTML=`<div class="split"><div><div class="box"><div class="eyebrow">${name} · C++17</div><h1>${e(t.title)}</h1><p>${e(t.description)}</p><small>Standard input → Expected output</small>${t.samples.map(([x,y])=>'<pre>'+e(x)+' → '+e(y)+'</pre>').join('')}<small>2 samples and ${t.count-2} hidden cases · Submit reruns the current code.</small></div><div id="assistant"></div></div>
    <div class="box"><div class="row"><b>Editor · main.cpp</b>${b('run','▷ Run code','primary')}</div><textarea id="editor" spellcheck="false" maxlength="32000" aria-label="C++ code">${e(s.code)}</textarea><div id="results" aria-live="polite">${output(s)}</div></div></div>`
    $('#editor').oninput=event=>{if(current()!==s||Date.now()>=s.end)return;s.code=event.target.value;s.result=null;$('#results').innerHTML=output(s);save()}
    $('#editor').onkeydown=ev=>{if(ev.key==='Tab'&&!ev.shiftKey){ev.preventDefault();ev.target.setRangeText('    ',ev.target.selectionStart,ev.target.selectionEnd,'end');ev.target.dispatchEvent(new Event('input'))}}
    ai?.draw(s)
   },
   async act(s,key,v){
    if(key!=='run')return ai?.act(s,key,v)
    const button=$('[data-do=run]'),out=$('#results'),data=payload(s)
    button.disabled=true;out.textContent='Compiling and running…'
    try{
     const result=await api('run',data)
     if(s===current()&&s.code===data.code){s.result=result;out.innerHTML=output(s);save()}
    }catch(err){out.textContent=err.message}
    finally{button.disabled=false}
   },
   async grade(s){
    if($('#editor'))$('#editor').disabled=true
    const r=await api('run',{...payload(s),final:true})
    const topics=Array.from({length:r.total},(_,i)=>[s.task.topic,i<r.points])
    return {points:r.points,total:r.total,topics,review:`<div class="box">${output({result:r})}<p>${e(s.task.description)}</p><b>${e(s.task.topic)}</b><p>${e(r.why)}</p></div>${ai?.review(s,topics)||''}<div class="box"><details><summary>Your submission</summary><pre>${e(s.code)}</pre></details><details><summary>Reference solution</summary><pre>${e(r.solution)}</pre></details></div>`}
   }
  }
 }
 await register('debug')
 ctx.register=register
}

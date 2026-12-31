export function shuffle(items){
 const a=[...items]
 for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}
 return a
}
export async function quiz(ctx){
 const {main,button:b,esc:e,start,modules,actions,render}=ctx
 const bank=await fetch('/tech.json').then(r=>r.json())
 actions.tech=v=>launch('Technical module',45,['AI literacy','Technical'].flatMap(type=>shuffle(bank.filter(q=>q.type===type).filter((_,j)=>v==null||j%5===+v)).slice(0,20)))
 function launch(title,min,items,reflect=false){
   start('quiz',title,min,{items,reflect,answers:{},flags:{},index:0})
 }
 ctx.launch=launch
 modules.quiz={
  show({index:i,items,answers,flags,reflect}){
    const q=items[i],n=items.length
    main.innerHTML=`<div class="quiz"><div class="box"><div class="row"><b>${e(q.type)} · ${i+1} of ${n}</b>${b('flag',flags[i]?'★ Flagged':'☆ Flag','link')}</div>
    <h2>${e(q.prompt.split('\n')[0])}</h2>${q.prompt.includes('\n')?'<pre>'+e(q.prompt.slice(q.prompt.indexOf('\n')).trim())+'</pre>':''}
    ${q.options.map((opt,j)=>b('pick:'+j,'<b>'+String.fromCharCode(65+j)+'</b>'+e(opt),'option '+(answers[i]===j?'picked':''))).join('')}
    <div class="row">${b('go:'+(i-1),'← Previous','',i===0)}${i===n-1?b('submit','Submit','primary'):b('go:'+(i+1),'Next →','primary')}</div></div>
    <div class="box"><h2>${Object.keys(answers).length} / ${n} answered</h2><p>${reflect?'Choose what fits you. This exercise is unscored.':'Skipped questions count as incorrect. A star marks a question to revisit.'}</p>
    <div class="palette">${items.map((q,j)=>b('go:'+j,(flags[j]?'★':'')+(j+1),(j===i?'primary':answers[j]!=null?'picked':''))).join('')}</div></div></div>`
  },
  act(s,key,v){
    if(key==='pick')s.answers[s.index]=+v
    if(key==='flag')s.flags[s.index]=!s.flags[s.index]
    if(key==='go')s.index=+v
    render()
  },
  grade({items,answers,reflect}){
    const topics=[]
    const review=items.map((q,i)=>{
      const ok=q.answer===answers[i]
      if(!reflect)topics.push([q.topic,ok])
      return `<div class="box"><strong class="${reflect?'':ok?'pass':'fail'}">${i+1} · ${e(q.topic)} ${reflect?'':ok?'✓':'✗'}</strong><pre>${e(q.prompt)}</pre>Your answer · ${e(q.options[answers[i]]??'Skipped')}${reflect?'':'<p>Correct answer · '+e(q.options[q.answer])+'</p>'}<p>${e(q.explanation)}</p></div>`
    }).join('')
    return {review,topics,points:topics.filter(t=>t[1]).length,total:reflect?null:items.length}
  }
 }
}

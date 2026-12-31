import {moves,solve} from './motion.js'
import {shuffle} from './quiz.js'
export async function cognitive(ctx){
 const {actions,modules,main,esc:e,button:b,back,start,render,save,launch}=ctx
 const {boards,logic,behaviour}=await fetch('/cognitive.json').then(r=>r.json())
 const entries=[['motion','Motion Challenge',6],['grid','Grid Challenge',6],['logic','Logical reasoning',25],['behaviour','Behavioural practice',5]]
 actions.cog=()=>{main.innerHTML=`<section class="narrow">${back()}<h1>Cognitive assessment</h1><div class="box">${entries.map(([k,n,t])=>b(k,n+'<span>'+t+' min →</span>','row')).join('')}</div></section>`}
 actions.logic=v=>launch(entries[2][1],25,v==null?shuffle(logic).slice(0,10):logic.slice(10*v,10*v+10))
 actions.behaviour=v=>launch(entries[3][1],5,v==null?shuffle(behaviour).slice(0,5):behaviour.filter((_,i)=>i%5===+v),true)
 const arrow=(d,v)=>d===1?v==='+'?'→':'←':v==='+'?'↓':'↑'
 const pathText=(board,path)=>path.map(key=>{const i=parseInt(key);return String.fromCharCode(i+65)+arrow(board[i][1],key.at(-1))}).join(' ')
 function boardReview(board){
  if(!board)return ''
  const cells=Array(36).fill('·')
  board.forEach(([a,d,len],i)=>{for(let k=0;k<len;k++)cells[a+k*d]=String.fromCharCode(65+i)})
  return '<pre>'+Array.from({length:6},(_,r)=>cells.slice(6*r,6*r+6).join(' ')+(r===2?' →':'')).join('\n')+'</pre>'
 }
 function level(i,offset){
  const group=boards[Math.min(i,boards.length-1)]
  const board=group[(offset+Math.max(0,i-boards.length+1))%group.length]
  return {board,initial:board,path:[],level:i,offset,opt:solve(board)}
 }
 actions.motion=(v)=>start('motion',entries[0][1],6,{...level(0,v==null?Math.floor(Math.random()*5):+v),rounds:[]})
 modules.motion={
  show(s){
   const valid=moves(s.board).map(m=>m[0])
   const piece=([a,d,len],i)=>{
    const dir=v=>b('move:'+i+v,arrow(d,v),'',!valid.includes(i+v))
    return `<div class="block ${d===6?'vert':''}" style="grid-area:${1+Math.floor(a/6)} / ${1+a%6} / span ${d===6?len:1} / span ${d===1?len:1}">${dir('-')}${String.fromCharCode(65+i)}${dir('+')}</div>`
   }
   main.innerHTML=`<div class="narrow"><div class="box"><div class="row"><h2>Motion · Level ${s.level+1}</h2><b>${s.level} solved</b></div>
   <p>Move blue A to the right edge of its row. Use each block’s arrows to slide one square at a time. Aim for the fewest moves.</p>
   <div class="board">${s.board.map(piece).join('')}</div>
   <div class="row">${b('reset','Reset board')}<b>${s.path.length} moves · Best possible ${s.opt.length}</b>${b('undo','Undo','',!s.path.length)}</div>
   <small>Score = shortest path ÷ moves used per board. An unfinished board earns zero.</small></div></div>`
  },
  act(s,key,v){
   if(key==='reset'){s.board=s.initial;s.path=[]}
   if(key==='undo'&&s.path.length){
    const last=s.path.pop()
    v=last.slice(0,-1)+(last.endsWith('+')?'-':'+')
   }
   if(v){
    const move=moves(s.board).find(m=>m[0]===v)
    if(!move)return
    s.board=move[1];if(key==='move')s.path.push(v)
   }
   if(s.board[0][0]===16){
    s.rounds.push({initial:s.initial,moves:s.path.length,best:s.opt.length,text:pathText(s.board,s.opt)})
    Object.assign(s,level(s.level+1,s.offset))
   }
   render()
  },
  grade(s){
   const rounds=s.rounds.slice()
   if(s.path.length||!rounds.length)rounds.push({initial:s.initial,moves:0,best:s.opt.length,text:pathText(s.board,s.opt)})
   const rates=rounds.map(r=>r.moves?r.best/r.moves:0)
   return {points:Math.round(rates.reduce((x,y)=>x+y)*100),total:100*rounds.length,topics:rates.map(r=>['Motion planning',r>=.8]),review:rounds.map((r,i)=>`<div class="box"><b>Level ${i+1} · ${r.moves?r.moves+' moves':'Unfinished'}</b><p>Clear the blue row by sliding the blocking pieces. One shortest sequence from the start takes ${r.best} moves.</p>${boardReview(r.initial)}<pre>${r.text}</pre></div>`).join('')}
  }
 }
 function dot(s){
  const cells=Array.from({length:16},()=>Math.random()<.5)
  for(let i=0;i<16;i+=4){cells[i+3]=cells[i];cells[i+2]=cells[i+1]}
  const symmetric=Math.random()<.5
  if(!symmetric)cells[3]=!cells[3]
  Object.assign(s,{cells,symmetric,phase:'watch',until:Date.now()+1500})
 }
 function round(level){
  const s={level,seq:shuffle([...Array(16).keys()]).slice(0,Math.min(2+level,12)),recall:[],checks:[]}
  dot(s);return s
 }
 actions.grid=()=>start('grid',entries[1][1],6,{rounds:[],...round(0),phase:'ready'})
 const pos=i=>'ABCD'[i%4]+(Math.floor(i/4)+1)
 function record(s){return {seq:s.seq,recall:s.recall,checks:s.checks}}
 modules.grid={
  tick(s){if(s.phase==='watch'&&Date.now()>=s.until){s.phase='check';save();render()}},
  show(s){
   const {phase:p,seq,checks,recall}=s
   const board=Array.from({length:16},(_,i)=>p==='recall'?b('cell:'+i,recall.includes(i)?recall.indexOf(i)+1:pos(i),'',recall.includes(i)):`<div class="${p==='check'&&s.cells[i]?'tile':''}">${p==='watch'&&i===seq[checks.length]?'●':''}</div>`).join('')
   main.innerHTML=`<div class="narrow"><div class="box"><h2>Grid · Level ${s.level+1} · ${seq.length} dots</h2>
   <p>${({ready:'Remember each dot for 1.5 seconds, then judge a pattern. After all dots, select their positions in order. Columns A–D run left to right, rows 1–4 top to bottom.',watch:'Remember dot '+(checks.length+1)+' of '+seq.length,check:'Is the pattern mirror-symmetric across the vertical centre line?',recall:'Select the dots in order. Next position '+(recall.length+1)+' of '+seq.length,feedback:s.message})[p]}</p>
   <div class="memory">${board}</div><div class="row">${({ready:b('ready','Show dots','primary'),watch:'Watch closely…',check:b('answer:yes','Symmetric')+b('answer:no','Asymmetric'),recall:b('undo','Undo','',!recall.length),feedback:b('next','Continue →','primary')})[p]}</div></div></div>`
  },
  act(s,key,v){
   if(key==='ready')dot(s)
   if(key==='answer'&&s.phase==='check'){
    s.checks.push({expected:s.symmetric,ok:(v==='yes')===s.symmetric})
    if(s.checks.length===s.seq.length)s.phase='recall';else dot(s)
   }
   if(key==='undo')s.recall.pop()
   if(key==='cell'&&s.phase==='recall'){
    s.recall.push(+v)
    if(s.recall.length===s.seq.length){
     s.rounds.push(record(s));s.phase='feedback'
     s.up=s.seq.every((x,i)=>s.recall[i]===x)&&s.checks.every(c=>c.ok)
     s.message=(s.up?'Correct. Level up!':'Try this level again.')+' Order · '+s.seq.map(pos).join(' → ')+' · Symmetry '+s.checks.filter(c=>c.ok).length+'/'+s.seq.length
    }
   }
   if(key==='next')Object.assign(s,round(s.level+Number(s.up)))
   render()
  },
  grade(s){
   const rounds=s.rounds.slice(),topics=[]
   if(s.phase!=='feedback'&&(s.checks.length||!rounds.length))rounds.push(record(s))
   const review=rounds.map((r,i)=>{
    r.seq.forEach((x,j)=>topics.push(['Ordered recall',r.recall[j]===x],['Symmetry',!!r.checks[j]?.ok]))
    return `<div class="box"><b>Round ${i+1}</b><p>Dot order · ${r.seq.map(pos).join(' → ')}<br>Your order · ${r.recall.map(pos).join(' → ')||'Skipped'}</p>Compare columns A with D and B with C in each row.<p>${r.checks.map(c=>(c.expected?'Symmetric':'Asymmetric')+(c.ok?' ✓':' ✗')).join(' · ')}</p></div>`
   }).join('')
   return {review,topics,points:topics.filter(t=>t[1]).length,total:topics.length}
  }
 }
}

const {chromium}=require('playwright'),assert=require('node:assert/strict')
;(async()=>{
 const browser=await chromium.launch({channel:'chrome'})
 try{
 const context=await browser.newContext({permissions:['clipboard-read','clipboard-write']})
 const page=await context.newPage()
 const errors=[],all=new Set(),run=new Set()
 page.on('pageerror',e=>errors.push(e.message))
 const l=s=>page.locator(s),act=k=>l('[data-do="'+k+'"]').first().click()
 const state=()=>page.evaluate(()=>JSON.parse(localStorage['exceller:session']))
 const review=async()=>{await l('main').getByText('Session review',{exact:true}).waitFor();return page.evaluate(()=>Object.entries(localStorage).filter(([k])=>k.startsWith('exceller:result')).map(([,v])=>JSON.parse(v)).sort((a,b)=>b.begin-a.begin)[0])}
 await page.goto('http://127.0.0.1:4177/')
 await act('mocks')
 assert.equal(await l('[data-do^="test:"]').count(),5)
 for(let n=0;n<5;n++){
  await act('test:'+n)
  for(let i=0;i<7;i++){
   const s=await state()
   assert.equal(s.min,[45,6,6,25,5,20,45][i])
   assert.equal(s.mock.step,i)
   if(i===0||i===3||i===4){
    if(!i)assert.equal(s.items.filter(q=>q.type==='AI literacy').length,20)
    for(const q of s.items){assert(!all.has(q.prompt));all.add(q.prompt)}
    await act('pick:'+(s.items[0].answer??0))
    if(!n&&!i){await act('flag');await page.reload();await l('#timer').waitFor();assert((await state()).flags[0])}
   }
   if(i===1)for(const x of s.opt)await act('move:'+x)
   if(i===2){
    await act('ready')
    for(let j=0;j<2;j++){
     await l('[data-do="answer:yes"]').waitFor()
     await act('answer:'+((await state()).symmetric?'yes':'no'))
    }
    for(const x of (await state()).seq)await act('cell:'+x)
    assert((await state()).up)
   }
   if(i>=5){
    if(i===6){
     await l('[data-do=ask]:enabled').waitFor({timeout:100000})
     if(await l('[data-do="provider:manual"]').count())await act('provider:manual')
     await l('#prompt').fill('Given input numbers, find the output under constraints. First explain a C++ algorithm with complexity and justify why. Test edge cases with expected output.')
     await act('ask')
     await page.getByText(/Copied\. Paste/).waitFor()
     assert((await page.evaluate(()=>navigator.clipboard.readText())).includes(s.task.description))
     await l('#reply').fill('Consider input length.')
     await act('reply')
    }
    const task=require('../data/'+s.kind+'.json')[s.id]
    await l('#editor').fill(task.solution)
    await act('run')
    await l('#results .pass').waitFor()
    run.add(s.kind+s.id)
   }
   if(!n){
    await page.evaluate(end=>{Date.now=()=>end+10},s.end)
   }else await act('submit')
   const result=await review()
   if(!n){assert(result.expired);await page.evaluate(()=>{Date.now=()=>new Date().getTime()})}
   if(i===4)assert.equal(result.total,null)
   else if(i===0||i===3)assert.equal(result.points,1)
   else assert.equal(result.points,result.total)
   if(i===6)assert.equal((result.review.match(/3 \/ 3/g)||[]).length,4)
   if(i<6){
    if(i===2){await page.reload();await act('mocks')}
    await act('test:'+n)
   }
  }
  await l('[data-do^="report:"]').first().click()
  assert.equal(await l('[data-do^="review:"]').count(),7)
  console.log('Mock',n+1,'passed')
  await act('mocks')
 }
 assert.equal(all.size,275)
 await page.reload();await act('history')
 assert.equal(await l('[data-do^="review:"]').count(),35)
 await act('weak');await page.getByText(/missed of/).first().waitFor()
 for(const kind of ['debug','ai']){
  const tasks=require('../data/'+kind+'.json')
  for(const [i,t] of tasks.entries()){
   if(run.has(kind+i))continue
   await act('home');await act(kind);await act(kind+'Task:'+i)
   await act('run');await l('#results .fail').waitFor()
   await l('#editor').fill(t.solution);await act('submit')
   const r=await review()
   assert.equal(r.points,r.total)
  }
 }
 assert.deepEqual(errors,[])
 console.log('All 18 tasks, history, weak topics, reload, manual chat, automatic submission and prompt scores passed.')
 }finally{await browser.close()}
})()

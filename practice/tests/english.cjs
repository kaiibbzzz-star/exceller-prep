const {chromium}=require('playwright'),assert=require('node:assert/strict')
const bank=require('../public/english.json')
const ids=new Set(),prompts=new Set()
for(const pages of bank){
 const questions=pages.flatMap(p=>p.questions||[])
 assert.equal(questions.length,25)
 assert.equal(pages.filter(p=>p.seconds).length,5)
 assert.equal(pages.filter(p=>p.range).length,2)
 for(const q of questions){
  assert(q.explanation&&q.topic&&q.options[q.answer])
  assert.equal(new Set(q.options).size,4)
  assert(!ids.has(q.id)&&!prompts.has(q.prompt),q.prompt)
  ids.add(q.id);prompts.add(q.prompt)
 }
}
assert.equal(ids.size,125)
;(async()=>{
 const browser=await chromium.launch({channel:'chrome'})
 try{
 const p=await browser.newPage({viewport:{width:1320,height:900}}),errors=[]
 p.setDefaultTimeout(5000)
 p.on('pageerror',e=>errors.push(e.message))
 const l=s=>p.locator(s),act=k=>l('[data-do="'+k+'"]').first().click()
 const session=()=>p.evaluate(()=>JSON.parse(localStorage['exceller:session']))
 const state=()=>p.evaluate(()=>Object.entries(localStorage).filter(([k])=>k.startsWith('exceller:result:')).map(([,v])=>JSON.parse(v)))
 await p.addInitScript(()=>{
   navigator.mediaDevices.getUserMedia=async()=>{
    if(window.deny)throw Error('No device')
    const ac=new AudioContext(),d=ac.createMediaStreamDestination(),src=ac.createBufferSource()
    src.buffer=await ac.decodeAudioData(await (await fetch('/repeat-0.mp3')).arrayBuffer())
    src.connect(d);src.start();return d.stream
   }
 })
 // This suite exercises navigation independently of the live model integration tests.
 await p.route('**/english-feedback',route=>route.fulfill({json:{coverage:1,organisation:1,language:2,observation:'Example',nextStep:'Add the date.'}}))
 await p.goto('http://127.0.0.1:4177/#english')
 await l('[data-do="english:0"]').waitFor()
 assert.equal(await l('[data-do^="english:"]').count(),5)
 await act('mocks');await act('test:0');assert.equal((await session()).title,'Technical module')
 await act('submit');await p.getByText('Session review').waitFor()
 const before=await state()
 for(const [n,pages] of bank.entries()){
  await act('english');await act('english:'+n)
  const s=await session()
  assert.equal(s.min,30);assert(!s.mock)
  for(const [j,page] of pages.entries()){
   assert.equal((await session()).page,j)
   if(page.sound){
    const player=l('.eng audio').first()
    await player.evaluate(a=>a.play())
    await p.waitForFunction(()=>document.querySelector('audio').currentTime>0)
    assert(await player.evaluate(a=>a.duration>4))
   }
   if(page.scene!=null)assert.equal(await l('.scenes svg').count(),2)
   if(page.questions){
    for(const q of page.questions)await l('input[name="'+q.id+'"][value="'+q.answer+'"]').check()
   }else if(page.seconds){
    if(n===0&&j===6){
     await act('record');await l('[data-do="stop"]').waitFor()
     await p.waitForTimeout(500);await act('stop')
     await l('[aria-label="Your recording"]').evaluate(a=>a.play());await act('discard')
     assert.equal(await l('#transcript').inputValue(),'')
     assert.equal(await l('[aria-label="Your recording"]').count(),0)
     await l('#transcript').fill(page.text)
    }else{
     if(n===1&&j===6){
      await p.evaluate(()=>window.deny=true)
      await act('record');await p.getByText(/Microphone unavailable/).waitFor()
     }
     await act('speak');await act('stop')
    }
   }else{
    await l('#writing').fill('My draft for '+page.title+' <test>')
    if(j===11){await p.reload();assert((await l('#writing').inputValue()).includes('My draft'))}
   }
   if(j<12)await act('part:'+(j+1))
  }
  assert.match(await l('#completed').innerText(),/13 \/ 13/)
  if(!n)await p.evaluate(end=>Date.now=()=>end+1,s.end)
  else await act('submit')
  await p.getByText('Session review').waitFor()
  const result=(await state()).find(a=>a.kind==='english'&&a.set===n)
  assert.equal(result.points,25);assert.equal(result.total,25);assert.equal(result.expired,!n)
  assert(result.review.includes('&lt;test&gt;')&&result.review.includes('Transcript'))
  assert.equal(await l('[data-do^="test:"]').count(),0)
  await p.reload()
  console.log('Standalone English',n+1,'passed')
 }
 assert.deepEqual((await state()).filter(a=>a.kind!=='english'),before)
 await act('history');assert.equal(await l('[data-do^="review:"]').count(),1)
 await act('english');assert.equal(await l('[data-do^="review:"]').count(),5)
 await act('mocks');await act('test:0')
 assert.equal((await session()).kind,'motion')
 assert.deepEqual(errors,[])
 console.log('All clips, self-review, scoring, expiry and independent histories passed')
 }finally{await browser.close()}
})()

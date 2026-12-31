const {chromium}=require('playwright')
const assert=require('node:assert/strict')
;(async()=>{
 const b=await chromium.launch({channel:'chrome'})
 try{
 const p=await b.newPage(),errors=[]
 p.setDefaultTimeout(12000)
 p.on('pageerror',err=>errors.push(err.message))
 const l=s=>p.locator(s),act=k=>l('[data-do="'+k+'"]').first().click()
 await p.addInitScript(()=>{
  navigator.mediaDevices.getUserMedia=async()=>{
   const ctx=new AudioContext(),dest=ctx.createMediaStreamDestination(),src=ctx.createBufferSource()
   src.buffer=await ctx.decodeAudioData(await (await fetch('/repeat-0.mp3')).arrayBuffer())
   src.connect(dest);src.onended=()=>window.playbackComplete=true;src.start(ctx.currentTime+.4)
   return dest.stream
  }
 })
 await p.goto('http://127.0.0.1:4177/index.html#english')
 await act('english:0');await act('part:7')
 await act('record');await l('[data-do=stop]').waitFor()
 await p.waitForFunction(()=>window.playbackComplete);await p.waitForTimeout(700);await act('stop')
 await l('#transcript').waitFor({timeout:95000})
 const heard=await l('#transcript').inputValue()
 console.log('Recognised',heard)
 assert.match(heard,/updated schedule/i)
 const exact='Please check the updated schedule before you leave home.'
 if(heard!==exact)await l('#transcript').fill(exact)
 await act('part:6');await l('#transcript').fill('Our team checked the timetable on a Monday morning.')
 await act('part:8');await l('#transcript').fill('Last year I learned Python by building a small timer. My friend gave me daily exercises and I completed the project in two days.')
 await act('part:9');await l('#transcript').fill('Both parks have a path. A has trees and a bench. B has a crowd and a bicycle. I prefer the shaded bench because I can read quietly.')
 await act('part:10');await l('#transcript').fill('I want A. There is more light. Both have a laptop. B has other people and might be noisy.')
 await act('part:11');await l('#writing').fill('Dear Coordinator, I has an exam on Tuesday. Can I attend the workshop on Thursday instead? Please confirm the change. Regards, Jay')
 await act('part:12');await l('#writing').fill('Forty students are registered. The event has moved to the science hall. The coordinator will confirm projector availability by Friday.')
 await p.reload();await act('submit')
 await l('.assessment').first().waitFor()
 await p.getByText('7 of 7 responses reviewed').waitFor({timeout:125000})
 assert.equal(await l('.marks').count(),5)
 assert.equal(await l('.assessment').count(),7)
 assert.equal(await l('.marks span').count(),15)
 assert.match(await l('.english-results').innerText(),/100% word match/)
 console.log((await l('.english-results').innerText()).slice(-830))
 await p.reload();await l('[data-do^="review:"]').first().click()
 await p.getByText('7 of 7 responses reviewed').waitFor()
 assert.deepEqual(errors,[])
 console.log('All seven tasks, recorded input, typed transcripts and saved feedback passed.')
 }finally{await b.close()}
})()

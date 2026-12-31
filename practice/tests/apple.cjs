const assert=require('node:assert/strict')
const {chromium}=require('playwright')
;(async()=>{
 const b=await chromium.launch({channel:'chrome'})
 try{
 const page=await b.newPage()
 const errors=[]
 page.on('pageerror',e=>errors.push(e.message))
 const l=s=>page.locator(s),act=k=>l('[data-do="'+k+'"]').first().click()
 await page.goto('http://127.0.0.1:4177/index.html#ai')
 await page.getByText(/Apple Intelligence is ready/).waitFor({timeout:100000})
 await act('aiTask:0')
 assert.match(await l('#provider').innerText(),/Apple Intelligence/)
 await act('provider:manual')
 await l('#reply').waitFor()
 await act('provider:apple')
 await l('#editor').fill('#include <iostream>\nint main(){int total = 0;}')
 let i=0
 for(const prompt of ['Give one brief hint about how to approach this task, no code.','Which variable in my editor could overflow for this task? Name the variable and suggest a better C++ type in one sentence.']){
  await l('#prompt').fill(prompt)
  await act('ask')
  await l('[data-do=ask]:enabled').waitFor({timeout:80000})
  const reply=l('#log pre')
  console.log(await l('#notice').innerText(),await reply.last().innerText())
  assert.equal(await reply.count(),i+=2)
 }
 await page.reload()
 await l('#log').waitFor()
 assert.equal(await l('#log pre').count(),4)
 await act('submit')
 await page.getByText('Session review').waitFor()
 assert.equal(await page.getByText('Prompt feedback').count(),1)
 assert.deepEqual(errors,[])
 console.log('Live on-device chat, follow-up, mode switching, reload and submission passed.')
 }finally{await b.close()}
})()

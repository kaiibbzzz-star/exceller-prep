import assert from 'node:assert/strict'
import {execFileSync} from 'node:child_process'
import {comparison,evaluate} from '../english-review.mjs'
assert.equal(comparison('A small blue car.','a blue car').accuracy,75)
assert.equal(comparison('That’s it!','thats it').accuracy,100)
assert.equal(comparison('a b','a z b').editCount,1)
await assert.rejects(evaluate({set:0,page:0,response:'test'}))
const origin='http://127.0.0.1:4177'
async function post(url,data){
 const audio=Buffer.isBuffer(data)
 const res=await fetch(origin+url,{method:'POST',headers:{origin,'content-type':audio?'application/octet-stream':'application/json'},body:audio?data:JSON.stringify(data)})
 const body=await res.json()
 assert.ok(res.ok,JSON.stringify(body))
 return body
}
for(let i=0;i<5;i++){
 const pcm=execFileSync('ffmpeg',['-v','error','-i','public/repeat-'+i+'.mp3','-ac','1','-ar','16000','-f','s16le','-'])
 const result=await post('/transcribe',pcm)
 console.log(i,result.text)
 assert(result.text.length>15)
}
for(const [page,response] of [
 [7,'Please check the updated schedule before you leave home.'],
 [6,'Our team tested the new timetable on Monday morning.'],
 [8,'I had to learn Python in a week. I found short videos helpful because I could follow the code step by step. I finished a small calculator on the last day.'],
 [9,'Both parks have a path. Park A has a bench and trees while B has more people. I would choose A because it seems quieter.'],
 [11,'Dear Coordinator, I has a lab exam on Tuesday. Can I attend the Thursday workshop instead? Please confirm. Regards, Jay'],
 [12,'We have registered forty students. The workshop has moved to the science hall. The coordinator will confirm projector availability by Friday.']
]){
 const r=await post('/english-feedback',{set:0,page,response})
 console.log(page,r)
 assert.ok(r.observation&&r.nextStep)
 if(page===7)assert.equal(r.match.accuracy,100)
 else if(page===6)assert(r.match.edits.length)
 else assert(r.coverage>=0&&r.language<=3&&Number.isInteger(r.organisation))
}

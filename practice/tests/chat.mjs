import assert from 'node:assert/strict'
import {chat} from '../chat.mjs'
import {ratings} from '../public/assistant.js'
delete process.env.OPENAI_API_KEY
const unavailable={status:async()=>({available:false,reason:'Unavailable'})}
assert.equal((await chat('/mode',{},unavailable)).connected,false)
assert.equal((await chat('/mode',{},unavailable)).provider,'manual')
process.env.OPENAI_API_KEY=crypto.randomUUID()
globalThis.fetch=async(url,req)=>{
 assert.equal(url,'https://api.openai.com/v1/chat/completions')
 assert.equal(req.headers.Authorization,'Bearer '+process.env.OPENAI_API_KEY)
 const data=JSON.parse(req.body)
 assert(data.messages[0].content.includes('Current editor'))
 assert.equal(data.messages[1].content,'Help me')
 return {ok:true,json:async()=>({choices:[{message:{content:'Try a window.'}}]})}
}
const messages=[{role:'user',content:'Help me'}]
assert.equal((await chat('/chat',{provider:'openai',id:0,messages,code:'int main(){}'})).answer,'Try a window.')
assert(ratings([...messages,{role:'assistant',content:'Explain algorithm test edge case input'}]).every(r=>!r.points))
globalThis.fetch=async()=>({ok:false,status:429})
await assert.rejects(chat('/chat',{provider:'openai',id:0,messages,code:''}),/429/)
console.log('Provider stub, no-key mode, rating isolation and error handling passed')

const local={status:async()=>({available:true}),answer:async(task,code,messages)=>{
 assert(task.hint&&!task.solution&&!task.cases)
 return {answer:'On-device'}
}}
assert.equal((await chat('/mode',{},local)).provider,'apple')
const input={id:0,code:'',messages,provider:'apple'}
assert.equal((await chat('/chat',input,local)).answer,'On-device')
await assert.rejects(chat('/chat',{...input,provider:undefined},local),/Choose/)
await assert.rejects(chat('/chat',input,{answer:async()=>{throw Error('Local model failed')}}),/Local model failed/)
console.log('Apple priority, disabled cloud fallback and task context passed')

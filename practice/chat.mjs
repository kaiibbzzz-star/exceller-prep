import {catalog,tasks} from './judge.mjs'
import {appleStatus,appleAnswer} from './apple.mjs'
export async function chat(url,{id,code,messages,provider},local={status:appleStatus,answer:appleAnswer}){
 const key=process.env.OPENAI_API_KEY
 if(url==='/mode'){
  const apple=await local.status()
  return {connected:apple.available||!!key,apple,openai:!!key,provider:apple.available?'apple':'manual'}
 }
 const t=catalog('ai')[id]
 if(!Number.isInteger(id)||!t||typeof code!=='string'||!Array.isArray(messages)||
    messages.at(-1)?.role!=='user'||messages.some(m=>!['user','assistant'].includes(m?.role)||typeof m.content!=='string'))throw Error('Invalid chat request')
 if(provider==='apple')return local.answer({...t,hint:tasks('ai')[id].why},code,messages)
 if(provider!=='openai'||!key)throw Error('Choose an available assistant first.')
 const response=await fetch('https://api.openai.com/v1/chat/completions',{
  method:'POST',signal:AbortSignal.timeout(30000),
  headers:{Authorization:'Bearer '+key,'Content-Type':'application/json'},
  body:JSON.stringify({model:process.env.OPENAI_MODEL||'gpt-4.1-mini',store:false,
   messages:[{role:'system',content:'Help with C++17 practice. Follow the student’s request. Be concise. Do not claim to run tests. Task: '+t.description+' Samples: '+JSON.stringify(t.samples)+' Current editor:\n'+code},
    ...messages.map(m=>({role:m.role==='user'?'user':'assistant',content:String(m.content)}))]})
 })
 if(!response.ok)throw Error('Chat unavailable (HTTP '+response.status+')')
 const answer=(await response.json()).choices?.[0]?.message?.content
 if(!answer)throw Error('Empty response')
 return {answer}
}

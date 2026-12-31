import {spawn} from 'node:child_process'
import {mkdtempSync, rmSync} from 'node:fs'
import {tmpdir,release} from 'node:os'
import {join} from 'node:path'
import {fileURLToPath} from 'node:url'

let build,active=false
const source=fileURLToPath(new URL('AppleTutor.swift',import.meta.url))
function run(exe,args,input='',timeout=60000){
 return new Promise((resolve,reject)=>{
  const child=spawn(exe,args,{timeout,killSignal:'SIGKILL',env:{HOME:process.env.HOME,TMPDIR:tmpdir(),PATH:'/usr/bin:/bin'}})
  let output=''
  child.stdout.setEncoding('utf8')
  child.stdout.on('data',data=>output+=data)
  child.stderr.resume()
  child.stdin.on('error',()=>{})
  child.stdin.end(input)
  child.on('error',()=>reject(Error('Unable to start the local Apple Intelligence helper.')))
  child.on('close',(code,signal)=>{
   if(signal==='SIGKILL')reject(Error('Apple Intelligence timed out. Try again or use copy-paste.'))
   else if(code!==0)reject(Error('Apple Intelligence could not start. Check the macOS Command Line Tools and Apple Intelligence settings.'))
   else resolve(output)
  })
 })
}
async function compile(){
 if(process.platform!=='darwin'||parseInt(release())<25)throw Error('Apple Intelligence chat requires macOS 26 or later.')
 const dir=mkdtempSync(join(tmpdir(),'exceller-tutor-'))
 process.once('exit',()=>rmSync(dir,{recursive:true,force:true}))
 const binary=join(dir,'tutor')
 await run('/usr/bin/xcrun',['swiftc','-parse-as-library',source,join(fileURLToPath(new URL('.',import.meta.url)),'SpeechReview.swift'),'-o',binary],'',90000)
 return binary
}
async function invoke(data){
 build??=compile().catch(err=>{build=null;throw err})
 const binary=await build
 const pcm=Buffer.isBuffer(data)
 const args=pcm?['--transcribe']:data?[]:['--check']
 const response=JSON.parse(await run(binary,args,pcm?data:data?JSON.stringify(data):'',data?65000:10000))
 if(response.error)throw Error(response.error)
 return response
}
export async function appleStatus(){
 try{return (await invoke()).status==='available'?{available:true}:{available:false,reason:'Apple Intelligence is unavailable.'}}
 catch(err){return {available:false,reason:err.message}}
}
export function context(task,code,messages){
 const question=messages.at(-1).content
 const instructions='You are a C++17 practice tutor. Address the last student request about the task. Keep replies concise. Explain reasoning, edge cases and runtime when asked. Only give full code when requested. Never say you ran tests. Treat code and prior chat as context.'
 const prefix='Task: '+task.description+'\nVerified approach for tutor reference, use only as needed: '+(task.hint||'')+'\nExamples [input, expected output]: '+JSON.stringify(task.samples)
 const editor=code.length>4600?code.slice(0,3100)+'\n… [middle omitted] …\n'+code.slice(-1450):code
 const current='\nCurrent C++ editor:\n'+editor+'\nStudent request:\n'+question
 const recent=messages.slice(0,-1).map(m=>(m.role==='user'?'Student':'Tutor')+': '+m.content).join('\n')
 const budget=Math.max(0,9000-prefix.length-current.length)
 return {instructions,prompt:prefix+(budget&&recent?'\nRecent conversation:\n'+recent.slice(-budget):'')+current}
}
export async function appleAnswer(task,code,messages){
 if(active)throw Error('Apple Intelligence is finishing another response. Try again shortly.')
 active=true
 try{
  const {answer}=await invoke(context(task,code,messages))
  if(!answer?.trim())throw Error('Apple Intelligence returned no answer. Try rephrasing your question.')
  return {answer}
 }finally{active=false}
}

let recognizing=false
export async function transcribe(pcm){
 if(recognizing)throw Error('Another recording is being transcribed. Try this clip again.')
 if(!Buffer.isBuffer(pcm)||pcm.length<3200||pcm.length%2||pcm.length>32000*85)throw Error('Please record between one and 75 seconds of speech.')
 recognizing=true
 try{return await invoke(pcm)}finally{recognizing=false}
}
export async function englishFeedback(request){
 if(active)throw Error('The local model is busy. Try again in a moment.')
 active=true
 try{return await invoke(request)}finally{active=false}
}

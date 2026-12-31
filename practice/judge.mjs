import fs from 'node:fs'
import {spawn} from 'node:child_process'
import {mkdtemp,writeFile,rm} from 'node:fs/promises'
export function tasks(kind){
 if(!['debug','ai'].includes(kind))throw Error('Unknown practice set')
 return JSON.parse(fs.readFileSync('data/'+kind+'.json','utf8'))
}
export function catalog(kind){
 return tasks(kind).map(({title,description,starter,cases,topic})=>({title,description,starter,samples:cases.slice(0,2),topic,count:cases.length}))
}
function execute(dir,compile,input=''){
 const bin=dir+'/solution'
 const args=compile?['/Library/Developer/CommandLineTools/usr/bin/clang++','-isysroot','/Library/Developer/CommandLineTools/SDKs/MacOSX.sdk','-std=c++17','-fno-modules','main.cpp','-o',bin]:[bin]
 const profile=`(version 1)(deny default)(allow file-read-metadata)(allow file-read-data (literal "/")(subpath "/private/preboot")(subpath "/Library/Apple")(subpath "/System/Volumes/Preboot"))(allow file-map-executable)(allow file-read* (subpath "/System")(subpath "/usr")(subpath "/Library/Developer")(subpath "/Applications/Xcode.app")(subpath "/dev")(subpath "/private/var/db")(subpath "${dir}"))(allow sysctl-read)(allow mach-lookup)(allow signal (target self))
 ${compile?'(allow process-fork)(allow process-exec)(allow file-write* (subpath "'+dir+'") (literal "/dev/null"))':'(allow process-exec (literal "'+bin+'"))'}`
 return new Promise(resolve=>{
  const child=spawn('/usr/bin/sandbox-exec',['-p',profile,...args],{cwd:dir,detached:true,env:{PATH:'/usr/bin:/bin',HOME:dir,TMPDIR:dir,LANG:'C'}})
  let out='',err='',failure=''
  function stop(reason){failure=reason;try{process.kill(-child.pid,'SIGKILL')}catch{}}
  const timer=setTimeout(()=>stop('Time limit exceeded'),compile?12000:1300)
  child.stdout.on('data',chunk=>{if(out.length<32768)out+=chunk;else stop('Output limit exceeded')})
  child.stderr.on('data',chunk=>{if(err.length<32768)err+=chunk;else stop('Output limit exceeded')})
  child.stdin.on('error',()=>{});child.stdin.end(input+'\n')
  child.on('error',e=>failure=e.message)
  child.on('close',(code,signal)=>{clearTimeout(timer);resolve({out:out.trim(),error:failure||(code!==0?(err.slice(0,1800)||'Process exited '+(signal||code)):'')})})
 })
}
let active=0
export async function judge({kind,id,code,final}){
 const task=tasks(kind)[id]
 if(!task||typeof code!=='string'||code.length>32000)throw Error('Invalid task or code exceeds 32,000 characters')
 if(active>=3)throw Error('Too many concurrent runs')
 const dir=await mkdtemp('/private/tmp/exceller-')
 active++
 try{
  await writeFile(dir+'/main.cpp',code)
  let {error}=await execute(dir,true)
  const result={error,points:0,total:task.cases.length,visible:[],...(final?{why:task.why,solution:task.solution}:{})}
  if(error)return result
  for(const [index,[input,expected]] of task.cases.entries()){
   const run=await execute(dir,false,input)
   const ok=!run.error&&run.out.replace(/\s+/g,' ')===String(expected)
   if(index<2)result.visible.push({ok,actual:run.error||run.out.slice(0,300)})
   if(ok)result.points++
   if(run.error.includes('limit exceeded')){result.error=run.error;break}
  }
  return result
 }finally{active--;await rm(dir,{recursive:true,force:true})}
}

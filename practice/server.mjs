import http from 'node:http'
import fs from 'node:fs'
import path from 'node:path'
import {fileURLToPath} from 'node:url'
process.chdir(path.dirname(fileURLToPath(import.meta.url)))
const port=Number(process.env.PORT||4177), host='127.0.0.1', origin='http://'+host+':'+port
const types={'.mp3':'audio/mpeg','.html':'text/html','.css':'text/css','.js':'text/javascript','.json':'application/json'}
http.createServer(async(req,res)=>{
  const reply=(status,value)=>{res.writeHead(status,{'Content-Type':'application/json'});res.end(JSON.stringify(value))}
  try{
    if(req.headers.host!==origin.slice(7)) return reply(403,'Invalid host')
    res.setHeader('Content-Security-Policy',"default-src 'self'; media-src 'self' blob:; style-src 'self' 'unsafe-inline'; frame-ancestors 'none'; base-uri 'none'; object-src 'none'")
    res.setHeader('Cache-Control','no-store')
    const url=req.url
    if(req.method==='GET'){
      let file=url==='/'?'public/index.html':'public'+url
      if(!/^public\/[a-z0-9-]+\.(js|css|html|json|mp3)$/.test(file)||!fs.existsSync(file))return reply(404,'Missing')
      res.writeHead(200,{'Content-Type':types[path.extname(file)]+'; charset=utf-8'})
      return res.end(fs.readFileSync(file))
    }
    if(req.method!=='POST'||req.headers.origin!==origin)return reply(403,'Local app only')
    if(url==='/transcribe'){
      if(req.headers['content-type']!=='application/octet-stream')return reply(415,'Expected mono PCM')
      const chunks=[]
      let size=0
      for await(const chunk of req){
        size+=chunk.length
        if(size>32000*85)return reply(413,'Recording is too long')
        chunks.push(chunk)
      }
      return reply(200,await (await import('./apple.mjs')).transcribe(Buffer.concat(chunks)))
    }
    if(req.headers['content-type']!=='application/json')return reply(403,'Local app only')
    let body=''
    req.setEncoding('utf8')
    for await(const chunk of req){body+=chunk;if(body.length>160000)return reply(413,'Request too large')}
    const data=JSON.parse(body)
    if(url==='/english-feedback')return reply(200,await (await import('./english-review.mjs')).evaluate(data))
    if(url==="/catalog" ||url==="/run"){const j=await import("./judge.mjs");return reply(200,url==="/catalog"?j.catalog(data.kind):await j.judge(data))}
    if(url==="/chat"||url==="/mode")return reply(200,await (await import("./chat.mjs")).chat(url,data))
    return reply(404,'Missing route')
  }catch(e){reply(400,e.message)}
}).listen(port,host,()=>console.log('Exceller practice  →  '+origin))

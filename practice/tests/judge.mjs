import {tasks,judge} from '../judge.mjs'
import assert from 'node:assert/strict'
for(const kind of process.argv.slice(2)){
 for(const [id,t] of tasks(kind).entries()){
  const run=code=>judge({kind,id,code})
  const bad=await run(t.starter),good=await run(t.solution)
  console.log(t.title,bad.points,good.points,good.total,bad.error,good.error,good.visible)
  assert(!bad.error && bad.points<bad.total && good.points===good.total)
 }
}

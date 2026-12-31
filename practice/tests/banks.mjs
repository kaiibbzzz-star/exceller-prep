import assert from 'node:assert/strict'
import fs from 'node:fs'
import {moves,solve} from '../public/motion.js'
const {logic,behaviour,boards}=JSON.parse(fs.readFileSync('public/cognitive.json'))
const tech=JSON.parse(fs.readFileSync('public/tech.json'))
const items=tech.concat(logic)
assert.equal(new Set(items.map(q=>q.prompt)).size,250)
assert.equal(new Set(items.map(q=>q.id)).size,250)
for(const q of items){
 assert.equal(q.options.length,4)
 assert.equal(new Set(q.options.map(s=>s.trim().toLowerCase())).size,4)
 assert(q.options.every(Boolean)&&q.explanation&&q.topic)
 assert.equal(q.options.filter((_,i)=>i===q.answer).length,1)
}
assert(behaviour.every(q=>q.answer===undefined))
for(let i=0;i<5;i++){
 for(const type of ['Technical','AI literacy'])assert.equal(tech.filter(q=>q.type===type).filter((_,j)=>j%5===i).length,20)
 let last=0
 for(const group of boards){
  let board=group[i]
  const cells=new Set()
  for(const [a,d,len] of board)for(let j=0;j<len;j++){
   const cell=a+j*d
   assert(cell>=0&&cell<36&&!cells.has(cell)&&(d===6||Math.floor(cell/6)===Math.floor(a/6)))
   cells.add(cell)
  }
  const path=solve(board)
  assert(path.length>last)
  last=path.length
  for(const k of path)board=moves(board).find(([key])=>key===k)[1]
  assert.equal(board[0][0],16)
 }
}
console.log('250 unique single-key MCQs, 25 reflections and 40 solved boards')

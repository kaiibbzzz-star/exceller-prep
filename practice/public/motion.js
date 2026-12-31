// Each block is [start cell, stride, length]. Stride 6 means vertical.
export function moves(board){
 const occupied=new Set()
 for(const [a,d,len] of board)for(let i=0;i<len;i++)occupied.add(a+i*d)
 const list=[]
 board.forEach(([a,d,len],i)=>{
  const p=d===6?Math.floor(a/6):a%6
  for(const dir of [-1,1]){
   const dest=dir>0?a+d*len:a-d
   if((dir>0?p+len<6:p>0)&&!occupied.has(dest)){
    const next=board.slice();next[i]=[a+dir*d,d,len]
    list.push([i+(dir===1?'+':'-'),next])
   }
  }
 })
 return list
}
export function solve(board,limit=50000){
 const queue=[[board,[]]],seen=new Set()
 for(let j=0;j<queue.length&&j<limit;j++){
  const [b,path]=queue[j]
  if(b[0][0]===16)return path
  for(const [step,next] of moves(b)){
   const key=next.map(x=>x[0]).join(',')
   if(!seen.has(key)){seen.add(key);queue.push([next,path.concat(step)])}
  }
 }
}

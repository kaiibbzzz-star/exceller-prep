const group=(x,y,body,scale=1)=>`<g transform="translate(${x} ${y}) scale(${scale})">${body}</g>`
const box=(x,y,w,h,color,r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${color}"/>`
const dot=(x,y,r,color)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const line=(d,color,w=3)=>`<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/>`
const navy='#293c58',red='#de623f',blue='#3679b7',gold='#ffb539',wood='#bb764a',teal='#0a847c'
const repeat=(n,fn)=>Array.from({length:n},(_,j)=>fn(j)).join('')
const tree=box(-4,-47,8,47,wood)+dot(0,-49,23,'#2d9070')+dot(-9,-55,15,'#54ad77')
const person=c=>line('M-4 -18L-7 0M4 -18L7 0',navy,5)+box(-9,-36,18,23,c,6)+dot(0,-42,7,'#ad603b')+box(-7,-50,14,6,navy,3)
const bench=line('M3 0V-26M49 0V-26',navy,4)+box(-1,-26,55,9,wood,2)+box(-3,-13,59,6,wood,2)
const cycle=group(0,0,`<g stroke="${navy}" stroke-width="3" fill="none"><circle r="11"/><circle cx="36" r="11"/></g>`+line('M0 0L15 -17L22 0H0M15 -17H30L22 0M36 0L28 -24H35M10 -20H17',red))
const car=box(-30,-25,60,20,red,7)+box(-18,-36,36,19,red,7)+box(-14,-33,28,10,'#e1eff8',3)+dot(-18,-6,7,navy)+dot(18,-6,7,navy)
function outdoors(id,b){
 const shade=[true,false,true,false,true][id]!==b
 const city=id===1||id===4,river=id===3
 const crowd=(id===0||id===4)?b:!b
 let a=box(0,0,320,210,'#c3e5f7')+dot(247,36,21,gold)
 a+=repeat(6,j=>group(j*57,43+(j%3)*15,box(0,0,51,75,'#a4c4d6')+repeat(6,k=>box(9+k%3*13,9+Math.floor(k/3)*17,7,10,'#deeff8'))))
 a+=box(0,102,320,108,city?'#ebd4b2':'#a4cf7a')
 if(river)a+=box(0,97,320,45,'#5cb5d5')+repeat(7,i=>line('M'+(i*45)+' '+(108+i%3*9)+'h25','#ade3eb',2))
 if(shade)a+=repeat(4,i=>group(26+86*i,123,tree,1.15))
 if(id===2&&!shade)a+=group(200,141,line('M0 0V-74',wood,5)+'<path d="M-51 -50Q0 -115 51 -50Z" fill="#e76752"/>')
 if(city){
  a+=box(0,143,320,67,'#737f91')+repeat(6,i=>box(i*55,174,26,3,'white'))
  if(shade)a+=box(0,143,320,29,teal)+group(143,163,cycle,.72)
  a+=repeat(shade?1:4,j=>group(40+j*75,201,car))
 }else{
  a+=box(0,153,320,36,'#f6d59d')
  if(shade||river)a+=group(42,153,bench)
  if(!shade)a+=group(223,172,cycle)
 }
 if(id===4&&b)a+=box(100,79,122,60,'#fae6b3')+box(94,70,134,18,red)+box(115,95,92,25,wood)
 a+=repeat(crowd?5:1,j=>group(28+54*j,city?138:180,person([blue,gold,red,teal,navy][j]),.82+j%2*.16))
 return a
}
const chair=box(0,0,32,35,blue,7)+box(-3,31,38,6,navy,2)+line('M4 36v15M28 36v15',navy,4)
function room(id,b){
 const bright=[true,false,true,true,false][id]!==b
 const shared=(id===1||id===3)?!b:b
 let a=box(0,0,320,210,bright?'#f5e8d2':'#969fb8')+box(0,157,320,53,'#bf8a60')
 a+=box(18,17,107,79,'white',3)+box(24,23,95,67,bright?'#ade3fb':'#374671')+dot(91,42,12,bright?gold:'white')+line('M70 20V94M21 58H121','white',4)
 if(!bright)a+=box(19,16,25,86,navy)+box(99,16,25,86,navy)
 if(id===3||id===1)a+=box(157,19,141,75,navy,3)+box(162,24,131,65,b?'#fffcf1':teal)+repeat(4,i=>box(180+i*23,65-i*8,15,13+i*8,b?blue:'#d3ebe0'))
 else a+=box(180,26,110,69,wood,4)+repeat(2,j=>repeat(9,i=>box(186+i*11,33+j*30+i%3*3,9,23-i%3*3,[red,navy,teal,gold][(i+j)%4])))
 a+=group(34,156,tree,.65)+box(22,142,25,18,red,3)
 if(shared)a+=group(130,146,person(gold))+group(196,150,person(teal))+group(240,140,person(red))
 a+=line('M65 135V187M257 135V187',navy,7)+box(47,127,231,12,wood,3)
 if(id===0||id===2)a+=box(92,96,54,31,navy,3)+box(96,99,46,25,'#9dd4e9')+box(86,124,66,4,'#768999')
 if(id===4||id===2)a+=line('M247 126V98L229 88',navy,4)+box(213,84,25,14,gold,5)
 if(id===2||id===4)a+=repeat(b?3:6,j=>group(b?170:56+j*31,124-(b?j*6:j%3*5),box(0,-4,33,6,[blue,red,teal][j%3])))
 a+=repeat(shared?3:1,i=>group(90+i*63,145,chair))
 return a
}
export function pictures(n){
 const id=Math.floor(n/2),view=n%2?room:outdoors
 return '<div class="scenes">'+[false,true].map(b=>`<div><svg viewBox="0 0 320 210" role="img" aria-label="Picture ${b?'B':'A'}">${view(id,b)}</svg><small>Picture ${b?'B':'A'}</small></div>`).join('')+'</div>'
}

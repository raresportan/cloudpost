const {start,solve}=require('./src/routes')
const {atlas,links}=require('./src/atlas')
let seed=17
function rand(n){seed=seed*16807%2147483647;return seed%n}
function shuffled(a){a=a.slice();for(let i=a.length-1;i>0;i--){let j=rand(i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
const X=i=>atlas[i][1],Y=i=>atlas[i][2]
const dist=(a,b)=>Math.hypot(X(a)-X(b),Y(a)-Y(b))
const turn=(a,b,c)=>(X(b)-X(a))*(Y(c)-Y(a))-(Y(b)-Y(a))*(X(c)-X(a))
function clash([a,b],[c,d]){
 return turn(a,b,c)*turn(a,b,d)<0&&turn(c,d,a)*turn(c,d,b)<0
}
function near(a,b,c){
 const u=((X(c)-X(a))*(X(b)-X(a))+(Y(c)-Y(a))*(Y(b)-Y(a)))/dist(a,b)**2
 return u>0&&u<1&&Math.abs(turn(a,b,c))/dist(a,b)<58
}
function network(points){
 const candidates=links.map(([a,b],i)=>i).filter(i=>{
  let [a,b]=links[i]
  return points.includes(a)&&points.includes(b)&&dist(a,b)<385&&!points.some(c=>near(a,b,c))
 }).sort((e,f)=>dist(...links[e])-dist(...links[f]))
 const pool=[]
 for(const e of candidates)if(!pool.some(f=>clash(links[e],links[f])))pool.push(e)
 return pool
}
const edge=(a,b)=>links.findIndex(p=>p.includes(a)&&p.includes(b))
const levels=[{top:1448,from:0,end:4,mail:[[2,5]],edges:[[0,2],[0,4],[1,2],[1,3],[2,3],[3,5],[4,5],[2,4]].map(p=>edge(...p)),cap:1}]
for(let i=1;i<24;i++){
 let top=i===23?0:1448-60*i
 let best,score=-Infinity
 const count=i<4?1:i<12?2:3
 const from=levels.at(-1).end
 let visible=atlas.map((_,j)=>j).filter(j=>Y(j)-top>=(X(j)>488?126:95)&&Y(j)-top<=610)
 if(!visible.includes(from))throw Error('lost '+from)
 for(let t=0;t<450;t++){
  const pts=[from]
  for(let j of shuffled(visible)){
   if(pts.length>Math.min(11,6+Math.floor(i/3)))break
   if(pts.every(k=>dist(j,k)>98))pts.push(j)
  }
  const pool=network(pts)
  const edges=shuffled(pool).slice(0,7+Math.floor(i*.46))
  const points=[...new Set(edges.flatMap(j=>links[j]))]
  let seen=new Set([from])
  for(let x of seen)for(let e of edges)if(links[e].includes(x))links[e].forEach(y=>seen.add(y))
  if(seen.size!==points.length||!points.includes(from))continue
  const rest=shuffled(points.filter(x=>x!==from))
  if(rest.length<count*2+1)continue
  const goal=i===23?45:rest.find(x=>Y(x)-top<490&&Y(x)-top>140)
  if(!rest.includes(goal))continue
  rest.splice(rest.indexOf(goal),1)
  const l={top,edges,from,end:goal,cap:i<8||i%4===0?1:2,mail:Array.from({length:count},()=>rest.splice(0,2))}
  let r=solve(l,start(l))
  if(!r.best||r.best.length<3+Math.floor(i*.35))continue
  let value=Math.log(r.nodes/r.total)+r.best.length*.15-Math.abs(r.best.length-(4+i*.44))*.3
  value+=(Math.max(...points.map(Y))-Math.min(...points.map(Y)))/250
  if(value>score){best=l;score=value}
 }
 if(!best)throw Error(i+' '+visible)
 levels.push(best)
}
for(let l of levels){
 const {best,nodes,total}=solve(l,start(l))
 l.par=best.length
 console.log(l.from,l.end,l.par,nodes,total)
}
require('fs').writeFileSync('src/levels.js','const levels='+JSON.stringify(levels))

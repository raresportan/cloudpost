const routes=typeof module!=="undefined"?require("./atlas").links:links
function start(l){return {at:l.from,open:l.edges,status:l.mail.map(()=>0)}}
function choices(s){
 return s.open.filter(i=>routes[i].includes(s.at)).map(i=>routes[i][0]+routes[i][1]-s.at)
}
function travel(l,s,at){
 const i=s.open.find(i=>routes[i].includes(at)&&routes[i].includes(s.at))
 if(i===undefined||s.at===at)return
 const status=s.status.slice()
 l.mail.forEach(([a,b],k)=>{
  if(at===a&&!status[k]&&status.filter(x=>x===1).length<l.cap)status[k]=1
  if(at===b&&status[k]===1)status[k]=2
 })
 return {at,open:s.open.filter(x=>x!==i),status}
}
function complete(l,s){return s.at===l.end&&s.status.every(x=>x===2)}
function solve(l,s){
 let best=null,total=0,nodes=0
 function search(q,path){
  nodes++
  if(complete(l,q)){
   if(!best||path.length<best.length)best=path
   total++;return
  }
  if(!q.open.some(i=>routes[i].includes(l.end)))return
  for(let k=0;k<l.mail.length;k++){
   const [a,b]=l.mail[k]
   if(q.status[k]===0&&!q.open.some(i=>routes[i].includes(a)))return
   if(q.status[k]<2&&!q.open.some(i=>routes[i].includes(b)))return
  }
  for(const x of choices(q))search(travel(l,q,x),path.concat(x))
 }
 search(s,[]);return {best,total,nodes}
}
if(typeof module!=='undefined')module.exports={start,solve,choices,complete,travel}

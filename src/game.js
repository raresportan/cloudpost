'use strict'
const $=s=>document.querySelector(s),c=$('canvas').getContext('2d')
const shapes={
 done:'M4 13L10 19L21 5',
 undo:'M9 5L3 11L9 17M3 11H15Q21 11 21 17V19',
 reset:'M4 4V10H10M4 10A8.5 8.5 0 1 1 5 17',
 close:'M6 6L18 18M6 18L18 6'
}
const icon=k=>artwork[k]?hudArt(k):'<svg viewBox="0 0 24 24"><path d="'+shapes[k]+'"/></svg>'
for(const k of [...Object.keys(shapes),...Object.keys(artwork)])$('#'+k)?.insertAdjacentHTML('afterbegin',icon(k))
const tones=['#b43e26','#295f9e','#814694']
function badge(k,j){
 return '<span class="badge" style="--tone:'+(tones[j]||(k==='flag'?'#187457':'#173e50'))+'">'+(k?icon(k):'')+(j!=null?'<small>'+'ABC'[j]+'</small>':'')+'</span>'
}
let saved={}
try{saved=JSON.parse(window.savedPages??(localStorage.cloudpost||'{}'))}catch{}
let best=saved.best||{},muted=!!saved.muted,index,l,historyList,s,won,target,anim,ctx,timeout
// Old flight layouts have different stops. Retain the letters, not obsolete move counts.
if(saved.version!==2)for(const i in best)best[i]=-1
let coords
const districts=['Airship docks','Orchard hills','Market ward','The high gates','Sky gardens','Crown towers']
const num=i=>String(i).padStart(2,'0')
function save(){
 const json=JSON.stringify({version:2,best,index,historyList,muted})
 if(window.webkit?.messageHandlers?.progress)window.webkit.messageHandlers.progress.postMessage(json)
 else try{localStorage.cloudpost=json}catch{}
}
function gust(long=false){
 if(muted||!window.AudioContext)return
 ctx??=new AudioContext();ctx.resume()
 const n=ctx.sampleRate*(long?1:.36),b=ctx.createBuffer(1,n,ctx.sampleRate),a=b.getChannelData(0)
 let v=0
 for(let i=0;i<a.length;i++){v=.95*v+.05*(Math.random()-.5);a[i]=v*Math.sin(i/n*Math.PI)}
 const src=ctx.createBufferSource();src.buffer=b;src.connect(ctx.destination);src.start()
}
function soundIcon(){$('#sound').setAttribute('aria-pressed',String(!muted));$('#sound').innerHTML=icon(muted?'mute':'sound')}
soundIcon()
$('#sound').onclick=()=>{muted=!muted;soundIcon();save();gust()}
function load(i,resume=false){
 clearTimeout(timeout);$('#overlay').hidden=true
 const prev=l,oldCamera=cameraTop
 index=i;l=levels[i]
 frameMap()
 $('#region').textContent=districts[Math.floor(i/4)]
 $('#track div').style.width=(i+1)/24*100+'%'
 historyList=resume&&saved.version===2&&saved.historyList?saved.historyList:[start(l)]
 const scene=$('#scene')
 scene.getAnimations().forEach(a=>a.cancel())
 if(prev&&prev.top!==l.top&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
  const shift=(cameraTop-oldCamera)*zoom/724*100
  scene.animate([{transform:'translateY('+shift+'%)'},{transform:'translateY(0)'}],{duration:Math.abs(shift)>18?1800:1250,easing:'cubic-bezier(.45,0,.2,1)'})
  for(const el of [$('#pins'),c.canvas])el.animate([{opacity:0},{opacity:0,offset:.46},{opacity:1}],{duration:1200})
 }
 anim=null;target=null;render();positionShip(performance.now())
}
function note(msg){$('#note').textContent=msg}
function render(msg){
 s=historyList.at(-1);won=complete(l,s)
 const moves=historyList.length-1,bag=s.status.filter(x=>x===1).length
 if(won)best[index]=Math.min(best[index]>0?best[index]:Infinity,moves)
 $('#flight').textContent='Flight '+num(index+1)+' of 24'
 $('h2').textContent=story[index][0]
 $('#memo').textContent=won?'A sealed letter is waiting at '+places[l.end]+'.':index===0?'The pilot is missing. Carry the mail across the drifting castle. Each route closes after one flight.':l.cap===1?'Your bag holds one letter. Each route closes behind you.':'Carry up to two letters at once. Each route closes behind you.'
 const next=choices(s)
 const pins=$('#pins');pins.replaceChildren()
 const jobs={}
 let rows=''
 l.mail.forEach(([a,b],j)=>{
  const status=s.status[j]
  if(!status)jobs[a]=['mail',j]
  if(status<2)jobs[b]=['home',j]
  rows+='<div class="row"><div class="stop">'+badge(status?'done':'mail',j)+(status===1?'On board':places[a])+'</div><span class="arrow">→</span><div class="stop">'+places[b]+badge(status===2?'done':'home',j)+'</div></div>'
 })
 jobs[l.end]=['flag']
 rows+='<div class="row"><span class="label">Finish at</span><div class="stop">'+places[l.end]+badge('flag')+'</div></div>'
 $('#manifest').innerHTML=rows
 $('#stats').innerHTML='<span>Bag <b>'+bag+'/'+l.cap+'</b></span><span>Moves <b>'+moves+'</b></span><span>Target <b>'+l.par+'</b></span>'
 for(const i of new Set(l.edges.flatMap(e=>links[e]))){
  const [x,y]=coords[i],job=jobs[i],b=document.createElement('button')
  b.dataset.stop=i; b.style.left=x/8+'%';b.style.top=y/8+'%'
  b.className='pin'+(!job?' plain':'')+(i===s.at?' here':'')+(target===i?' target':next.includes(i)?' available':'')
  b.innerHTML=badge(...(job||[]))
  b.title=places[i]+(job?' · '+({mail:'Pick up',home:'Deliver',flag:'Finish'})[job[0]]:'')
  b.setAttribute('aria-label',b.title)
  b.onclick=()=>go(i)
  b.onmouseenter=()=>{if(!won)$('#note').textContent=places[i]+(i===s.at?' · Your balloon':next.includes(i)?' · Fly here':' · No direct flight')}
  b.onmouseleave=()=>{if(!won)note(defaultNote)}
  pins.append(b)
 }
 $('#undo').disabled=$('#reset').disabled=!moves
 $('#actions').hidden=won;$('#read').hidden=!won
 note(won?'Mail delivered  •  '+(moves===l.par?'Perfect flight':'Safe landing'):msg||(!next.length?'No open routes. Undo or ask for a hint.':s.status.every(x=>x===2)?'All delivered! Fly to the green flag.':index===0?(bag?'Deliver the letter to the matching house.':'Click the red envelope to pick up your first letter.'):'Follow a gold route to a ringed stop.'))
 const defaultNote=$('#note').textContent
 save()
}
function go(i){
 if(won||anim)return
 const q=travel(l,s,i)
 if(!q){note('Choose a ringed stop connected by an open route.');return}
 let msg
 l.mail.forEach(([a,b],j)=>{
  if(i===a)msg=q.status[j]?'Collected '+ 'ABC'[j]+' for '+places[b]+'.':'Bag full. Return here after a delivery.'
  if(i===b)msg=q.status[j]===2?'Delivered at '+places[b]+'.':'Pick up the letter at '+places[a]+' first.'
 })
 if(i===l.end)msg='Return to the flag after all deliveries.'
 target=null;anim={a:s.at,b:i,time:performance.now()}
 historyList.push(q);render(!choices(q).length?null:msg);gust(won)
 if(won)timeout=setTimeout(()=>letter(index),760)
}
function back(){
 if(historyList.length<2)return
 clearTimeout(timeout);anim=null;target=null;historyList.pop();render();gust()
}
function hint(){
 if(won)return
 let n=historyList.length-1,r
 while(!(r=solve(l,historyList[n]).best))n--
 const count=historyList.length-1-n
 target=count?null:r[0]
 render(count?'No route left to finish. Undo '+count+(count===1?' move.':' moves.'):'Fly to '+places[target]+' next.')
}
$('#hint').onclick=hint;$('#reset').onclick=()=>load(index);$('#undo').onclick=back
function show(html){
 clearTimeout(timeout);$('#overlay').hidden=false;$('section').innerHTML=html;$('#close').focus()
}
$('#close').onclick=()=>$('#overlay').hidden=true
$('#overlay').onclick=e=>{if(e.target===$('#overlay'))$('#close').click()}
function letter(i){
 const final=i===23
 show('<div id="seal">'+num(i+1)+'</div><h2>'+story[i][0]+'</h2><div id="letter">'+story[i][1]+'</div><p class="label">'+(final?'All 24 letters delivered':best[i]===levels[i].par?'Perfect flight':'Letter delivered')+'</p><button id="again">Replay</button> <button id="continue" class="primary">'+(final?'Flight log':'Next flight →')+'</button>')
 $('#again').onclick=()=>load(i)
 $('#continue').onclick=()=>final?journal():load(i+1)
}
$('#read').onclick=()=>letter(index)
function journal(){
 show('<div class="label">Cloudpost</div><h2>Flight log</h2><p>Select a delivered letter to read it or replay its flight.</p><div id="grid"></div><p>'+Object.keys(best).length+' delivered &nbsp; · &nbsp; '+levels.filter((q,i)=>best[i]===q.par).length+' perfect</p><button class="primary" id="resume">Return to map</button>')
 levels.forEach((q,i)=>{
  const b=document.createElement('button')
  b.textContent=num(i+1);b.disabled=i>0&&!best[i-1]
  b.className=(best[i]?'done ':'')+(index===i?'current':'')
  b.title=b.disabled?'Locked':story[i][0]
  b.onclick=()=>best[i]?letter(i):i===index?$('#close').click():load(i)
  $('#grid').append(b)
 })
 $('#resume').onclick=()=>$('#close').click()
}
$('#journal').onclick=journal
function toggleVista(){
 const pane=$('#explore')
 pane.hidden=!pane.hidden
 if(terrain.isConnected)placeTerrain()
 $('#vista span').textContent=pane.hidden?'View castle':'Return to flight'
 if(!pane.hidden){
  const highest=levels[Math.min(23,Object.keys(best).length)].top
  fitPanorama(highest,cameraTop)
 }
}
$('#vista').onclick=toggleVista
$('#help').onclick=()=>show('<h2>Flying the post</h2><p>You’re the red balloon. Follow a gold route to a ringed stop. Ivory routes are open for later. Each dotted line can be used once, in either direction.</p><p>Visit an envelope to collect it, then the house with the same letter to deliver it. You may pass through any stop. If your bag is full, come back later.</p><p>After all deliveries, land on the green flag. The target is the shortest possible flight. Take extra moves if you need them.</p><p>Undo with Z, reset with R or get a hint with H. J opens the flight log. V lets you scroll through the castle you’ve discovered. M toggles sound.</p>')
onkeydown=e=>{
 if(e.ctrlKey||e.altKey||e.metaKey||e.repeat)return
 if(!$('#explore').hidden){
  if(e.key==='Escape'||e.key.toLowerCase()==='v')toggleVista()
  return
 }
 if(e.key==='Escape'){$('#close').click();return}
 if(!$('#overlay').hidden)return
 const k=({v:'vista',j:'journal','?':'help',m:'sound',z:'undo',r:'reset',h:'hint'})[e.key.toLowerCase()]
 if(k&&(!won||['vista','journal','sound','help'].includes(k)))$('#'+k).click()
}
const motes=Array.from({length:62},()=>[Math.random()*800,Math.random()*800,Math.random()])
let cameraTop=0,zoom=1,mapHeight=1
function fitPanorama(highest,top){
 const pane=$('#explore')
 $('#panorama').style.height=(2172-highest)*zoom/724*100+'rem'
 pane.scrollTop=(top-highest)*pane.clientHeight*zoom/724
}
function frameMap(){
 // Keep the entire route between the HUD and the message scroll.
 const map=$('#map')
 const stops=l.edges.flatMap(e=>links[e]).map(i=>atlas[i])
 const bottom=Math.max(...stops.map(p=>p[2]))
 const gap=x=>x<174||x>458?113:84
 const limit=Math.min(...stops.map(([,x,y])=>(636-gap(x))/(bottom-y)))
 // Cap the crop to preserve the upward progression, including the final spire.
 zoom=Math.min(map.clientWidth/map.clientHeight,limit,index===23?636/bottom:1.21)
 const high=Math.min(...stops.map(([,x,y])=>y-gap(x)/zoom))
 const low=bottom-636/zoom
 const center=l.top+348*(1-1/zoom)
 cameraTop=index===23?0:Math.max(l.top,low,Math.min(center,high))
 map.style.setProperty('--art-height',300*zoom+'rem')
 $('#painting').style.top=-100*cameraTop*zoom/724+'%'
 coords=atlas.map(([,x,y])=>[x*800/724,(y-cameraTop)*zoom*800/724])
}
function resize(){
 const pane=$('#explore'),ratio=Math.min(devicePixelRatio,2)
 const highest=levels[Math.min(23,Object.keys(best).length)].top
 const scroll=highest+pane.scrollTop*724/(zoom*mapHeight)
 mapHeight=c.canvas.clientHeight
 c.canvas.width=Math.round(c.canvas.clientWidth*ratio)
 c.canvas.height=Math.round(c.canvas.clientHeight*ratio)
 if(!l)return
 $('#scene').getAnimations().forEach(a=>a.cancel())
 frameMap()
 for(const b of document.querySelectorAll('.pin'))b.style.top=coords[b.dataset.stop][1]/8+'%'
 if(!pane.hidden)fitPanorama(highest,scroll)
}
onresize=resize;resize()
// Paint a continuous ink stroke under the dashes so routes remain legible
// over both sunlit rooftops and shaded foliage. Draw reachable routes last.
function drawRoutes(t){
 c.save()
 c.lineCap='round'
 for(const active of [false,true]){
  for(const e of s.open){
   const [a,b]=links[e]
   if(active!==(a===s.at||b===s.at))continue
   const reverse=b===s.at
   c.beginPath()
   c.moveTo(...coords[reverse?b:a])
   c.lineTo(...coords[reverse?a:b])
   c.setLineDash([])
   c.lineWidth=active?12:9.5
   c.strokeStyle=active?'#ffe5a0':'#fff4ce99'
   c.stroke()
   c.lineWidth=active?10:8
   c.strokeStyle='#102939'
   c.stroke()
   c.lineWidth=active?5.8:4
   c.strokeStyle=active?'#ffcd42':'#fffbed'
   c.setLineDash(active?[11,12]:[5,10])
   c.lineDashOffset=active&&!reduceMotion.matches?-t*19:0
   c.stroke()
  }
 }
 c.restore()
}
function frame(ms){
 const z=c.canvas.width/800,t=ms/1000
 c.setTransform(z,0,0,c.canvas.height/800,0,0);c.clearRect(0,0,800,800)
 for(const [a,b,r] of motes){
  c.fillStyle='rgba(255,251,198,'+(.45+.4*Math.sin(t*1.6+a))+')'
  c.beginPath();c.arc((a+t*(6+r*7))%800,(b+800-t*2%800+5*Math.sin(t+r*7))%800,.6+r*1.35,0,7);c.fill()
 }
 for(let i=0;i<5;i++){
  const x=(t*18+i*24+510)%940-70,y=150+i*9+12*Math.sin(t*.47+i*.35),h=4*Math.sin(4*t+i*.45)
  c.beginPath();c.moveTo(x-8,y+h);c.quadraticCurveTo(x-2,y-2,x,y+2);c.quadraticCurveTo(x+2,y-2,x+8,y+h)
  c.strokeStyle='#1844619c';c.lineWidth=1.55;c.stroke()
 }
 drawRoutes(t)
 positionShip(ms)
 drawPeople(ms)
 requestAnimationFrame(frame)
}
function positionShip(ms){
 // Offset the balloon when a nearby stop sits immediately overhead.
 const berth=i=>{
  const [x,y]=coords[i]
  if(y<182&&(x<196||x>548))return [x+(x<196?42:-42),y+46]
  for(const j of new Set(l.edges.flatMap(e=>links[e]))){
   const [u,v]=coords[j]
   if(y-v>0&&y-v<128&&Math.abs(u-x)<55)return [x+(u>=x?-30:30),y]
  }
  return [x,y]
 }
 let [x,y]=berth(s.at)
 if(anim){
  const u=Math.min(1,(ms-anim.time)/420),v=u*u*(3-2*u),[ax,ay]=berth(anim.a)
  x=ax+(x-ax)*v;y=ay+(y-ay)*v-24*Math.sin(u*Math.PI)
  if(u===1)anim=null
 }
 const ship=$('#airship')
 const [anchorX,anchorY]=coords[s.at]
 if(!anim&&Math.abs(anchorX-x)>1){
  c.beginPath();c.moveTo(anchorX,anchorY);c.lineTo(x,y-7)
  c.lineWidth=2;c.strokeStyle='#553926';c.stroke()
 }
 ship.style.left=x/8+'%';ship.style.top=Math.max(108,y)/8+'%'
}
load(saved.index||0,true)
if(saved.version!==2&&best[index])letter(index)
window.addEventListener('DOMContentLoaded',()=>requestAnimationFrame(frame),{once:true})

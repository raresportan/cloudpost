// Short walks along the painted doorsteps. Coordinates are feet in atlas pixels.
const citizens=[
 // x, y, horizontal walk, rise, costume, height
 [218,1745,31,-1,0,29],[393,1671,29,2,1,25],[333,1942,35,1,2,31],
 [494,1963,48,-7,3,32],[134,1903,0,0,4,26],
 [71,1471,35,-1,3,26],[470,1446,39,-2,4,28],[595,1441,31,1,1,26],
 [241,1339,38,5,0,24],[584,1187,38,1,2,26],[386,1206,0,0,3,24],
 [86,1114,57,1,4,26],[266,1072,25,0,0,24],[450,996,31,-1,1,25],
 [548,992,57,-4,3,27],[269,909,46,-2,2,26],[510,839,29,1,0,23],
 [42,852,22,-3,1,22],[436,685,40,-2,4,23],[565,692,30,-1,0,23],
 [126,576,41,0,2,26],[472,518,37,-1,3,21],[422,431,51,2,1,23],
 [189,398,21,-1,4,22],[593,351,26,2,2,20]
]
const outfits=[
 ['#b52f20','#ffc150','#672e1a','#ffcb92'],
 ['#166763','#75d1b3','#623120','#ba6b42'],
 ['#223c72','#4c8eb5','#582519','#ffbf81'],
 ['#703778','#ed92ad','#301d20','#ed9861'],
 ['#9b471b','#ffb332','#4b2417','#ffc18c']
]
const reduceMotion=matchMedia('(prefers-reduced-motion: reduce)')
const crowd=document.createElement('div')
crowd.id='crowd'
terrain.append(crowd)
const actors=citizens.map(([x,y,dx,dy,k,h],i)=>{
 const el=document.createElement('canvas')
 const w=dx+44
 el.width=w*4;el.height=46*4
 el.style.cssText='left:'+(x-22)/7.24+'%;top:'+(y-38)/21.72+'%;width:'+w/7.24+'%;height:'+46/21.72+'%'
 crowd.append(el)
 return {x,y,dx,dy,k,h,pen:el.getContext('2d'),pause:0,phase:i*3.71,period:7+i%5}
})
const pilot=$('#pilot').getContext('2d')
const ink='#351f23',linen='#fff1c8',gold='#ffcc54'
function miniature(g,k,clock,stride,hello,air=false){
 const [coat,light,hair,skin]=outfits[k]
 const oval=(x,y,w,h,fill,border=0)=>{
  g.beginPath();g.ellipse(x,y,w,h,0,0,Math.PI*2);g.fillStyle=fill;g.fill()
  if(border){g.strokeStyle=ink;g.lineWidth=border;g.stroke()}
 }
 const stroke=(points,color,width)=>{
  g.beginPath();for(const [x,y] of points)g.lineTo(x,y)
  g.strokeStyle=color;g.lineWidth=width;g.stroke()
 }
 const poly=(points,color,border=0)=>{
  g.beginPath();for(const [x,y] of points)g.lineTo(x,y)
  g.closePath();g.fillStyle=color;g.fill()
  if(border){g.strokeStyle=ink;g.lineWidth=border;g.stroke()}
 }
 g.lineCap='round';g.lineJoin='round'
 if(!air){
  oval(1,0,9,2.1,'#2d201d66')
  for(const d of [-1,1]){
   const x=d*(2.1+stride*3),y=-1.1-Math.max(0,d*stride)*1.6
   stroke([[d*2,-10],[x,-5],[x,y],[x+1.4,y]],ink,3.8)
   stroke([[d*2,-10],[x,-5],[x,y-2]],'#6b4840',1.8)
  }
 }
 g.translate(0,Math.sin(clock*2)*.4-Math.abs(stride)*1.2)
 const dress=k===0||k===3
 poly([[-4,-18],[4,-18],[dress?7:5,-7],[-(dress?7:5),-7]],coat,1.3)
 poly([[-3,-17],[.8,-16],[-1,-8],[-4,-8]],light)
 if(dress)poly([[-3,-14],[2,-14],[3,-8],[-4,-8]],linen)
 else stroke([[-4,-10],[4,-10]],'#642d14',2.2)
 oval(0,-11,1,1,gold)
 for(const d of [-1,1]){
  const waving=d===1&&hello
  const elbow=[d*6,-13+(waving?-4:0)]
  const hand=waving?[8.5+2.4*Math.sin(clock*10),-23]:[d*6.2-stride*3,-10+Math.sin(clock)*.6]
  stroke([[d*3,-16],elbow,hand],ink,4.2)
  stroke([[d*3,-16],elbow,hand],d<0?light:coat,2.6)
  oval(...hand,1.65,1.85,skin,.85)
 }
 if(air){
  const r=Math.sin(clock*6)*1.3
  poly([[-3,-18],[-10,-19+r],[-17,-16-r],[-14,-16],[-16,-13-r],[-9,-16+r],[-3,-15]],'#e83315',.9)
 }
 stroke([[-3.4,-17],[1,-16],[3.3,-17]],air?'#f24218':linen,2.6)
 g.save();g.translate(0,-22.2);g.rotate(.085*Math.sin(clock*1.7))
 if(dress)oval(-5,1,3,5,hair,1)
 oval(0,0,6,6.1,hair,1.1)
 oval(1,1,4.9,4.5,skin,.75)
 oval(-4,1,1.45,1.7,skin)
 poly([[-5,-2],[4,-4],[1,-.8],[.4,-2],[-2,1],[-3,-.4],[-4,2]],hair)
 const blink=clock%4.6<.13
 for(const x of [-.5,3.9])oval(x,1.3,.7,blink?.2:1.04,ink)
 stroke([[1,3],[2,3.4],[2.8,3]],'#7d3021',.58)
 if(air){
  oval(0,-3,6.3,4.7,'#7c3d20',1.1)
  stroke([[-6,-2],[5,-3]],gold,1.6)
  for(const x of [-2,3]){
   oval(x,-3,2.7,2.5,gold,.9);oval(x,-3,1.9,1.8,'#216482')
   oval(x-.55,-3.6,.8,.67,'white')
  }
 }else if(k===4||k===1){
  oval(0,-4,5.2,3.7,k===4?gold:linen,1)
  stroke([[-4,-3],[4,-3]],coat,1.8);oval(0,-2,8.7,1.5,k===4?gold:linen,1)
 }else if(k===2){
  oval(0,-4,6.7,3.8,coat,1);stroke([[-4,-2],[7,-2]],ink,2.5);oval(1,-4,1.3,1.3,gold)
 }else{
  oval(-4,-5,2.8,2.1,light,.8);oval(-6,-3,2,2.3,coat,.7)
 }
 g.restore()
}
let lastTick=0,lastPaint=-100,arrival=0,lastStop=-1
function drawPeople(ms){
 if(ms-lastPaint<40)return
 lastPaint=ms
 const t=reduceMotion.matches?0:ms*.001
 if(lastStop!==s.at){lastStop=s.at;arrival=t}
 const inFlight=$('#explore').hidden
 const [,bx,by]=atlas[s.at]
 const elapsed=Math.min(.1,(ms-lastTick)*.001)
 lastTick=ms
 for(const actor of actors){
  const {x,y,dx,dy,k,h,pen:g,phase,period}=actor
  if(inFlight&&(y<l.top-130||y>l.top+900))continue
  const clock=t+phase
  const nearby=inFlight&&Math.hypot(x+dx/2-bx,y-by)<121
  const greeting=nearby&&t-arrival<2.8
  if(greeting&&!reduceMotion.matches)actor.pause+=elapsed
  const u=((clock-actor.pause)%period+period)%period/period
  const heading=u<.5?1:-1
  const progress=Math.min(1,(u%.5)/.37)
  const fraction=heading>0?progress:1-progress
  const walking=dx&&progress<1&&!greeting
  const dist=dx*fraction
  const wave=greeting||(!walking&&Math.sin(clock*1.9)>.12)
  g.resetTransform();g.clearRect(0,0,g.canvas.width,g.canvas.height)
  g.translate(4*(22+dist),4*(38+dy*fraction))
  const scale=h/30*4
  g.scale((nearby&&wave?Math.sign(bx-x-dist)||1:heading)*scale,scale)
  miniature(g,k,clock,walking?Math.sin(dist*.42):0,wave)
 }
 pilot.resetTransform();pilot.clearRect(0,0,200,112)
 pilot.translate(100,196+Math.sin(t*2)*3)
 pilot.scale(6.4,6.4)
 miniature(pilot,2,t,0,!anim&&(t-arrival<1.6||t%8>6.5),true)
}

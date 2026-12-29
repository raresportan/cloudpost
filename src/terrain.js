// The map uses the original 724 × 2172 coordinate system. Five overlapping
// illustrations share one camera, with boundaries computed by work/joins.swift.
const terrain=document.createElement('div')
terrain.id='terrain'
function placeTerrain(){
 const pane=document.querySelector('#explore').hidden?'#painting':'#panorama'
 document.querySelector(pane).append(terrain)
}
for(let i=0;i<5;i++){
 const strip=new Image()
 strip.draggable=false
 strip.src='ridge'+i+'.png'
 strip.style.top=i*418/2172*100+'%'
 if(i){
  const line=cuts[i-1].map((y,x)=> (x/723*100).toFixed(3)+'% '+(y/5)+'%')
  strip.style.clipPath='polygon('+line.join(',')+',100% 100%,0 100%)'
 }
 terrain.append(strip)
}
placeTerrain()

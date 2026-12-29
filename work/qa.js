function checkDispatch(){
 const panel=$('aside').getBoundingClientRect()
 const bottom=$('#actions').hidden?$('#read'):$('#actions')
 if(bottom.getBoundingClientRect().bottom>=panel.bottom-5)throw Error('Dispatch height '+index)
 for(const el of document.querySelectorAll('.stop,#actions button,aside h2')){
  if(el.scrollWidth>el.clientWidth+1)throw Error('Label overflow '+el.textContent+' '+index)
 }
 if($('#track').getBoundingClientRect().bottom>$('#manifest').getBoundingClientRect().top)throw Error('Rows overlap '+index)
}
function selfTest(){
 if(!document.querySelector("#airship img").naturalWidth)throw Error("Balloon not loaded")
 if(!terrain.isConnected||terrain.querySelectorAll('img').length!==5||[...terrain.querySelectorAll('img')].some((im,i)=>im.naturalWidth!==1512||(i&&!im.style.clipPath)))throw Error("Missing HD map")
 if(actors.length!==25||!terrain.contains(crowd)||!$("#airship").contains(pilot.canvas))throw Error("Character placement")
 const stamp=performance.now();drawPeople(stamp+100);const pose=pilot.canvas.toDataURL();drawPeople(stamp+500)
 if(!reduceMotion.matches&&pose===pilot.canvas.toDataURL())throw Error("Static pilot")
 const out=[historyList.length===2&&s.at===saved.historyList.at(-1).at?'Midflight restored':'Start',saved.best?.[23]===levels[23].par?'Restored':'New']
 $('#sound').click();if($('#sound').getAttribute('aria-pressed')!==String(!muted))throw Error('Sound state')
 $('#help').click();if($('#overlay').hidden)throw Error('Help')
 $('#close').click()
 const mapBox=$('#map').getBoundingClientRect(), panelBox=$('aside').getBoundingClientRect()
 if(mapBox.left>1||Math.abs(panelBox.right-innerWidth)>1)throw Error('Side margins')
 let priorTop=Infinity
 muted=true
 for(let i=0;i<24;i++){
  load(i);checkDispatch()
  if(cameraTop>=priorTop)throw Error('Camera progression '+i)
  priorTop=cameraTop
  $('#scene').getAnimations({subtree:true}).filter(a=>a.effect.getTiming().iterations===1).forEach(a=>a.finish())
  for(const pin of document.querySelectorAll('.pin')){
   const p=pin.getBoundingClientRect()
   for(const el of document.querySelectorAll('#vista,nav button,#note')){
    const r=el.getBoundingClientRect()
    if(p.right>r.left&&p.left<r.right&&p.top<r.bottom&&p.bottom>r.top)throw Error('Overlap '+i+' '+pin.title+' '+el.id)
   }
  }
  if(i&&(!(l.top<levels[i-1].top)||levels[i-1].end!==l.from))throw Error('Disconnected climb '+i)
  for(const j of l.edges.flatMap(e=>links[e])){
   const [x,y]=coords[j]
   if(y<85||y>708||x<35||x>765)throw Error('Off map '+i)
  }
  $('#vista').click()
  if(!$('#vista svg')||$('#vista span').textContent!==($('#explore').hidden?'View castle':'Return to flight'))throw Error('Vista')
  if(!terrain.contains(crowd))throw Error("Detached villagers")
  if(terrain.parentNode.id!==($("#explore").hidden?"painting":"panorama"))throw Error("Missing map")
  if(Math.abs($('#explore').scrollTop-(cameraTop-levels[Math.min(23,Object.keys(best).length)].top)*zoom*$('#map').clientHeight/724)>3)throw Error('Panorama '+i)
  $('#vista').click()
  if(!$('#vista svg')||$('#vista span').textContent!==($('#explore').hidden?'View castle':'Return to flight'))throw Error('Vista')
  if(!terrain.contains(crowd))throw Error("Detached villagers")
  if(terrain.parentNode.id!==($("#explore").hidden?"painting":"panorama"))throw Error("Missing map")
  for(let n=0;n<l.par;n++){
   hint()
   if(target==null)throw Error('Missing hint '+i)
   $('.pin.target').click();anim=null;checkDispatch()
   if(n===0){back();hint();$('.pin.target').click();anim=null}
  }
  if(!won||best[i]!==l.par)throw Error('Unsolved '+i)
  letter(i)
  if(!$('#letter').textContent)throw Error('No letter')
  out.push(i+1)
 }
 $('#journal').click()
 if($('#grid').children.length!==24)throw Error('Journal')
 load(13);anim=null;$('#scene').getAnimations({subtree:true}).filter(a=>a.effect.getTiming().iterations===1).forEach(a=>a.finish());muted=false;soundIcon();frame(performance.now())
 return out
}

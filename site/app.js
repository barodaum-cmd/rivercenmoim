const media={"rainyReturn":"/media/rainyReturn.jpg","rainyReturnMovie":"/media/rainyReturn.mp4","aerialGarden":"/media/aerialGarden.jpg","aerialGardenMovie":"/media/aerialGarden.mp4","moonRiver":"/media/moonRiver.jpg","moonRiverMovie":"/media/moonRiver.mp4","cyclewayNight":"/media/cycleway-night.webp","promenadeNight":"/media/promenade-night.webp","units":"/media/units.webp","sky":"/media/sky.webp","above":"/media/above.webp","pine":"/media/pine.webp","shade":"/media/shade.webp","chairs":"/media/chairs.webp","dusk":"/media/dusk.webp","night":"/media/night.webp","path":"/media/path.webp","walk":"/media/walk.webp","afterglowMovie":"/media/afterglow.mp4","afterglow":"/media/afterglow.webp","amber":"/media/amber.webp","autumn":"/media/autumn.webp","azalea":"/media/azalea.webp","bank":"/media/bank.webp","blue":"/media/blue.webp","blush":"/media/blush.webp","bridge":"/media/bridge.webp","canopy":"/media/canopy.webp","cherry":"/media/cherry.webp?v=a923577","gardenBlossom":"/media/garden-blossom.webp","courtyard":"/media/courtyard.webp","crimson":"/media/crimson.webp","evening":"/media/evening.webp","flightMovie":"/media/flight.mp4","flight":"/media/flight.webp","flowers":"/media/flowers.webp","fountainMovie":"/media/fountain.mp4","fountain":"/media/fountain.webp","golf":"/media/golf.webp","hills":"/media/hills.webp","layout":"/media/layout.webp","leaves":"/media/leaves.webp?v=b02ebd0","market":"/media/market.webp","mirror":"/media/mirror.webp","moon":"/media/moon.webp","panorama":"/media/panorama.webp","pond":"/media/pond.webp","pdf":"/media/rivercen.pdf","snow":"/media/snow.webp","stroll":"/media/stroll.webp","summer":"/media/summer.webp","twilight":"/media/twilight.webp","waterfront":"/media/waterfront.webp"}
const $=s=>document.querySelector(s), icons={pin:'M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0',apt:'M2 22h20M4 22V6l10-4v20m0-14h6v14M8 9h2m-2 4h2m-2 4h2m7-5h.1M17 16h.1',map:'M2 5l7-3 6 3 7-3v17l-7 3-6-3-7 3zM9 2v17m6-14v17',chat:'M16 13a8 7 0 1 0-11 2l-1 4 5-3m13 0a6 5 0 1 0-4 5l4 1-1-3M6 9h.1m3 0h.1m3 0h.1',leaf:'M5 19C-1 6 13 7 21 2c2 13-5 21-16 17Zm-3 3L16 9M9 16v-5m3 2h4',menu:'M2 6h20M2 12h20M2 18h20',prev:'M15 5l-7 7 7 7',next:'M9 5l7 7-7 7',play:'M8 5v14l11-7z',pause:'M8 5v14M16 5v14'}
const icon=k=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+icons[k]+'"/></svg>'
document.querySelectorAll('[data-i]').forEach(el=>el.innerHTML=icon(el.dataset.i))
const menuButton=$('#menu'),mobileNav=$('header nav'),compact=matchMedia('(max-width:960px)')
function toggleNavigation(open){
 const trigger=menuButton.getBoundingClientRect(),bar=$('header').getBoundingClientRect()
 if(open){
  mobileNav.style.setProperty('--origin-x',(trigger.left+trigger.width/2-bar.left)+'px')
  mobileNav.style.setProperty('--origin-y',(trigger.top+trigger.height/2-bar.bottom)+'px')
 }
 mobileNav.classList.toggle('open',open)
 mobileNav.inert=compact.matches&&!open
 menuButton.setAttribute('aria-expanded',String(open))
 menuButton.setAttribute('aria-label',open?'메뉴 닫기':'메뉴 열기')
}
toggleNavigation(false)
menuButton.onclick=()=>toggleNavigation(!mobileNav.classList.contains('open'))
mobileNav.onclick=()=>toggleNavigation(false)
compact.addEventListener('change',()=>toggleNavigation(false))
document.addEventListener('pointerdown',e=>{
 if(mobileNav.classList.contains('open')&&!e.target.closest('header'))toggleNavigation(false)
})
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&mobileNav.classList.contains('open')){
  toggleNavigation(false)
  menuButton.focus()
 }
})
mobileNav.addEventListener('keydown',e=>{
 if(e.key==='Tab'&&!e.shiftKey&&e.target===mobileNav.lastElementChild)toggleNavigation(false)
})
menuButton.addEventListener('keydown',e=>{
 if(e.key==='Tab'&&!e.shiftKey&&mobileNav.classList.contains('open')){
  e.preventDefault();mobileNav.querySelector('a').focus()
 }
})
document.querySelectorAll('a[href^="https"]').forEach(a=>{a.target='_blank';a.rel='noopener noreferrer'})
const modal=$('dialog'),article=$('article')
let mediaSource=null,flightAnimation=null
function animateMedia(back=false){
 const target=article.querySelector('#enlarged,video')
 const source=mediaSource
 const finish=()=>{if(back&&modal.open)modal.close()}
 if(!target||!source?.naturalWidth||!source.animate||matchMedia('(prefers-reduced-motion: reduce)').matches||
    (target.tagName==='IMG'&&target.src!==source.src)||article.querySelector('.magnify'))return finish()
 const from=source.getBoundingClientRect(),box=target.getBoundingClientRect()
 if(!from.width||!box.width||from.bottom<=0||from.top>=innerHeight)return finish()
 const w=target.videoWidth||source.naturalWidth,h=target.videoHeight||source.naturalHeight
 const scale=Math.min(box.width/w,box.height/h)
 const frame=source.cloneNode(false)
 frame.removeAttribute('id')
 frame.alt='';frame.loading='eager';frame.className='sharedFrame'
 frame.style.objectFit=getComputedStyle(source).objectFit
 frame.style.objectPosition=getComputedStyle(source).objectPosition
 const rect=(x,y,width,height)=>({left:x+'px',top:y+'px',width:width+'px',height:height+'px'})
 const start=rect(from.left,from.top,from.width,from.height)
 const end=rect(box.left+(box.width-w*scale)/2,box.top+(box.height-h*scale)/2,w*scale,h*scale)
 Object.assign(frame.style,end)
 modal.append(frame)
 modal.classList.add('sharing')
 const animation=flightAnimation=frame.animate(back?[end,start]:[start,end],{
  duration:back?240:390,easing:'cubic-bezier(.22,.75,.2,1)',fill:'both'
 })
 function cleanup(){
  frame.remove()
  if(flightAnimation===animation){flightAnimation=null;modal.classList.remove('sharing')}
 }
 animation.onfinish=()=>{cleanup();finish()}
 animation.oncancel=cleanup
}
function dismissViewer(){
 if(flightAnimation){flightAnimation.cancel();modal.close();return}
 article.querySelector('video')?.pause()
 animateMedia(true)
}
modal.querySelector('button.close').addEventListener('click',dismissViewer)
modal.addEventListener('cancel',e=>{e.preventDefault();dismissViewer()})
modal.addEventListener('close',()=>{
 flightAnimation?.cancel()
 mediaSource=null
})
function show(html,trigger){
 mediaSource=trigger?.querySelector('img')||null
 article.innerHTML=html
 modal.showModal()
}

$('#copy').onclick=async function(){let a='서울특별시 중랑구 중랑천로 200';try{await navigator.clipboard.writeText(a);this.textContent='복사 완료';setTimeout(()=>this.textContent='주소 복사',1800)}catch{prompt('주소를 복사하세요',a)}}
function buttons(id,labels,fn){labels.forEach((label,i)=>{let b=document.createElement('button');b.className='btn';b.textContent=label;$(id).append(b);b.onclick=()=>{for(let x of $(id).children){x.classList.toggle('selected',x===b);x.setAttribute('aria-pressed',String(x===b))}fn(i)};if(!i)b.click()})}
const walkSpots=[
 {title:'중랑체육공원',query:'중화체육공원',text:'이화교 아래 중랑천 둔치를 따라 가볍게 걸어보세요. 지도에는 중화체육공원으로 표시됩니다.',photo:media.blue,position:'50% 78%',credit:'이화교와 중랑천 둔치'},
 {title:'봉화산둘레길',query:'중랑구 봉수대공원',text:'봉수대공원에서 봉화산 마실 둘레길로 들어서세요. 소나무와 참나무 사이를 걷다가 여유에 맞춰 돌아오세요.',photo:"/media/bonghwa.png",backup:'https://gil.seoul.go.kr/common/file/download.do?enc=IfX%2BW1NwCfGHrvRWaavNilpYJaNXOHws6obZQWqpXYw%3D',credit:'서울둘레길 · 봉화산 마실 둘레길',source:'https://gil.seoul.go.kr/trail/view.do?sc_trailSeCd=SE001&sc_trailSn=121'},
 {title:'중랑장미공원',query:'중랑장미공원',text:'중랑천을 따라 장미 터널을 걸어보세요. 꽃이 피는 5월에는 아치마다 다른 색의 장미를 만날 수 있어요.',photo:"/media/rose.jpg",backup:'https://mediahub.seoul.go.kr/uploads/mediahub/2021/05/KLwcJmtvCySeZNeqVPepULyUPJhSDkLP.JPG',credit:'내 손안에 서울 · ⓒ 정향선'},
 {title:'용마폭포공원',query:'용마폭포공원',text:'용마산 기슭의 바위 절벽과 세 갈래 인공폭포를 둘러보세요. 물줄기를 보려면 방문 전 폭포 가동 시간을 확인하세요.',photo:"/media/yongma.jpg",backup:'https://mediahub.seoul.go.kr/uploads/mediahub/2022/06/qwKojtXrxAmgeHPgbqrSjHsuTqsyboTH.jpg',credit:'내 손안에 서울 · ⓒ 박우영'}
]
const walkSources=["https://www.dfmc.kr:8443/course/sports/fmcs/182","https://m.cafe.daum.net/sindongwha/PIwF/1372?listURI=%2Fsindongwha%2FPIwF","https://mediahub.seoul.go.kr/archives/2001725","https://mediahub.seoul.go.kr/archives/2004745"]
function walkDrawing(i){
 const trees=Array.from({length:14},(_,j)=>{
  const x=j<7?j*44:800-(j-7)*44,y=85+(j%4)*24
  return '<path d="M'+x+' '+y+'v255" stroke="#765c41" stroke-width="13"/><circle cx="'+x+'" cy="'+y+'" r="96" fill="'+['#34644d','#628b53','#87a959'][j%3]+'"/>'
 }).join('')
 let scene='<path d="M370 286Q460 320 375 352L186 460H638Q412 380 468 350T410 286" fill="#f1dfb5"/>'
 if(i===2)scene+=[115,165,224].map(r=>'<path d="M'+(400-r)+' 375v-80a'+r+' '+r+' 0 0 1 '+2*r+' 0v80" fill="none" stroke="#457048" stroke-width="32"/><path d="M'+(400-r)+' 375v-80a'+r+' '+r+' 0 0 1 '+2*r+' 0v80" fill="none" stroke="#e45168" stroke-width="20" stroke-linecap="round" stroke-dasharray="3 24"/>').join('')
 if(i===3)scene='<path fill="#7d837a" d="M50 396L155 171L288 120L356 65L495 86L540 165L666 206L744 396Z"/><path fill="#dcf6f8" d="M365 87h66l22 292H343ZM231 202h36l12 177H212ZM541 208h33l28 171H531Z"/><ellipse cx="400" cy="397" rx="356" ry="40" fill="#7bb2ac"/>'
 return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 460"><rect width="800" height="460" fill="#c6e6ec"/><path fill="#8ab071" d="M0 70L390 250L800 100V460H0Z"/>'+trees+scene+'</svg>')
}
function chooseWalk(i){
 const spot=walkSpots[i],q=encodeURIComponent(spot.query)
 const img=new Image(),caption=document.createElement('figcaption'),link=document.createElement('a')
 img.alt=spot.credit.split(' · ')[0]===spot.credit?spot.credit:spot.title
 img.referrerPolicy='no-referrer';img.style.objectPosition=spot.position||'center'
 link.textContent=spot.credit;link.href=spot.source||walkSources[i];link.target='_blank';link.rel='noopener noreferrer';link.style.color='inherit'
 caption.append(link)
 img.onerror=()=>{
  img.onerror=()=>{img.onerror=null;img.src=walkDrawing(i);caption.textContent=img.alt=spot.title+' 안내 그림'}
  img.src=spot.backup||media.bridge
  if(!spot.backup)link.textContent=img.alt='이화교와 중랑천'
 }
 img.src=spot.photo
 $('#walkPhoto').replaceChildren(img,caption)
 $('#walkTitle').textContent=spot.title
 $('#route').textContent=spot.text
 $('#walkNaver').href='https://map.naver.com/p/search/'+q
 $('#walkKakao').href='https://map.kakao.com/?q='+q
 $('#walkGoogle').href='https://www.google.com/maps/search/?api=1&query='+q
 $('#walkMore').href=walkSources[i]
 Array.from($('#walk').children).forEach((b,k)=>b.setAttribute('aria-pressed',String(k===i)))
}
buttons('#walk',['10분','20분','30분','40분'],chooseWalk)
Array.from($('#walk').children).forEach((b,k)=>b.setAttribute('aria-pressed',String(k===0)))
const cv=$('canvas'),g=cv.getContext('2d'),viewer=$('.viewer')
// Approximate footprints from the two aerial views. East +x, south +y.
// Each wing starts at the core, with its own bearing and length.
const towers=[
 [101,-72,-26,25,[[0,19],[105,14],[220,15]]],
 [102,-25,-29,29,[[0,22],[102,15],[230,10]]],
 [103,23,-31,35,[[122,17],[-58,16],[212,11]]],
 [104,67,-35,21,[[-5,19],[175,18]]],
 [105,73,6,13,[[-5,21],[175,19]]],
 [106,23,25,35,[[122,19],[-58,20],[212,12]]],
 [107,-25,33,30,[[0,22],[102,15],[230,10]]],
 [108,-72,32,25,[[0,19],[105,14],[220,15]]]
]
const surfaces=new Map()
// Rivercen follows Seoul time (UTC+9), regardless of the visitor's time zone.
function isSeoulDay(ms){
 const hour=(new Date(ms).getUTCHours()+9)%24
 return hour>=7&&hour<19
}
let daylight=isSeoulDay(Date.now()),lightTimer
function syncDaylight(){
 clearTimeout(lightTimer)
 const now=Date.now(),next=isSeoulDay(now)
 if(next!==daylight){
  daylight=next
  surfaces.clear()
  paint()
 }
 lightTimer=setTimeout(syncDaylight,60000-now%60000)
}

// CPU Cook–Torrance BRDF. World axes east, south, up. Linear RGB in, sRGB out.
const materials={
 wall:[0,.85],glass:[.7,.15],forest:[0,.94],granite:[.04,.72],paving:[0,.88],
 water:[0,.075],paint:[.18,.43],steel:[.76,.32],wood:[0,.69],cloth:[0,.96],
 solar:[.52,.21],car:[.46,.25],rubber:[0,.82],skin:[0,.58]
}
const vertical=[0,0,1],sunDir=unit([-.46,.34,1])
function unit(v){const m=Math.hypot(...v)||1;return v.map(x=>x/m)}
function dot3(a,b){return a[0]*b[0]+a[1]*b[1]+a[2]*b[2]}
function normal(a,b,c){
 const [x,y,z]=b.map((v,i)=>v-a[i]),[i,j,k]=c.map((v,i)=>v-a[i])
 return unit([y*k-z*j,z*i-x*k,x*j-y*i])
}
// Linear, equirectangular HDR radiance. The low sun halo, sky and ground
// share the same orientation as the model. No remote image dependencies.
let environment
function grade(v,i){
 const x=Math.max(0,v)*(daylight?[1.05,1,.94]:[.83,.97,1.17])[i]
 const tone=x<.65?x:.65+.35*(1-Math.exp(-2.857*(x-.65)))
 return Math.round(255*Math.pow(tone,1/2.2))
}
function skyMap(){
 if(environment&&environment.day===daylight)return environment
 const width=512,height=256,tau=2*Math.PI
 const data=new Float32Array(width*height*3),levels=[data]
 // Periodic value noise, with a shared seam at azimuth zero.
 const random=new Float32Array(256*256)
 let state=427
 for(let i=0;i<random.length;i++){state=state*16807%2147483647;random[i]=state/2147483647}
 function clouds(u,v){
  let f=0,amp=.57
  for(let size=8;size<=256;size*=2){
   const X=u*size,Y=v*size*1.8,x=Math.floor(X),y=Math.floor(Y)
   let a=X-x,b=Y-y;a*=a*(3-2*a);b*=b*(3-2*b)
   const i=x%size,k=(x+1)%size,row=(y&255)*256,next=((y+1)&255)*256
   f+=amp*((random[row+i]*(1-a)+random[row+k]*a)*(1-b)+(random[next+i]*(1-a)+random[next+k]*a)*b)
   amp*=.5
  }
  return Math.min(1,Math.max(0,(f-.49)*3.2))
 }
 for(let y=0;y<height;y++){
  const lat=Math.PI*(.5-(y+.5)/height),z=Math.sin(lat),r=Math.cos(lat)
  for(let x=0;x<width;x++){
   const a=tau*(x+.5)/width,X=r*Math.cos(a),Y=r*Math.sin(a)
   const sun=Math.max(0,X*sunDir[0]+Y*sunDir[1]+z*sunDir[2])
   const haze=Math.exp(-Math.abs(z)*3.5)
   const cloud=z>0?clouds(x/width,lat+.04*Math.sin(4*a))*r*.88:0
   const star=!daylight&&z>0&&Math.sin(x*51+y*329)*Math.cos(x*17-y*113)>.995?1.4:0
   for(let i=0;i<3;i++){
    const ground=[.18,.20,.19][i]+.21*haze
    const air=[.105,.35,.76][i]+[.93,.72,.46][i]*haze+cloud*[1.07,.93,.78][i]
    const light=[1,.89,.7][i]*(22*sun**2400+1.9*sun**32)
    data[(y*width+x)*3+i]=z<0?ground*(daylight?1:.18):
     daylight?air+light:air*[.04,.065,.13][i]+light*.043+star
   }
  }
 }
 // Latitude-weighted downsampling for the roughness lookup.
 for(let w=width;w>8;w/=2){
  const src=levels.at(-1),dst=new Float32Array(src.length/4)
  for(let y=0;y<w/4;y++){
   const a=Math.sin(Math.PI*(2*y+.5)/(w/2)),b=Math.sin(Math.PI*(2*y+1.5)/(w/2))
   for(let x=0;x<w/2;x++)for(let i=0;i<3;i++){
    const k=(y*w+x)*6+i,l=k+w*3
    dst[(y*w/2+x)*3+i]=((src[k]+src[k+3])*a+(src[l]+src[l+3])*b)/(2*(a+b))
   }
  }
  levels.push(dst)
 }
 function sample(a,z,rough){
  const m=Math.min(levels.length-1,Math.round(rough*6)),w=width>>m,p=levels[m]
  const x=(a/tau+2)*w-.5,y=Math.max(0,Math.min(w/2-1,(.5-Math.asin(Math.max(-1,Math.min(1,z)))/Math.PI)*w/2-.5))
  const x0=Math.floor(x)%w,x1=(x0+1)%w,y0=Math.floor(y),y1=Math.min(y0+1,w/2-1),fx=x%1,fy=y%1
  return [0,1,2].map(i=>(p[(y0*w+x0)*3+i]*(1-fx)+p[(y0*w+x1)*3+i]*fx)*(1-fy)+(p[(y1*w+x0)*3+i]*(1-fx)+p[(y1*w+x1)*3+i]*fx)*fy)
 }
 return environment={day:daylight,sample,levels}
}
function drawSky(g,w,h,angle,tilt){
 const extent=Math.min(1,Math.max(0,(.58-tilt)/.30))
 if(!extent)return
 const sky=skyMap()
 if(!sky.strip){
  const strip=document.createElement('canvas'),ctx=strip.getContext('2d')
  strip.width=512;strip.height=128
  const pixels=ctx.createImageData(512,128)
  for(let i=0;i<512*128;i++){
   for(let k=0;k<3;k++)pixels.data[4*i+k]=grade(sky.levels[0][3*i+k],k)
   pixels.data[4*i+3]=255
  }
  ctx.putImageData(pixels,0,0);sky.strip=strip
 }
 const span=4*w,x=-span*(((1.625-angle/(2*Math.PI))%1+1)%1)
 const edge=h*.205*extent
 g.save();g.globalAlpha=Math.min(1,extent*2)
 for(const start of [x,x+span])g.drawImage(sky.strip,0,80,512,48,start,0,span,edge+1)
 const fog=g.createLinearGradient(0,edge-1,0,edge+h*.115)
 fog.addColorStop(0,daylight?'#fff1dc':'#243755');fog.addColorStop(1,daylight?'#fff1dc00':'#24375500')
 g.fillStyle=fog;g.fillRect(0,edge-1,w,h*.12);g.restore()
}
// Repeatable material tiles in model space, generated once per light cycle.
const tileBank=new Map()
const groundTypes={
 '#96b87e':'lawn','#9cbc81':'lawn','#83b569':'lawn','#548754':'lawn','#467458':'lawn',
 '#e0ddce':'stone','#dedbd0':'stone','#f2e7d4':'stone','#e7dac2':'stone','#e3d7b5':'stone',
 '#838e99':'asphalt','#424d68':'asphalt','#949c9f':'asphalt','#797f93':'asphalt',
 '#328996':'ripples','#225466':'ripples','#50afba':'ripples','#28758a':'ripples','#88c9da':'ripples'
}
function materialTile(kind,base){
 const key=kind+base
 if(tileBank.has(key))return tileBank.get(key)
 const tile=document.createElement('canvas'),p=tile.getContext('2d')
 tile.width=tile.height=128
 let seed=7591
 function noise(){seed=seed*16807%2147483647;return seed/2147483647}
 p.fillStyle=base;p.fillRect(0,0,128,128)
 if(kind==='stone'){
  for(let y=0;y<128;y+=16)for(let x=-((y/16)%2)*16;x<128;x+=32){
   p.fillStyle=noise()<.5?'#654b3520':'#fffae025';p.fillRect(x,y,32,16)
   p.fillStyle='#40382b42';p.fillRect(x,y,32,1);p.fillRect(x,y,1,16)
   p.fillStyle='#ffffff5a';p.fillRect(x,y+1,32,1)
  }
 }
 if(kind==='ripples'){
  for(let i=0;i<165;i++){
   const x=noise()*128,y=noise()*128,len=3+noise()*21
   p.fillStyle=i%3?'#d2faff36':'#07334840'
   for(const X of [x,x-128])p.fillRect(X,y,len,.5+noise())
  }
 }else{
  for(let i=0;i<3100;i++){
   const x=noise()*128,y=noise()*128
   p.fillStyle=kind==='lawn'?(i%2?'#1d462532':'#e3ed9252'):(i%2?'#1318202e':'#ffffff3d')
   p.fillRect(x,y,kind==='lawn'?1.6:.9,kind==='lawn'?1+noise()*4:.9)
  }
 }
 if(tileBank.size>=48)tileBank.delete(tileBank.keys().next().value)
 tileBank.set(key,tile)
 return tile
}
function lighting(V){
 const skyEnv=skyMap(),ambient=skyEnv.sample(0,.78,1)
 const H=unit(V.map((v,i)=>v+sunDir[i])),f=(1-dot3(V,H))**5
 const cache=new Map()
 function shade(hex,material='paving',N=vertical){
  if(typeof hex!=='string'||!/^#([a-f0-9]{3}|[a-f0-9]{6})$/i.test(hex))return hex
  const key=N===vertical?hex+material:null
  if(key&&cache.has(key))return cache.get(key)
  const [metalness,roughness]=materials[material]||material
  const nv=Math.max(.001,dot3(N,V)),nl=Math.max(0,dot3(N,sunDir)),nh=Math.max(0,dot3(N,H))
  const a2=roughness**4,k=(roughness+1)**2/8
  const D=a2/(Math.PI*(nh*nh*(a2-1)+1)**2)
  const spec=D/(4*(nv*(1-k)+k)*(nl*(1-k)+k))
  const rgb=parseInt(hex.length===4?hex.slice(1).replace(/./g,'$&$&'):hex.slice(1),16)
  const rx=2*nv*N[0]-V[0],ry=2*nv*N[1]-V[1],rz=2*nv*N[2]-V[2]
  // Balcony glass also sees the upper hemisphere through the tilted panes.
  const glass=material==='glass'||Array.isArray(material)
  const sky=skyEnv.sample(Math.atan2(ry,rx),glass?Math.abs(rz)*.64:rz,roughness)
  const color=[0,1,2].map(i=>{
   const base=(((rgb>>(16-i*8))&255)/255)**2.2
   const F0=.04*(1-metalness)+base*metalness,F=F0+(1-F0)*f
   const direct=(daylight?3.45:.52)*nl*(1-.055*i)*((1-F)*(1-metalness)*base/Math.PI+F*spec)
   const indirect=base*(1-metalness)*((daylight?.19:.092)+.22*ambient[i])
   const reflection=sky[i]*(F0+(1-F0)*(1-nv)**5)*(1-.8*roughness)
   const v=direct+indirect+reflection
   return grade(v,i)
  })
  const out='rgb('+color.join(',')+')'
  if(key)cache.set(key,out)
  return out
 }
 return shade
}
// Cache by quantized lighting, with a bounded working set during continuous orbit.
function facade(n,bays,N,end,curtain,shade,V){
 const wall=shade('#e6e7e3','wall',N)
 const reflection=2*dot3(N,V)*N[0]-V[0]
 const band=Math.round(5*reflection),glint=Math.round(5*dot3(N,V))
 const key=[daylight,n,bays,wall,end,curtain,band,glint,Math.round(7*(2*dot3(N,V)*N[1]-V[1])),Math.round(V[2]*8),Math.round(dot3(N,sunDir)*12)].join()
 if(surfaces.has(key))return surfaces.get(key)
 const tile=document.createElement('canvas'),p=tile.getContext('2d')
 tile.width=bays*32;tile.height=n*24
 p.fillStyle=p.createPattern(materialTile('concrete',wall),'repeat')||wall;p.fillRect(0,0,tile.width,tile.height)
 const frame=shade('#465468','steel',N),rail=shade('#cbd3da','steel',N)
 const glass=Array.from({length:6},(_,i)=>shade('#86bce3',[.7,.1+i*.02],N))
 for(let j=0;j<bays;j++)for(let i=0;i<n;i++){
  const x=j*32,y=i*24
  if(end&&!curtain&&j!==0)continue
  const a=x+(curtain?0:end?8:3),b=curtain?32:end?14:26,h=curtain?24:18
  const hash=(i*73+j*31+i*j*7+n*13)%101
  p.fillStyle=frame;p.fillRect(a,y+1,b,h)
  for(let pane=0;pane<2;pane++){
   const l=a+1+pane*b/2,seed=(hash+pane*47)%101
   p.fillStyle=!daylight&&seed<26?'#ffdb98':glass[seed%6]
   p.fillRect(l,y+2,b/2-1,h-2)
   // Filtered sky gradient and cloud streaks across the reflected horizon.
   const cloud=Math.max(0,Math.sin(j*.71+i*.45+band*.52))
   p.fillStyle='rgba(255,255,255,'+((.05+.24*(1-i/n)+cloud*.16+seed*.001)*(daylight?1:.19))+')'
   p.fillRect(l,y+2,b/2-1,h-3)
   p.fillStyle='rgba(13,35,56,'+(.09+seed*.0012)+')'
   p.fillRect(l,y+h*.62,b/2-1,h*.38)
  }
  if(!curtain&&!end){
   p.fillStyle=rail;p.fillRect(x+2,y+14,28,1);p.fillRect(x+1,y+19,30,2)
   p.fillStyle='#16243666';p.fillRect(x+1,y+21,30,2)
  }
 }
 if(surfaces.size>=100)surfaces.delete(surfaces.keys().next().value)
 surfaces.set(key,tile);return tile
}

let panX=0,panY=0,elevation=0
const projection={unit:1,tilt:.71,base:0}
function resetCamera(){panX=panY=elevation=0}
let angle,zoom,tx,ty,tz,view,auto=false,drag=null
// Cache one height field per tour. Offsets are local model metres from Bonghwasan.
let relief
const summit=112
function mountainGPU(){
 const layer=document.createElement('canvas')
 const gl=layer.getContext('webgl2',{antialias:false,alpha:true,depth:true})
 if(!gl||!gl.createShader)throw Error('No WebGL2')
 const program=(vertex,fragment)=>{
  const p=gl.createProgram()
  for(const [type,src] of [[gl.VERTEX_SHADER,vertex],[gl.FRAGMENT_SHADER,fragment]]){
   const sh=gl.createShader(type)
   gl.shaderSource(sh,'#version 300 es\nprecision highp float;\nprecision highp int;\n'+src)
   gl.compileShader(sh)
   if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(sh))
   gl.attachShader(p,sh);gl.deleteShader(sh)
  }
  gl.linkProgram(p)
  if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p))
  return p
 }
 const bake=program(`
 void main(){
  vec2 uv=vec2((gl_VertexID<<1)&2,gl_VertexID&2);
  gl_Position=vec4(2.*uv-1.,0.,1.);
 }`,`
 out vec4 result;
 float hill(vec2 p){
  vec2 q=vec2((p.x+p.y*80./294.)/385.,p.y/411.6);
  if(length(q)<.00001)return 112.;
  float a=atan(q.y,q.x);
  float r=length(q)/(1.+.08*cos(5.*a)+.06*sin(9.*a));
  if(r>=1.)return 0.;
  // Warp the interior only: hold the original summit and the river-facing toe.
  vec2 bend=vec2(sin(q.y*6.+q.x*2.),sin(q.x*4.-q.y*3.));
  vec2 spine=q+vec2(.104,.074)*bend*(1.-r);
  float ridge=length(spine*vec2(.77,1.14));
  float inner=mix(ridge,r,smoothstep(.22,.96,r));
  return 112.*pow(max(0.,1.-pow(inner,1.36)),1.55);
 }
 void main(){
  vec2 p=gl_FragCoord.xy-512.5;
  float h=hill(p);
  if(h<=0.){result=vec4(0.);return;}
  vec2 grad=vec2(hill(p+vec2(2,0))-hill(p-vec2(2,0)),hill(p+vec2(0,2))-hill(p-vec2(0,2)))*.25;
  float slope=length(grad);
  vec2 flow=-grad/max(.0001,slope);
  float mask=smoothstep(.07,.36,slope)*smoothstep(0.,14.,h)*smoothstep(0.,17.,112.-h);
  float scale=80.,depth=10.,cut=0.;
  // Directional Gabor noise. Blend neighbouring cells so channels follow the fall line.
  for(int octave=0;octave<6;octave++){
   vec2 uv=p/scale+float(octave)*7.71;
   vec2 cell=floor(uv);
   float wave=0.,weight=0.;
   for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){
    vec2 id=cell+vec2(x,y);
    vec2 d=uv-id-.5;
    float w=exp(-2.6*dot(d,d));
    vec3 a=fract(id.xyx*vec3(.1031,.1030,.0973));
    a+=dot(a,a.yzx+33.33);
    float phase=fract((a.x+a.y)*a.z);
    float crossSlope=dot(d,vec2(-flow.y,flow.x));
    wave+=w*cos(6.283185*(crossSlope+phase+.08*sin(3.*dot(d,flow))));
    weight+=w;
   }
   float v=clamp(.5+.65*wave/weight,0.,1.);
   cut+=depth*(v*v-.23);
   scale*=.5;depth*=.46;
  }
  // Store canopy and mineral detail in the two spare channels.
  vec2 fine=p/7.;
  float grain=fract(52.982*fract(dot(floor(p),vec2(.06711,.005837))));
  float canopy=.5+.22*sin(fine.x+sin(fine.y*2.))+.13*cos(fine.y*2.31+fine.x)+.15*grain;
  float packedH=floor(clamp(h-cut*mask,0.,112.)*65535./112.+.5);
  result=vec4(floor(packedH/256.),mod(packedH,256.),255.*canopy,255.*grain)/255.;
 }`)
 const tex=gl.createTexture(),fb=gl.createFramebuffer()
 gl.bindTexture(gl.TEXTURE_2D,tex)
 gl.texStorage2D(gl.TEXTURE_2D,1,gl.RGBA8,1025,1025)
 for(const k of [gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,k,gl.NEAREST)
 gl.bindFramebuffer(gl.FRAMEBUFFER,fb)
 gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,tex,0)
 if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE)throw Error('Terrain framebuffer')
 gl.disable(gl.BLEND);gl.disable(gl.DITHER);gl.viewport(0,0,1025,1025);gl.useProgram(bake)
 gl.drawArrays(gl.TRIANGLES,0,3)
 gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.deleteFramebuffer(fb);gl.deleteProgram(bake)
 const lookup=`
 uniform highp sampler2D terrain;
 float heightAt(ivec2 p){
  vec2 rg=texelFetch(terrain,clamp(p,ivec2(0),ivec2(1024)),0).rg;
  return dot(rg,vec2(256.,1.))*(112./257.);
 }`
 const mesh=program(lookup+`
 uniform vec4 camera;
 uniform int cells;
 out vec2 uv;
 void main(){
  ivec2 ij=ivec2(gl_VertexID%(cells+1),gl_VertexID/(cells+1))*(1024/cells);
  uv=vec2(ij);
  vec2 p=uv-512.;
  float h=heightAt(ij);
  float across=dot(p,vec2(camera.x,-camera.y));
  float along=dot(p,camera.yx);
  float up=sqrt(max(0.,1.-camera.z*camera.z));
  gl_Position=vec4(vec2(across,h*up-along*camera.z)*camera.w,-(along*up+h*camera.z)/900.,1.);
 }`,lookup+`
 in vec2 uv;
 out vec4 result;
 uniform int stepSize;
 uniform float daylightStrength;
 void main(){
  ivec2 p=ivec2(uv+.5);
  float h=heightAt(p);
  if(h<.02)discard;
  ivec2 dx=ivec2(stepSize,0),dy=dx.yx;
  vec3 n=normalize(vec3(heightAt(p-dx)-heightAt(p+dx),heightAt(p-dy)-heightAt(p+dy),2.*float(stepSize)));
  float sun=max(0.,dot(n,normalize(vec3(-.68,.48,.76))));
  float cavity=clamp((heightAt(p+dx*3)+heightAt(p-dx*3)+heightAt(p+dy*3)+heightAt(p-dy*3)-4.*h)/float(stepSize),0.,2.);
  vec2 detail=texelFetch(terrain,clamp(p,ivec2(0),ivec2(1024)),0).ba;
  float granite=smoothstep(.09,.23,1.-n.z+.043*(detail.y-.5));
  vec3 leaves=mix(vec3(.105,.235,.17),vec3(.51,.64,.305),detail.x);
  vec3 rock=mix(vec3(.44,.44,.41),vec3(.82,.79,.725),detail.y);
  vec3 base=mix(leaves,rock,granite);
  vec3 day=base*(vec3(.49,.55,.65)+sun*vec3(.64,.58,.5))*(1.-.095*cavity);
  vec3 night=base*vec3(.28,.41,.60)*(.57+.43*sun);
  vec3 color=mix(night,day,daylightStrength);
  float alpha=smoothstep(0.,1.4,h);
  result=vec4(color*alpha,alpha);
 }`)
 gl.useProgram(mesh);gl.enable(gl.DEPTH_TEST)
 const grids=new Map()
 return (ctx,x,y,u,d,c,s,tilt)=>{
  if(gl.isContextLost())throw Error('Terrain context lost')
  const size=Math.min(1536,Math.ceil(1120*u*d/64)*64),cells=size<=384?128:256
  if(layer.width!==size||layer.height!==size){layer.width=size;layer.height=size}
  if(!grids.has(cells)){
   const idx=new Uint32Array(cells*cells*6)
   for(let j=0,k=0;j<cells;j++)for(let i=0;i<cells;i++){
    const a=j*(cells+1)+i,b=a+cells+1
    idx[k++]=a;idx[k++]=a+1;idx[k++]=b;idx[k++]=b;idx[k++]=a+1;idx[k++]=b+1
   }
   const buffer=gl.createBuffer()
   gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,buffer);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,idx,gl.STATIC_DRAW)
   grids.set(cells,buffer)
  }
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,grids.get(cells))
  gl.viewport(0,0,size,size);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT)
  gl.uniform4f(gl.getUniformLocation(mesh,'camera'),c,s,tilt,1/560)
  gl.uniform1i(gl.getUniformLocation(mesh,'cells'),cells)
  gl.uniform1f(gl.getUniformLocation(mesh,'daylightStrength'),daylight?1:0)
  gl.uniform1i(gl.getUniformLocation(mesh,'stepSize'),size<384?3:size<768?2:1)
  gl.drawElements(gl.TRIANGLES,cells*cells*6,gl.UNSIGNED_INT,0)
  ctx.drawImage(layer,x-560*u,y-560*u,1120*u,1120*u)
 }
}
// Low-resolution cached mesh for devices without WebGL2.
function mountainCPU(){
 const smooth=t=>{t=Math.max(0,Math.min(1,t));return t*t*(3-2*t)}
 function hill(x,y){
  const X=(x+y*80/294)/385,Y=y/411.6,a=Math.atan2(Y,X)
  const r=Math.hypot(X,Y)/(1+.08*Math.cos(5*a)+.06*Math.sin(9*a))
  if(r>=1)return 0
  const ridge=Math.hypot(.77*(X+.104*Math.sin(Y*6+X*2)*(1-r)),1.14*(Y+.074*Math.sin(X*4-Y*3)*(1-r)))
  return summit*Math.max(0,1-(ridge+(r-ridge)*smooth((r-.22)/.74))**1.36)**1.55
 }
 function height(x,y){
  const h=hill(x,y)
  if(!h)return 0
  const a=(hill(x+2,y)-hill(x-2,y))/4,b=(hill(x,y+2)-hill(x,y-2))/4
  const slope=Math.hypot(a,b)
  if(slope<=.07)return h
  let cut=0,depth=10
  for(let scale=80;scale>=2.5;scale/=2){
   const t=(a*y-b*x)/(slope*scale),f=(a*x+b*y)/(slope*scale)
   const v=.5+.5*Math.cos(2*Math.PI*t+Math.sin(f)+.6*Math.cos(f*.4))
   cut+=depth*(v*v-.23);depth*=.46
  }
  return Math.max(0,Math.min(summit,h-cut*smooth((slope-.07)/.29)*smooth(h/14)*smooth((summit-h)/17)))
 }
 const faces=[],grid=[]
 for(let j=0;j<=64;j++)for(let i=0;i<=64;i++){
  const x=i*16-512,y=j*16-512,k=grid.length
  grid.push([x,y,height(x,y)])
  if(!i||!j)continue
  const quad=[grid[k-66],grid[k-65],grid[k],grid[k-1]]
  if(!quad.some(p=>p[2]>.1))continue
  const N=normal(quad[0],quad[1],quad[3]),light=Math.max(0,dot3(N,sunDir))
  const tint=N[2]<.87?[178,171,159]:[84,129,76]
  faces.push([quad,...[true,false].map(day=>'rgb('+tint.map((v,i)=>Math.round(v*(.54+.58*light)*(day?1:[.3,.43,.61][i]))).join(',')+')')])
 }
 return (ctx,x,y,u,d,c,s,tilt)=>{
  const up=Math.sqrt(1-tilt*tilt)
  ctx.save();ctx.lineWidth=.65
  for(const [quad,lit,dark] of faces){
   const color=daylight?lit:dark
   ctx.beginPath()
   for(const [a,b,z] of quad)ctx.lineTo(x+u*(a*c-b*s),y+u*((a*s+b*c)*tilt-z*up))
   ctx.closePath();ctx.strokeStyle=ctx.fillStyle=color;ctx.fill();ctx.stroke()
  }
  ctx.restore()
 }
}
function drawMountain(...args){
 try{
  if(!relief)relief=mountainGPU()
  relief(...args)
 }catch(error){
  console.warn('Bonghwasan: using cached CPU relief',error)
  relief=mountainCPU()
  relief(...args)
 }
}
function paint(){
 const w=cv.clientWidth,h=cv.clientHeight,d=Math.min(devicePixelRatio,2)
 if(!w||!h)return
 if(cv.width!==Math.round(w*d)||cv.height!==Math.round(h*d)){cv.width=Math.round(w*d);cv.height=Math.round(h*d)}
 g.setTransform(d,0,0,d,0,0)
 const c=Math.cos(angle),s=Math.sin(angle)
 const far=Math.max(0,Math.min(1,(.86-zoom)/.78))
 const defaultTilt=(view===0?.71:view===1?.67:.56)*(1-far)+(w<550?.96:.82)*far
 projection.base=Math.asin(defaultTilt)
 const tilt=Math.sin(Math.min(1.485,Math.max(.28,projection.base+elevation))),up=Math.sqrt(1-tilt*tilt)
 const narrow=view===0&&w/h<1.8
 const base=Math.min((w-20)/(narrow?325:278),(h-91)/(view===0?194:232))
 const fit=Math.min((w-22)/(1.4*(1697*Math.abs(c)+1253*Math.abs(s))),(h-108)/(tilt*1.4*(1253*Math.abs(c)+1697*Math.abs(s))))
 const u=view===1&&zoom>=.86?Math.min(w/109,h/36)*zoom/4:zoom>=.86?base*zoom:base*.86*Math.pow(fit/(base*.86),far)
 projection.unit=u;projection.tilt=tilt
 const cx=panX+(tx-(narrow?28:0))*(1-far)-49*far,cy=panY+ty*(1-far)-39*far,cz=tz*(1-far)
 const eye=[s*up,c*up,tilt],shade=lighting(eye)
 const patterns=new Map()
 function surface(col){
  const kind=groundTypes[col]
  if(kind&&u>1.1){
   if(patterns.has(col))return patterns.get(col)
   const type={lawn:'forest',ripples:'water',asphalt:'paving',stone:'paving'}[kind]
   const base=shade(col,type),tile=materialTile(kind,base)
   const pattern=g.createPattern(tile,'repeat')
   if(pattern?.setTransform){
    const [e,f]=point(0,0),scale=u*(kind==='ripples'?11:kind==='stone'?7:9)/128
    pattern.setTransform({a:c*scale,b:s*tilt*scale,c:-s*scale,d:c*tilt*scale,e,f})
    patterns.set(col,pattern);return pattern
   }
   return base
  }
  if(typeof col!=='string'||col.startsWith('rgb'))return col
  if(['#6bb3c9','#88c9da','#328996','#225466','#50afba','#28758a','#111f2c','#d7fbff'].includes(col))return shade(col,'water')
  if(['#665541','#96564a','#673e38'].includes(col))return shade(col,'wood')
  if(['#f0f5f6','#303451','#98a5ae'].includes(col))return shade(col,'steel')
  if(col==='#232c41')return shade(col,'rubber')
  return shade(col,col[3]>col[1]&&col[3]>col[5]?'forest':'paving')
 }
 function point(x,y,z=0){return [w/2+((x-cx)*c-(y-cy)*s)*u,h/2+(((x-cx)*s+(y-cy)*c)*tilt-(z-cz)*up)*u]}
 function path(a){g.beginPath();for(const v of a)g.lineTo(...point(...v))}
 function poly(col,...a){path(a);g.fillStyle=surface(col);g.fill()}
 function rect(col,x,y,l,b){poly(col,[x,y],[x+l,y],[x+l,y+b],[x,y+b])}
 function line(col,width,...a){path(a);g.lineWidth=Math.max(.45,width*u);g.strokeStyle=surface(col);g.stroke()}
 function oval(col,x,y,z,r,q=tilt){g.fillStyle=surface(col);g.beginPath();g.ellipse(...point(x,y,z),r*u,r*u*q,0,0,7);g.fill()}
 const queue=[],labels=[]
 function obj(x,y,f){queue.push([x*s+y*c,f])}
 let seed=374
 function random(){seed=seed*16807%2147483647;return seed/2147483647}
 g.fillStyle='#c8d6c2';g.fillRect(0,0,w,h)
 // Reference frame: 1697 × 1253, north up. Model units are illustrative.
 const regional=zoom<.86
 const map=(x,y,z=0)=>[(x-884)*1.4,(y-654)*1.4,z]
 const pins=[]
 // Shared terrain for all camera positions.
 const bends=[[685,-1500],[692,0],[699,300],[733,530],[746,640],[741,700],[710,778],[625,893],[596,972],[601,1050],[656,1300],[800,2200]]
 const river=[bends[0]]
 for(let i=1;i<bends.length;i++){
  const [x,y]=bends[i-1],[X,Y]=bends[i]
  const [a,b]=bends[Math.max(0,i-2)],[A,B]=bends[Math.min(i+1,bends.length-1)]
  const m=(X-a)/(Y-b),n=(A-x)/(B-y)
  for(let k=1;k<=18;k++){
   const t=k/18
   river.push([x+(X-x)*t*t*(3-2*t)+(Y-y)*t*(1-t)*((1-t)*m-t*n),y+(Y-y)*t])
  }
 }
 // Fit each pitch between the water edge (19.5) and the inner footpath (34.98).
 function riverX(y){
  const i=river.findIndex(p=>p[1]>=y)
  const [a,b]=river[i-1],[A,B]=river[i]
  return a+(A-a)*(y-b)/(B-b)
 }
 const fields=[[1,484],[-1,521],[1,561],[-1,588]].map(([side,y])=>{
  const x=riverX(y)+side*27.25
  const slope=(riverX(y+16)-riverX(y-16))/32
  const v=1/Math.hypot(1,slope),d=slope*v
  const [X,Y]=map(x,y),halfW=8.6,halfL=22
  const at=(a,b)=>[X+v*a+d*b,Y-d*a+v*b]
  const contains=(px,py,pad)=>Math.abs((px-X)*v-(py-Y)*d)<halfW+pad&&Math.abs((px-X)*d+(py-Y)*v)<halfL+pad
  return {x,y,at,contains,halfW,halfL}
 })
 const riverside=river.filter(([,y])=>y>397&&y<913).map(([x,y])=>map(x+56+1.6*Math.sin(y/19),y))
 const bankOffset=48
 const shift=dx=>river.map(([x,y])=>[x+dx,y])
 {
  const road=(col,size,pts)=>line(col,size*1.4,...pts.map(v=>map(...v)))
  g.save();g.lineJoin='round';g.lineCap='round'
  g.fillStyle=shade('#f6f3ec');g.fillRect(0,0,w,h)
  // Simplified blocks. Keep the river, parkland and the complex clear.
  for(let i=-16;i<40;i++)for(let j=-11;j<36;j++){
   const X=i*72+16,Y=j*53+13
   const [px,py]=point(...map(X,Y))
   if(px< -150*u||px>w+150*u||py< -150*u||py>h+150*u)continue
   const noise=Math.abs(Math.sin(171*i+327*j)*8721)%1
   rect(['#efebe4','#e9e9e3','#eeebe6'][Math.floor(noise*3)],...map(X,Y).slice(0,2),95,69)
   if(noise<.16)continue
   for(let n=0;n<5;n++){
    const x=X+3+n%3*21+noise*4,y=Y+4+Math.floor(n/3)*22+noise*3
    if(Math.sin(n*3+i*15+j*31)>.1)rect(n%2?'#dbddd8':'#e1ded7',...map(x,y).slice(0,2),16+noise*10,10+noise*12)
   }
  }
  road('#c3dca8',106,river)
  for(const dx of [-bankOffset,bankOffset]){
   road('#fff4da',12,shift(dx));road('#e8b47b',7,shift(dx))
   road('#fbf3d6',3,shift(dx*.76))
  }
  road('#6bb3c9',39,river);road('#88c9da',34,river)
  for(let k=0;k<65;k++){
   const Y=k*10-25,X=Y<300?696:696+(Y-300)*.147
   road('#ffffff66',1,[[X-6+9*Math.sin(k),Y],[X-6+9*Math.sin(k),Y+4]])
  }
  for(const pts of [
   [[78,-60],[338,327],[565,400],[615,625],[611,721],[395,978],[212,1330]],
   [[-145,961],[379,932],[489,740],[493,310],[439,30]],
   [[-165,128],[339,610],[556,610],[575,90]],
   [[754,-60],[797,380],[840,566],[1100,544],[1200,585],[1365,842],[1700,739]],
   [[826,771],[1041,744],[1350,702],[1627,536]],
   [[806,486],[1064,434],[1155,498]],
   [[874,-100],[904,406],[929,573]],
   [[1077,35],[1085,525],[1242,868],[1620,1230]],
   [[681,1086],[829,906],[1011,837],[1520,1200]],
   [[742,1344],[897,994],[1630,851]]]){
    road('#d6d5cd',7,pts);road('#fff',5,pts)
  }
  // Arterials and rail corridors
  const blue=[[460,-480],[475,35],[524,202],[535,592],[515,687],[353,990],[65,1550]]
  const olive=[[928,-260],[972,195],[1040,644],[1063,785],[1150,851],[1284,941],[1326,1030],[1388,1480]]
  const teal=[[-1100,1670],[613,1140],[930,1057],[1120,1010],[1298,965],[1425,920],[1590,784],[2600,562]]
  for(const pts of [[[214,-100],[490,420],[515,665],[540,1450]],[[900,-500],[976,201],[1040,644],[1108,1400]],[[-180,1530],[610,1212],[1280,1000],[1960,795]]]){
   road('#dfc8a0',19,pts);road('#ffe7a8',15,pts)
  }
  for(const pts of [[[805,130],[809,480],[810,610],[811,702],[677,905]],[[952,320],[956,610],[956,702],[1000,850],[1100,1100]],[[810,610],[956,610]]]){
   road('#c7c4bb',8,pts);road('#fdfcf8',6,pts)
  }
  line('#e1ead5',8,...riverside)
  line('#e7d4af',3.5,...riverside)
  const bridge=[[-400,718],[515,703],[741,703],[956,703],[1045,694],[1540,610]]
  road('#9ba4a5',14,bridge);road('#f9f7ee',11,bridge)
  road('#d8b275',.85,bridge)

  for(const [pts,color] of [[blue,'#245594'],[olive,'#848225'],[teal,'#23968b']]){
   road('#fff',8,pts);road(color,4.4,pts)
  }
  for(const [x,y,color] of [[515,687,'#245594'],[1040,644,'#848225'],[972,195,'#848225'],[1326,1030,'#848225'],[1298,965,'#23968b'],[930,1057,'#23968b']]){
   const [X,Y]=map(x,y)
   oval(color,X,Y,0,14);oval('#fff',X,Y,0,8)
  }
  // Keep the markings in the same local frame as the turf.
  for(const {at,halfW,halfL} of fields){
   const fieldRect=(color,w,l)=>poly(color,at(-w,-l),at(w,-l),at(w,l),at(-w,l))
   fieldRect('#f6ecd3',halfW,halfL)
   fieldRect('#569a70',halfW-1,halfL-1)
   line('#faf7e8',.6,at(-halfW+1,0),at(halfW-1,0))
   oval('#faf7e8',...at(0,0),0,3.3);oval('#569a70',...at(0,0),0,2.7)
   for(const end of [-1,1]){
    const edge=end*(halfL-1),inside=edge-end*4
    line('#faf7e8',.55,at(-4,edge),at(-4,inside),at(4,inside),at(4,edge))
   }
  }
  // Preserve the original map anchor and summit height.
  const [mx,my]=point(...map(1384,309))
  if(mx+510*u>=0&&mx-510*u<w&&my+510*u*tilt>=0&&my-(510*tilt+112*up)*u<h)
   drawMountain(g,mx,my,u,d,c,s,tilt)

  // Small groups of residential buildings at neighbourhood scale.
  for(const [X,Y] of [[397,560],[282,820],[367,122],[863,410],[928,834],[1220,608],[1440,760],[1120,1158],[807,935],[223,710],[1065,316],[451,1080]]){
   for(let i=0;i<6;i++){
    const [x,y]=map(X+i%3*28,Y+Math.floor(i/3)*29)
    const H=21+random()*35
    if(regional||Math.hypot(x-cx,y-cy)<Math.hypot(w,h)/(u*tilt)+70){
     shadow(x,y,28,13,-.15,H)
     obj(x,y,()=>{
      // The parapet and stair headhouse fit within the original height H.
      const a=-.15,body=H-2.4,roofs=['#fafafa','#d8d8d8','#c2c2c2']
      const local=(l,b,z)=>[x+l*Math.cos(a)-b*Math.sin(a),y+l*Math.sin(a)+b*Math.cos(a),z]
      box(x,y,0,28,13,body,a,roofs,Math.round(H/3),0,i%3?'wall':'glass')
      box(x,y,body,28,13,.55,a,roofs)
      poly('#00000024',local(-13,-5.5,body+.56),local(13,-5.5,body+.56),local(13,5.5,body+.56),local(-13,5.5,body+.56))
      box(...local(-7,0,body+.56),6.5,5,1.84,a,roofs)
      box(...local(6,0,body+.56),7,4,.65,a,solar)
     })
    }
   }
  }
  g.restore()
  pins.push([884,654,96,'리버센','#6c2b18'],[1040,644,0,'⑦ 중화역','#676616'],[515,687,0,'① 신이문역','#214c88'],
   [1298,965,0,'경의중앙선 상봉역','#126e68'],[1326,1030,0,'⑦ 상봉역','#676616'],
   [fields[0].x,fields[0].y,0,'중화체육공원','#376743'],[fields[1].x,fields[1].y,0,'이문수변공원','#376743'],
   [745,703,22,'이화교','#49535b'],[1384,309,112,'봉화산','#376743'],[698,288,0,'중랑천','#13698d'])
  if(w>620)pins.push([972,195,0,'⑦ 먹골역','#676616'],[930,1057,0,'경의중앙선 중랑역','#126e68'])
 }
 rect('#dedbd0',-99,-59,193,118)
 rect('#96b87e',-95,-55,185,110)
 rect('#e0ddce',-92,-52,179,104)
 rect('#9cbc81',-89,-49,173,98)
 for(const x of [-49,1,48])line('#efe9d9',4,[x,-56],[x-3,0],[x,52])
 // The central courtyard is laid out in local coordinates from the aerial photo.
 const time=performance.now()/1000
 const garden=view===1&&!regional
 const pathLine=(color,width,pts)=>{
  g.save();g.lineCap='round';g.lineJoin='round';line(color,width,...pts);g.restore()
 }
 function glow(x,y,z,r,color){
  if(daylight)return
  const [a,b]=point(x,y,z),R=r*u
  const light=g.createRadialGradient(a,b,0,a,b,R)
  light.addColorStop(0,color);light.addColorStop(1,'rgba(255,181,90,0)')
  g.fillStyle=light;g.fillRect(a-R,b-R,2*R,2*R)
 }
 function bead(x,y,z,r,base,top,q=1){
  const [a,b]=point(x,y,z),R=r*u
  const sx=-.48*c-.35*s,sy=(-.48*s+.35*c)*tilt-up
  const fill=g.createRadialGradient(a+R*sx*.64,b+R*sy*.59,0,a,b,R*1.1)
  fill.addColorStop(0,shade(top,"forest",sunDir));fill.addColorStop(1,shade(base,"forest",[0,-1,0]));oval(fill,x,y,z,r,q)
 }
 // A single closed road around the courtyard, inside the apartment boundary.
 g.save()
 g.beginPath()
 g.moveTo(...point(-76,-11))
 for(const [a,b,x,y,X,Y] of [
  [-57,-11,-34,-11,-4,-11],
  [13,-11,13,15,-4,15],
  [-26,15,-54,15,-76,15],
  [-92,15,-92,-11,-76,-11]
 ])g.bezierCurveTo(...point(a,b),...point(x,y),...point(X,Y))
 g.closePath()
 for(const [color,width] of [['#dbd9c8',5.6],[daylight?'#949c9f':'#797f93',4.9],['#e3d9b4',.13]]){
  if(width<1)g.setLineDash([1.4*u,2.6*u])
  g.strokeStyle=surface(color);g.lineWidth=Math.max(.45,width*u);g.stroke()
 }
 g.restore()
 function gardenScene(){
  const track=Array.from({length:65},(_,i)=>{
   const t=i*Math.PI/32
   return [-64+15.4*Math.cos(t)+.7*Math.sin(3*t),1+8.15*Math.sin(t)-1.2*Math.cos(t)]
  })
  const promenade=[[-48,4],[-43,7],[-36,9.4],[-27,10.5],[-18,10.4],[-10,9.5],[-6,6],[-5,2],[-6,-4],[-10,-6],[-21,-6],[-31,-5.5],[-36,-4],[-41,-1],[-48,4]]
 // Walk at a constant path speed. Camera rotation changes facing, not position.
 function resident(route,phase,speed,coat,hair,hat){
  const distances=route.slice(1).map(([x,y],i)=>Math.hypot(x-route[i][0],y-route[i][1]))
  let p=(phase+time*speed)%distances.reduce((a,b)=>a+b),i=0
  while(i<distances.length-1&&p>distances[i])p-=distances[i++]
  const [a,b]=route[i],[A,B]=route[i+1],t=p/distances[i]
  const x=a+(A-a)*t,y=b+(B-b)*t,dir=Math.atan2(B-b,A-a)+angle
  drawResident(x,y,dir,time*speed*4+phase,coat,hair,hat)
 }
 function drawResident(x,y,dir,cycle,coat,hair,hat,running=false,size=1){
  const dx=Math.cos(dir),dy=Math.sin(dir),step=Math.sin(cycle)
  obj(x,y,()=>{
   const [px,py]=point(x,y)
   g.save();g.translate(px,py);g.scale(u*size,u*size);g.lineCap='round'
   function dot(X,Y,r,color,q=1){g.beginPath();g.ellipse(X,Y,r,r*q,0,0,7);g.fillStyle=shade(color,color.startsWith('#ff')?'skin':'cloth');g.fill()}
   function limb(X,Y,U,V,r,col){g.strokeStyle=shade(col,'cloth');g.lineWidth=r;g.beginPath();g.moveTo(X,Y);g.lineTo(U,V);g.stroke()}
   dot(.12,0,.82,'#18274966',.45)
   const bounce=Math.abs(step)*(running?.19:.09)
   for(const side of [-1,1]){
    if(running){
     const swing=side*step,lift=Math.max(0,side*Math.cos(cycle)),hip=side*.15
     const knee=hip+dx*(.16+.36*swing),kneeY=-.53-.17*lift-bounce
     const foot=hip+dx*(.56*swing-.27*lift),z=-.13-.42*lift+dy*swing*.29-bounce
     limb(hip,-.84-bounce,knee,kneeY,.27,"#293451");limb(knee,kneeY,foot,z,.21,"#354465")
     dot(foot,z,.22,"#fffce9",.57)
     const elbow=side*.41-dx*swing*.36,hand=elbow+dx*.35,hy=-1.24-.29*swing-bounce
     limb(side*.24,-1.32-bounce,elbow,-.92-bounce,.25,coat);limb(elbow,-.92-bounce,hand,hy,.18,"#ffbd8d");dot(hand,hy,.13,"#ffcea5")
     continue
    }
    const foot=side*(.22+dx*.29*step),z=side*step*dy*.22-.16-bounce
    limb(side*.18,-.82,foot,z,.26,'#344059');dot(foot,z,.19,'#fff5dc',.65)
    const hand=side*(.49-dx*.15*step)
    limb(side*.24,-1.3,hand,-.86-side*step*.22,.26,coat);dot(hand,-.86-side*step*.22,.15,'#ffcb9b')
   }
   g.translate(running?dx*.14:0,-bounce)
   dot(0,-1.12,.46,coat,1.25);dot(-.14,-1.21,.065,'#fff4c5')
   dot(0,-2,.76,hair,1.02)
   if(dy>-.53){
    dot(dx*.16,-1.92,.66,'#ffcea5',.92)
    for(const k of [-1,1]){
     const ex=dx*.32+k*(.245-.095*Math.abs(dx))
     dot(ex,-1.93,.075,'#2b2534',1.46);dot(ex-.02,-1.97,.025,'white')
     dot(ex+k*.08,-1.72,.085,'#f29589',.55)
    }
    g.beginPath();g.arc(dx*.32,-1.78,.11,.3,2.84);g.lineWidth=.044;g.strokeStyle='#923f3f';g.stroke()
    dot(-.22,-2.43,.48,hair,.48);dot(.38,-2.39,.33,hair,.55)
   }
   if(hat){dot(0,-2.53,.75,coat,.55);dot(dx*.34,-2.38,.68,coat,.2);dot(0,-2.99,.14,'#fff2c4')}
   else dot(-.43,-2.61,.29,hair)
   g.restore()
  })
 }
 // Follow the same polyline as the ochre paths. Four lanes separate passing traffic.
 function riverWalk(){
  const coats=['#ff614d','#2088cc','#ffbd22','#0ea78d','#9b62db','#ec467b']
  const size=Math.min(1.85,Math.max(1.1,6.5/u))
  let distance=0
  for(let i=1;i<river.length;i++){
   const [a,b]=river[i-1],[A,B]=river[i]
   const len=1.4*Math.hypot(A-a,B-b)
   const start=distance
   distance+=len
   if(B<370||b>960)continue
   for(const bank of [-1,1])for(const lane of [-3,-1,1,3]){
    const sign=Math.sign(lane),run=Math.abs(lane)===1
    const density=.4
    const spacing=(run?49:38)/density,offset=time*sign*(run?3.65:1.35)+(bank*13+lane*8)/density
    for(let n=Math.ceil((start-offset)/spacing);n*spacing+offset<distance;n++){
     const t=(n*spacing+offset-start)/len
     const [x,y]=map(a+(A-a)*t+bank*bankOffset+lane/1.4,b+(B-b)*t)
     if(Math.abs(y-68)<8||fields.some(f=>f.contains(x,y,1)))continue
     const [px,py]=point(x,y)
     if(px< -3*u||px>w+3*u||py< -2*u||py>h+7*u)continue
     const k=Math.abs(n*5+bank+lane*3)
     const dir=Math.atan2(B-b,A-a)+angle+(sign<0?Math.PI:0)
     drawResident(x,y,dir,time*(run?9.6:5.5)+k,coats[k%6],k%3?'#392b37':'#804127',run||k%4===0,run,size)
    }
   }
  }
 }
 if(!regional&&!garden)riverWalk()
 function walkers(){
  resident(track,4,2.1,'#f45b58','#44273b',true)
  resident(track,33,1.68,'#58c4e3','#332e45',false)
  resident(promenade,5,1.38,'#ffc34d','#5d3530',true)
  resident(promenade,26,1.15,'#ff85ad','#352644',false)
  resident(promenade,48,1.28,'#62dfb0','#432e2e',true)
 }
  if(garden||(!regional&&view===0&&zoom>=1))walkers()
  const playPad=[[-49,-4],[-46,-6],[-40,-6.4],[-37,-5.6],[-37.5,-3.5],[-42,-2.9],[-46,-1],[-49,-1.8]]
  poly('#83b569',...promenade)
  poly('#548754',...track)
  for(const [col,size] of [['#c6e9e8',1.9],['#2464d4',1.6],['#69bafd',.08]])pathLine(col,size,track)
  rect('#315e58',-74,-3,6,8)
  for(const x of [-73.8,-71,-68.2])line('#eeffff',.09,[x,-2.8],[x,4.8])
  for(const y of [-2.8,-1.7,1,3.7,4.8])line('#eeffff',.09,[-73.8,y],[-68.2,y])
  for(let x=-74;x<=-68;x+=1)obj(x,1,()=>line('#d9e7ed',.1,[x,1],[x,1,.75]))
  obj(-71,1,()=>line('#ecf8ff',.09,[-74,1,.75],[-68,1,.75]))
  oval('#66c498',-59,.6,0,7)
  oval('#f6ce72',-57,1,0,4.2)
  for(const [x,y] of [[-61,-1],[-57,2],[-54,1]]){
   obj(x,y,()=>{
    for(const a of [-.8,.8])for(const b of [-.8,.8])line('#6d4347',.2,[x+a,y+b],[x+a,y+b,2.6])
    box(x,y,1.2,2,2,.24,0,['#ffea91','#ea8b44','#ba5637'])
    for(let k=0;k<4;k++){
     const v=i=>[x+1.65*Math.cos(.785+i*1.571),y+1.65*Math.sin(.785+i*1.571),2.6]
     poly(['#ff7951','#d24d48','#fa9a48','#bf423d'][k],v(k),v(k+1),[x,y,3.65])
    }
    pathLine('#e66538',1,[ [x,y+.7,1.35],[x,y+2.6,.15],[x,y+3,.12] ])
   })
  }
  for(let j=0;j<6;j++)obj(-60+j*.46,-.4+j*.34,()=>box(-60+j*.46,-.4+j*.34,1.12,.5,1,.16,.6,['#ffcf74','#995342','#693f35']))
  pathLine('#e3d7b5',2,promenade);pathLine('#f2e7d4',1.9,[[-42,-1],[-42,4],[-43,7]])
  pathLine('#e7dac2',1.35,[[-23,10],[-24,7],[-24,4],[-22,1.1]])
  // Sky-blue rubber play surface and low climbing bridge behind the pavilion.
  pathLine('#e6d6ae',.55,[...playPad,playPad[0]])
  poly('#76d6f7',...playPad)
  for(const [x,y,r] of [[-46,-3.8,1.6],[-43,-4.5,1.4],[-39.5,-4.6,1.3]]){
   oval('#b9ecfa',x,y,0,r)
   oval('#75c8e9',x,y,0,r*.78)
  }
  obj(-43,-4,()=>{
   for(let i=0;i<7;i++)box(-45+i*.66,-4.3,.25+.62*Math.sin(i*Math.PI/6),.59,1.12,.2,0,[i%2?'#ffcf65':'#fff2ce','#d88555','#bc5e42'])
   for(const y of [-4.9,-3.7]){
    for(const x of [-45,-43,-41])line('#d35d43',.14,[x,y],[x,y,x===-43?1.85:1.2])
    pathLine('#ff894e',.16,[[-45,y,1.2],[-43,y,1.85],[-41,y,1.2]])
   }
  })
  function fountain(x,y,size){
   obj(x,y,()=>{
    oval('#adedef85',x,y,.03,size*.85)
    for(let i=0;i<2;i++){
     const r=size*(.38+((time*.74+i*.5)%1)*.86)
     const ring=Array.from({length:25},(_,n)=>[x+r*Math.cos(n*Math.PI/12),y+r*Math.sin(n*Math.PI/12),.04])
     pathLine('#cef9ff90',.065,ring)
    }
    for(let i=-3;i<=3;i++){
     const height=size*(2.3-.37*Math.abs(i)+.19*Math.sin(time*3+i+x))
     const jet=Array.from({length:9},(_,n)=>{
      const t=n/8
      return [x+i*size*.23*t,y,.08+height*4*t*(1-t)]
     })
     pathLine('#d7fbff',.085*size,jet)
     const p=jet[Math.floor((time*5+i+5)%9)]
     oval('#fff',...p,.073*size,1)
    }
    glow(x,y,size,size*1.6,'#b3ffff88')
   })
  }
  // Main pool to the right of the white pavilion.
  const pool=Array.from({length:49},(_,n)=>{
   const a=n*Math.PI/24
   return [-30+4.38*Math.cos(a)+.36*Math.sin(3*a),2.6+2.75*Math.sin(a)-.78*Math.cos(a)]
  })
  pathLine('#dfc29a',.82,pool);poly(daylight?'#328996':'#225466',...pool)
  for(const [x,y] of pool.slice(0,-1))oval('#887768',x,y,0,.19)
  oval(daylight?'#50afba':'#28758a',-30,2.65,0,2.55)
  fountain(-30,2.6,1.38)
  obj(-38,1.8,()=>{
   box(-38,1.8,0,5.8,3.3,2.6,-.25,['#faefd6','#536f81','#263754'],1,0,"glass")
   for(let k=-2;k<=2;k++)box(-38+k,3.4-k*.25,.25,.8,.14,2,-.25,['#fff',daylight?'#94d2e3':'#ffda91',daylight?'#467998':'#925f49'],0,0,"glass")
   box(-38,1.8,2.6,6.4,4,.35,-.25,['#faf4e1','#ced5df','#838fa5'])
   for(let k=0;k<4;k++)box(-40+k,2-k*.25,3,.87,2,.06,-.25,['#42516d','#293d4b','#465070'],0,0,"solar")
  })
  // Curved dark pebble basin alongside the yellow canopy.
  const basin=Array.from({length:41},(_,i)=>[-27+10.8*i/40,-2.38+1.02*Math.sin(i*.13)])
  pathLine('#fff1d7',2.48,basin)
  pathLine('#111f2c',2.16,basin)
  for(const [i,[x,y]] of basin.entries()){
   for(let k=-2;k<=2;k++){
    oval(['#555d67','#242933','#424952','#0b1721'][(i*7+k+4)%4],x+.08*Math.sin(k+i),y+.34*k+.08*Math.cos(i),0,.12+.065*Math.sin(3*i+k))
   }
  }
  fountain(...basin[9],.71);fountain(...basin[20],.78)
  obj(-18,1,()=>{
   line('#ffcf54',.41,[-18,1],[-18,1,3.4])
   for(let k=0;k<8;k++){
    const a=k*Math.PI/4
    oval('#fdf6e9',-18+1.38*Math.cos(a),1+1.38*Math.sin(a),3.4,1.06)
    oval('#ff984c',-18+1.38*Math.cos(a),1+1.38*Math.sin(a),3.55,.91)
   }
   oval('#ffcd6f',-18,1,3.6,1.1)
  })
  for(const [x,y] of [[-82,0],[-77,7],[-70,-5],[-66,5],[-53,7],[-51,-6],[-35.5,6.4],[-32,-2.8],[-14,7],[-8,3],[-9,-4],[0,7]]){
   oval('#467458',x,y,0,2.1);tree(x,y,1.4+random()*.65)
   for(let k=0;k<11;k++)oval(['#ffabac','#fff7c8','#eb7384'][k%3],x+1.8*Math.cos(k*2.4),y+1.8*Math.sin(k*2.4),.25,.15)
  }
  for(const [x,y] of [[-32,-7],[-24,-7.4],[-12,-7.4],[-54,10],[-29,12],[-14,12]]){
   obj(x,y,()=>{
    for(let k of [-1,1])box(x+k,y,0,.18,.55,.6,0,solar)
    for(let k=0;k<3;k++)box(x,y+k*.24,.6,2.55,.2,.12,0,['#efac74','#96564a','#673e38'],0,0,"wood")
    box(x,y,.95,2.55,.12,.48,0,['#e6a872','#a75d42','#67403c'],0,0,"wood")
   })
  }
 }
 function city(){
  // Street markings, cars and lanterns.
  pathLine(daylight?'#838e99':'#424d68',13,[[-370,68],[210,68]])
  pathLine('#ffce79',.36,[[-370,68],[210,68]])
  for(let x=-370;x<210;x+=9)for(const y of [65,71])rect('#e9ecf2',x,y,4,.18)
  for(const x of [-105,95])for(let j=0;j<10;j++)rect('#faf1de',x,61.8+j*1.26,5,.58)
  for(let k=0;k<15;k++){
   const x=-284+k*26,y=k%2?63.8:71.6
   obj(x,y,()=>{
    const col=['#e36e61','#edbe59','#84aec6','#ece9dd'][k%4]
    box(x,y,.3,5.4,2.35,1,0,[col,col,'#485476'],0,0,"car")
    box(x,y,1.3,3.2,2,.98,0,[col,'#253251','#31435b'],0,0,"glass")
    for(const a of [-1.6,1.6])for(const b of [-1,1])oval('#232c41',x+a,y+b,.5,.52,1)
    glow(x+(k%2?-2.75:2.75),y,.9,3,'#fff7a7ed')
   })
  }
  for(const [x,y] of [[-75,-7.5],[-57,-8.6],[-47,8],[-33,-6.8],[-21,12],[-8,-7.5],[1,7],[14,-8],[38,6],[-84,58],[-45,58],[5,58],[46,58],[83,58]]){
   if(!daylight)oval('#ffcc7340',x,y,0,2.2)
   obj(x,y,()=>{
    line('#303451',.21,[x,y],[x,y,3.4]);oval(daylight?'#d9e1e6':'#fff8cf',x,y,3.55,.32,1.3)
    oval('#3f405d',x,y,3.98,.53);glow(x,y,3.55,2.35,'#ffca63bc')
   })
  }
  if(garden){
   // Small planting islands between the apartment entrances.
   for(const [cx,cy] of [[-82,20],[-72,22],[-62,21],[-46,21],[-36,23],[-26,22],[-16,23],[-4,20],[-77,-17],[-45,-17],[-22,-17],[-8,-17]]){
    pathLine('#d3c6b2',3.1,[[cx-2.7,cy],[cx+2.7,cy-.4]])
    pathLine('#39665b',2.7,[[cx-2.7,cy],[cx+2.7,cy-.4]])
    tree(cx-2,cy,1.3+random()*.7);tree(cx+.6,cy-.5,.95+random()*.6)
    for(let i=0;i<8;i++){
     const x=cx-3+i*.88,y=cy+.5+.26*Math.sin(i*2)
     obj(x,y,()=>{
      bead(x,y,.45,.64,'#214c4a',i%2?'#90c779':'#5ca880',.84)
      for(let n=-1;n<=1;n++)oval(i%2?'#ffd4bb':'#f498ad',x+n*.29,y,.87-n*n*.16,.105,1)
     })
    }
   }
   for(const [x,y] of [[-74,15],[-48,15],[-10,15],[-33,-11]]){
    for(let k=-3;k<=3;k++)rect('#f6edd4',x-1.25,y+k*.55,2.5,.28)
   }
  }
 }
 const curve=[[36,59],[39,44],[46,31],[60,22],[77,18],[94,18]]
 const southEdge=[[-94,50],[-75,55],[-52,52],[-26,55],[-8,51],[13,55],[32,53],...curve.slice(1).map(([x,y])=>[x-3,y-3])]
 poly('#d8d6ca',...curve,[94,59])
 line('#697d71',1,...curve)
 line('#9bbc83',5,...southEdge)
 oval('#bf826a',69,41,0,14);oval('#708c99',69,41,0,12)
 function tree(x,y,r){
  if(regional)return
  const tint=random()
  const [i,j]=point(x,y);if(i< -r*u*3||i>w+r*u*3||j< -r*u*3||j>h+r*u*5)return
  const col=['#496e49','#5f8551','#759954','#8eaa5d'][Math.floor(tint*4)]
  oval('#15283a54',x+r*.8,y-r*.61,0,r*1.3)
  obj(x,y,()=>{
   line('#665541',.32,[x,y],[x,y,r*1.8])
   if(garden){
    const tip=tint<.33?'#72c49c':tint<.68?'#a1cf72':'#ced87e'
    bead(x,y,r*1.8,r,'#194354',tip,1.08)
    for(const d of [-1,1])bead(x+d*r*.58,y,r*1.49,r*.57,'#214b4c',tip)
    bead(x,y,r*2.17,r*.74,'#32655b',tip)
   }else bead(x,y,r*1.75,r,'#243e33',col,1.2)
  })
 }
 // Plant along the local tangent, leaving the bridge and courts clear.
 if(!regional){
  seed=1741
  function belt(pts,step,spread,size,allow=()=>true){
   let dist=0
   for(let k=1;k<pts.length;k++){
    const [x,y]=pts[k-1],[X,Y]=pts[k],dx=X-x,dy=Y-y,len=Math.hypot(dx,dy)
    for(;dist<len;dist+=step*(.72+.62*random())){
     const o=spread*(random()-.5),r=size*(.7+.5*random())
     const a=x+(dx*dist-dy*o)/len,b=y+(dy*dist+dx*o)/len
     if(allow(a,b))tree(a,b,r)
    }
    dist-=len
   }
  }
  const clear=(x,y)=>Math.abs(y-68)>14&&!fields.some(f=>f.contains(x,y,4))
  for(const side of [-1,1])for(const offset of [26,32,41]){
   const edge=shift(side*offset).filter(([,y])=>y>397&&y<913).map(v=>map(...v))
   belt(edge,offset===32?9:6,5,offset===41?2.9:2.2,clear)
  }
  belt(riverside,5,4.5,2.7,clear)
  belt(southEdge,4.5,2.8,2.1,x=>Math.abs(x+48)>5&&Math.abs(x-1)>5)
  belt([[-93,-54],[-65,-52],[-28,-55],[15,-53],[54,-55],[88,-52]],5,3,2)
  belt([[-92,-46],[-89,-26],[-94,-15]],5,2,1.9)
  belt([[-92,18],[-90,36],[-94,51]],4,2,1.7)
  belt([[89,-47],[91,-30],[87,-20]],5,3,2)
 }
 function shadow(x,y,L,B,a,H){
  if(!daylight)return
  const C=Math.cos(a),S=Math.sin(a),dx=-H*sunDir[0]/sunDir[2],dy=-H*sunDir[1]/sunDir[2]
  const hull=[]
  for(const i of [-L/2,L/2])for(const j of [-B/2,B/2]){
   const X=x+i*C-j*S,Y=y+i*S+j*C
   hull.push([X,Y],[X+dx,Y+dy])
  }
  hull.sort((a,b)=>a[0]-b[0]||a[1]-b[1])
  function chain(points){
   const rim=[]
   for(const p of points){
    while(rim.length>1){
     const A=rim.at(-2),B=rim.at(-1)
     if((B[0]-A[0])*(p[1]-A[1])>(B[1]-A[1])*(p[0]-A[0]))break
     rim.pop()
    }
    rim.push(p)
   }
   rim.pop();return rim
  }
  poly('#17263966',...chain(hull),...chain(hull.reverse()))
 }
 function box(x,y,z,L,B,H,a,colors,n=0,id=0,material='paint'){
  const C=Math.cos(a),S=Math.sin(a)
  const P=(l,b,k=z)=>[x+C*l-S*b,y+S*l+C*b,k]
  const A=L/2,D=B/2,Z=z+H
  const X=Math.sin(angle+a)>0?A:-A,Y=Math.cos(angle+a)>0?D:-D
  const curtain=material==='glass'
  if(colors===solar)material='solar'
  if(colors===ivory)material='wall'
  function wall(v,t,end){
   const V=[...v.slice(0,2),Z],T=[...t.slice(0,2),Z]
   const N=end?[C*Math.sign(X),S*Math.sign(X),0]:[-S*Math.sign(Y),C*Math.sign(Y),0]
   const [i,j]=point(...V),[k,l]=point(...T)
   if(Math.abs(i-k)<.01||Math.max(i,k)<0||Math.min(i,k)>w||Math.min(j,l)>h||Math.max(j,l)+H*up*u<0)return
   if(!n||H*u<4||Math.abs(i-k)<2){
    poly(shade(colors[end?2:1],material,N),v,t,T,V);return
   }
   const tex=facade(n,end?3:Math.max(3,Math.round(L/3)),N,end,curtain,shade,eye)
   g.save()
   if(i<k)g.transform((k-i)/tex.width,(l-j)/tex.width,0,H*up*u/tex.height,i,j)
   else g.transform((i-k)/tex.width,(j-l)/tex.width,0,H*up*u/tex.height,k,l)
   g.drawImage(tex,0,0)
   if(id&&end){
    g.textAlign='center';g.textBaseline='middle';g.font='bold 31px sans-serif'
    g.fillStyle=daylight?'#183146':'#fffdf1'
    g.fillText(String(id),62,tex.height*.22,61)
   }
   g.restore()
  }
  wall(P(-A,Y),P(A,Y),false);wall(P(X,-D),P(X,D),true)
  poly(shade(colors[0],curtain?'steel':material),P(-A,-D,Z),P(A,-D,Z),P(A,D,Z),P(-A,D,Z))
 }

 const ivory=['#fffef8','#e4e6e5','#abb5bd'],solar=['#334452','#485263','#263746']
 if(!regional)city()
 gardenScene()
 // The arch spans the stream south of the complex.
 for(let y of [61,75])for(let j=0;j<28;j++){
  const v=t=>[-229+t*2.5,y,19*Math.sin(t*Math.PI/28)]
  obj(-229+j*2.5,y,()=>{line('#f0f5f6',1.15,v(j),v(j+1));if(j%2===0)line('#f0f5f6',.27,v(j),v(j).slice(0,2))})
 }
 for(const [x,y,name] of [[-187,-16,'중랑천'],[-190,88,'이화교'],[-27,7,'수경 정원']]){
  if(view===1||view===2||view===0&&name!=='중랑천'||view===1&&name!=='수경 정원'||view>=2&&name==='수경 정원')continue
  labels.push([x,y,1,name])
 }
 for(const [id,x,y,n,wings] of towers){
  const H=n*2.9
  if(!regional&&(view===1||((view===2||view===3)&&((x-tx)*s+(y-ty)*c)>0)))continue
  const parts=[[x,y,11,11,0]]
  for(const [deg,L] of wings){
   const a=deg*Math.PI/180
   parts.push([x+Math.cos(a)*(L+4)/2,y+Math.sin(a)*(L+4)/2,L-4,10,a])
  }
  for(const [X,Y,L,B,a] of parts){
   shadow(X,Y,L,B,a,H)
   obj(X,Y,()=>{
    box(X,Y,0,L,B,H,a,ivory,n,id)
    box(X,Y,H,L+.25,B+.25,.52,a,ivory)
    if(X===x&&Y===y)box(X,Y,H+.5,7,6,3.6,a,ivory)
    else{
     box(X,Y,H+.55,L*.74,5,.3,a,solar)
     for(let j=-2;j<=2;j++)line('#98a5ae',.13,...[-2.5,2.5].map(b=>[X+j*L*.13*Math.cos(a)-b*Math.sin(a),Y+j*L*.13*Math.sin(a)+b*Math.cos(a),H+.89]))
    }
   })
  }
  if(view===0)labels.push([x,y,H+5,id+'동'])
 }
 if(!regional||!daylight){
  const wash=g.createLinearGradient(0,0,0,h)
  if(daylight){
   wash.addColorStop(0,'#fff5c527');wash.addColorStop(1,'#c4faff0a')
  }else{
   wash.addColorStop(0,'#20336788');wash.addColorStop(.6,'#39468040');wash.addColorStop(1,'#283b697a')
  }
  g.fillStyle=wash;g.fillRect(0,0,w,h)
 }
 if(!regional)drawSky(g,w,h,angle,tilt)
 queue.sort((a,b)=>a[0]-b[0]).forEach(o=>o[1]())
 g.font='600 '+(w<550?9:12)+'px LotteCastle, sans-serif';g.textAlign='center';g.textBaseline='middle'
 if(regional){
  const compact=w<600,occupied=[]
  const bounds=cv.getBoundingClientRect()
  for(const el of viewer.querySelectorAll('.tools,.zooms,#places,#interact,#gardenStops,#exit:not([hidden])')){
   if(!el.offsetWidth)continue
   const b=el.getBoundingClientRect()
   occupied.push([b.left-bounds.left-3,b.top-bounds.top-3,b.right-bounds.left+3,b.bottom-bounds.top+3])
  }
  g.font='bold '+(compact?11:13)+'px LotteCastle, sans-serif';g.textAlign='center';g.textBaseline='middle'
  const badges=[]
  for(const [x,y,z,name,color] of pins){
   const [a,b]=point(...map(x,y,z))
   if(a<0||a>w||b<0||b>h)continue
   const r=Math.ceil(g.measureText(name).width/2)+(compact?6:9),t=compact?10:12
   const side=name==='중화체육공원'?1:name==='이문수변공원'?-1:0
   const down=name==='이화교'||name==='⑦ 상봉역'||side===-1?1:-1
   if(compact&&zoom===.08&&Math.abs(angle)<.001){
    const slots=[[.51,-27],[.69,3],[.17,8],[.63,94],[.71,122],[.52,-64],[.17,-36],[.42,42],[.78,-103],[.24,-104]]
    const [fraction,offset]=slots[badges.length]
    const i=Math.min(w-r-5,Math.max(r+5,w*fraction)),j=h/2+offset*Math.min(1.22,h/465)
    badges.push({a,b,i,j,r,t,name,color});continue
   }
   let found=false
   for(const dy of [18,-18,44,-44,70,-70,96,-96,122,-122]){
    for(const dx of [side*r,0,r,-r,r+28,-r-28,r+60,-r-60]){
     const i=Math.min(w-r-4,Math.max(r+4,a+dx)),j=b+dy*down
     if(j<t+3||j>h-t-3||occupied.some(([l,m,q,n])=>i+r+3>l&&i-r-3<q&&j+t+3>m&&j-t-3<n))continue
     occupied.push([i-r,j-t,i+r,j+t])
     badges.push({a,b,i,j,r,t,name,color});found=true;break
    }
    if(found)break
   }
  }
  for(const {a,b,i,j,color} of badges){
   g.beginPath();g.moveTo(a,b);g.lineTo(i,j);g.lineWidth=1.4;g.strokeStyle=color;g.stroke()
   g.beginPath();g.arc(a,b,3.5,0,Math.PI*2);g.fillStyle=color;g.fill();g.strokeStyle='white';g.stroke()
  }
  for(const {i,j,r,t,name,color} of badges){
   g.beginPath();g.roundRect(i-r,j-t,r*2,t*2,5);g.fillStyle=color;g.fill()
   g.fillStyle='#fff';g.fillText(name,i,j+.5)
  }
  return
 }
 const used=[]
 for(const [x,y,z,name] of labels){
  const [i,j]=point(x,y,z),r=g.measureText(name).width/2+(w<550?3:6)
  if(i<r||i>w-r||j<13||j>h-12||used.some(([a,b])=>Math.abs(i-a)<2*r&&Math.abs(j-b)<22))continue
  used.push([i,j]);g.fillStyle=name.endsWith('동')?'#243b40e8':'#286365ed'
  g.beginPath();g.roundRect(i-r,j-10,r*2,20,6);g.fill();g.fillStyle='white';g.fillText(name,i,j+.5)
 }
}
let frame=0,spinRequest=0,inView=false
function syncSpin(){
 cancelAnimationFrame(spinRequest)
 if((auto||view===1||view===2||view===3)&&inView)spinRequest=requestAnimationFrame(spin)
}
function setSpin(enabled){
 auto=enabled
 $('#orbit').innerHTML=auto?'<svg class="uiIcon pause" aria-hidden="true" viewBox="0 0 24 24"><path d="M8 5v14M16 5v14"/></svg>회전 정지':'<svg class="uiIcon play" aria-hidden="true" viewBox="0 0 24 24"><path d="M6 4v16l13-8Z"/></svg>자동 회전'
 syncSpin()
}
function stopSpin(){setSpin(false)}
function spin(t){
 if((!auto&&view===0)||!inView)return
 if(t-frame>40){if(auto)angle+=.008;paint();frame=t}
 spinRequest=requestAnimationFrame(spin)
}
$('#orbit').onclick=()=>setSpin(!auto)
buttons('#gardenStops',['전체','놀이터','연못','잔디광장'],i=>{
 if(view!==1)return
 stopSpin();resetCamera();tx=[-40,-64,-30,-22][i];ty=0;angle=-.035;zoom=i?10:4;paint()
})
buttons('#places',['단지 전경','정원','산책로','물가','주변 지도'],i=>{stopSpin();resetCamera();view=i===4?0:i;[tx,ty,tz,zoom,angle]=[[-20,1,38,1,-.32],[-40,0,1,4,-.035],[-126,0,3,3.5,-1.46],[-191,52,5,2.15,-.42],[-20,1,38,.08,0]][i];$('#gardenStops').hidden=view!==1;if(view===1)$('#gardenStops button').click();syncSpin();paint()})
$('#reset').onclick=()=>$('#places button').click()
function scale(n){if(n<1&&zoom<=.08)return
 const next=zoom<=1&&n<1||zoom<.86?zoom+(n<1?-1:1)*(Math.abs(n-1)>.15?.16:.08):zoom*n
 setZoom(next)
}
function setZoom(next,fromTouch=false){
 if(fromTouch)next=Math.max(.08,next)
 else{
 if(next<=.081&&zoom<=.08)return
 if(next<=.081){$('#places button:last-child').click();return}
 }
 zoom=Math.min(10,next)
 if(zoom<.86&&view!==0){view=0;$('#gardenStops').hidden=true;syncSpin();tx=-20;ty=1;tz=38}
 if(view===0)Array.from($('#places').children).forEach((el,k)=>{const chosen=k===(zoom<.86?4:0);el.classList.toggle('selected',chosen);el.setAttribute('aria-pressed',String(chosen))})
 paint()}
$('#plus').onclick=()=>scale(1.22);$('#minus').onclick=()=>scale(.82);$('#turn').onclick=()=>{angle+=Math.PI/4;paint()}
cv.onwheel=e=>{e.preventDefault();if(!viewer.classList.contains('full'))enableTour(true);scale(e.deltaY>0?.91:1.1)}
cv.oncontextmenu=e=>e.preventDefault()
const tourTouches=new Map()
function panBy(dx,dy){
 const x=dx/projection.unit,y=dy/(projection.unit*projection.tilt)
 panX-=x*Math.cos(angle)+y*Math.sin(angle)
 panY+=x*Math.sin(angle)-y*Math.cos(angle)
}
let touchFrame=0,previousPair=null
function readPair(){
 const [a,b]=tourTouches.values()
 return {x:(a.x+b.x)/2,y:(a.y+b.y)/2,gap:Math.max(2,Math.hypot(a.x-b.x,a.y-b.y))}
}
// Sample both pointers once per frame so parallel drags don't cause transient zoom.
function applyPair(){
 touchFrame=0
 if(tourTouches.size!==2||!previousPair)return
 const pair=readPair()
 panBy(pair.x-previousPair.x,pair.y-previousPair.y)
 const next=zoom*(pair.gap/previousPair.gap)
 previousPair=pair
 if(next===zoom)paint()
 else setZoom(next,true)
}
const interact=$('#interact')
viewer.addEventListener('focusout',e=>{if(e.relatedTarget&&!viewer.contains(e.relatedTarget))enableTour(false)})
function enableTour(active){
 if(active===viewer.classList.contains('controlling'))return
 viewer.classList.toggle('controlling',active)
 requestAnimationFrame(()=>paint())
 interact.setAttribute('aria-pressed',String(active))
 interact.textContent=active?'조작 종료':'3D 조작 시작'
}
interact.onclick=()=>enableTour(!viewer.classList.contains('controlling'))
cv.addEventListener('click',()=>{if(!viewer.classList.contains('full')&&matchMedia('(any-pointer: coarse)').matches)enableTour(true)})
document.addEventListener('pointerdown',e=>{if(!viewer.contains(e.target))enableTour(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape')enableTour(false)})
cv.onpointerdown=e=>{
 if(e.pointerType==='touch'&&!viewer.matches('.controlling,.full'))return
 if(e.pointerType==='touch'){
  if((drag&&!tourTouches.size)||tourTouches.size>=2)return
  e.preventDefault()
  stopSpin()
  cv.setPointerCapture(e.pointerId)
  const finger={id:e.pointerId,x:e.clientX,y:e.clientY,pan:false}
  tourTouches.set(e.pointerId,finger)
  drag=tourTouches.size===1?finger:null
  if(!drag)previousPair=readPair()
  return
 }
 if(tourTouches.size||drag||!e.isPrimary||(e.button!==0&&e.button!==2))return
 if(!viewer.classList.contains('full'))enableTour(true)
 e.preventDefault()
 stopSpin()
 cv.setPointerCapture(e.pointerId)
 drag={id:e.pointerId,x:e.clientX,y:e.clientY,pan:e.button===2||e.shiftKey}
 cv.style.cursor=drag.pan?'move':'grabbing'
}
cv.onpointermove=e=>{
 if(e.pointerType==='touch'&&tourTouches.size===2){
  const finger=tourTouches.get(e.pointerId)
  if(!finger)return
  finger.x=e.clientX;finger.y=e.clientY
  if(!touchFrame)touchFrame=requestAnimationFrame(applyPair)
  return
 }
 if(!drag||drag.id!==e.pointerId)return
 const dx=e.clientX-drag.x,dy=e.clientY-drag.y
 drag.x=e.clientX;drag.y=e.clientY
 if(drag.pan){
  panBy(dx,dy)
 }else{
  angle-=dx*.009
  const pitch=Math.asin(projection.tilt)+dy*1.8/cv.clientHeight
  elevation=Math.min(1.485,Math.max(.28,pitch))-projection.base
 }
 paint()
}
cv.onpointerup=cv.onpointercancel=cv.onlostpointercapture=e=>{
 if(tourTouches.has(e.pointerId)){
  if(touchFrame){
   cancelAnimationFrame(touchFrame)
   if(e.type==='pointerup')applyPair()
   touchFrame=0
  }
  previousPair=null
  tourTouches.delete(e.pointerId)
  // Resume orbit from the remaining finger's current position.
  drag=tourTouches.values().next().value||null
  return
 }
 if(drag?.id===e.pointerId){drag=null;cv.style.cursor=''}
}
cv.onkeydown=e=>{if(e.key.startsWith('Arrow')){if(!viewer.classList.contains('full'))enableTour(true);e.preventDefault();if(['ArrowUp','ArrowDown'].includes(e.key))scale(e.key==='ArrowUp'?1.1:.91);else{angle+=e.key==='ArrowLeft'?-.1:.1;paint()}}}
$('#wide').onclick=$('#exit').onclick=()=>{let full=viewer.classList.toggle('full');$('#exit').hidden=!full;enableTour(false);document.body.style.overflow=full?'hidden':'';paint()}
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&viewer.classList.contains('full'))$('#exit').click()})
new ResizeObserver(paint).observe(cv)
new IntersectionObserver(([entry])=>{
 inView=entry.isIntersecting
 if(!inView)enableTour(false)
 syncSpin()
}).observe(cv)
const motion=matchMedia('(prefers-reduced-motion: reduce)')
const initialView=new URLSearchParams(location.search).get('view')
if(initialView==='sky'){
 stopSpin();elevation=-.47;tz=60;paint()
}else if(initialView==='bonghwa'){
 $('#places button:last-child').click()
 panX=749;panY=-444;tx=0;ty=0;tz=38;angle=-.38;elevation=-.22
 setZoom(.49)
}else setSpin(!motion.matches)
motion.addEventListener('change',()=>setSpin(!motion.matches))
syncDaylight()
document.addEventListener('visibilitychange',syncDaylight)
window.addEventListener('pageshow',syncDaylight)
const subjects=[
['정원 산책',['azalea','꽃길 너머 리버센'],['flowers','소나무와 화단'],['gardenBlossom','벚꽃 핀 화단'],['stroll','정원으로 가는 길'],['courtyard','동 사이 산책로'],['pond','물가의 소나무'],['canopy','분수 옆 쉼터']],
['수경 정원',['pine','소나무 아래 분수'],['shade','연못 옆 그늘 쉼터'],['chairs','정원의 빨간 의자'],['dusk','해 질 무렵의 연못']],
['외부 전경',['twilight','구름 사이로 켜진 불빛'],['bank','건너편에서 본 리버센'],['bridge','다리에서 본 야경'],['evening','불 밝힌 외벽'],['cyclewayNight','자전거길 너머 리버센'],['promenadeNight','산책길에서 본 리버센의 밤']],
['강변 풍경',['blush','봄 저녁의 구름'],['crimson','한여름의 붉은 노을'],['mirror','강물에 비친 하늘'],['waterfront','가을 낮의 중랑천']],
['단지 전경',['sky','중랑천과 리버센을 한눈에'],['above','하늘에서 본 여덟 개 동']],
['우리 동네',['hills','멀리서 본 단지'],['panorama','산에서 바라본 중랑구'],['golf','실내 골프 연습장'],['market','저녁 장터']],
['야경',['night','물에 비친 정원의 불빛'],['path','산책로를 밝히는 조명'],['walk','나무 사이로 이어지는 길']],
]
const entries=subjects.flatMap(([category,...pics])=>pics.map(([id,label])=>({id,label,category})))
const urlFor=id=>media[id]
let focusPic=0,album=entries
const tiles=$('#tiles'), tabs=$('#categories')
function displayGroup(i){
  const all=subjects[i][0]
  album=entries.filter(x=>x.category===all)
  Array.from(tabs.children).forEach((el,j)=>el.setAttribute('aria-pressed',String(i===j)))
  tiles.className='tiles n'+album.length
  tiles.replaceChildren()
  for(const pic of album){
    const b=document.createElement('button')
    b.className='view'
    b.innerHTML='<img alt="" loading="lazy"><span>'+pic.label+'</span>'
    b.firstChild.src=urlFor(pic.id)
    b.onclick=()=>openImage(pic.id,album,b)
    tiles.appendChild(b)
  }
}
subjects.forEach(([name],i)=>{const b=document.createElement('button');b.textContent=name;b.onclick=()=>displayGroup(i);tabs.append(b)})
let showing=[]
function openImage(id,group=entries,trigger){
  showing=group;focusPic=group.findIndex(p=>p.id===id)
  show('<div class="light"><div class="photoSpace"><img id="enlarged" alt=""></div><div class="row"><button id="before" aria-label="이전 사진"><svg class="uiIcon left" aria-hidden="true" viewBox="0 0 24 24"><path d="M17 3L8 12L17 21Z"/></svg></button><div aria-live="polite"><strong id="titlePic"></strong><br><small id="counter"></small></div><button id="after" aria-label="다음 사진"><svg class="uiIcon right" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 3L16 12L7 21Z"/></svg></button></div></div>',trigger)
  $('#before').onclick=()=>step(-1);$('#after').onclick=()=>step(1)
  $('#before').hidden=$('#after').hidden=group.length<2
  $('#enlarged').onclick=()=>$('.photoSpace').classList.toggle('magnify')
  let start
  $('#enlarged').ontouchstart=e=>start=e.touches[0].clientX
  $('#enlarged').ontouchend=e=>{let dx=e.changedTouches[0].clientX-start;if(Math.abs(dx)>60&&!$('.photoSpace').classList.contains('magnify'))step(dx>0?-1:1)}
  step(0)
  animateMedia()
}
function step(d){
  focusPic=(focusPic+d+showing.length)%showing.length
  const p=showing[focusPic]
  $('.photoSpace').classList.remove('magnify')
  $('#enlarged').src=urlFor(p.id);$('#enlarged').alt=p.label
  $('#titlePic').textContent=p.label
  $('#counter').textContent=p.category+'  ·  '+(focusPic+1)+' / '+showing.length+'  ·  사진을 누르면 확대됩니다'
}
modal.addEventListener('keydown',e=>{if(!$('#enlarged'))return;if(e.key==='ArrowLeft')step(-1);if(e.key==='ArrowRight')step(1)})
document.querySelectorAll('[data-photo]').forEach(b=>{const k=b.dataset.photo;b.querySelector('img').src=urlFor(k);b.onclick=()=>openImage(k,entries,b)})
displayGroup(0)

const riverAlbum=[
 ['봄','cherry','4월 · 벚꽃 핀 이화교'],
 ['여름','blue','8월 · 맑은 아침'],['여름','summer','7월 · 분홍빛 구름'],['여름','moon','8월 · 달이 뜬 밤'],
 ['가을','leaves','11월 · 단풍길'],['가을','amber','10월 · 해 질 무렵'],['가을','autumn','11월 · 다리의 불빛'],
 ['겨울','snow','12월 · 눈 내린 밤']
].map(([season,id,label])=>({season,id,label,category:'이화교의 사계 · '+season}))
function cover(id,label,onClick){
 const b=document.createElement('button')
 b.className='view';b.innerHTML='<img alt="" loading="lazy"><span></span>'
 b.firstChild.src=media[id];b.lastChild.textContent=label;b.onclick=onClick
 return b
}
const seasons=['사계','봄','여름','가을','겨울']
buttons('#months',seasons,i=>{
 const group=i?riverAlbum.filter(p=>p.season===seasons[i]):riverAlbum
 const photos=i?group:seasons.slice(1).map(s=>group.find(p=>p.season===s))
 const panel=$('#riverShots')
 panel.classList.toggle('single',photos.length===1)
 panel.replaceChildren(...photos.map(p=>cover(p.id,i?p.label:p.season+' · '+p.label.split(' · ')[1],event=>openImage(p.id,group,event.currentTarget))))
 Array.from($('#months').children).forEach((b,k)=>b.setAttribute('aria-pressed',String(i===k)))
})
$('#months button').click()
for(const [id,label,hasSound] of [['flight','하늘에서 본 단지 · 18초'],['fountain','정원 산책 · 11초'],['afterglow','중랑천 노을 · 17초'],
 ['rainyReturn','비 오는 날의 귀갓길 · 21초',true],
 ['aerialGarden','하늘에서 본 정원 · 30초'],
 ['moonRiver','이화교 타임랩스 · 40초']]){
 const b=cover(id,label,()=>{
  show('<figure class="light" style="margin:0"><video controls playsinline preload="none"></video><figcaption></figcaption></figure>',b)
  const v=article.querySelector('video')
  v.poster=media[id];v.src=media[id+'Movie'];v.setAttribute('aria-label',label)
  article.querySelector('figcaption').textContent=label+(hasSound?'':' · 소리 없는 영상')
  animateMedia()
  v.play().catch(()=>{})
 })
 b.insertAdjacentHTML('beforeend','<i aria-hidden="true" class="filmPlay"><svg class="uiIcon play" aria-hidden="true" viewBox="0 0 24 24"><path d="M6 4v16l13-8Z"/></svg></i>');b.setAttribute('aria-label',label+' 영상 재생');$('#reels').append(b)
}
modal.addEventListener('close',()=>{
 const v=article.querySelector('video')
 if(v){v.pause();v.removeAttribute('src');v.load()}
})

// Normalized to the 2074 x 4600 page. Crop each tower independently.
function openPlans(start){
 show('<div class="plans"><h2>단지·동호수 배치도</h2><div class="mapNav" role="group" aria-label="배치도 선택"></div><div class="row"><button class="btn" id="mapZoom">확대</button><a class="btn" target="_blank" rel="noopener" href="'+media.pdf+'">전체 PDF 열기<svg class="uiIcon out" aria-hidden="true" viewBox="0 0 24 24"><path d="M6 5H19V18Z"/></svg></a></div><div class="mapWindow"><canvas tabindex="0" role="img"></canvas></div><p id="mapHint" aria-live="polite">배치도를 불러오고 있습니다.</p></div>')
 const frame=$('.mapWindow'),canvas=frame.firstChild,hint=$('#mapHint'),toggle=$('#mapZoom')
 const sheets=[new Image(),new Image()]
 const areas=[[0,0,2074,1430],[0,1630,490,1190],[551,1630,440,1190],[1080,1630,390,1190],[1550,1630,524,1190],[0,2950,655,1210],[677,2950,425,1210],[1120,2950,495,1210],[1638,2950,436,1210]]
 const names=['동호수 전체','단지 전체',...towers.map(([id])=>id+'동')]
 let active=start
 function draw(i){
  active=i
  Array.from($('.mapNav').children).forEach((b,k)=>b.setAttribute('aria-pressed',String(i===k)))
  const sheet=sheets[i===0?0:1]
  if(!sheet.naturalWidth){
   canvas.hidden=true;canvas.style.display='none';toggle.disabled=true
   hint.textContent='배치도를 불러오고 있습니다.'
   sheet.onload=()=>{if(sheets[active===0?0:1]===sheet)draw(active)}
   sheet.onerror=()=>{if(sheets[active===0?0:1]===sheet)hint.textContent='전체 PDF에서 배치도를 확인해 주세요.'}
   sheet.src=i===0?media.units:media.layout
   return
  }
  canvas.hidden=false;canvas.style.display='block';toggle.disabled=false
  const [x,y,w,h]=i===0?[0,0,sheet.naturalWidth,sheet.naturalHeight]:areas[i-1]
  canvas.width=w;canvas.height=h;canvas.getContext('2d').drawImage(sheet,x,y,w,h,0,0,w,h)
  canvas.setAttribute('aria-label',names[i]+' 배치도')
  canvas.style.width='min(100%, '+Math.round(w/h*54)+'svh)'
  frame.style.setProperty('--zoomWidth',w+'px');frame.classList.remove('large')
  frame.scrollTo(0,0);toggle.textContent='확대'
  hint.textContent=names[i]+' · '+(i>1?'★ 오픈발코니 · ☒ 필로티 · 주택형과 범례는 전체 PDF에서 확인하세요.':'동 번호를 선택하면 층별 호수를 볼 수 있습니다.')
 }
 buttons('.mapNav',names,draw)
 $('.mapNav').children[start].click()
 toggle.onclick=canvas.onclick=()=>{
  if(toggle.disabled)return
  if(frame.classList.contains('large'))return draw(active)
  canvas.style.width='';frame.classList.add('large');toggle.textContent='원래 크기'
 }
 canvas.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();toggle.click()}}
}
$('#plan').onclick=()=>openPlans(1)
document.querySelectorAll('[data-units]').forEach(b=>b.onclick=()=>openPlans(0))

;(()=>{
 const rail=$('.welcome .photos'),pager=$('.photoPager'),slides=[...rail.children]
 const position=()=>Math.max(0,Math.min(slides.length-1,Math.round(rail.scrollLeft/rail.clientWidth)||0))
 function updatePhoto(){
  const i=position(),label=slides[i].querySelector('img').alt+'   '+(i+1)+' / '+slides.length
  if(pager.firstElementChild.textContent!==label)pager.firstElementChild.textContent=label
 }
 pager.querySelectorAll('button').forEach((button,i)=>button.onclick=()=>{
  const next=(position()+(i?1:-1)+slides.length)%slides.length
  rail.scrollTo({left:next*rail.clientWidth,behavior:motion.matches?'instant':'smooth'})
 })
 rail.addEventListener('scroll',updatePhoto,{passive:true})
 new ResizeObserver(updatePhoto).observe(rail)
 updatePhoto()
 document.querySelectorAll('a[href="#model"]').forEach(link=>link.addEventListener('click',()=>{$('#model').open=true}))
 if(location.hash==='#model')$('#model').open=true
})()

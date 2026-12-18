const media={"units":"/media/units.webp","above":"/media/above.webp","chairs":"/media/chairs.webp","cloud":"/media/cloud.webp","day":"/media/day.webp","dusk":"/media/dusk.webp","lights":"/media/lights.webp","lounge":"/media/lounge.webp","map":"/media/map.webp","night":"/media/night.webp","path":"/media/path.webp","pine":"/media/pine.webp","shade":"/media/shade.webp","sky":"/media/sky.webp","sunset":"/media/sunset.webp","walk":"/media/walk.webp","afterglowMovie":"/media/afterglow.mp4","afterglow":"/media/afterglow.webp","amber":"/media/amber.webp","autumn":"/media/autumn.webp","azalea":"/media/azalea.webp","bank":"/media/bank.webp","blue":"/media/blue.webp","blush":"/media/blush.webp","bridge":"/media/bridge.webp","canopy":"/media/canopy.webp","cherry":"/media/cherry.webp","courtyard":"/media/courtyard.webp","crimson":"/media/crimson.webp","evening":"/media/evening.webp","flightMovie":"/media/flight.mp4","flight":"/media/flight.webp","flowers":"/media/flowers.webp","fountainMovie":"/media/fountain.mp4","fountain":"/media/fountain.webp","golf":"/media/golf.webp","hills":"/media/hills.webp","layout":"/media/layout.webp","leaves":"/media/leaves.webp","market":"/media/market.webp","mirror":"/media/mirror.webp","moon":"/media/moon.webp","panorama":"/media/panorama.webp","pond":"/media/pond.webp","pdf":"/media/rivercen.pdf","snow":"/media/snow.webp","stroll":"/media/stroll.webp","summer":"/media/summer.webp","twilight":"/media/twilight.webp","waterfront":"/media/waterfront.webp"}
const $=s=>document.querySelector(s), icons={pin:'M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0',apt:'M2 22h20M4 22V6l10-4v20m0-14h6v14M8 9h2m-2 4h2m-2 4h2m7-5h.1M17 16h.1',map:'M2 5l7-3 6 3 7-3v17l-7 3-6-3-7 3zM9 2v17m6-14v17',chat:'M16 13a8 7 0 1 0-11 2l-1 4 5-3m13 0a6 5 0 1 0-4 5l4 1-1-3M6 9h.1m3 0h.1m3 0h.1',leaf:'M5 19C-1 6 13 7 21 2c2 13-5 21-16 17Zm-3 3L16 9M9 16v-5m3 2h4',menu:'M2 6h20M2 12h20M2 18h20',prev:'M15 5l-7 7 7 7',next:'M9 5l7 7-7 7',play:'M8 5v14l11-7z',pause:'M8 5v14M16 5v14'}
const icon=k=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+icons[k]+'"/></svg>'
document.querySelectorAll('[data-i]').forEach(el=>el.innerHTML=icon(el.dataset.i))
$('#menu').onclick=()=>$('nav').classList.toggle('open')
$('nav').onclick=()=>$('nav').classList.remove('open')
document.querySelectorAll('a[href^="https"]').forEach(a=>{a.target='_blank';a.rel='noopener noreferrer'})
const modal=$('dialog'),article=$('article')
$('.close').onclick=()=>modal.close()
function show(html){article.innerHTML=html;modal.showModal()}

$('#copy').onclick=async function(){let a='서울특별시 중랑구 중랑천로 200';try{await navigator.clipboard.writeText(a);this.textContent='복사 완료';setTimeout(()=>this.textContent='주소 복사',1800)}catch{prompt('주소를 복사하세요',a)}}
function buttons(id,labels,fn){labels.forEach((label,i)=>{let b=document.createElement('button');b.className='btn';b.textContent=label;$(id).append(b);b.onclick=()=>{for(let x of $(id).children)x.classList.toggle('selected',x===b);fn(i)};if(!i)b.click()})}
const walkSpots=[
 {title:'중랑체육공원',query:'중화체육공원',text:'이화교 아래 중랑천 둔치를 따라 가볍게 걸어보세요. 지도에는 중화체육공원으로 표시됩니다.',photo:media.blue,position:'50% 78%',credit:'이화교와 중랑천 둔치'},
 {title:'봉화산둘레길',query:'중랑구 봉수대공원',text:'봉수대공원에서 봉화산 마실 둘레길로 들어서세요. 소나무와 참나무 사이를 걷다가 여유에 맞춰 돌아오세요.',photo:'https://gil.seoul.go.kr/common/file/download.do?enc=IfX%2BW1NwCfGHrvRWaavNilpYJaNXOHws6obZQWqpXYw%3D',credit:'서울둘레길 · 봉화산 마실 둘레길',source:'https://gil.seoul.go.kr/trail/view.do?sc_trailSeCd=SE001&sc_trailSn=121'},
 {title:'중랑장미공원',query:'중랑장미공원',text:'중랑천을 따라 장미 터널을 걸어보세요. 꽃이 피는 5월에는 아치마다 다른 색의 장미를 만날 수 있어요.',photo:'https://mediahub.seoul.go.kr/uploads/mediahub/2021/05/KLwcJmtvCySeZNeqVPepULyUPJhSDkLP.JPG',credit:'내 손안에 서울 · ⓒ 정향선'},
 {title:'용마폭포공원',query:'용마폭포공원',text:'용마산 기슭의 바위 절벽과 세 갈래 인공폭포를 둘러보세요. 물줄기를 보려면 방문 전 폭포 가동 시간을 확인하세요.',photo:'https://mediahub.seoul.go.kr/uploads/mediahub/2022/06/qwKojtXrxAmgeHPgbqrSjHsuTqsyboTH.jpg',credit:'내 손안에 서울 · ⓒ 박우영'}
]
const walkSources=["https://m.blog.naver.com/cwopenspace/223430620148","https://m.cafe.daum.net/sindongwha/PIwF/1372?listURI=%2Fsindongwha%2FPIwF","https://mediahub.seoul.go.kr/archives/2001725","https://mediahub.seoul.go.kr/archives/2004745"]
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
 img.onerror=()=>{img.onerror=null;img.src=walkDrawing(i);caption.textContent=img.alt=spot.title+' 안내 그림'}
 img.src=spot.photo
 $('#walkPhoto').replaceChildren(img,caption)
 $('#walkTitle').textContent=spot.title
 $('#route').textContent=spot.text
 $('#walkNaver').href='https://map.naver.com/p/search/'+q
 $('#walkKakao').href='https://map.kakao.com/?q='+q
 $('#walkMore').href=walkSources[i]
 Array.from($('#walk').children).forEach((b,k)=>b.setAttribute('aria-pressed',String(k===i)))
}
buttons('#walk',['10분','20분','30분','40분'],chooseWalk)
Array.from($('#walk').children).forEach((b,k)=>b.setAttribute('aria-pressed',String(k===0)))
const kinds=['전체','자유 이야기','생활 정보','나눔','소모임'],esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
let posts=[],filter=0,ready=false
function render(){
const list=$('.list');list.innerHTML=''
if(!filter){let guide=document.createElement('button');guide.innerHTML='<span>이용 안내</span><strong>처음 오셨나요? 주민 게시판 이용 방법</strong>＋';guide.onclick=()=>show('<h2>이웃과 이야기 나누기</h2><p>소소한 일상은 자유 이야기, 동네 소식은 생활 정보에 적어 주세요. 나눔이나 소모임을 제안할 때는 개인 연락처 대신 공개된 장소와 시간을 활용하세요.</p><p>이 게시판은 입주민 인증을 받지 않습니다. 글을 쓴 브라우저에 삭제 키가 저장되며, 브라우저 데이터를 지우면 직접 삭제하기 어려울 수 있습니다.</p>');list.append(guide)}
let visible=posts.filter(p=>!filter||p.kind===kinds[filter])
for(const p of visible){let b=document.createElement('button');b.innerHTML='<span>'+esc(p.kind)+'</span><strong>'+esc(p.title)+'</strong><small>'+new Date(p.stamp).toLocaleDateString('ko-KR',{timeZone:'Asia/Seoul'})+'</small>';b.onclick=()=>{let key=localStorage.getItem(p.id);show('<h2>'+esc(p.title)+'</h2><small>'+esc(p.kind)+' · '+esc(p.nickname)+'</small><p>'+esc(p.body)+'</p>'+(key?'<button class="btn" id="remove">내 글 삭제</button>':''));if(key)$('#remove').onclick=async()=>{if(!confirm('이 글을 삭제할까요?'))return;try{await api('DELETE',{id:p.id,key});localStorage.removeItem(p.id);modal.close();refresh()}catch{alert('삭제하지 못했습니다. 다시 시도해 주세요.')}}};list.append(b)}
if(ready&&!visible.length)list.insertAdjacentHTML('beforeend','<p>아직 등록된 글이 없습니다. 첫 이야기를 남겨 보세요.</p>')
}
buttons('#filters',kinds,i=>{filter=i;render()})
async function api(method='GET',obj){let r=await fetch('/posts',{method,headers:{'Content-Type':'application/json'},body:JSON.stringify(obj)});if(!r.ok)throw Error();return r.json()}
async function refresh(){try{posts=await api();ready=true;render()}catch{$('.list').insertAdjacentHTML('beforeend','<p>게시글을 불러오지 못했습니다. <button onclick="location.reload()">새로고침</button></p>')}}
refresh()
$('#write').onclick=()=>{
show('<h2>이웃에게 글쓰기</h2><form><label>분류<select name="kind">'+kinds.slice(1).map((k,i)=>'<option '+(i+1===filter?'selected':'')+'>'+k+'</option>').join('')+'</select></label><label>별명<input required name="nickname" maxlength="16"></label><label>제목<input required name="title" maxlength="70"></label><label>내용<textarea required maxlength="1500" name="body"></textarea></label><p>사이트 이용자에게 공개됩니다. 개인정보는 제외해 주세요. 작성한 브라우저에서 삭제할 수 있습니다.</p><button class="btn solid">등록하기</button><p role="alert"></p></form>')
$('form').onsubmit=async e=>{e.preventDefault();let form=e.target,obj=Object.fromEntries(new FormData(form));if(Object.values(obj).some(v=>!v.trim()))return $('[role=alert]').textContent='모든 항목을 입력해 주세요.';form.querySelector('button').disabled=true;try{obj.id=crypto.randomUUID();obj.key=crypto.randomUUID();localStorage.setItem(obj.id,obj.key);await api('POST',obj);modal.close();$('#filters button').click();await refresh()}catch{$('[role=alert]').textContent='저장하지 못했습니다. 연결과 브라우저 저장 권한을 확인하세요.'}finally{form.querySelector('button').disabled=false}}
}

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
function facade(n,bays,shade,end){
 const key=[n,bays,shade,end].join()
 if(surfaces.has(key))return surfaces.get(key)
 const tile=document.createElement('canvas'),p=tile.getContext('2d')
 tile.width=bays*32;tile.height=n*24
 p.fillStyle='#eff1ec';p.fillRect(0,0,tile.width,tile.height)
 for(let j=0;j<bays;j++){
  const x=j*32,dark=!end&&(j===1||j===2)
  p.fillStyle=dark?'#56616e':end?'#e1e4e5':'#bec8cd'
  p.fillRect(x+3,5,26,n*24)
  for(let i=0;i<n;i++){
   const y=i*24
   p.fillStyle=i>=n-3?'#606975':dark?'#465362':end?'#dee2e2':'#cdd4d5'
   p.fillRect(x,y+4,32,22)
   if(end&&j!==1)continue
   const a=end?11:4,b=end?10:24
   p.fillStyle=['#526474','#344451','#657886','#405264'][(i*13+j*3+i*j)%4]
   p.fillRect(x+a,y+7,b,14)
   p.fillStyle='#192e40';p.fillRect(x+a,y+7,b,2)
   p.fillStyle='#ffffff99';p.fillRect(x+16,y+8,1,13)
   if(!end){p.fillRect(x+4,y+17,24,1);p.fillRect(x+4,y+20,24,1)}
  }
  p.fillStyle=dark?'#83909a':'#fcfcfa';p.fillRect(x,0,3,n*24)
 }
 p.fillStyle='#f9f9f6';p.fillRect(0,0,tile.width,6)
 p.fillStyle='rgba(30,47,72,'+shade+')';p.fillRect(0,0,tile.width,tile.height)
 surfaces.set(key,tile);return tile
}
let angle,zoom,tx,ty,tz,view,auto=false,drag=null
function paint(){
 const w=cv.clientWidth,h=cv.clientHeight,d=Math.min(devicePixelRatio,2)
 if(!w||!h)return
 if(cv.width!==Math.round(w*d)||cv.height!==Math.round(h*d)){cv.width=Math.round(w*d);cv.height=Math.round(h*d)}
 g.setTransform(d,0,0,d,0,0)
 const c=Math.cos(angle),s=Math.sin(angle)
 const far=Math.max(0,Math.min(1,(.86-zoom)/.78))
 const tilt=(view===0?.71:.56)*(1-far)+(w<550?.96:.82)*far,up=Math.sqrt(1-tilt*tilt)
 const narrow=view===0&&w/h<1.8
 const base=Math.min((w-20)/(narrow?325:278),(h-91)/(view===0?194:232))
 const fit=Math.min((w-22)/(1.4*(1697*Math.abs(c)+1253*Math.abs(s))),(h-108)/(tilt*1.4*(1253*Math.abs(c)+1697*Math.abs(s))))
 const u=zoom>=.86?base*zoom:base*.86*Math.pow(fit/(base*.86),far)
 const cx=(tx-(narrow?28:0))*(1-far)-49*far,cy=ty*(1-far)-39*far,cz=tz*(1-far)
 function point(x,y,z=0){return [w/2+((x-cx)*c-(y-cy)*s)*u,h/2+(((x-cx)*s+(y-cy)*c)*tilt-(z-cz)*up)*u]}
 function path(a){g.beginPath();for(const v of a)g.lineTo(...point(...v))}
 function poly(col,...a){path(a);g.fillStyle=col;g.fill()}
 function rect(col,x,y,l,b){poly(col,[x,y],[x+l,y],[x+l,y+b],[x,y+b])}
 function line(col,width,...a){path(a);g.lineWidth=Math.max(.45,width*u);g.strokeStyle=col;g.stroke()}
 function oval(col,x,y,z,r,q=tilt){g.fillStyle=col;g.beginPath();g.ellipse(...point(x,y,z),r*u,r*u*q,0,0,7);g.fill()}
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
 const fields=[[750,484],[699,521],[766,561],[712,588]].map(v=>map(...v))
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
 const riverside=river.filter(([,y])=>y>397&&y<913).map(([x,y])=>map(x+56+1.6*Math.sin(y/19),y))
 const shift=dx=>river.map(([x,y])=>[x+dx,y])
 {
  const road=(col,size,pts)=>line(col,size*1.4,...pts.map(v=>map(...v)))
  g.save();g.lineJoin='round';g.lineCap='round'
  g.fillStyle='#f6f3ec';g.fillRect(0,0,w,h)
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
  for(const dx of [-48,48]){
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
  // Sports pitches on opposite banks
  for(const [X,Y] of fields){
   rect('#f6ecd3',X-13,Y-33,26,66);rect('#569a70',X-11,Y-31,22,62)
   line('#fff',1,[X-11,Y],[X+11,Y]);oval('#faf7e8',X,Y,0,5);oval('#569a70',X,Y,0,4)
  }
  // Bonghwasan relief, with an irregular wooded ridge and nested slopes.
  const rings=[]
  for(let k=0;k<=8;k++){
   const ring=[],r=1-k/9
   for(let j=0;j<32;j++){
    const a=j*Math.PI/16,b=r*(1+.08*Math.cos(5*a)+.06*Math.sin(9*a))
    ring.push(map(1384+275*b*Math.cos(a)-80*b*Math.sin(a),309+294*b*Math.sin(a),112*(1-r)))
   }
   rings.push(ring)
  }
  poly('#bed6a6',...rings[0])
  const faces=[]
  for(let k=1;k<rings.length;k++)for(let j=0;j<32;j++){
   const n=(j+1)%32,A=rings[k-1][j],B=rings[k-1][n]
   faces.push([A[0]*s+A[1]*c,[A,B,rings[k][n],rings[k][j]],'hsl(102 29% '+(72-k*2+7*Math.sin(j*Math.PI/16-1))+ '%)'])
  }
  faces.sort((a,b)=>a[0]-b[0]).forEach(([,v,col])=>{poly(col,...v);line(col,.85,...v,v[0])})
  poly('#6b985f',...rings[8])
  // Small groups of residential buildings at neighbourhood scale.
  for(const [X,Y] of [[397,560],[282,820],[367,122],[863,410],[928,834],[1220,608],[1440,760],[1120,1158],[807,935],[223,710],[1065,316],[451,1080]]){
   for(let i=0;i<6;i++){
    const [x,y]=map(X+i%3*28,Y+Math.floor(i/3)*29)
    const H=21+random()*35
    obj(x,y,()=>box(x,y,0,28,13,H,-.15,['#fffef8','#dae0e0','#b2c0c4']))
   }
  }
  g.restore()
  pins.push([884,654,96,'리버센','#6c2b18'],[1040,644,0,'⑦ 중화역','#676616'],[515,687,0,'① 신이문역','#214c88'],
   [1298,965,0,'경의중앙선 상봉역','#126e68'],[1326,1030,0,'⑦ 상봉역','#676616'],
   [750,487,0,'중화체육공원','#376743'],[699,521,0,'이문수변공원','#376743'],
   [745,703,22,'이화교','#49535b'],[1384,309,112,'봉화산','#376743'],[698,288,0,'중랑천','#13698d'])
  if(w>620)pins.push([972,195,0,'⑦ 먹골역','#676616'],[930,1057,0,'경의중앙선 중랑역','#126e68'])
 }
 rect('#dedbd0',-99,-59,193,118)
 rect('#96b87e',-95,-55,185,110)
 rect('#e0ddce',-92,-52,179,104)
 rect('#9cbc81',-89,-49,173,98)
 for(const x of [-49,1,48])line('#efe9d9',4,[x,-56],[x-3,0],[x,52])
 const walk=[[-98,-9],[-74,-7],[-51,-10],[-30,-8],[0,-9],[34,-18],[62,-17],[93,-15]]
 line('#f3ebda',5,...walk)
 const gardenPath=[[-97,11],[-73,15],[-50,14],[-24,10],[1,11],[38,0],[47,-12]]
 line('#eee6d7',4,...gardenPath)
 const curve=[[36,59],[39,44],[46,31],[60,22],[77,18],[94,18]]
 const southEdge=[[-94,50],[-75,55],[-52,52],[-26,55],[-8,51],[13,55],[32,53],...curve.slice(1).map(([x,y])=>[x-3,y-3])]
 poly('#d8d6ca',...curve,[94,59])
 line('#697d71',1,...curve)
 line('#9bbc83',5,...southEdge)
 oval('#bf826a',69,41,0,14);oval('#708c99',69,41,0,12)
 for(const [x,y,r] of [[-70,3,10],[18,-4,7]]){
  oval('#e8d7ae',x,y,0,r+2);oval('#659eaf',x,y,0,r+1);oval('#75af5d',x,y,0,r)
  for(let j=-1;j<=1;j++)obj(x+j*4,y,()=>{line('#cc8b57',.6,[x+j*4,y],[x+j*4,y,3]);oval(j?'#e9aa46':'#cd6252',x+j*4,y,3,1.9)})
 }
 function tree(x,y,r){
  const col=['#496e49','#5f8551','#759954','#8eaa5d'][Math.floor(random()*4)]
  oval('#263f3838',x+1,y+1,0,r*1.3)
  obj(x,y,()=>{
   line('#665541',.32,[x,y],[x,y,r*1.8])
   oval(col,x,y,r*1.75,r,1.2);oval('#e0ed9d40',x-r*.22,y,r*2.23,r*.71,.86)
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
  const clear=(x,y)=>Math.abs(y-68)>14&&!fields.some(([a,b])=>Math.abs(x-a)<17&&Math.abs(y-b)<37)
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
  belt(gardenPath.map(([x,y])=>[x,y+4]),4,2,1.65,x=>x<40&&Math.abs(x+51)>3&&Math.abs(x)>3)
 }
 // Water garden, pavilion and shade sculpture
 for(let i=0;i<3;i++)for(let j=0;j<6;j++)oval(['#ece4d3','#7cb1ac','#548f92'][i],-42+j*4,2*Math.sin(j),0,6-i*.65)
 for(let x of [-41,-35,-29])obj(x,0,()=>{
  oval('#bde4dd',x,0,0,1.25)
  for(let i=-3;i<=3;i++)line('#f5ffffcc',.16,[x+i*.22,0,.15],[x+i*.07,0,1.9-Math.abs(i)*.37])
 })
 obj(-18,1,()=>{line('#fafafa',.75,[-18,1],[-18,1,4]);oval('#e57737',-18,1,4,3.5);oval('#fff9ed',-18,1,4.15,3.1)})
 function box(x,y,z,L,B,H,a,colors,n=0){
  const C=Math.cos(a),S=Math.sin(a)
  const P=(l,b,k=z)=>[x+C*l-S*b,y+S*l+C*b,k]
  const A=L/2,D=B/2,Z=z+H
  const X=Math.sin(angle+a)>0?A:-A,Y=Math.cos(angle+a)>0?D:-D
  function wall(v,t,end){
   const V=[...v.slice(0,2),Z],T=[...t.slice(0,2),Z]
   if(!n){poly(colors[end?2:1],v,t,T,V);return}
   const tex=facade(n,end?3:Math.max(3,Math.round(L/3)),end?.24:Y>0?.03:.14,end)
   const [i,j]=point(...V),[k,l]=point(...T)
   if(Math.abs(i-k)<.01)return
   g.save();g.transform((k-i)/tex.width,(l-j)/tex.width,0,H*up*u/tex.height,i,j)
   g.drawImage(tex,0,0);g.restore()
  }
  wall(P(-A,Y),P(A,Y),false);wall(P(X,-D),P(X,D),true)
  poly(colors[0],P(-A,-D,Z),P(A,-D,Z),P(A,D,Z),P(-A,D,Z))
 }
 const ivory=['#fffef8','#e4e6e5','#abb5bd'],solar=['#334452','#485263','#263746']
 obj(-43,-6,()=>{
  box(-43,-6,0,9,5,6,0,['#e8ece8','#435c60','#304342'])
  for(let i=-4;i<=4;i+=2)box(-43+i,-6,0,.2,5.15,6,0,ivory)
  for(let z of [3,6])box(-43,-6,z,9.6,5.6,.36,0,ivory)
 })
 // The arch spans the stream south of the complex.
 for(let y of [61,75])for(let j=0;j<28;j++){
  const v=t=>[-229+t*2.5,y,19*Math.sin(t*Math.PI/28)]
  obj(-229+j*2.5,y,()=>{line('#f0f5f6',1.15,v(j),v(j+1));if(j%2===0)line('#f0f5f6',.27,v(j),v(j).slice(0,2))})
 }
 for(const [x,y,name] of [[-187,-16,'중랑천'],[-190,88,'이화교'],[-27,7,'수경 정원']]){
  if(view===2||view===0&&name!=='중랑천'||view===1&&name!=='수경 정원'||view>=2&&name==='수경 정원')continue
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
   poly('#26384524',[X-6,Y-5],[X+6,Y-5],[X+6+H*.23,Y+H*.15],[X-3+H*.23,Y+H*.15])
   obj(X,Y,()=>{
    box(X,Y,0,L,B,H,a,ivory,n)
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
 queue.sort((a,b)=>a[0]-b[0]).forEach(o=>o[1]())
 g.font='600 '+(w<550?9:12)+'px sans-serif';g.textAlign='center';g.textBaseline='middle'
 if(regional){
  const compact=w<600,occupied=[]
  const bounds=cv.getBoundingClientRect()
  for(const el of viewer.querySelectorAll('.tools,.zooms,#places,#exit:not([hidden])')){
   const b=el.getBoundingClientRect()
   occupied.push([b.left-bounds.left-3,b.top-bounds.top-3,b.right-bounds.left+3,b.bottom-bounds.top+3])
  }
  g.font='bold '+(compact?11:13)+'px sans-serif';g.textAlign='center';g.textBaseline='middle'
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
 if(auto&&inView)spinRequest=requestAnimationFrame(spin)
}
function setSpin(enabled){
 auto=enabled
 $('#orbit').textContent=auto?'Ⅱ 회전 정지':'▷ 자동 회전'
 syncSpin()
}
function stopSpin(){setSpin(false)}
function spin(t){
 if(!auto||!inView)return
 if(t-frame>40){angle+=.008;paint();frame=t}
 spinRequest=requestAnimationFrame(spin)
}
$('#orbit').onclick=()=>setSpin(!auto)
buttons('#places',['단지 전경','정원','산책로','물가','주변 지도'],i=>{stopSpin();view=i===4?0:i;[tx,ty,tz,zoom,angle]=[[-20,1,38,1,-.32],[-32,0,2,8,.25],[-126,0,3,3.5,-1.46],[-191,52,5,2.15,-.42],[-20,1,38,.08,0]][i];paint()})
$('#reset').onclick=()=>$('#places button').click()
function scale(n){if(n<1&&zoom<=.08)return
 const next=zoom<=1&&n<1||zoom<.86?zoom+(n<1?-1:1)*(Math.abs(n-1)>.15?.16:.08):zoom*n
 if(next<=.081){$('#places button:last-child').click();return}
 zoom=Math.min(10,next)
 if(zoom<.86&&view!==0){view=0;tx=-20;ty=1;tz=38}
 if(view===0)Array.from($('#places').children).forEach((el,k)=>el.classList.toggle('selected',k===(zoom<.86?4:0)))
 paint()}
$('#plus').onclick=()=>scale(1.22);$('#minus').onclick=()=>scale(.82);$('#turn').onclick=()=>{angle+=Math.PI/4;paint()}
cv.onwheel=e=>{e.preventDefault();scale(e.deltaY>0?.91:1.1)}
cv.onpointerdown=e=>{stopSpin();cv.setPointerCapture(e.pointerId);drag=[e.clientX,angle]}
cv.onpointermove=e=>{if(drag){angle=drag[1]+(e.clientX-drag[0])*.009;paint()}}
cv.onlostpointercapture=()=>drag=null
cv.onkeydown=e=>{if(e.key.startsWith('Arrow')){e.preventDefault();if(['ArrowUp','ArrowDown'].includes(e.key))scale(e.key==='ArrowUp'?1.1:.91);else{angle+=e.key==='ArrowLeft'?-.1:.1;paint()}}}
$('#wide').onclick=$('#exit').onclick=()=>{let full=viewer.classList.toggle('full');$('#exit').hidden=!full;document.body.style.overflow=full?'hidden':'';paint()}
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&viewer.classList.contains('full'))$('#exit').click()})
new ResizeObserver(paint).observe(cv)
new IntersectionObserver(([entry])=>{
 inView=entry.isIntersecting
 syncSpin()
}).observe(cv)
setSpin(true)
const subjects=[
['단지 전경',['sky','중랑천과 리버센을 한눈에'],['above','하늘에서 본 여덟 개 동']],
['수경 정원',['pine','소나무 아래 분수'],['shade','연못 옆 그늘 쉼터'],['chairs','정원의 빨간 의자'],['lounge','창가에 앉아 보는 정원'],['dusk','해 질 무렵의 연못']],
['중랑천',['day','맑은 날의 이화교'],['sunset','중랑천에 내려앉은 노을'],['cloud','다리 위로 번지는 저녁빛'],['lights','불빛이 흐르는 이화교']],
['정원 산책',['azalea','꽃길 너머 리버센'],['flowers','소나무와 화단'],['stroll','정원으로 가는 길'],['courtyard','동 사이 산책로'],['pond','물가의 소나무'],['canopy','분수 옆 쉼터']],
['강변에서 본 단지',['twilight','구름 사이로 켜진 불빛'],['bank','건너편에서 본 리버센'],['bridge','다리에서 본 야경'],['evening','불 밝힌 외벽']],
['강변 풍경',['blush','봄 저녁의 구름'],['crimson','한여름의 붉은 노을'],['mirror','강물에 비친 하늘'],['waterfront','가을 낮의 중랑천']],
['우리 동네',['hills','멀리서 본 단지'],['panorama','산에서 바라본 중랑구'],['golf','실내 골프 연습장'],['market','저녁 장터']],
['야경',['night','물에 비친 정원의 불빛'],['path','산책로를 밝히는 조명'],['walk','나무 사이로 이어지는 길']],
['스카이뷰',['map','중랑천에서 중화역까지 · 네이버 지도']]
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
    b.onclick=()=>openImage(pic.id,album)
    tiles.appendChild(b)
  }
}
subjects.forEach(([name],i)=>{const b=document.createElement('button');b.textContent=name;b.onclick=()=>displayGroup(i);tabs.append(b)})
let showing=[]
function openImage(id,group=entries){
  showing=group;focusPic=group.findIndex(p=>p.id===id)
  show('<div class="light"><div class="photoSpace"><img id="enlarged" alt=""></div><div class="row"><button id="before" aria-label="이전 사진">‹</button><div aria-live="polite"><strong id="titlePic"></strong><br><small id="counter"></small></div><button id="after" aria-label="다음 사진">›</button></div></div>')
  $('#before').onclick=()=>step(-1);$('#after').onclick=()=>step(1)
  $('#before').hidden=$('#after').hidden=group.length<2
  $('#enlarged').onclick=()=>$('.photoSpace').classList.toggle('magnify')
  let start
  $('#enlarged').ontouchstart=e=>start=e.touches[0].clientX
  $('#enlarged').ontouchend=e=>{let dx=e.changedTouches[0].clientX-start;if(Math.abs(dx)>60&&!$('.photoSpace').classList.contains('magnify'))step(dx>0?-1:1)}
  step(0)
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
document.querySelectorAll('[data-photo]').forEach(b=>{const k=b.dataset.photo;b.querySelector('img').src=urlFor(k);b.onclick=()=>openImage(k)})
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
 panel.replaceChildren(...photos.map(p=>cover(p.id,i?p.label:p.season+' · '+p.label.split(' · ')[1],()=>openImage(p.id,group))))
 Array.from($('#months').children).forEach((b,k)=>b.setAttribute('aria-pressed',String(i===k)))
})
$('#months button').click()
for(const [id,label] of [['flight','하늘에서 본 단지 · 18초'],['fountain','정원 산책 · 11초'],['afterglow','중랑천 노을 · 17초']]){
 const b=cover(id,label,()=>{
  show('<figure class="light" style="margin:0"><video controls playsinline preload="none"></video><figcaption></figcaption></figure>')
  const v=article.querySelector('video')
  v.poster=media[id];v.src=media[id+'Movie'];v.setAttribute('aria-label',label)
  article.querySelector('figcaption').textContent=label+' · 소리 없는 영상'
  v.play().catch(()=>{})
 })
 b.setAttribute('aria-label',label+' 영상 재생');$('#reels').append(b)
}
modal.addEventListener('close',()=>{
 const v=article.querySelector('video')
 if(v){v.pause();v.removeAttribute('src');v.load()}
})

// Normalized to the 2074 x 4600 page. Crop each tower independently.
function openPlans(start){
 show('<div class="plans"><h2>단지·동호수 배치도</h2><div class="mapNav" role="group" aria-label="배치도 선택"></div><div class="row"><button class="btn" id="mapZoom">확대</button><a class="btn" target="_blank" rel="noopener" href="'+media.pdf+'">전체 PDF 열기 ↗</a></div><div class="mapWindow"><canvas tabindex="0" role="img"></canvas></div><p id="mapHint" aria-live="polite">배치도를 불러오고 있습니다.</p></div>')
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

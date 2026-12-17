const media={"above":"/media/above.webp","chairs":"/media/chairs.webp","cloud":"/media/cloud.webp","day":"/media/day.webp","dusk":"/media/dusk.webp","lights":"/media/lights.webp","lounge":"/media/lounge.webp","map":"/media/map.webp","night":"/media/night.webp","path":"/media/path.webp","pine":"/media/pine.webp","shade":"/media/shade.webp","sky":"/media/sky.webp","sunset":"/media/sunset.webp","walk":"/media/walk.webp"}
const $=s=>document.querySelector(s), icons={pin:'M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0',apt:'M2 22h20M4 22V6l10-4v20m0-14h6v14M8 9h2m-2 4h2m-2 4h2m7-5h.1M17 16h.1',map:'M2 5l7-3 6 3 7-3v17l-7 3-6-3-7 3zM9 2v17m6-14v17',chat:'M16 13a8 7 0 1 0-11 2l-1 4 5-3m13 0a6 5 0 1 0-4 5l4 1-1-3M6 9h.1m3 0h.1m3 0h.1',leaf:'M5 19C-1 6 13 7 21 2c2 13-5 21-16 17Zm-3 3L16 9M9 16v-5m3 2h4',menu:'M2 6h20M2 12h20M2 18h20',prev:'M15 5l-7 7 7 7',next:'M9 5l7 7-7 7',play:'M8 5v14l11-7z',pause:'M8 5v14M16 5v14'}
const icon=k=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+icons[k]+'"/></svg>'
document.querySelectorAll('[data-i]').forEach(el=>el.innerHTML=icon(el.dataset.i))
$('#menu').onclick=()=>$('nav').classList.toggle('open')
$('nav').onclick=()=>$('nav').classList.remove('open')
document.querySelectorAll('a[href^="https"]').forEach(a=>{a.target='_blank';a.rel='noopener noreferrer'})
const modal=$('dialog'),article=$('article')
$('.close').onclick=()=>modal.close()
function show(html){article.innerHTML=html;modal.showModal()}
$('#plan').onclick=()=>show('<h2>단지배치도</h2><a href="https://www.skview.co.kr/upload/apt/info/1667520618291.jpg" target="_blank" rel="noreferrer"><img style="width:100%" referrerpolicy="no-referrer" src="https://www.skview.co.kr/upload/apt/info/1667520618291.jpg" alt="단지배치도 원본 열기" onerror="this.hidden=true"></a><p>SK VIEW 단지정보에서 ‘단지배치도’를 선택하면 동 위치를 확대해 볼 수 있습니다.</p><a class="btn solid" href="https://www.skview.co.kr/html/info/?dp1=movein&dp2=ing&dp3=info&idx=242" target="_blank" rel="noreferrer">SK VIEW 단지정보 ↗</a>')
$('#copy').onclick=async function(){let a='서울특별시 중랑구 중랑천로 200';try{await navigator.clipboard.writeText(a);this.textContent='복사 완료';setTimeout(()=>this.textContent='주소 복사',1800)}catch{prompt('주소를 복사하세요',a)}}
function buttons(id,labels,fn){labels.forEach((label,i)=>{let b=document.createElement('button');b.className='btn';b.textContent=label;$(id).append(b);b.onclick=()=>{for(let x of $(id).children)x.classList.toggle('selected',x===b);fn(i)};if(!i)b.click()})}
buttons('#walk',['10분','20분','40분'],i=>$('#route').textContent=['중랑천 산책로에서 5분만 걷고 돌아오세요. 물 위에 비친 하늘을 한 장 담아 보세요.','산책로를 따라 10분을 걸은 뒤 돌아오세요. 갈 때 들은 새소리가 돌아올 때도 들리나요?','한 방향으로 20분, 같은 길로 20분을 걸어 보세요. 다음 산책 때 다시 찾고 싶은 풍경을 기억해 두세요.'][i])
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
let angle=.36,zoom=1,tx=0,ty=0,tz=3,auto=false,drag=null
function paint(){
const w=cv.clientWidth,h=cv.clientHeight,d=Math.min(devicePixelRatio,2)
if(!w||!h)return
if(cv.width!==Math.round(w*d)||cv.height!==Math.round(h*d)){cv.width=Math.round(w*d);cv.height=Math.round(h*d)}
g.setTransform(d,0,0,d,0,0)
let c=Math.cos(angle),s=Math.sin(angle),u=Math.min(w/39,h/25)*zoom
let point=(x,y,z=0)=>[w/2+((x-tx)*c-(y-ty)*s)*u,h*.51+((x-tx)*s*.53+(y-ty)*c*.53-(z-tz)*.848)*u]
function poly(color,...a){g.fillStyle=color;g.beginPath();for(let v of a)g.lineTo(...point(...v));g.closePath();g.fill()}
function rect(col,x,y,a,b,z=0){poly(col,[x,y,z],[x+a,y,z],[x+a,y+b,z],[x,y+b,z])}
function oval(col,x,y,z,r,q=.53){g.fillStyle=col;g.beginPath();g.ellipse(...point(x,y,z),r*u,r*u*q,0,0,7);g.fill()}
function block(x,y,z,a,b,k,roof,front,side){
let X=x+(s>0?a:0),Y=y+(c>0?b:0)
poly(front,[x,Y,z],[x+a,Y,z],[x+a,Y,z+k],[x,Y,z+k])
poly(side,[X,y,z],[X,y+b,z],[X,y+b,z+k],[X,y,z+k])
rect(roof,x,y,a,b,z+k)
}
let queue=[]
function obj(x,y,f){queue.push([x*s+y*c,f])}
let seed=374
function random(){seed=seed*16807%2147483647;return seed/2147483647}
g.fillStyle='#b6d792';g.fillRect(0,0,w,h)
for(let i=0;i<320;i++)oval(i%2?'#c3df99':'#afd182',random()*90-45,random()*74-37,0,.5+random()*2)
rect('#8acfc5',-70,11,140,9);rect('#6ebcca',-70,12,140,7)
for(let i=0;i<160;i++)rect('#a2deda',random()*62-31,11+random()*9,random()*2,.06)
rect('#f6e4bc',-70,8.5,140,1.65);rect('#d2b48d',-70,8.5,140,.12)
rect('#8d9fa0',-17,-13,34,20);rect('#e6dac0',-16,-12,32,18);rect('#a5cf7a',-15.4,-11.4,30.8,16.8)
for(let x of [-10,0,10])rect('#f8e5bf',x-1,-12,2,21)
for(let y of [-5,2.7])rect('#f9e6bf',-16,y,32,1.5)
for(let x=-16;x<16;x+=2)rect('#fff5db',x,6.42,1,.09)
for(let x=-1;x<1;x+=.36)rect('#fff',x,6,.2,1)
for(let x=-24;x<26;x+=2)for(let y of [-15,7.8,10.6,21]){
if(Math.abs(x)<1)continue
tree(x+random()*.7,y,.5+random()*.55)
}
function tree(x,y,r){
let tone=random(),col=tone<.3?'#63984a':tone<.7?'#44835b':'#86ac42'
oval('#49674040',x+.36,y+.18,0,r*1.22)
obj(x,y,()=>{block(x-.08,y-.08,0,.16,.16,1.6*r,'#875b35','#916137','#704730');oval(col,x,y,1.85*r,r,1.15);oval('#ffffff26',x-.14*r,y,2.3*r,r*.69,.78)})
}
for(let i=0;i<50;i++){let x=random()*32-16,y=random()*14-11.5;if(Math.abs(x)>1.7&&Math.abs(x%10)>1.6&&y<2.2&&Math.abs(y+4)>1)tree(x,y,.35+random()*.43)}
for(let [x,y,H] of [[-13,-9,10],[-6,-9,13],[2,-9,12],[10,-9,11],[-13,-1,9],[-7,-1,8],[7,-1,9],[13,-1,8]]){
poly('#405f5a33',[x-2,y-1],[x+2,y-1],[x+5,y+3],[x+1,y+3])
obj(x,y,()=>{
block(x-2,y-1.2,0,4,2.4,H,'#fffef1','#faf4dc','#b8c5bf')
let Y=y+Math.sign(c)*1.2,X=x+Math.sign(s)*2
for(let i=0;i<H;i++){
for(let j=0;j<5;j++){let q=x-1.8+j*.75;poly(j===2?'#577181':'#83a9b7',[q,Y,i+.26],[q+.53,Y,i+.26],[q+.53,Y,i+.86],[q,Y,i+.86])}
for(let j=0;j<2;j++){let q=y-.92+j*1.22;poly('#597b86',[X,q,i+.22],[X,q+.52,i+.22],[X,q+.52,i+.86],[X,q,i+.86])}}
block(x-2.06,y-1.26,H,4.12,2.52,.19,'#f7f7e9','#d5c4aa','#8d9e9c')
block(x-.8,y-.72,H+.19,1.6,1.44,.59,'#fffef3','#dfd8bf','#9aacaf')
})
}
oval('#f7dfb5',0,0,0,4.3);oval('#8dc9be',0,0,0,3.3);oval('#63adc1',0,0,0,2.85)
for(let i=0;i<3;i++)oval('#c0e9dd',0,0,.06+i*.15,1.4-i*.45)
for(let x of [-4,4]){tree(x,1,.95);tree(x,-2,.66);obj(x,2.5,()=>block(x-1,2.2,0,2,.46,.43,'#ce8e48','#9f6732','#87562e'))}
for(let i=0;i<12;i++){let x=i*2.85-16,y=i%2?9.3:3.55;obj(x,y,()=>{oval('#5b674752',x,y,0,.34);block(x-.14,y-.13,0,.28,.26,.48,'#324d60','#354759','#24384a');oval(['#ef8040','#f9bb3b','#407c94'][i%3],x,y,.65,.25,1.3);oval('#edb781',x,y,1,.22,1);oval('#503f2e',x,y,1.13,.23,.69)})}
queue.sort((a,b)=>a[0]-b[0]).forEach(o=>o[1]())
}
function stopSpin(){auto=false;$('#orbit').textContent='▷ 자동 회전'}
let frame=0
function spin(t){if(!auto)return;if(t-frame>40){angle+=.008;paint();frame=t}requestAnimationFrame(spin)}
$('#orbit').onclick=()=>{if(auto)return stopSpin();auto=true;$('#orbit').textContent='Ⅱ 회전 정지';requestAnimationFrame(spin)}
buttons('#places',['단지 전경','정원','산책로','물가'],i=>{stopSpin();[tx,ty,tz,zoom,angle]=[[0,0,3,1,.36],[0,1,1,2.4,.12],[1,8.8,1,2.1,-.22],[0,12,1,1.65,.31]][i];paint()})
$('#reset').onclick=()=>$('#places button').click()
function scale(n){zoom=Math.min(4,Math.max(.55,zoom*n));paint()}
$('#plus').onclick=()=>scale(1.22);$('#minus').onclick=()=>scale(.82);$('#turn').onclick=()=>{angle+=Math.PI/4;paint()}
cv.onwheel=e=>{e.preventDefault();scale(e.deltaY>0?.91:1.1)}
cv.onpointerdown=e=>{stopSpin();cv.setPointerCapture(e.pointerId);drag=[e.clientX,angle]}
cv.onpointermove=e=>{if(drag){angle=drag[1]+(e.clientX-drag[0])*.009;paint()}}
cv.onlostpointercapture=()=>drag=null
cv.onkeydown=e=>{if(e.key.startsWith('Arrow')){e.preventDefault();if(['ArrowUp','ArrowDown'].includes(e.key))scale(e.key==='ArrowUp'?1.1:.91);else{angle+=e.key==='ArrowLeft'?-.1:.1;paint()}}}
$('#wide').onclick=$('#exit').onclick=()=>{let full=viewer.classList.toggle('full');$('#exit').hidden=!full;document.body.style.overflow=full?'hidden':'';paint()}
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&viewer.classList.contains('full'))$('#exit').click()})
new ResizeObserver(paint).observe(cv)
const subjects=[
['단지 전경',['sky','중랑천과 리버센을 한눈에'],['above','하늘에서 본 여덟 개 동']],
['수경 정원',['pine','소나무 아래 분수'],['shade','연못 옆 그늘 쉼터'],['chairs','정원의 빨간 의자'],['lounge','창가에 앉아 보는 정원'],['dusk','해 질 무렵의 연못']],
['중랑천',['day','맑은 날의 이화교'],['sunset','중랑천에 내려앉은 노을'],['cloud','다리 위로 번지는 저녁빛'],['lights','불빛이 흐르는 이화교']],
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

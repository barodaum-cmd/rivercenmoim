import {readFileSync as read,writeFileSync} from 'node:fs'
let js=read('app.js','utf8').replaceAll(/\/media\/[a-z]+\.(webp|pdf|mp4)/g,p=>'data:'+(p.endsWith('.pdf')?'application/pdf':p.endsWith('.mp4')?'video/mp4':'image/webp')+';base64,'+read(p.slice(1),'base64'))
js=js.replace(/async function api.*\n/,`async function api(method='GET',obj){let list=JSON.parse(localStorage.getItem('riverDemo')||'[]');if(method==='GET')return list;if(method==='POST')list.unshift({...obj,stamp:Date.now()});else list=list.filter(p=>p.id!==obj.id||p.key!==obj.key);localStorage.setItem('riverDemo',JSON.stringify(list))}\n`)
const html=read('index.html','utf8').replace('<script src="/app.js"></script>',()=>'<script>'+js+'</script>').replace('주민 게시판</h2>','주민 게시판</h2>').replace('<div id="filters"','<p>미리보기에서는 게시글이 현재 브라우저에만 저장됩니다.</p><div id="filters"').replace('사이트 이용자에게 공개됩니다.','미리보기에서는 이 브라우저에만 저장됩니다.')
writeFileSync('../Rivercen-v3.html',html)
new Function(js)

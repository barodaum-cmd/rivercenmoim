export default {async fetch(req,env){
const path=new URL(req.url).pathname
if(path==='/posts'){
const json=data=>Response.json(data,{headers:{'cache-control':'no-store'}})
if(req.method==='GET')return json((await env.DB.prepare('SELECT id,kind,title,nickname,body,stamp FROM posts ORDER BY stamp DESC LIMIT 200').all()).results)
const fail=()=>new Response('Invalid request',{status:400})
if(req.headers.get('origin')!==new URL(req.url).origin||req.headers.get('content-type')!=='application/json')return fail()
const raw=await req.text();if(raw.length>12000)return fail()
const p=JSON.parse(raw)
if(![p.id,p.key].every(x=>typeof x==='string'&&/^[a-f0-9-]{36}$/.test(x)))return fail()
const secret=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(p.key)))).join('-')
if(req.method==='DELETE'){const r=await env.DB.prepare('DELETE FROM posts WHERE id=? AND secret=?').bind(p.id,secret).run();return r.meta.changes?json(true):fail()}
if(req.method!=='POST'||!['자유 이야기','생활 정보','나눔','소모임'].includes(p.kind)||![p.nickname,p.title,p.body].every((v,i)=>typeof v==='string'&&v.trim()&&v.length<=[16,70,1500][i]))return fail()
await env.DB.prepare('INSERT INTO posts VALUES(?,?,?,?,?,?,?)').bind(p.id,p.kind,p.title.trim(),p.body.trim(),p.nickname.trim(),Date.now(),secret).run()
return json(true)}
if(Object.hasOwn(images,path))return new Response(Uint8Array.from(atob(images[path]),c=>c.charCodeAt(0)),{headers:{'content-type':path.endsWith('.mp4')?'video/mp4':path.endsWith('.pdf')?'application/pdf':'image/webp','cache-control':'public,max-age=86400'}})
if(path==='/app.js')return new Response(js,{headers:{'content-type':'text/javascript;charset=utf-8'}})
return new Response(html,{headers:{'content-type':'text/html;charset=utf-8'}})
}}

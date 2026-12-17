import {DatabaseSync} from 'node:sqlite'
import {readFileSync} from 'node:fs'
import {createServer} from 'node:http'
import worker from './dist/server/index.js'
const db=new DatabaseSync(process.env.RIVERCEN_DB || 'rivercen.sqlite')
db.exec(readFileSync('drizzle/0000_board.sql','utf8').replace('CREATE TABLE posts','CREATE TABLE IF NOT EXISTS posts'))
const env={DB:{prepare(sql){const st=db.prepare(sql);return{all:()=>({results:st.all()}),bind:(...args)=>({run:()=>({meta:st.run(...args)})})}}}}
const origin=process.env.SITE_ORIGIN||'http://127.0.0.1:8317'
createServer(async(req,res)=>{try{let body='';req.setEncoding('utf8');for await(const c of req){body+=c;if(body.length>12000){res.writeHead(413);res.end();return}}
const r=await worker.fetch(new Request(origin+req.url,{method:req.method,headers:req.headers,body:body||undefined}),env);res.writeHead(r.status,Object.fromEntries(r.headers));res.end(Buffer.from(await r.arrayBuffer()))}catch{res.writeHead(400);res.end()}}).listen(8317,'127.0.0.1',()=>console.log(origin))

import fs from 'node:fs'
import assert from 'node:assert/strict'
import {execFileSync} from 'node:child_process'
for(const root of ['site','community']){
 const js=fs.readFileSync(root+'/app.js','utf8')
 execFileSync(process.execPath,['--check',root+'/app.js'])
 const files=new Set([...js.matchAll(/\/media\/[\w.-]+\.webp/g)].map(m=>m[0]))
 assert(files.size>0)
 for(const f of files){
  const data=fs.readFileSync(root+f)
  assert.equal(data.toString('ascii',8,12),'WEBP',f)
 }
 assert.deepEqual([...files].sort(),fs.readdirSync(root+'/media').map(f=>'/media/'+f).sort())
 assert(fs.readFileSync(root+'/index.html','utf8').includes('/app.js'))
 console.log(root,files.size,'images OK')
}

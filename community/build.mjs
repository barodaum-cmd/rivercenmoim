import {readFileSync as read,mkdirSync,writeFileSync,copyFileSync,readdirSync} from 'node:fs'
for(const d of ['dist/server','dist/.openai'])mkdirSync(d,{recursive:true})
copyFileSync('.openai/hosting.json','dist/.openai/hosting.json')
const images=Object.fromEntries(readdirSync('media').filter(n=>/\.(webp|mp4|pdf)$/.test(n)).map(n=>['/media/'+n,read('media/'+n,'base64')]))
writeFileSync('dist/server/index.js',read('worker.js','utf8')+'\nconst html='+JSON.stringify(read('index.html','utf8'))+',js='+JSON.stringify(read('app.js','utf8'))+',images='+JSON.stringify(images))

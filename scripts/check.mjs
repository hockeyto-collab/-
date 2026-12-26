import {readFileSync as read,existsSync} from 'node:fs'
import assert from 'node:assert/strict'
for (const file of ['index.html','portal.html']){
 const html=read('./'+file,'utf8')
 assert(!/@gmail|010-\d|<input|<form|<iframe|admin@|localhost|\.invalid/.test(html))
 for(const key of ['?view=requests#2','?view=quotes#5','?view=advances#14','/care/mro#13','/care/cb','/care/mro#14','?project=care'])assert(html.includes(key),key)
 for(const [,ref] of html.matchAll(/(?:src|href)="([^"]+)"/g)){
  if(ref.startsWith('https://')){assert(['carebridge.hockeychoi.chatgpt.site','senior-projects.hockeychoi.chatgpt.site'].includes(new URL(ref).hostname));continue}
  const [page,anchor]=ref.split('#')
  const filename=page==='./'?'index.html':page||file
  assert(existsSync('./'+filename),filename)
  if(anchor)assert(read('./'+filename,'utf8').includes('id="'+anchor+'"'),ref)
 }
}
assert(!/localStorage|sessionStorage|fetch\(/.test(read('./app.js','utf8')))
console.log('Verified local destinations, linked workspaces, asset references and client isolation')

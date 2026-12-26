import {readFileSync as read,existsSync} from 'node:fs'
import assert from 'node:assert/strict'
for (const file of ['index.html','portal.html']){
 const html=read('./'+file,'utf8')
 assert(!/@gmail|010-\d|<iframe|admin@|localhost|\.invalid/.test(html))
 if(file==='portal.html'){
  assert.equal((html.match(/<form /g)||[]).length,1)
  assert.equal((html.match(/<input /g)||[]).length,1)
  assert(html.includes('method="post" target="_top" action="https://senior-projects.hockeychoi.chatgpt.site/api/customer-login"'))
  assert(html.includes('name="password" type="password" required'))
  assert(html.includes('content="strict-origin-when-cross-origin"'))
  assert(!/<input[^>]*value=/.test(html))
 }else assert(!/<form|<input/.test(html))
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

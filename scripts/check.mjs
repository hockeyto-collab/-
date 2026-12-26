import {readFileSync as read,existsSync} from 'node:fs'
import assert from 'node:assert/strict'
const app='https://senior-projects.hockeychoi.chatgpt.site'
for (const file of ['index.html','portal.html']){
 const html=read('./'+file,'utf8')
 assert(!/최학희|시니어라이프|@gmail|010-\d|<iframe|<input|<form|admin@|localhost|\.invalid/.test(html))
 for(const key of ['?view=requests','?view=quotes','?view=advances','?view=search','임직원·주주 프로그램','회원사 로그인'])assert(html.includes(key),key)
 const lead=html.split('<nav class="shortcuts"')[0]
 for (const url of [app+'/?project=care',app+'/care/portal'])assert(lead.includes('href="'+url+'"'),url)
 assert.equal((html.match(/data-index=/g)||[]).length,5)
 assert.equal((html.match(/class="step"/g)||[]).length,5)
 for(const [,ref] of html.matchAll(/(?:src|href)="([^"]+)"/g)){
  if(ref.startsWith('https://')){
   const dest=new URL(ref)
   assert(['carebridge.hockeychoi.chatgpt.site','senior-projects.hockeychoi.chatgpt.site'].includes(dest.hostname))
   if(dest.origin===app)assert(['/?project=care','/care/portal','/care/portal?view=quotes','/care/portal?view=requests','/care/portal?view=advances','/care/portal?view=search'].includes(dest.pathname+dest.search))
   continue
  }
  const [page,anchor]=ref.split('#')
  const filename=page==='./'?'index.html':page||file
  assert(existsSync('./'+filename),filename)
  if(anchor)assert(read('./'+filename,'utf8').includes('id="'+anchor+'"'),ref)
 }
}
assert(!/localStorage|sessionStorage|fetch\(/.test(read('./app.js','utf8')))
console.log('Company and member entry, original project link, purchase workflow and assets checked')

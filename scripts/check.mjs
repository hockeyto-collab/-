import {readFileSync as read,existsSync} from 'node:fs'
import assert from 'node:assert/strict'
const app='https://senior-projects.hockeychoi.chatgpt.site'
for (const file of ['index.html','portal.html']){
 const html=read('./'+file,'utf8')
 assert(!/최학희|시니어라이프|@gmail|010-\d|<iframe|admin@|localhost|\.invalid/.test(html))
 for(const key of ['?view=requests','?view=quotes','?view=advances','?view=search','임직원 프로그램','회원사 전용 프로그램','임직원 로그인','회원사 로그인'])assert(html.includes(key),key)
 assert(!/주주|회원사 관리|github|vercel|data-staff/i.test(html))
 const brandURL='https://carebridge.hockeychoi.chatgpt.site/'
 const img=brandURL+'carebridge-share-20261226.jpg'
 assert(html.includes('property="og:image" content="'+img+'"'))
 assert(html.includes('name="twitter:image" content="'+img+'"'))
 assert(html.includes('property="og:url" content="'+brandURL+(file==='index.html'?'':'portal')+'"'))
 const menu=html.match(/<nav class="mobile-apps".*?<\/nav>/)[0]
 assert.equal((menu.match(/class="app-icon"/g)||[]).length,4)
 for(const label of ['회사소개','사업영역','MRO 구매대행','회원사 안내'])assert(menu.includes(label))
 assert(html.includes('data-home-share')&&html.includes('data-copy="home"'))
 const lead=html.split('<nav class="shortcuts"')[0]
 for (const url of [app+'/?project=care',brandURL+'portal'])assert(lead.includes('href="'+url+'"'),url)
 assert.equal((html.match(/data-index=/g)||[]).length,5)
 assert.equal((html.match(/class="step"/g)||[]).length,5)
 for(const [,ref] of html.matchAll(/(?:src|href)="([^"]+)"/g)){
  if(ref.startsWith('https://')){
   const dest=new URL(ref)
   assert(['carebridge.hockeychoi.chatgpt.site','senior-projects.hockeychoi.chatgpt.site'].includes(dest.hostname))
   if(dest.origin===app)assert.equal(dest.pathname+dest.search,'/?project=care')
   continue
  }
  const [page,anchor]=ref.split('#')
  const filename=page==='./'?'index.html':page||file
  const dir=filename.endsWith('.html')?'./':'./'
  assert(existsSync(dir+filename),filename)
  if(anchor)assert(read(dir+filename,'utf8').includes('id="'+anchor+'"'),ref)
 }
}
assert(!/localStorage|sessionStorage|fetch\(/.test(read('./app.js','utf8')))
console.log('Company and member entry, original project link, purchase workflow and assets checked')

assert(existsSync('./carebridge-share-20261226.jpg'))
const script=read('./app.js','utf8')
assert(script.includes("const companyURL='https://carebridge.hockeychoi.chatgpt.site/'"))
assert(script.includes("{title:'케어브릿지 | 회원사 전용 프로그램',url:companyURL+'portal'}"))
const login=read('./portal.html','utf8')
assert(!/<form|type=\"password\"/.test(login))
assert(!login.includes('senior-projects.hockeychoi.chatgpt.site/care/portal'))
const body=login.split('<body>')[1].replace(/<[^>]*>/g,'')
assert(!/hockeychoi|chatgpt\.site|https?:/i.test(body))
assert(login.includes('data-share-pdf href="https://carebridge.hockeychoi.chatgpt.site/carebridge-member.pdf"'))
assert(login.includes('회원사 안내장 공유')&&login.includes('링크 복사')&&login.includes('링크 공유'))
const card=read('card.html','utf8').split('<body>')[1].split('</body>')[0]
assert.equal(card.replace(/<[^>]+>/g,'').trim(),'')
assert(card.includes('href="https://carebridge.hockeychoi.chatgpt.site/portal"'))
assert(login.includes('data-share-thumbnail href="https://carebridge.hockeychoi.chatgpt.site/carebridge-thumbnail.pdf"'))

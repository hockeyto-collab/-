'use strict'
const one = selector => document.querySelector(selector)
document.querySelectorAll('dialog').forEach(dialog=>{
 dialog.querySelector('.close').onclick=()=>dialog.close()
 dialog.addEventListener('click',e=>{if(e.target===dialog&&e.target.tagName==='DIALOG'){
  const bounds=dialog.getBoundingClientRect()
  if(e.clientX<bounds.left||e.clientX>bounds.right||e.clientY<bounds.top||e.clientY>bounds.bottom)dialog.close()
 }})
})
const companyURL='https://carebridge.hockeychoi.chatgpt.site/'
let timer
async function copyText(value,notice){
 try{
  await navigator.clipboard.writeText(value)
  clearTimeout(timer)
  one('.toast').textContent=notice
  timer=setTimeout(()=>one('.toast').textContent='',3000)
 }catch{
  one('#fallback textarea').value=value
  one('#fallback').showModal()
  one('#fallback textarea').select()
 }
}
document.querySelectorAll('[data-copy]').forEach(button=>button.onclick=()=>{
 const key=button.dataset.copy
 if(key==='template')return copyText(one('#request-text').innerText,'등록 요청 문구를 복사했습니다.')
 if(key==='portal')return copyText(companyURL+'portal','회원사 안내 주소를 복사했습니다.')
 return copyText(companyURL,'케어브릿지 홈페이지 주소를 복사했습니다.')
})
async function shareLink(member){
 if(navigator.share){
  try{
   await navigator.share(member?{title:'케어브릿지 | 회원사 전용 프로그램',url:companyURL+'portal'}:{title:'케어브릿지 공식 홈페이지',url:companyURL})
   return
  }catch(err){if(err.name==='AbortError')return}
 }
 await copyText(member?companyURL+'portal':companyURL,member?'회원사 로그인 주소를 복사했습니다.':'케어브릿지 홈페이지 주소를 복사했습니다.')
}
const steps=document.querySelectorAll('.track button')
steps.forEach(button=>button.addEventListener('click',()=>{
 for(const b of steps){
  b.setAttribute('aria-pressed', String(b===button))
  document.getElementById(b.getAttribute('aria-controls')).hidden=b!==button
 }
}))
one('[data-home-share]').onclick=e=>shareLink(e.currentTarget.dataset.page==='member')
if(one('[data-member-share]'))one('[data-member-share]').onclick=()=>shareLink(true)

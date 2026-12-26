'use strict'
const one = selector => document.querySelector(selector)
const menu=one('.burger')
function toggleMenu(open){
  menu.setAttribute('aria-expanded',String(open))
  menu.setAttribute('aria-label',open?'메뉴 닫기':'메뉴 열기')
  one('#nav').classList.toggle('show',open)
}
menu.addEventListener('click',()=>toggleMenu(menu.getAttribute('aria-expanded')!=='true'))
document.addEventListener('click',event=>{if(!menu.contains(event.target))toggleMenu(false)})
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&menu.getAttribute('aria-expanded')==='true'){toggleMenu(false);menu.focus()}})
document.querySelectorAll('dialog').forEach(dialog=>{
 dialog.querySelector('.close').onclick=()=>dialog.close()
 dialog.addEventListener('click',e=>{if(e.target===dialog&&e.target.tagName==='DIALOG'){
  const bounds=dialog.getBoundingClientRect()
  if(e.clientX<bounds.left||e.clientX>bounds.right||e.clientY<bounds.top||e.clientY>bounds.bottom)dialog.close()
 }})
})
let timer
document.querySelectorAll('[data-copy]').forEach(button=>button.onclick=async()=>{
 const address=button.dataset.copy==='address'
 const value=address?'https://carebridge.hockeychoi.chatgpt.site/portal':one('#request-text').innerText
 try{
  await navigator.clipboard.writeText(value)
  clearTimeout(timer)
  one('.toast').textContent=address?'회원사 주소를 복사했습니다.':'등록 요청 문구를 복사했습니다.'
  timer=setTimeout(()=>one('.toast').textContent='',3000)
 }catch{
  one('#fallback textarea').value=value
  one('#fallback').showModal()
  one('#fallback textarea').select()
 }
})
const steps=document.querySelectorAll('.track button')
steps.forEach(button=>button.addEventListener('click',()=>{
 for(const b of steps){
  b.setAttribute('aria-pressed', String(b===button))
  document.getElementById(b.getAttribute('aria-controls')).hidden=b!==button
 }
}))

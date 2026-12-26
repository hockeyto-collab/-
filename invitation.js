'use strict'
;(()=>{
 const card=document.querySelector('[data-share-pdf]')
 const header=document.querySelector('[data-home-share][data-page="member"]')
 if (!card) return
 // Keep the native share payload file-only. Never substitute a plain URL.
 if (header) header.onclick=()=>card.click()
 if (!navigator.canShare||!navigator.share||!window.File) return
 const title='케어브릿지_회원사_로그인.pdf'
 const asPDF=bytes=>new File([bytes],title,{type:'application/pdf'})
 let file
 try {
  if (!navigator.canShare({files:[asPDF('%PDF-1.4')]}))return
 } catch {return}
 // Prepare before the tap so the actual share has a live user gesture.
 fetch(card.href,{credentials:'omit',referrerPolicy:'no-referrer'}).then(async r=>{
  if(!r.ok||!r.headers.get('content-type')?.includes('application/pdf'))return
  const bytes=await r.arrayBuffer()
  if(new TextDecoder().decode(bytes.slice(0,5))!=='%PDF-')return
  const value=asPDF(bytes)
  if(navigator.canShare({files:[value]}))file=value
 }).catch(()=>{})
 card.addEventListener('click',async event=>{
  if(!file || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)return
  event.preventDefault()
  try {await navigator.share({files:[file]})}
  catch(error){if(error.name!=='AbortError')location.assign(card.href)}
 })
})()

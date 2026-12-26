'use strict'
;(()=>{
 const card=document.querySelector('[data-share-pdf]')
 const thumbnail=document.querySelector('[data-share-thumbnail]')
 const header=document.querySelector('[data-home-share][data-page="member"]')
 if(header&&card)header.onclick=()=>card.click()
 if(!navigator.canShare||!navigator.share||!window.File)return
 // Prepare the two files separately. A share always contains just the selected PDF.
 function prepare(link,title){
  if(!link)return
  const pdf=bytes=>new File([bytes],title,{type:'application/pdf'})
  let file
  try{if(!navigator.canShare({files:[pdf('%PDF-1.4')]}))return}catch{return}
  fetch(link.href,{credentials:'omit',referrerPolicy:'no-referrer'}).then(async r=>{
   if(!r.ok||!r.headers.get('content-type')?.includes('application/pdf'))return
   const bytes=await r.arrayBuffer()
   if(new TextDecoder().decode(bytes.slice(0,5))!=='%PDF-')return
   const data=pdf(bytes)
   if(navigator.canShare({files:[data]}))file=data
  }).catch(()=>{})
  link.addEventListener('click',async event=>{
   if(!file||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return
   event.preventDefault()
   try{await navigator.share({files:[file]})}
   catch(error){if(error.name!=='AbortError')location.assign(link.href)}
  })
 }
 prepare(card,'케어브릿지_회원사_로그인.pdf')
 prepare(thumbnail,'케어브릿지_썸네일.pdf')
})()

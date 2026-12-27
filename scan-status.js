const handleScan=e=>{
 const img=e.target
 if(!(img instanceof HTMLImageElement)||!(img.id==='photo'||img.dataset.plate))return
 const link=img.closest('a'),element=link||img
 let note=element.nextElementSibling
 if(e.type==='error'){
 if(!note?.classList.contains('missing-page')){
 note=document.createElement('span');note.className='missing-page';note.style.cssText='display:block;padding:12px;color:#664220;background:#fff2dc;border-radius:8px';element.after(note)
 }
 note.textContent=(img.alt||'تصویر صفحه')+' هنوز در دسترس نیست.'
 element.style.setProperty('display','none','important')
 }else if(note?.classList.contains('missing-page')){note.remove();element.style.removeProperty('display')}
}
document.addEventListener('error',handleScan,true)
document.addEventListener('load',handleScan,true)

(()=>{
const id=Number(document.currentScript.dataset.id),el=x=>document.getElementById(x),fa=x=>String(x).replace(/\d/g,d=>'۰۱۲۳۴۵۶۷۸۹'[d]),name=k=>k==29?'پیوست':'فصل '+fa(k).replace('-',' · بخش '),prefix='codal.exam.v1.',cache={}
function done(k){try{return localStorage.getItem(prefix+k)==='1'}catch{return cache[k]}}
const check=k=>'<input type="checkbox" data-unit="'+k+'" aria-label="اتمام '+name(k)+'" '+(done(k)?'checked':'')+'>'
document.addEventListener('change',e=>{
const k=e.target.dataset.unit
if(!k)return
cache[k]=e.target.checked
try{localStorage.setItem(prefix+k,cache[k]?'1':'0')}catch{alert('مرورگر اجازه ذخیره پیشرفت را نداد.')}
if(!id)render()
})
if(id){
const keys=id===8?[8,9]:[id>=27&&id<=31?'28-'+(id-26):id===32?29:id>8?id+1:id]
const rail=document.createElement('div')
rail.className='rail'
rail.innerHTML='<a href="index.html#list">فهرست دوره</a>'+(id>1?'<a href="'+(id-1)+'.html">قبلی</a>':'')+keys.map(k=>'<label>'+check(k)+' اتمام '+name(k)+'</label>').join('')+(id<32?'<a href="'+(id+1)+'.html">بعدی ←</a>':'')
if(id===17)rail.insertAdjacentHTML("beforeend",'<a href="lab.html">کارگاه ریسک</a>');document.body.prepend(rail)
return
}
const units=window.lessons.flatMap(d=>d.keys.map(k=>({...d,k,url:d.id+'.html'+(k===9?'#s4':''),title:k===8?'سهام عادی':k===9?'سهام ممتاز':d.title})))
const norm=s=>s.replace(/[يى]/g,'ی').replace(/ك/g,'ک').replace(/[\s‌َُِّ]/g,'').replace(/[۰-۹]/g,c=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(c))
function render(){
let n=0,last='',html=''
for(let i=1;i<=28;i++)if(units.filter(d=>parseInt(d.k)===i).every(d=>done(d.k)))n++
el('score').textContent=fa(n)+' از ۲۸ فصل کامل'
el('bar').value=n
el('percent').textContent=fa(Math.round(n*100/28))+'٪'
const next=units.find(d=>!done(d.k))
el('resume').href=next?.url||'#list'
el('resume').textContent=next?(units.some(d=>done(d.k))?'ادامه از '+name(next.k):'شروع یادگیری')+'　←':'مرور دوره'
for(const d of units){
const group=d.ch<7?'صورت‌های مالی':d.ch<15?'بازارها و ابزارهای مالی':d.ch<23?'محاسبات، ریسک و تأمین مالی':d.ch<25?'اقتصاد':d.ch<28?'فقه و اخلاق حرفه‌ای':d.ch===28?'قوانین و مقررات':'جدول‌های مرجع'
if((el('left').checked&&done(d.k))||!norm(group+name(d.k)+d.title+d.topics.join(' ')).includes(norm(el('query').value)))continue
if(group!==last){html+='<h3>'+group+'</h3>';last=group}
html+='<div class="unit">'+check(d.k)+'<a href="'+d.url+'"><span>'+name(d.k)+'</span>'+d.title+'<small>'+fa(d.j)+' تصویر　←</small></a></div>'
}
el('rows').innerHTML=html||'در این فیلتر درسی پیدا نشد.'
}
el('query').oninput=el('left').onchange=render
addEventListener('pageshow',render);addEventListener('storage',render);render()
})()


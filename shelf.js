'use strict';
(()=>{
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],fa=n=>n.toLocaleString('fa-IR')
const done=k=>{try{return localStorage.getItem(k)==='1'}catch{return false}}
function home(){
let n=0,m=0
for(let i=1;i<=27;i++)if(done('codal.exam.v1.'+i))n++
if([1,2,3,4,5].every(i=>done('codal.exam.v1.28-'+i)))n++
for(let i=1;i<=16;i++)if(done('codal.selfstudy.1399.done.'+i))m++
all('.saved').forEach((row,i)=>{const p=row.querySelector('progress');p.value=i?m:n;row.firstElementChild.textContent=fa(p.value)+' از '+fa(p.max)+' فصل'})
}
if($('.books')){home();addEventListener('pageshow',home);addEventListener('storage',home);if(location.hash==='#list')location.replace('principles.html#list');return}
const norm=s=>s.replace(/[يى]/g,'ی').replace(/ك/g,'ک').replace(/[\s‌َُِّ]/g,'').replace(/[۰-۹]/g,c=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(c))
const items=all('.unit')
function update(){
const q=norm($('#find').value)
let n=0,next
items.forEach(row=>{let mark=row.querySelector('input');if(mark.checked)n++;else if(!next)next=mark.dataset.mark
row.hidden=($('#todo').checked&&mark.checked)||!norm(row.textContent+row.dataset.tags).includes(q)})
all('.group').forEach(s=>s.hidden=!s.querySelector('.unit:not([hidden])'))
$('#empty').hidden=!!$('.group:not([hidden])')
$('progress').value=n;$('#count').textContent=fa(n)+' از ۱۶ فصل کامل'
$('#resume').href='study-'+(next||1)+'.html';$('#resume').textContent=next?(n?'ادامه از فصل '+fa(+next):'شروع فصل اول')+' ←':'مرور از ابتدا ←'
}
document.addEventListener('marks',update);$('#find').oninput=update;$('#todo').onchange=update;$('#clear').onclick=()=>{$('#todo').checked=false;$('#find').value='';update();$('#find').focus()};update()
})()

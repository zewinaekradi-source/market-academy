'use strict';
(()=>{
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],id=Number(document.body.dataset.lesson),fa=n=>Number(n).toLocaleString('fa-IR'),prefix='codal.selfstudy.1399.',temp=new Map()
// The fallback map only survives this page load when browser storage is blocked.
function read(k){try{return localStorage.getItem(prefix+k)}catch{return temp.get(k)}}
function write(k,v){temp.set(k,v);try{localStorage.setItem(prefix+k,v)}catch{if(!$('#localwarn')){let p=document.createElement('p');p.id='localwarn';p.role='alert';p.textContent='ذخیره‌سازی مرورگر بسته است. برای نگهداری پیشرفت، دسترسی به داده‌های سایت را فعال کن.';document.querySelector('main').prepend(p)}}}
function sync(){all('[data-mark]').forEach(x=>x.checked=read('done.'+x.dataset.mark)==='1');document.dispatchEvent(new Event('marks'))}
document.addEventListener('change',e=>{let k=e.target.dataset.mark;if(k){write('done.'+k,e.target.checked?'1':'0');sync()}})
addEventListener('pageshow',sync);addEventListener('storage',sync);sync()
if(!id)return
let qs=all('fieldset[data-a]')
function score(){let n=qs.filter(q=>q.querySelector(':checked')?.value===q.dataset.a).length;let open=qs.filter(q=>!q.querySelector(':checked')).length;$('#score').textContent=fa(n)+' درست از '+fa(qs.length)+' · '+fa(open)+' بی‌پاسخ'}
qs.forEach((q,i)=>{
let key=id+'.q.'+i
function show(input){
let ok=input.value===q.dataset.a,out=q.querySelector('output');out.className=ok?'':'bad';out.textContent=ok?'درست است.':'پاسخ درست، گزینهٔ '+fa(q.dataset.a)+' است.';q.querySelector('p').hidden=false
}
q.onchange=e=>{write(key,e.target.value);show(e.target);score()}
let old=[...q.querySelectorAll('input')].find(x=>x.value===read(key))
if(old){old.checked=true;show(old)}
})
score()
$('#restart').onclick=()=>{if(!confirm('پاسخ‌های همین فصل پاک شوند؟'))return;qs.forEach((q,i)=>{write(id+'.q.'+i,'');q.querySelectorAll('input').forEach(x=>x.checked=false);q.querySelector('output').textContent='';q.querySelector('p').hidden=true});score();qs[0].querySelector('input').focus()}
if(id<16){const a=document.createElement('a');a.textContent='فصل بعدی ←';a.href='study-'+(id+1)+'.html';$('#next').append(a)}
})();
(()=>{
const fa=x=>Number.isFinite(x)?x.toLocaleString('fa-IR',{maximumFractionDigits:4}):'تعریف‌نشده'
const labs={
wacc:['هزینهٔ ترکیبی دو منبع','وزن بدهی به درصد|نرخ بدهی به درصد|مالیات به درصد|هزینهٔ سهام به درصد',[40,20,25,25],([w,d,t,e])=>Math.min(w,t)<0||Math.max(w,t)>100?'وزن و مالیات باید بین صفر و صد باشند.':[['هزینهٔ بدهی پس از مالیات به درصد',d*(1-t/100)],['میانگین موزون به درصد',(w*d*(1-t/100)+(100-w)*e)/100]]],

portfolio:['اثر همبستگی بر سبد','وزن الف به درصد|انحراف معیار الف به درصد|انحراف معیار ب به درصد|همبستگی',[50,10,20,0],([w,a,b,r])=>{if(w<0||w>100||Math.min(a,b)<0||Math.abs(r)>1)return 'وزن بین صفر و صد، انحراف‌ها غیرمنفی و همبستگی بین منفی یک و یک باشد.';let x=w*a/100,y=(100-w)*b/100;return [['نوسان سبد به درصد',Math.sqrt(Math.max(0,x*x+y*y+2*x*y*r))],['میانگین موزون نوسان‌ها',x+y]]}],

npv:['ارزش امروز طرح دو ساله','پرداخت اولیهٔ مثبت|دریافت سال یک|دریافت سال دو|نرخ درصدی',[100,55,66,10],([a,b,c,r])=>{if(a<=0||r<=-100)return 'هزینهٔ اولیه باید مثبت و نرخ بیشتر از منفی صد باشد.';let t=1+r/100,v=b/t+c/t**2;return [['ارزش فعلی جریان‌ها',v],['ارزش فعلی خالص',v-a],['شاخص سودآوری',v/a]]}],

bep:['حساسیت سود به فروش','قیمت|متغیر هر واحد|ثابت کل|تعداد فروش',[50,30,2000,150],([p,v,f,q])=>{if(p<=v||Math.min(v,f,q)<0)return 'قیمت را بالاتر از هزینهٔ متغیر و همهٔ اعداد را غیرمنفی بگیر.';let c=(p-v)*q;return [['حداقل تعداد برای پوشش هزینه',Math.ceil(f/(p-v))],['سود عملیاتی',c-f],['اهرم عملیاتی',c/(c-f)]]}],

stats:['اثر دادهٔ دورافتاده','عدد اول|عدد دوم|عدد سوم|عدد چهارم|عدد پنجم',[2,4,4,6,9],a=>{a.sort((x,y)=>x-y);let m=a.reduce((s,x)=>x+s,0)/5,v=a.reduce((s,x)=>s+(x-m)**2,0)/5;return [['میانگین',m],['میانه',a[2]],['دامنه',a[4]-a[0]],['واریانس جامعه',v],['واریانس نمونه',v*1.25],['انحراف معیار جامعه',Math.sqrt(v)]]}],

time:['ارزش پول در دو تاریخ','مبلغ|نرخ هر دوره به درصد|تعداد دوره',[100,10,3],([a,r,n])=>{if(r<=-100||!Number.isInteger(n)||n<1)return 'نرخ باید بالاتر از منفی صد و تعداد دوره عدد صحیح مثبت باشد.';let i=r/100,t=(1+i)**n;return [['آتی یک مبلغ',a*t],['فعلی یک مبلغ',a/t],['آتی اقساط پایان دوره',i?a*(t-1)/i:a*n],['فعلی اقساط پایان دوره',i?a*(1-1/t)/i:a*n]]}],

cash:['دو مسیر رسیدن به نقد عملیاتی','تغییر طلب|تغییر موجودی|تغییر بدهی تجاری',[-9,28,4],([r,i,p])=>[['دریافت از مشتری',190-r],['پرداخت به فروشندگان',125+i-p],['روش مستقیم',190-r-(125+i-p)-20],['روش غیرمستقیم',28+17-r-i+p]]],
dupont:['سه عامل بازده','حاشیهٔ خالص به درصد|گردش دارایی|نسبت بدهی به دارایی به درصد',[4,2,60],([m,t,d])=>d<0||d>=100||t<0?'گردش را غیرمنفی و نسبت بدهی را از صفر تا کمتر از ۱۰۰ وارد کن.':[['ضریب اهرم',100/(100-d)],['بازده سادهٔ دارایی به درصد',m*t],['بازده حقوق مالکانه به درصد',m*t*100/(100-d)]]]
}
for(const box of document.querySelectorAll('[data-lab]')){
const spec=labs[box.dataset.lab];if(!spec)continue
let [title,labels,defaults,calc]=spec
const field=document.createElement('article'),h=document.createElement('h3'),out=document.createElement('output'),reset=document.createElement('button')
h.textContent=title;field.append(h);box.append(field)
const inputs=labels.split('|').map((name,i)=>{const label=document.createElement('label'),x=document.createElement('input');x.name=box.dataset.lab+i;x.type='text';x.inputMode='decimal';x.dir='ltr';x.autocomplete='off';x.value=defaults[i];label.append(name,x);field.append(label);x.oninput=update;return x})
function update(){const nums=inputs.map(x=>{let v=x.value.trim().replace(/[۰-۹]/g,c=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(c)).replace(/[٠-٩]/g,c=>'٠١٢٣٤٥٦٧٨٩'.indexOf(c)).replace(/[٬,]/g,'').replace('٫','.').replace('−','-');return v?Number(v):NaN})
const result=nums.every(Number.isFinite)?calc(nums):'همهٔ خانه‌ها را با عدد پر کن.'
out.textContent=typeof result==='string'?result:result.map(([k,v])=>k+' ‌·‌ '+fa(v)).join('\n')}
out.setAttribute('aria-live','polite');reset.textContent='بازگشت به مثال';reset.onclick=()=>{inputs.forEach((x,i)=>x.value=defaults[i]);update()};field.append(out,reset);update()
}
})()

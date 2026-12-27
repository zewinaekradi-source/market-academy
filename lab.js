function metrics(prices){
 if(prices.length<3||prices.length>60||prices.some(p=>!Number.isFinite(p)||p<1||p>1e12))throw Error('۳ تا ۶۰ قیمت بین ۱ و یک تریلیون وارد کن.')
 const returns=prices.slice(1).map((v,i)=>v/prices[i]-1)
 const avg=a=>a.reduce((x,y)=>x+y,0)/a.length
 const mean=avg(returns),geo=Math.expm1(avg(returns.map(Math.log1p)))
 const sd=Math.sqrt(returns.reduce((a,r)=>a+(r-mean)**2,0)/(returns.length-1))
 let peak=0,dd=0,total=1
 const series=prices.map((value,i)=>{
 peak=Math.max(peak,value);dd=Math.max(dd,(peak-value)/peak)
 if(i)total*=1+returns[i-1]
 return {time:i+1,value,sma:i>=2?avg(prices.slice(i-2,i+1)):null,cumulative:total-1}
 })
 const hold=prices.at(-1)/prices[0]-1
 return {returns,mean,geo,sd,dd,hold,series}
}
if(typeof module!=='undefined')module.exports=metrics
else {
 const by=id=>document.getElementById(id),fmt=n=>n.toLocaleString('fa-IR',{maximumFractionDigits:2}),pct=n=>fmt(n*100)+'٪'
 function draw(){
 const result=by('result');result.replaceChildren()
 try{
 const raw=by('prices').value.replace(/[۰-۹]/g,x=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(x)).replace(/٫/g,'.').trim()
 const m=metrics(raw.split(/[،,\s]+/).map(Number))
 const cards=document.createElement('div');cards.className='grid gap'
 for(const [label,key] of [['بازده کل','hold'],['میانگین حسابی','mean'],['میانگین هندسی','geo'],['نوسان نمونه','sd'],['بیشترین افت از اوج','dd']]){
 let card=document.createElement('div');card.className='panel';card.textContent=label+'　'+pct(m[key]);cards.append(card)}
 result.append(cards)
 const values=m.series.map(x=>x.value),lo=Math.min(...values),hi=Math.max(...values)
 const line=k=>m.series.filter(x=>x[k]!=null).map(x=>[20+(x.time-1)*660/(values.length-1),hi===lo?115:210-190*(x[k]-lo)/(hi-lo)].join(',')).join(' ')
 result.insertAdjacentHTML('beforeend','<svg viewBox="0 0 700 230" role="img" aria-label="قیمت و میانگین سه دوره‌ای، از چپ به راست"><polyline fill="none" stroke="#00735b" stroke-width="4" points="'+line('value')+'"/><polyline fill="none" stroke="#b94d1c" stroke-width="3" stroke-dasharray="7 3" points="'+line('sma')+'"/></svg><p>سبز، قیمت است و نارنجی، میانگین سه قیمت اخیر. زمان از چپ به راست پیش می‌رود.</p><table><thead><tr><th>دوره</th><th>قیمت</th><th>بازده</th><th>تجمعی</th><th>میانگین ۳ دوره</th></tr></thead><tbody>'+m.series.map((p,i)=>'<tr>'+[fmt(p.time),fmt(p.value),i?pct(m.returns[i-1]):'—',pct(p.cumulative),p.sma===null?'—':fmt(p.sma)].map(x=>'<td>'+x+'</td>').join('')+'</tr>').join('')+'</tbody></table>')
 }catch(e){result.textContent=e.message}
 }
 by('prices').oninput=draw
 document.querySelectorAll('[data-example]').forEach(b=>b.onclick=()=>{by('prices').value=b.dataset.example;draw()})
 draw()
}

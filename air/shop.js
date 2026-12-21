const designLook=Number(document.documentElement.dataset.look)||0
const $=s=>document.querySelector(s), main=$('main'), dlg=$('dialog')
const icons={
 bell:'M5 10a7 7 0 0 1 14 0v4l2 3H3l2-3zM10 20a2.4 2.4 0 0 0 4 0',
 size:'M3 5h8v15H3zM14 2h7v18h-7zM6 17h2M17 17h1',
 bars:'M4 18V9a1 1 0 0 1 1-1h1a1 1 0 0 1 1 1v9H4ZM11 18V4h3v14zM18 18v-6h3v6zM3 21h19',
 kit:'M12 2 2.8 7 12 12 21.2 7 12 2ZM2.8 7v10L12 22l9.2-5V7M12 12v10M7.4 4.5l9.2 5v4.2',
 exchange:'M4.5 8a8.4 8.4 0 0 1 14.9-.5L21 10m0-6v6h-6M19.5 16a8.4 8.4 0 0 1-14.9.5L3 14m0 6v-6h6',
 match:'M19 11a8 8 0 1 1-16 0 8 8 0 1 1 16 0M17 17l4.5 4.5M7.6 11l2.5 2.4L14.5 9',
 tune:'M3 7h4m4 0h10M3 17h10m4 0h4M11 7a2 2 0 1 1-4 0 2 2 0 1 1 4 0M17 17a2 2 0 1 1-4 0 2 2 0 1 1 4 0',
 plane:'M21 3 3 10l8 3 3 8z M11 13 21 3',
pin:'M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0 M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
phone:'M4 3h4l2 5-3 2q2 5 7 7l2-3 5 2v4q0 2-4 1Q5 18 3 7q-1-4 1-4',
search:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0M16 16l5 5',
grid:'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
heart:'M12 21 4 13C-3 6 6 0 12 6c6-6 15 0 8 7z',
bag:'M2 4h3l2.4 10.1a2 2 0 0 0 2 1.5H17a2 2 0 0 0 2-1.5L21 7H6M10 20a1 1 0 1 1-2 0 1 1 0 1 1 2 0M19 20a1 1 0 1 1-2 0 1 1 0 1 1 2 0',
home:'M3 10 12 3l9 7v11h-6v-7H9v7H3z',
right:'M9 5l7 7-7 7',left:'M15 5l-7 7 7 7',next:'M3 12h17m-7-7 7 7-7 7',
close:'M5 5l14 14M5 19 19 5',plus:'M4 12h16M12 4v16',minus:'M4 12h16',
swap:'M3 8h17l-5-5M21 16H4l5 5',msg:'M21 11a9 9 0 0 1-12 9l-6 1 1-6a9 9 0 1 1 17-4M8 10h8M8 14h5',
trash:'M3 6h18M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7m4-7v7',
check:'M4 12l5 5L20 6',menu:'M3 6h18M3 12h18M3 18h18',zoom:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0M16 16l5 5M7 10.5h7M10.5 7v7'}
const I=n=>`<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${icons[n]}"/></svg>`
const logo=`<a class="brand" href="#home" aria-label="iPhone by Salim"><i class="airMark" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 44 44" aria-hidden="true"><rect width="44" height="44" rx="14" fill="#0065dc"/><path fill="#3599ff" d="M0 14Q0 0 14 0H30Q44 0 44 14V19Q15 10 0 32Z"/><path fill="white" d="M35 9H20C8 9 5 22 16 25L25 27Q28 28 24 29H13L8 35H24C36 35 39 22 28 19L19 17Q16 16 20 15H30Z"/><path fill="#b4ddff" d="M11 15Q9 21 25 27L16 25Q6 22 11 15M33 29Q35 23 19 17L28 19Q38 22 33 29"/></svg></i>iPhone <span>by Salim</span></a>`
const E=t=>String(t??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const money=n=>n.toLocaleString('ru-RU')+' ₽'
const product=k=>db.find(p=>p.slug===k),groups=[...new Set(db.map(p=>p.group))]
const list=db.flatMap(p=>p.variants.map(v=>({p,v}))), find=id=>list.find(x=>x.v.id===id)
const desc=v=>[v.label,v.storage,v.sim].filter(Boolean).join(' · ')
const load=()=>{try{return JSON.parse(localStorage.getItem(keyName))||{}}catch{return {}}}
const demo=new URLSearchParams(location.search).get('demo')==='1'
const keyName=demo?'salim.air.sandbox6':'salim.air.showcase1'
let {favs=[],cart={},prices={},mode:storedMode=0,trade=false,delivery=0,leads=[]}=load()
// Saved baskets can outlive an older catalog in an embedded browser.
if(!Array.isArray(favs))favs=[]
cart=Object.fromEntries(Object.entries(cart||{}).filter(([id,n])=>find(id)&&Number.isSafeInteger(n)&&n>0))
if(![0,1,2].includes(delivery))delivery=0
if(storedMode!==1)storedMode=0
if(!demo||!prices||typeof prices!=='object')prices={}
const exitHref=location.pathname+'#home'
let mode=storedMode
const paymentLabel=()=>mode?'Картой +15%':'Наличными'
const sharedMode=()=>new URLSearchParams(location.hash.split('?')[1]||'').get('pay')
const withPayment=(url,value=mode)=>url.split('?')[0]+'?pay='+(value?'card':'cash')
const isShared=()=>['item','compare','trade','shared'].includes(page())&&['cash','card'].includes(sharedMode())
// Previous versions saved only the product slug.
favs=[...new Set(favs.map(id=>find(id)?.v.id||product(id)?.variants[0]?.id).filter(Boolean))]
const save=()=>{try{localStorage.setItem(keyName,JSON.stringify({favs,cart,prices,mode:storedMode,trade,delivery,deviceInfo:trade?deviceInfo:null,...(demo?{leads}:{})}))}catch{notify('Изменения сохранятся только до закрытия страницы')}}
let slide=2,photo=0,sort='default',series='',current,variant,term='',timer
const price=v=>prices[v.id]??v.price, cost=(v,m)=>m?Math.round(price(v)*115/100):price(v), pay=v=>cost(v,mode)
const cheapest=p=>p.variants.reduce((a,b)=>price(a)<=price(b)?a:b)
const asset=k=>'../media/'+k
const photos=(p,v)=>p.gallery[v.galleryKey||v.color]
// Group shots illustrate the line, not the selected finish.
for(const p of db)for(const [color,images] of Object.entries(p.gallery)){
 if(p.slug==='airpods-max-usb-c'&&images.length===5)images.pop()
 if(p.slug==='iphone-15'&&['Green','Yellow'].includes(color)){
  p.captions??={}
  p.captions[images[3]]='Линейка iPhone 15 · все цвета'
  p.captions[images[4]]='Пример экрана iPhone 15'
 }
 if(p.slug==='iphone-air'&&color==='White'){
  p.captions??={}
  p.captions[images[4]]='Линейка iPhone Air · все цвета'
 }
}
const img=(p,v=cheapest(p),i=0)=>`<img src="${asset(photos(p,v)[i])}" alt="${E(p.name+' '+(p.captions?.[photos(p,v)[i]]||v.label+(v.galleryKey?' '+v.storage:'')))}" draggable="false">`
const btn=(act,a,label,cl='')=>`<button type="button" class="${cl}" data-a="${act}" aria-label="${E(label)}">${a}</button>`
const icon=(act,n,label,cl='')=>btn(act,I(n),label,'ib '+cl)
function notify(t){$('#notice').dataset.route=location.hash;clearTimeout(timer);$('#notice').textContent=t;$('#notice').className='show';timer=setTimeout(()=>$('#notice').className='',2300)}
function header(){
 document.body.dataset.page=page()
 const count=Object.values(cart).reduce((a,b)=>a+b,0)
 const link=(route,n,title,num=0)=>`<a href="#${route}" ${route===page()?'aria-current="page"':''} aria-label="${title}${num?', '+num:''}" class="navlink ${route===page()||(route==='catalog'&&['item','used','search','pick','bundle'].includes(page()))?'active':''}">${I(n)}${num?' <b>'+num+'</b>':''}<span>${title}</span></a>`
 const savedCount=new Set([...favs,...watches.map(x=>x.id)]).size
 const heart=link('favorites','heart','Избранное',savedCount),bag=link('cart','bag','Корзина',count)
 $('header').innerHTML=`${demo?`<div class="sandbox"><div class="wrap"><a href="${page()==='item'&&current?'#manage/prices/'+variant.id:'#manage'}">${I('grid')}Управление · демо</a><a href="${E(exitHref)}">Выйти ${I('close')}</a></div></div>`:''}<div class="mast wrap">
 ${icon('menu','menu','Меню','headMenu')}${logo}
 <div class="wideLinks"><a href="#catalog">Каталог</a><a href="#catalog/iPhone">iPhone</a><a href="#catalog/MacBook">MacBook</a><a href="#trade">Trade-In</a><a href="#support">Контакты</a></div>
 <button class="loc" data-a="pickup">${I('pin')}Москва</button>
 <div class="actions">
 <button data-a="lookup" aria-label="Поиск" aria-controls="search" aria-expanded="${page()==='search'}">${I('search')}</button>
 <a href="#favorites" aria-label="Избранное">${I('heart')}${savedCount?'<b>'+savedCount+'</b>':''}</a>
 <a href="#cart" aria-label="Корзина">${I('bag')}${count?'<b>'+count+'</b>':''}</a></div>
 <div class="lookup">
 <form id="search" role="search">${I('search')}<input id="query" type="search" enterkeyhint="search" aria-controls="suggest" autocomplete="off" aria-label="Поиск" placeholder="Поиск" value="${E(term)}"><div id="suggest" role="group" aria-label="Подсказки поиска"></div></form>
 </div></div>`
 $('nav').innerHTML=link('home','home','Главная')+link('catalog','grid','Каталог')+bag+heart+link('support','msg','Связь')
 $('footer').innerHTML=`<div class="row">${logo}<div class="fill"></div><button data-a="delivery">Доставка и оплата</button><button data-a="contacts">Контакты</button></div><p>Демоверсия магазина. Цену и наличие уточняйте у Салима.</p>`
}
function heart(p,v){
 const liked=favs.includes(v.id)
 return `<button type="button" data-a="fav:${v.id}" class="ib${liked?' liked':''}" aria-pressed="${liked}" aria-label="${liked?'Убрать из избранного':'В избранное'}">${I('heart')}</button>`
}
function linkP(p,v){
 const target='#item/'+p.slug+(v?'/'+v.id:'')
 return isShared()?withPayment(target):target
}
const swatch=v=>`<i style="--c:${v.hex}"></i>`
const colors=p=>[...new Map(p.variants.map(v=>[v.color,v])).values()]
// A catalogue card always acts on the exact SKU shown by its price and photograph.
function dualPrices(v,from=false){
 const line=m=>`<div class="method ${mode===m?'preferred':''}"><b>${from?'от ':''}${money(cost(v,m))}</b> <span>${m?'картой +15%':'наличными'}</span></div>`
 return `<div class="dual">${line(mode)}${line(1-mode)}</div>`
}
function appraisal(amount){
 const n=trade&&deviceInfo?estimate(deviceInfo):0
 if(!n)return ''
 return `<div class="afterTrade">${n>amount?'Оценка выше цены. Уточните условия':`Доплата ≈ <b>${money(amount-n)}</b>`}<small>Trade-In · тестовая оценка</small></div>`
}
function compareButton(v){
 const on=firstCompare===v.id
 return `<button class="ib compareBtn" aria-pressed="${on}" data-a="compareWith:${v.id}" aria-label="${on?'Убрать из сравнения':'Сравнить'}">${I('bars')}</button>`
}
function card(p){
 const v=p.chosen||cheapest(p),direct=p.chosen||p.variants.length===1
 const dots=colors(p).filter(x=>x.color)
 const sizes=[...new Set(p.variants.map(x=>x.storage).filter(Boolean))]
 const phone=p.group==='iPhone'
 const editable=dots.length>1||sizes.length>1||p.variants.length>1
 const label=v.storage||'Варианты'
 const related=photos(p,v)
 return `<article class="shopCard" data-group="${p.group}" data-id="${v.id}">
 ${phone&&v.sim?`<span class="simBadge ${v.sim==='eSIM'?'digital':''}">${E(v.sim)}</span>`:''}
 <div class="cardTools">${compareButton(v)}${heart(p,v)}</div>
 ${related.length>1?icon('cardNext','right','Следующее фото '+p.name,'cardNext'):''}
 <a class="cardLink" href="${linkP(p,v)}">
 <div class="visual" data-index="0">${img(p,v).replace(/alt="[^"]*"/,'alt=""').replace('<img ','<img decoding="async" loading="lazy" ')}<div class="photoTicks" aria-hidden="true">${(related.length>1?related:[]).map((_,i)=>`<i class="${i?'':'lit'}"></i>`).join('')}</div></div>
 <h3>${E(p.name)}</h3>
 ${v.label||v.sim?`<div class="variant">${E(v.label)}</div>`:''}</a>
 <button type="button" class="quickConfig" data-a="quick:${v.id}" aria-label="Выбрать комплектацию ${E(p.name)}">
 ${dots.length?`<span class="dots">${[v,...dots.filter(x=>x.color!==v.color)].slice(0,5).map(swatch).join('')}</span>`:''}
 <span>${E(phone?label:editable?'Варианты':'Подробнее')}</span>${I('right')}</button>
 ${!phone&&v.storage?`<div class="skuNote">${E(v.storage)}</div>`:''}
 ${dualPrices(v,!direct)}${appraisal(pay(v))}
 ${direct?btn('buyNow:'+v.id,cart[v.id]?'В корзине':'В корзину',(cart[v.id]?'Открыть корзину с ':'В корзину ')+p.name+' '+desc(v),cart[v.id]?'selectItem inCart':'selectItem'):btn('quick:'+v.id,'Выбрать','Выбрать '+p.name,'selectItem')}</article>`
}
const sameVersion=(x,v)=>['storage','sim','ram','ssd','kit'].every(k=>x[k]===v[k])
function saving(p,v,quick=false){
 const alt=p.variants.filter(x=>x.color!==v.color&&sameVersion(x,v)&&pay(x)<pay(v)).sort((a,b)=>pay(a)-pay(b))[0]
 if(!alt)return ''
 const info=`<span><b>${E(alt.label)} · дешевле на ${money(pay(v)-pay(alt))}</b><small>${money(pay(alt))} · ${p.group==='iPhone'?'Память и SIM те же.':'Та же комплектация.'}</small></span>`
 return btn((quick?'quick:':'deal:')+alt.id,swatch(alt)+info+I('right'),'Выбрать '+alt.label+', дешевле на '+money(pay(v)-pay(alt)),'colorDeal')
}
function quickSheet(id,editing=dlg.open?$('.quickSheet')?.dataset.original||'':''){
 const {p,v}=find(id)
 const keys=v.ram?['color','ram','ssd','kit']:['color','storage','sim']
 const names={color:'Цвет',ram:'Оперативная память',storage:p.group==='iPhone'?'Память':'Комплектация',ssd:'SSD',kit:'Вариант поставки',sim:'Связь'}
 const controls=keys.map(key=>{
  const values=[...new Set(p.variants.map(x=>x[key]).filter(Boolean))]
  if(values.length<2)return ''
  if(key==='storage'&&p.group==='iPhone')values.sort((a,b)=>asGB(a)-asGB(b))
  return `<fieldset class="quickField"><legend>${names[key]}${key==='color'?' · '+E(v.label):''}</legend><div>${values.map(value=>{
   const x=p.variants.find(x=>x[key]===value)
   const title=key==='color'?x.label:value
   return `<button type="button" title="${E(title)}" aria-label="${E(title)}" aria-pressed="${v[key]===value}" data-a="quickPick:${key}:${x.id}">${key==='color'?swatch(x):E(value)}</button>`
  }).join('')}</div></fieldset>`
 }).join('')
 modal(E(p.name),`<section class="quickSheet" data-original="${editing}" data-id="${id}"><div class="quickIntro">${img(p,v)}<div>${dualPrices(v)}<p>${E(desc(v))}</p></div></div>${controls}<div id="otherOptions"></div>${saving(p,v,true)}${editing?`
 <div class="cartAmount" aria-live="polite"><span>Итого за товары</span><b>${money(total()+cart[editing]*(pay(v)-pay(find(editing).v)))}</b></div>
 ${editing!==id&&cart[id]?`<p class="note">Такой вариант уже в корзине. После сохранения будет ${cart[id]+cart[editing]} шт.</p>`:''}
 <div class="quickFoot">${btn('close','Отмена','Отменить изменения','editItem')}${btn('swapItem:'+id,'Сохранить','Сохранить изменения','pill')}</div>`:`${appraisal(pay(v))}
 <div class="quickFoot"><a href="${linkP(p,v)}">Подробнее</a>${btn('buyNow:'+id,cart[id]?'В корзине':'В корзину',cart[id]?'К корзине':'В корзину','pill')}</div>`}</section>`)
 dlg.scrollTop=0
}
function quickPick(key,id){
 const {p,v}=find($('.quickSheet').dataset.id),value=find(id).v[key]
 if(v[key]===value){$('#otherOptions').innerHTML='';return}
 const keys=(v.ram?['ram','ssd','kit','color']:['storage','sim','color']).filter(k=>k!==key)
 const choices=p.variants.filter(x=>x[key]===value)
 const exact=choices.find(x=>keys.every(k=>x[k]===v[k]))
 if(exact){
  const top=dlg.scrollTop
  quickSheet(exact.id)
  dlg.scrollTop=top
  selectFeedback($('.quickField [data-a^="quickPick:'+key+':"][aria-pressed=true]'))
  if(key==='color')motion($('.quickIntro img'),[{opacity:.4},{opacity:1}],170)
  if(pay(exact)!==pay(v))motion($('.quickIntro .dual'),[{opacity:.5},{opacity:1}],140)
  tapFeedback();return
 }
 const other=$('#otherOptions')
 other.innerHTML=`<p>Такого сочетания нет. Выберите подходящий вариант.</p>${choices.map(x=>btn('quick:'+x.id,`<span>${E(desc(x))}</span><b>${money(pay(x))}</b>`,desc(x),'alternative')).join('')}`
 other.scrollIntoView({block:'nearest'})
}
function cardPhoto(el,step){
 const {p,v}=find(el.closest('article').dataset.id),pics=photos(p,v)
 if(pics.length<2)return
 const i=(Number(el.dataset.index)+step+pics.length)%pics.length
 el.dataset.index=i
 const pic=el.querySelector('img')
 pic.src=asset(pics[i]);pic.alt=p.name+' '+(p.captions?.[pics[i]]||v.label||'')+' · '+(i+1)+' из '+pics.length
 el.querySelectorAll('i').forEach((tick,n)=>tick.classList.toggle('lit',n===i))
 const reveal=()=>motion(pic,[{opacity:.35,translate:(step*14)+'px 0'},{opacity:1,translate:'0 0'}],220)
 pic.onload=null
 if(pic.complete)reveal()
 else pic.onload=reveal
}

const grid=arr=>`<div class="grid">${arr.map(x=>x.preowned?usedCard(x.preowned):card(x)).join('')}</div>`
// Only catalogue IDs are retained, separately for the store and its demo.
const recentKey=keyName+'.viewed'
let viewed=fromStore(recentKey,[])
viewed=Array.isArray(viewed)?viewed.filter(id=>find(id)).slice(0,8):[]
function remember(id){
 viewed=id?[id,...viewed.filter(x=>x!==id)].slice(0,8):[]
 try{if(id)localStorage.setItem(recentKey,JSON.stringify(viewed));else localStorage.removeItem(recentKey)}catch{}
}
function recentSection(){
 if(!viewed.length)return ''
 return `<section class="recent"><div class="row heading"><h2>Недавно смотрели</h2><button data-a="forget">Очистить</button></div><div class="recentStrip">${viewed.map(id=>{
  const {p,v}=find(id)
  return `<a href="${linkP(p,v)}">${img(p,v)}<span><b>${E(p.name)}</b>${desc(v)?`<small>${E(desc(v))}</small>`:''}<strong>${money(pay(v))}</strong> ${mode?'картой':'наличными'}</span></a>`
 }).join('')}</div></section>`
}
const facetNames={slug:'Модель',storage:'Комплектация',sim:'Тип SIM',ram:'Оперативная память',ssd:'Накопитель',label:'Цвет'}
const facetValue=(p,key)=>key==='slug'?p.slug:p.chosen[key]
function refine(rows,values){
 return rows.filter(p=>Object.entries(values).every(([key,value])=>!value||facetValue(p,key)===value))
}
function filterTools(rows){
 const count=Object.values(history.state?.facets||{}).filter(Boolean).length
 if(rows.length<2)return ''
 return `<div class="toolGroup">${count?btn('resetFacets','Сбросить','Сбросить фильтры','resetFacets'):''}${btn('facets',I('tune')+'<span>Фильтры</span>'+(count?`<b>${count}</b>`:''),'Фильтры','ib openFacets')}</div>`
}
function filterPool(){
 const [,group,id]=location.hash.split('?')[0].split('/')
 const family=families[group]?.find(row=>row[0]===id)
 return family?seriesRows(family):[]
}
function openFacets(){
 const rows=filterPool(),selected=history.state?.facets||{}
 const controls=Object.entries(facetNames).map(([key,title])=>{
  const opts=[...new Set(rows.map(p=>facetValue(p,key)).filter(Boolean))]
  if(!opts.length||opts.length===1&&rows.every(p=>facetValue(p,key)))return ''
  return `<label>${key==='storage'&&rows[0]?.group==='iPhone'?'Память':title}<select name="${key}"><option value="">Все</option>${opts.map(x=>`<option value="${E(x)}" ${selected[key]===x?'selected':''}>${E(key==='slug'?product(x).name:x)}</option>`).join('')}</select></label>`
 }).join('')
 modal('Фильтры',`<div class="facets">${controls}${btn('resetFacets','Сбросить всё','Сбросить всё','resetFacets')}${btn('applyFacets','Показать','Показать товары','pill')}</div>`)
 updateFacets()
}
function readFacets(){return Object.fromEntries(Array.from(dlg.querySelectorAll('.facets select'),el=>[el.name,el.value]).filter(([,v])=>v))}
function updateFacets(){
 const count=refine(filterPool(),readFacets()).length,apply=$('.facets .pill')
 apply.disabled=!count
 apply.textContent=count?'Показать · '+count:'Нет таких вариантов'
}
function setFacets(facets){
 history.replaceState({...history.state,chipOffset:$('.chips')?.scrollLeft||0,facets},'',location.href)
 filterCatalog()
 $('.openFacets')?.focus({preventScroll:true})
}
const accessories=()=>list.filter(({p})=>['AirPods','Watch'].includes(p.group)).sort((a,b)=>pay(a.v)-pay(b.v))
function bundle(){
 const {cap='',extra=''}=history.state?.kit||{}
 const options=accessories()
 const accessory=options.find(x=>x.v.id===extra)||options[0]
 return back('Главная')+`<section class="kits"><h2>Собрать комплект</h2><p>Выберите наушники или часы. Подберём iPhone на оставшуюся сумму.</p>
 <form id="kitForm"><label>Общий бюджет, ₽<input id="kitLimit" type="text" inputmode="numeric" maxlength="16" placeholder="Например, 120 000" value="${E(cap)}" aria-describedby="kitError"></label>
 <span id="kitError" role="alert"></span>
 <label>Аксессуар<select id="kitExtra">${options.map(({p,v})=>`<option value="${v.id}" ${accessory.v===v?'selected':''}>${E([p.name,desc(v),money(pay(v))].filter(Boolean).join(' · '))}</option>`).join('')}</select></label>
 <div id="kitPreview"></div>${payments()}</form><div id="kitResults" aria-live="polite"></div></section>`
}
function keepKit(){
 const kit={cap:$('#kitLimit').value,extra:$('#kitExtra').value}
 history.replaceState({...history.state,kit},'',location.href)
 return kit
}
function kitLine({p,v}){
 return `<a class="kitLine" href="${linkP(p,v)}">${img(p,v)}<span>${E(p.name)}<small>${E(desc(v))}</small></span><b>${money(pay(v))}</b>${I('right')}</a>`
}
function refreshKits(){
 const {cap,extra}=keepKit(),limit=parseBudget(cap),addon=find(extra),baseCost=pay(addon.v)
 $('#kitPreview').innerHTML=kitLine(addon)
 $('#kitLimit').setAttribute('aria-invalid',String(limit===null))
 $('#kitError').textContent=limit===null?'Введите сумму от 1 до 9 999 999 ₽.':''
 const results=$('#kitResults')
 if(limit===null){results.innerHTML='';return}
 const models=phones.map(p=>({p,v:cheapest(p)})).sort((a,b)=>pay(a.v)-pay(b.v))
 const ok=models.filter(({v})=>!limit||pay(v)+baseCost<=limit)
 const minimum=pay(models[0].v)+baseCost
 if(!ok.length){
  results.innerHTML=`<p class="kitTip">${E(models[0].p.name)} и ${E(addon.p.name)} вместе стоят ${money(minimum)}. До самого доступного комплекта не хватает ${money(minimum-limit)}.</p>${btn('minKit:'+minimum,'Установить '+money(minimum),'Увеличить бюджет до '+money(minimum),'secondary')}`
  return
 }
 const line=limit?'На iPhone остаётся '+money(limit-baseCost):'Комплекты от '+money(minimum)
 results.innerHTML=`<h3 aria-level="2">${line}</h3><p>${paymentLabel()} · без доставки. Цены за базовые комплектации.</p><div class="kitGrid">${ok.map(({p,v})=>{
  const sum=pay(v)+baseCost
  return `<div class="kitOption">${kitLine({p,v})}<div class="kitSum"><b>Вместе ${money(sum)}</b>${limit?'<span>Остаток '+money(limit-sum)+'</span>':''}</div>${btn('addKit:'+v.id+':'+extra,'Комплект в корзину','Добавить комплект с '+p.name,'pill')}</div>`
 }).join('')}</div>`
}
document.addEventListener('change',e=>{
 if(e.target.closest('.facets'))updateFacets()
 if(e.target.id==='kitExtra')refreshKits()
})
document.addEventListener('input',e=>{if(e.target.id==='kitLimit')refreshKits()})

function listPage(rows){
 const count=Math.min(history.state?.shown||8,rows.length)
 return grid(rows.slice(0,count))+(count<rows.length?`<div class="moreRows"><span>Показано ${count} из ${rows.length}</span>${btn('moreRows','Показать ещё','Показать ещё комплектации','secondary')}</div>`:'')
}
const rowPrice=p=>p.preowned?p.preowned.price:pay(p.chosen||cheapest(p))
const heroData=[['iphone-17-pro','Silver',1],['iphone-18-pro','Glacier',2],['iphone-air','Blue',2]]
function banner(){
 if(!designLook)return cover()
 const [key,c,i]=heroData[slide],p=product(key),v=p.variants.find(x=>x.color===c)
 return `<div class="banner s${slide}">
 <svg class="silk" viewBox="0 0 840 480" preserveAspectRatio="none" aria-hidden="true">
 <defs>
 <linearGradient id="fold" x1="20%" y1="0%" x2="72%" y2="94%"><stop stop-color="#b79afa" stop-opacity="0"/><stop offset=".37" stop-color="#e5d5ff" stop-opacity=".92"/><stop offset=".61" stop-color="#a074fc" stop-opacity=".72"/><stop offset="1" stop-color="#461793" stop-opacity=".15"/></linearGradient>
 <linearGradient id="shine" x1="12%" y1="14%" x2="94%" y2="81%"><stop stop-color="#efe6ff" stop-opacity="0"/><stop offset=".55" stop-color="white" stop-opacity=".88"/><stop offset="1" stop-color="white" stop-opacity=".05"/></linearGradient>
 </defs>
 <path fill="url(#fold)" d="M-30 500C410 479 63 61 485 93C650 106 795 249 915 63L941 318C650 413 584 153 379 229C186 302 407 502 45 530Z"/>
 <path fill="url(#fold)" opacity=".8" d="M51 511C470 430 86 26 505 80C706 104 743 152 915 58L890 220C723 340 229 48 284 364Q293 502 51 511Z"/>
 ${Array.from({length:20},(_,n)=>`<path d="M${n*6} 502 C${360+n*6} ${452-n*2} ${90+n*3} ${58+n*5} ${445+n*3} ${85+n*6} S 770 ${268+n*8} 925 ${25+n*11}" opacity="${.68-n*.025}" stroke="url(#shine)" stroke-width="1" fill="none"/>`).join('')}
 </svg>
 <div class="art" aria-hidden="true"><div class="device front">${img(p,v,i).replace('<img ','<img fetchpriority="high" ')}</div></div>
 <a class="heroLink" aria-label="Открыть ${p.name}" href="${linkP(p,v)}"></a>
 <div class="copy"><h1>${p.name.replace("iPhone ","iPhone<wbr> ").replace(" Pro","&nbsp;Pro")}</h1><div class="eyebrow">${v.storage} <span>·</span> ${v.sim}</div><p>${money(pay(v))}<small>${paymentLabel()}</small></p><a class="pill" href="${linkP(p,v)}">Выбрать ${I('right')}</a></div>
 <div class="pager">${heroData.map((_,i)=>btn('slide:'+i,'',product(heroData[i][0]).name,slide===i?'on':'')).join('')}</div>
 <div class="arrows">${icon('slide:'+((slide+2)%3),'left','Предыдущий баннер')}${icon('slide:'+((slide+1)%3),'right','Следующий баннер')}</div></div>`
}
const families={
 iPhone:[
  ['18','iPhone 18','iphone-18-pro','iphone-18-pro-max'],
  ['17','iPhone 17','iphone-17-pro','iphone-17-pro-max','iphone-17'],
  ['Air','iPhone Air','iphone-air'],['16','iPhone 16','iphone-16'],['15','iPhone 15','iphone-15']],
 MacBook:[
  ['Air','MacBook Air','macbook-air','macbook-air-15','macbook-air-13-m4','macbook-air-15-m4','macbook-air-15-m3'],
  ['Pro','MacBook Pro','macbook-pro-14-m5','macbook-pro-16-m5-pro','macbook-pro-16-m4-max','macbook-pro-14-m3','macbook-pro-14-m2-pro'],
  ['Neo','MacBook Neo','macbook-neo-13']],
 iPad:[['Pro','iPad Pro','ipad-pro','ipad-pro-13-m5'],['Air','iPad Air','ipad-air-11','ipad-air-13','ipad-air'],['mini','iPad mini','ipad-mini-7'],['base','iPad','ipad-a16']],
 AirPods:[['base','AirPods','airpods-4','airpods-4-anc'],['Pro','AirPods Pro','airpods-pro-3','airpods-pro-2-usb-c'],['Max','AirPods Max','airpods-max-2','airpods-max-usb-c']],
 Watch:[['Ultra','Ultra','apple-watch-ultra-3'],['Series','Series','apple-watch-series-12','apple-watch-series-11'],['SE','Watch SE','apple-watch-se-3']]
}
const titles={iPhone:'iPhone',MacBook:'MacBook',iPad:'iPad',AirPods:'AirPods',Watch:'Apple Watch',used:'Б/У iPhone'}
function tile(url,label,slug,color){
 const branch=url.split('/'),related=branch.length===3?families[branch[1]].find(row=>row[0]===branch[2]):null
 const start=related?Math.min(...related.slice(2).map(code=>pay(cheapest(product(code))))):0
 const p=product(slug),v=p.variants.find(x=>x.color===color)||cheapest(p)
 if(related&&!designLook){
  const models=related.slice(2).map(product)
  const count=models.reduce((n,x)=>n+x.variants.length,0)
  const labelCount=count%10===1&&count%100!==11?'вариант':count%10>=2&&count%10<=4&&(count%100<12||count%100>14)?'варианта':'вариантов'
  const description=p.group==='iPhone'&&models.length>1?models.map(m=>m.name.replace('iPhone ','')).sort((a,b)=>a.length-b.length).join(' · '):count+' '+labelCount
  return `<a class="familyLink" href="#${url}"><span>${img(p,v)}</span><div class="familyBody"><b>${E(label)}</b><small>${E(description)}</small><strong>от ${money(start)} <em>${mode?'картой':'наличными'}</em></strong>${appraisal(start)}</div>${I('right')}</a>`
 }
 return `<a href="#${url}"><span>${img(p,v)}</span><b>${E(label)}${related?`<small>от ${money(start)} · ${mode?'картой':'наличными'}</small>`:''}</b>${related?I('right'):''}${related?appraisal(start):''}</a>`
}
function cats(){
 if(!designLook)return departments()
 return `<div class="tiles">${[['iPhone','iphone-17-pro','Silver'],['MacBook','macbook-pro-14-m5'],['iPad','ipad-air-11','Purple'],['AirPods','airpods-pro-3'],['Watch','apple-watch-ultra-3'],['used','iphone-15','Green']].map(([g,p,c])=>tile(g==='used'?g:'catalog/'+g,titles[g],p,c)).join('')}</div>`
}
const services=()=>`<div class="services">
 <a href="#trade">${I('exchange')}<span><b>Trade-In</b><small>Оценить свой iPhone</small></span></a>
 <a href="#pick" class="finderLink">${I('match')}<span><b>Подбор</b><small>По цене, памяти и SIM</small></span></a>
 <a href="#bundle">${I('kit')}<span><b>Комплект</b><small>iPhone и аксессуар</small></span></a>
 </div>`

// Each banner links to the exact configuration whose price is visible.
const covers=[
 ['iphone-17-pro','Silver','Deep Blue','Cosmic Orange'],
 ['iphone-17','Lavender','Sage','Mist Blue'],
 ['iphone-air','Blue','Gold','Black']
]
function coverVariants(index){
 const [slug,...finishes]=covers[index],p=product(slug)
 return {p,phones:finishes.map(c=>p.variants.find(v=>v.color===c)),photo:index===0?1:2}
}
// Fetch only the next visible finishes while the carousel is running.
const warmedCovers=new Set()
function warmNextCover(){
 if(navigator.connection?.saveData||location.protocol==='file:')return
 const {p,phones,photo}=coverVariants((slide+1)%covers.length)
 for(const v of [phones[finishBySlide[(slide+1)%covers.length]]]){
  const src=asset(photos(p,v)[photo])
  if(warmedCovers.has(src))continue
  warmedCovers.add(src)
  const preload=new Image()
  preload.fetchPriority='low'
  preload.onerror=()=>warmedCovers.delete(src)
  preload.src=src
 }
}
// Keep the selected finish, exact SKU, price and picture together on every slide.
const finishBySlide=[2,0,0]
function cover(){
 const {p,phones,photo}=coverVariants(slide)
 const finish=finishBySlide[slide],v=phones[finish],dest=linkP(p,v)
 const title=slide===2?'iPhone <em>Air</em>':E(p.name)
 const art=img(p,v,photo).replace('<img ','<img fetchpriority="high" ')
 const next=(slide+1)%covers.length,previous=(slide+covers.length-1)%covers.length
 return `<div class="aHero model${slide} frost${finish}" data-model="${slide}" data-visible="${slide}">
 <div class="aText"><h1>${title}</h1><p>${E(v.storage)} · ${E(v.label)}</p></div>
 <a href="${dest}" class="airPhoto" aria-label="Подробнее об ${E(p.name)}">
 <span class="cut cover${slide}" aria-hidden="true"><span class="phoneBack back${finish}">${art}</span></span></a>
 <div class="aShop">
 <div class="airColors" role="group" aria-label="Цвет корпуса">${phones.map((x,i)=>`<button data-a="finish:${i}" aria-label="${E(x.label)}" aria-pressed="${i===finish}">${swatch(x)}</button>`).join('')}</div>
 <a href="${dest}" class="aChoose" aria-label="К модели ${E(p.name)}">К модели</a>
 <strong>${money(pay(v))}<small>${mode?'картой +15%':'наличными'}</small></strong></div>
 <div class="airControls">${icon('slide:'+previous,'left','Предыдущая модель','previous')}${rotationButton()}${icon('slide:'+next,'right','Следующая модель','next')}</div>
 </div>`
}

function departments(){
 const data=[['iPhone','iphone-17-pro','Deep Blue',0],['MacBook','macbook-air','Sky Blue',0],['iPad','ipad-air-11','Purple',0],['AirPods','airpods-pro-3','',1],['Watch','apple-watch-ultra-3','Ocean',0],['used','iphone-15','Green',3]]
 return `<div class="departments" aria-label="Категории товаров" role="group">${data.map(([key,slug,color,i])=>{
  const p=product(slug),v=p.variants.find(x=>x.color===color)||cheapest(p)
  return `<a class="dept dept${key}" href="#${key==='used'?key:'catalog/'+key}"><span aria-hidden="true">${img(p,v,i)}</span><b>${titles[key]}</b></a>`
 }).join('')}</div>`
}
const sku=(slug,color)=>{
 const p=product(slug),v=p.variants.find(x=>x.color===color)||cheapest(p)
 return {p,v,link:linkP(p,v),price:money(pay(cheapest(p))),image:(n=0)=>img(p,v,n).replace('<img ','<img loading="lazy" ')}
}
const sections=[
 ['iPhone','iPhone','iphone-17-pro','Silver'],['MacBook','Mac','macbook-air','Sky Blue'],['iPad','iPad','ipad-air-11','Blue'],
 ['Watch','Watch','apple-watch-ultra-3','Trail'],['AirPods','AirPods','airpods-pro-3','',1],['used','Б/У','iphone-15','Green',3]]
function rail(n=6){
 return `<div class="racks">${sections.slice(0,n).map(([k,t,s,c,i])=>`<a href="#${k==='used'?k:'catalog/'+k}"><span>${sku(s,c).image(i)}</span>${t}</a>`).join('')}</div>`
}
const titleLink=(title,dest='#catalog/iPhone',label='Все модели')=>`<div class="tHead"><h2>${title}</h2><a href="${dest}">${label} ${I('right')}</a></div>`
function miniShelf(keys){
 return `<div class="miniShelf">${keys.map((id,i)=>{
  const x=sku(id)
  return `<a href="${x.link}"><span aria-hidden="true">${x.image()}</span><div><b>${x.p.name}</b><small>от ${x.price}</small></div>${I('right')}</a>`
 }).join('')}</div>`
}
function storeHome(){
 const featured=['macbook-air','ipad-air-11','apple-watch-ultra-3','airpods-pro-3'].map(product)
 return `<div class="front"><section id="hero" aria-label="Модели iPhone">${cover()}</section>
 ${rail(5)}
 <button class="visitStore" data-a="pickup">${I('pin')}Самовывоз · Горбушкин двор, VIP-39 ${I('right')}</button>
 ${titleLink('Линейка iPhone')}${miniShelf(['iphone-17-pro','iphone-17','iphone-16','iphone-15'])}</div>
 <div class="helpRow"><a href="#pick">${I('match')}Подбор</a><a href="#trade">${I('exchange')}Trade-In</a><a href="#bundle">${I('kit')}Комплект</a></div>
 ${priceNotice()}${recentSection()}${titleLink('Техника Apple','#catalog','Весь каталог')}${grid(featured)}${showroom()}`
}
function modelTabs(rows){
 const keys=[...new Set(rows.map(p=>p.slug))]
 const {slug:chosen='',...other}=history.state?.facets||{}
 const capacities=rows[0]?.group==='iPhone'?[...new Set(rows.map(x=>x.chosen.storage).filter(Boolean))].sort((a,b)=>asGB(a)-asGB(b)):[]
 const quick=capacities.length>1
 const {storage,...rest}=history.state?.facets||{}
 const usable=new Set(quick?refine(rows,rest).map(x=>x.chosen.storage):[])
 const memory=quick?`<div class="capacity${storage?' activeFilters':''}" role="group" aria-label="Память">${capacities.map((value,index)=>{
  const active=storage===value
  const action=active?'removeFacet:storage':'capacity:'+index
  return `<button data-a="${action}" data-capacity="${E(value)}" type="button" aria-label="${active?'Снять фильтр памяти':'Память'} ${E(value)}" aria-pressed="${active}" ${!usable.has(value)?'disabled':''}>${E(value)}${active?I('close'):''}</button>`
 }).join('')}</div>`:''
 const sims=[...new Set(rows.map(x=>x.chosen.sim).filter(Boolean))]
 const {sim,...exceptSim}=history.state?.facets||{}
 const networks=sims.length>1?`<div class="networks" role="group" aria-label="Тип SIM">${sims.map(value=>{
  const active=sim===value
  const available=refine(rows,{...exceptSim,sim:value}).length
  return `<button type="button" data-a="network" data-sim="${E(value)}" aria-pressed="${active}" ${available?'':'disabled'}>${E(value)}</button>`
 }).join('')}</div>`:''
 const tags=Object.entries(other).filter(([k,v])=>v&&(!quick||k!=='storage')&&(!networks||k!=='sim')).map(([k,v])=>btn('removeFacet:'+k,E(v)+I('close'),'Снять фильтр '+v))
 const options=keys.length<2?'':`<div class="models" role="group" aria-label="Модель">${['',...keys].map(slug=>{
  const disabled=slug&&!refine(rows,{...other,slug}).length
  const name=slug?product(slug).name.replace(/^iPhone /,'').replace(/^MacBook /,''):'Все'
  return `<button type="button" data-a="onlyModel:${slug}" aria-pressed="${slug===chosen}" ${disabled?'disabled':''}>${E(name)}${slug===chosen?'<span aria-hidden="true" class="tabMarker"></span>':''}</button>`
 }).join('')}</div>`
 return options+((memory||networks)?`<div class="chips">${memory}${networks}</div>`:'')+(tags.length?`<div class="activeFilters">${tags.join('')}</div>`:'')
}

function home(){
 if(!designLook)return storeHome()
 const family=grid(['iphone-18-pro','iphone-17','iphone-17-pro','iphone-air'].map(product))
 const categories=`<div class="row heading catHead"><h2>Каталог</h2><button data-a="pickup">${I('pin')}Как добраться</button></div>${cats()}`
 if(designLook===2)return `<section id="hero" class="catalogHero"><div><span>IPHONE BY SALIM · МОСКВА</span><h1>Выберите устройство</h1><p>iPhone, MacBook, iPad и аксессуары</p><a class="pill" href="#catalog">Перейти в каталог ${I('right')}</a></div></section>${categories}<div class="row heading"><h2>Модели iPhone</h2><a href="#catalog/iPhone">Все модели ${I('right')}</a></div>${family}${services()}${showroom()}`
 if(designLook===3)return `<section id="hero">${banner()}</section><section class="finderRibbon"><span>НАЙТИ СВОЮ МОДЕЛЬ</span><a href="#pick">Подобрать iPhone по бюджету, памяти и SIM ${I('right')}</a></section><div class="row heading"><h2>iPhone</h2><a href="#catalog/iPhone">Все модели ${I('right')}</a></div>${family}${categories}${services()}${showroom()}`
 if(designLook===4)return `<section id="hero" class="locationHero"><div><span>ЖДЁМ В ГОСТИ</span><h1>Магазин у Горбушки</h1><p>ТЦ «Горбушкин двор» · павильон VIP‑39</p><div>${btn('pickup',I('pin')+'Проложить маршрут','Узнать маршрут','pill')}<a href="https://t.me/iphonesalim/77" target="_blank" rel="noopener noreferrer">Видео дороги ${I('right')}</a></div></div><img src="${asset('gorbushka.webp')}" alt="Здание ТЦ Горбушкин двор" fetchpriority="high" width="1060" height="706"></section>${realUsed}<div class="row heading"><h2>Каталог магазина</h2><a href="#catalog">Новая техника ${I('right')}</a></div>${categories}${family}${services()}`
 if(designLook===5)return `<section id="hero" class="flowHero"><span>ПОДБОР · ОБМЕН · КОМПЛЕКТ</span><h1>С чего начнём?</h1><p>Подберите телефон под свой бюджет или соберите корзину для обсуждения с Салимом.</p><div>${services()}</div></section><div class="row heading"><h2>Если уже знаете модель</h2><a href="#catalog">Весь каталог ${I('right')}</a></div>${family}${categories}<section class="quickHelp"><div><b>Нужна помощь с выбором?</b><p>Сравните две модели и сохраните подборку ссылкой.</p></div><a class="pill" href="#pick">Подобрать iPhone ${I('right')}</a></section>${showroom()}`
 return `<section id="hero">${banner()}</section>${services()}<div class="row heading catHead"><h2>Каталог</h2><button data-a="pickup">${I('pin')}Как добраться</button></div>${cats()}${recentSection()}<div class="row heading"><h2>iPhone</h2><a href="#catalog/iPhone">Все серии ${I('right')}</a></div>${family}${showroom()}`
}
function seriesRows(family){
 const models=family.slice(2).map(product)
 const pools=models.map(p=>{
  const sorted=p.variants.slice().sort((x,y)=>pay(x)-pay(y))
  const first=sorted.filter((v,i)=>sorted.findIndex(x=>x.color===v.color)===i)
  if(p.slug==='iphone-17-pro-max'&&first.length>1)first.push(first.shift())
  return [...first,...sorted.filter(x=>!first.includes(x))]
 })
 const rows=[]
 while(pools.some(q=>q.length)){
  for(const [i,q] of pools.entries())if(q.length)rows.push({...models[i],chosen:q.shift()})
 }
 return rows
}
const crumbs=(parts)=>`<div class="crumbs">${parts.map(([href,t])=>`<a href="#${href}">${E(t)}</a>`).join(I('right'))}</div>`
function catalog(g,id){
 const path=[['home','Главная'],['catalog','Каталог']]
 if(!g&&page()==='catalog')return back('Главная')+'<h2>Каталог</h2>'+cats()+services()
 const branch=families[g],family=branch?.find(f=>f[0]===id)
 if(g&&!family&&id!=='all')return crumbs(path)+`<div class="row heading"><h2>${titles[g]}</h2><a href="#catalog/${g}/all">Все модели ${I('right')}</a></div><div class="tiles branches ${branch.length===3?'three':''}">${branch.map(([key,label,slug])=>tile('catalog/'+g+'/'+key,label,slug,key==='17'?'Cosmic Orange':key==='18'?'Glacier':key==='Neo'?'Blush':'')).join('')}</div>`+(g==='iPhone'?services():'')
 let a=g?family?seriesRows(family):db.filter(p=>p.group===g):term?match(term):[]
 const section=!g&&searchSection(term)
 if(section)return back('Каталог','catalog')+`<h2>Поиск</h2><a class="sectionResult" href="${section.url}">${I(section.icon)}${section.label} ${I('right')}</a>`
 const tools=family?filterTools(a):''
 const tabs=family&&!designLook?modelTabs(a):''
 if(family)a=refine(a,history.state?.facets||{})
 if(sort!=='default')a.sort((x,y)=>(rowPrice(x)-rowPrice(y))*(sort==='asc'?1:-1))
 const headerText=g?E(family?.[1]||titles[g]):'Поиск'
 const num=a.length,last=num%10,pl=num%100
 const word=pl>=11&&pl<=14?'вариантов':last===1?'вариант':last>=2&&last<=4?'варианта':'вариантов'
 const title=g?`<span class="seriesSelect">${headerText}${I('right')}<select id="chooseSeries" aria-label="Сменить серию ${E(titles[g])}">${[...branch,['all','Все модели']].map(([code,t])=>`<option value="${g}/${code}" ${code===id?'selected':''}>${E(t)}</option>`).join('')}</select></span>`:headerText
 return (g?crumbs([...path,['catalog/'+g,titles[g]]]):back('Каталог','catalog'))+`<div class="row heading seriesTitle"><h2>${title}</h2><small>${num} ${word}</small></div>`+
 tabs+(!g&&!num?`<section class="empty"><h2>Ничего не нашлось</h2><p>Попробуйте другое название или выберите категорию</p>${rail(5)}<a href="#catalog" class="pill">Весь каталог</a></section>`:`<div class="row sorter"><select aria-label="Сортировка" id="sort">${['По умолчанию','Сначала дешевле','Сначала дороже'].map((t,i)=>`<option value="${['default','asc','desc'][i]}" ${sort===['default','asc','desc'][i]?'selected':''}>${t}</option>`).join('')}</select>${tools}</div>`+
(a.length?family?listPage(a):grid(a):empty('Ничего не нашлось')))
}


const phones=db.filter(p=>p.group==='iPhone')
const phoneById=id=>list.find(x=>x.v.id===id&&x.p.group==='iPhone')
const asGB=s=>parseInt(s)*(s.includes('ТБ')?1024:1)
const diffMoney=n=>n===0?'Та же цена':(n>0?'+':'−')+money(Math.abs(n))
// Width, height and depth in millimetres. Apple model specifications.
const sizes={
 'iphone-18-pro':[71.9,150,8.75],'iphone-18-pro-max':[78,163.4,8.75],
 'iphone-17-pro':[71.9,150,8.75],'iphone-17-pro-max':[78,163.4,8.75],
 'iphone-17':[71.5,149.6,7.95],'iphone-air':[74.7,156.2,5.64],
 'iphone-16':[71.6,147.6,7.8],'iphone-15':[71.6,147.6,7.8]
}
const specSource={
 'iphone-17-pro':125090,'iphone-17-pro-max':125091,'iphone-17':125089,
 'iphone-air':125092,'iphone-16':121029,'iphone-15':111831
}
const mm=value=>Number(value.toFixed(2)).toLocaleString('ru-RU')
function silhouette(first,second){
 const pair=[first,second],a=sizes[first.slug],b=sizes[second.slug]
 const difference=[[1,'выше','ниже'],[0,'шире','уже'],[2,'толще','тоньше']].filter(([i])=>a[i]!==b[i]).map(([i,up,down])=>`${a[i]<b[i]?up:down} на ${mm(Math.abs(a[i]-b[i]))} мм`)
 const same=a.every((n,i)=>b[i]===n)
 return `<div class="bodyView" data-view="beside">
 <div class="bodyTabs" role="group" aria-label="Вид сравнения">
 <button type="button" data-a="layout:beside" aria-pressed="true">Рядом</button>
 <button type="button" data-a="layout:over" aria-pressed="false">Наложить</button>
 <button type="button" data-a="layout:edge" aria-pressed="false">Сбоку</button></div>
 <div class="drawing" aria-hidden="true">${pair.map(p=>{
  const [x,y,z]=sizes[p.slug]
  return `<div class="outlinePhone" style="--width:${x/1.72}%;--height:${y/1.72}%;--edge:${z/1.72}%"><i></i></div>`
 }).join('')}</div>
 <div class="figureLegend">${pair.map(p=>{
  const src=specSource[p.slug]?'https://support.apple.com/en-us/'+specSource[p.slug]:'https://www.apple.com/iphone-18-pro/specs/'
  return `<div><b>${E(p.name)}</b><span>${sizes[p.slug].map(mm).join(' × ')} мм</span><a href="${src}" target="_blank" rel="noopener noreferrer">Данные Apple ${I('right')}</a></div>`
 }).join('')}</div>
 <p class="dimensionsNote">Ширина × высота × толщина. Схема в едином масштабе, без выступа камер.</p>
 <p class="sizeDelta">${same?'Габариты корпусов совпадают.':`${E(second.name)} ${difference.length===1?difference[0]:difference.slice(0,-1).join(', ')+' и '+difference.at(-1)}.`}</p></div>`
}
function chooseBody(p){
 const other=product(p.slug==='iphone-17-pro-max'?'iphone-17-pro':'iphone-17-pro-max')
 modal('Размеры iPhone',`<label class="bodyPicker">Сравнить с<select id="otherPhone">${phones.filter(q=>q!==p&&sizes[q.slug]).map(q=>`<option ${q===other?'selected':''} value="${q.slug}">${E(q.name)}</option>`).join('')}</select></label><div id="bodyPreview">${silhouette(p,other)}</div>`)
 $('#otherPhone').onchange=e=>{$('#bodyPreview').innerHTML=silhouette(p,product(e.target.value))}
}
function alternativePhones(v){
 const size=asGB(v.storage)
 const choices=phones.flatMap(p=>{
  const rows=p.variants.filter(x=>pay(x)<pay(v)&&x.sim===v.sim&&asGB(x.storage)>=size&&p!==current)
  if(!rows.length)return []
  return [{p,v:cheapest({variants:rows})}]
 }).sort((x,y)=>pay(y.v)-pay(x.v)).slice(0,3)
 if(!choices.length)return ''
 return `<details class="cheaper"><summary>Дешевле с той же SIM</summary>
 <p class="note">От ${E(v.storage)} памяти · ${E(v.sim)} · ${paymentLabel()}</p>
 ${choices.map(x=>`<a href="${withPayment('#compare/'+v.id+'/'+x.v.id)}">${img(x.p,x.v)}<span><b>${E(x.p.name)}</b><small>${money(pay(x.v))} · экономия ${money(pay(v)-pay(x.v))}</small></span>${I('right')}</a>`).join('')}
 <a class="budgetLink" href="#pick/${pay(v)}/${size}/${v.sim==='eSIM'?'digital':'slot'}">Подобрать по бюджету ${I('right')}</a></details>`
}
function relaxed(limit,size,type){
 if(!limit||!size&&type==='any')return ''
 const options=phones.flatMap(p=>{
  const variants=p.variants.filter(v=>pay(v)<=limit&&(type==='any'||(type==='digital'?v.sim==='eSIM':v.sim==='SIM + eSIM'))&&size&&asGB(v.storage)<size)
  const best=Math.max(...variants.map(v=>asGB(v.storage)))
  if(!variants.length)return []
  return [{p,v:cheapest({variants:variants.filter(v=>asGB(v.storage)===best)})}]
 }).sort((x,y)=>asGB(y.v.storage)-asGB(x.v.storage)||pay(x.v)-pay(y.v)).slice(0,3)
 if(!options.length)return ''
 return `<div class="budgetPlan"><h3>До ${money(limit)} с меньшей памятью</h3>${options.map(({p,v})=>`<a href="${linkP(p,v)}">${img(p,v)}<span><b>${E(p.name)}</b><small>${E(v.storage)} · ${E(v.sim)}</small></span><strong>${money(pay(v))}</strong></a>`).join('')}</div>`
}

// Watch a specific SKU and payment method. Only compare like-for-like prices.
const alertKey=keyName+'.priceWatches'
const watchData=fromStore(alertKey,[])
let watches=(Array.isArray(watchData)?watchData:[]).filter(x=>x&&find(x.id)&&[0,1].includes(x.mode)&&Number.isFinite(x.base))
const watchFor=id=>watches.find(x=>x.id===id&&x.mode===mode)
const watchPrice=x=>cost(find(x.id).v,x.mode)
const reductions=()=>watches.filter(x=>watchPrice(x)<x.base)
function watchButton(v){
 const on=!!watchFor(v.id)
 return `<button type="button" data-a="watch:${v.id}" class="watchLink" aria-pressed="${on}">${I('bell')}${on?'Цена отслеживается':'Следить за ценой'}</button>`
}
function updateWatch(id,method,remove){
 const {p,v}=find(id)
 const next=watches.filter(x=>x.id!==id||x.mode!==method)
 if(!remove)next.unshift({id,mode:method,base:cost(v,method)})
 try{localStorage.setItem(alertKey,JSON.stringify(next))}catch{
  notify('Браузер не разрешил сохранить подписку')
  return
 }
 watches=next
 dlg.close()
 if(page()==='favorites')render()
 else{
  const button=$('.watchLink')
  if(button)button.outerHTML=watchButton(v)
  header()
 }
 notify(remove?'Отслеживание отключено':'Цена сохранена в избранном')
}
function watchDialog(id){
 const {p,v}=find(id),on=watchFor(id)
 modal('Следить за ценой',`<div class="watchForm"><strong>${E(p.name)}</strong><p>${E(desc(v))}</p><b>${money(pay(v))} · ${paymentLabel()}</b>
 <p>При следующем открытии магазина в этом браузере вы увидите, если цена этой комплектации снизится. Отслеживание доступно в избранном.</p>
 ${btn((on?'unwatch:':'track:')+id+':'+mode,on?'Перестать следить':'Сохранить цену',on?'Перестать следить':'Сохранить цену','pill')}</div>`)
}
function watchList(){
 if(!watches.length)return ''
 return `<section class="priceList"><h3>Отслеживание цен</h3>${watches.map(x=>{
  const {p,v}=find(x.id),amount=watchPrice(x)
  return `<div><a href="${withPayment(linkP(p,v),x.mode)}">${img(p,v)}<span><b>${E(p.name)}</b><small>${E(desc(v))} · ${x.mode?'картой':'наличными'}</small><strong>${money(amount)}</strong> ${amount<x.base?`<em>Снижение на ${money(x.base-amount)}</em>`:''}</span></a>${icon('unwatch:'+x.id+':'+x.mode,'close','Перестать следить за ценой '+p.name)}</div>`
 }).join('')}</section>`
}
function priceNotice(){
 const drops=reductions()
 if(!drops.length)return ''
 const x=drops[0]
 return `<a href="#favorites" class="priceNotice">${I('bell')}<span>${E(find(x.id).p.name)} подешевел на ${money(x.base-watchPrice(x))}</span>${I('right')}</a>`
}
function favorites(){
 if(!favs.length&&!watches.length)return empty('В избранном пока пусто')
 return back('Главная')+`<div class="findTitle"><h2>Избранное</h2>${!demo&&favs.length?btn('collection','Поделиться','Создать ссылку на подборку'):''}</div>
 ${watchList()}${favs.length?grid(favs.map(find).filter(Boolean).map(({p,v})=>({...p,chosen:v}))):''}`
}
function collection(){
 modal('Собрать подборку',`<form id="curate"><p class="note">Отметьте товары для ссылки. Ваша корзина и данные доставки останутся в этом браузере.</p>
 ${favs.map(id=>{
  const {p,v}=find(id)
  return `<label><input name="version" type="checkbox" value="${id}" checked>${img(p,v)}<span><b>${E(p.name)}</b><small>${E(desc(v))}</small>${money(pay(v))}</span></label>`
 }).join('')}<button class="pill">Создать ссылку</button></form>`)
 const form=$('#curate')
 form.onchange=()=>{form.querySelector('button').disabled=!form.querySelector('input:checked')}
 form.onsubmit=e=>{
  e.preventDefault()
  const ids=new FormData(form).getAll('version').map(id=>id+'~1').join(',')
  const url=publishedURL('#shared/'+ids)
  if(!readShared(ids)||url.length>1900)return notify('Выберите меньше товаров')
  modal('Ссылка на подборку',`<p>Ссылка откроет выбранные комплектации и цены ${mode?'при оплате картой':'за наличные'}.</p><textarea aria-label="Ссылка на подборку" readonly rows="3">${E(url)}</textarea>
  ${btn('copy','Скопировать ссылку','Скопировать ссылку','pill')}<a class="line" href="${E(withPayment('#shared/'+ids))}">Посмотреть подборку ${I('right')}</a>`)
 }
}
function readFilters(){
 const [,limit,size,type]=location.hash.split('/')
 return {limit:/^\d{1,7}$/.test(limit)?Number(limit):0,size:['128','256','512','1024','2048'].includes(size)?+size:0,type:['slot','digital'].includes(type)?type:'any'}
}
function offers(){
 const {size,type}=readFilters()
 return phones.flatMap(p=>{
  const variants=p.variants.filter(v=>(!size||asGB(v.storage)===size)&&(type==='any'||(type==='slot'?v.sim==='SIM + eSIM':v.sim==='eSIM')))
  return variants.length?[{p,v:cheapest({variants})}]:[]
 }).sort((a,b)=>pay(a.v)-pay(b.v))
}
function picker(){
 const {limit,size,type}=readFilters()
 const opts=(a,val)=>a.map(([x,label])=>`<option value="${x}" ${x===val?'selected':''}>${label}</option>`).join('')
 return back('Главная')+`<section class="finder"><div class="findTitle"><h2>Подобрать iPhone</h2><a href="#pick">Сбросить</a></div>
 <form id="picker"><label>Бюджет, ₽<input inputmode="decimal" autocomplete="off" enterkeyhint="done" aria-describedby="budgetError" id="budget" placeholder="Без лимита" value="${limit?limit.toLocaleString("ru-RU"):''}"></label>
 <label>Память<select id="memory">${opts([[0,'Любая'],[128,'128 ГБ'],[256,'256 ГБ'],[512,'512 ГБ'],[1024,'1 ТБ'],[2048,'2 ТБ']],size)}</select></label>
 <label>Тип SIM<select id="connection">${opts([['any','Любой'],['slot','SIM + eSIM'],['digital','Только eSIM']],type)}</select></label>
 ${payments()}</form><p id="budgetError" role="alert" hidden></p>
 <div id="matches" aria-live="polite">${recommend()}</div></section>`
}
function recommend(){
 const {limit,size,type}=readFilters(),all=offers(),ok=all.filter(x=>!limit||pay(x.v)<=limit)
 const selectedId=history.state?.pinned
 const pinned=ok.find(x=>x.v.id===selectedId)
 const rows=ok.map(({p,v})=>{
  const selected=pinned?.v.id===v.id
  const action=selected?btn('pin:','Убрать из сравнения','Убрать из сравнения','pinned'):pinned?`<a class="pair" href="#compare/${pinned.v.id}/${v.id}">Сравнить с ${E(pinned.p.name)}</a>`:btn('pin:'+v.id,'Сравнить','Сравнить '+p.name,'pair')
  return `<section class="offer"><a href="${linkP(p,v)}">${img(p,v)}<span><b>${E(p.name)}</b><span class="variant">${E(desc(v))}</span><strong>${money(pay(v))}</strong></span>${I('right')}</a>${action}</section>`
 }).join('')
 const more=all.length&&limit&&!ok.length?`<p>Самый доступный вариант — ${E(all[0].p.name)} за ${money(pay(all[0].v))}. Это на ${money(pay(all[0].v)-limit)} выше бюджета.</p><button class="pill" data-a="nolimit">Убрать лимит</button>`:''
 return `<div class="matchnote">${ok.length?(ok.length===1?'Подходит 1 модель.':`Подходят ${ok.length} ${ok.length<5?'модели':'моделей'}.`)+(ok.length===1?' Показана самая доступная версия.':' Для каждой модели указана минимальная цена.'):limit&&size?`До ${money(limit)} нет iPhone с памятью ${size>=1024?size/1024+' ТБ':size+' ГБ'}${type==='any'?'':type==='digital'?' и только eSIM':' и слотом для SIM'}.`:'По этим условиям моделей нет. Попробуйте изменить фильтры.'}</div>
 ${pinned?`<div class="pinInfo"><span>Сравниваем с <b>${E(pinned.p.name)}</b> · ${E(desc(pinned.v))}</span>${icon('pin:','close','Убрать из сравнения')}</div>`:''}
 ${!ok.length?relaxed(limit,size,type):''}${more}<div class="offerRows">${rows}</div>`
}
function parseBudget(raw){
 let text=raw.trim().toLowerCase().replace(/\s*(?:₽|руб\.?|р\.)$/u,'').trim()
 if(!raw.trim())return 0
 const thousands=/\s*(?:тыс\.?|к|k)$/u.test(text)
 if(thousands)text=text.replace(/\s*(?:тыс\.?|к|k)$/u,'')
 if(!/^(?:\d+|\d{1,3}(?:\s\d{3})+)(?:[.,]\d{1,2})?$/.test(text))return null
 const [rub,cents='']=text.replace(/\s/g,'').split(/[.,]/)
 const n=(Number(rub)*100+Number(cents.padEnd(2,'0')))*(thousands?1000:1)
 return n>=100&&n<1e9?Math.floor(n/100):null
}
function applyFilters(format=false){
 const input=$('#budget'),error=$('#budgetError')
 const value=parseBudget(input.value)
 input.setAttribute('aria-invalid',String(value===null))
 error.hidden=value!==null
 error.textContent=value===null?'Введите сумму от 1 до 9 999 999 ₽, например 90 000. Оставьте поле пустым для подбора без лимита.':''
 if(value===null){
  $('#matches').replaceChildren()
  return false
 }
 if(format)input.value=value?value.toLocaleString('ru-RU'):''
 const url='#pick/'+value+'/'+$('#memory').value+'/'+$('#connection').value
 if(location.hash!==url)history.replaceState({...history.state,position:0},'',url)
 $('#matches').innerHTML=recommend()
 return true
}
function pin(id){
 history.replaceState({pinned:id},'',location.href)
 $('#matches').innerHTML=recommend()
 if(id)$('#matches').scrollIntoView({block:'start'})
}
function comparison(a,b){
 const pair=[find(a),find(b)]
 if(!pair.every(Boolean)||a===b)return empty('Выберите два разных товара для сравнения')
 const delta=pay(pair[1].v)-pay(pair[0].v)
 const chart=pair.every(x=>sizes[x.p.slug])&&pair[0].p!==pair[1].p?silhouette(pair[0].p,pair[1].p):''
 const row=(key,f)=>`<div class="versusRow"><span>${key}</span>${pair.map(x=>`<b>${E(f(x))}</b>`).join('')}</div>`
 return `<section class="comparison">${returnLink('В каталог','catalog')}<div class="findTitle"><h2>Сравнение</h2>${demo||location.protocol==='file:'?'':btn('share','Ссылка','Скопировать ссылку')}</div>
 <div class="versusHead">${pair.map(({p,v})=>`<a href="${linkP(p,v)}">${img(p,v)}<b>${E(p.name)}</b><strong>${money(pay(v))}</strong></a>`).join('')}</div>
 <div class="difference">${delta?(pair[0].p===pair[1].p?'Вторая версия':E(pair[1].p.name))+' '+(delta>0?'дороже':'дешевле')+' на '+money(Math.abs(delta)):'Обе версии стоят одинаково'}</div>
 ${chart}${payments()}${[['storage','Память'],['sim','Тип SIM'],['label','Цвет']].filter(([k])=>pair.some(x=>x.v[k])).map(([k,t])=>row(t,x=>x.v[k]||'—')).join('')}
 ${[...new Set(pair.flatMap(x=>x.p.specs.map(([key])=>key)))].map(key=>row(E(key),x=>x.p.specs.find(([k])=>k===key)?.[1]||'—')).join('')}
 <div class="versusHead">${pair.map(({p,v})=>`<a class="pill" href="${linkP(p,v)}">Выбрать</a>`).join('')}</div></section>`
}
function upgrade(p,v){
 const better=p.variants.filter(x=>x.color===v.color&&x.sim===v.sim&&asGB(x.storage)>asGB(v.storage)&&pay(x)<pay(v))
 if(!better.length)return ''
 const alt=cheapest({variants:better})
 return `<button class="upgrade" data-a="choose:${alt.id}"><span><b>${E(alt.storage)} дешевле на ${money(pay(v)-pay(alt))}</b><small>Цвет и тип SIM совпадают · ${money(pay(alt))}</small></span>${I('right')}</button>`
}
function priceGuide(p,v){
 const related=p.variants.filter(x=>x.storage===v.storage&&x.id!==v.id).sort((a,b)=>pay(a)-pay(b))
 if(!related.length)return ''
 return `<details class="priceGuide"><summary>Цены по цветам и SIM · ${E(v.storage)}</summary>
 <p>Цены и разница с выбранным вариантом</p>${related.map(x=>btn('choose:'+x.id,`${swatch(x)}<span>${E(x.label)}<small>${E(x.sim)}</small></span><b>${money(pay(x))}<small>${diffMoney(pay(x)-pay(v))}</small></b>`,desc(x)+' '+money(pay(x)),'alternative')).join('')}</details>`
}
function selectForCopy(textarea){
 textarea.focus({preventScroll:true})
 textarea.select()
 textarea.setSelectionRange(0,textarea.value.length)
}
async function shareLink(){
 if(location.protocol==='file:'){modal('Ссылка на витрину','<p>Поделиться комплектацией можно в онлайн-версии магазина.</p>');return}
 const url=publishedURL(page()==='item'?linkP(current,variant):location.hash)
 try{await navigator.clipboard.writeText(url);notify('Ссылка скопирована')}
 catch{
  modal('Ссылка на товар',`<p class="note">Нажмите и удерживайте ссылку, чтобы скопировать её.</p><textarea aria-label="Ссылка на товар" readonly rows="4">${E(url)}</textarea>`)
  selectForCopy($('dialog textarea'))
 }
}



function normalize(s){
 return s.toLowerCase().replaceAll('ё','е').replace(/айфон|айфно|иафон|айфн|аифон|iphnoe|ihpone|ipohne|iphonе/g,'iphone').replace(/айп[эа]д/g,'ipad')
 .replace(/мак\s*бук/g,'macbook').replace(/нео/g,'neo').replace(/[эа][ий]р\s*под[сз]ы?|air\s+pods/g,'airpods').replace(/[эа]пп?л/g,'apple')
 .replace(/макс/g,'max').replace(/про/g,'pro').replace(/мини/g,'mini').replace(/эйр/g,'air').replace(/ультра/g,'ultra')
 .replace(/в[оа]тч/g,'watch').replace(/promax/g,'pro max').replace(/м(?=\s*\d)/g,'m').replace(/\be[\s-]?sim/g,'esim').replace(/гб/g,'gb').replace(/тб/g,'tb').replace(/(?:е|э)сим/g,'esim').replace(/сим/g,'sim')
 .replace(/[^а-яa-z0-9]+/g,' ').replace(/([a-zа-я])(\d)/g,'$1 $2').replace(/(\d)([a-zа-я])/g,'$1 $2')
 .replace(/\b(1024|2048|4096|8192)\b(?:\s*gb\b)?/g,(_,size)=>size/1024+' tb').trim()
}
const aliases={iPhone:'телефон смартфон',iPad:'планшет',MacBook:'ноутбук',Watch:'часы',AirPods:'наушники'}
function usedCard(u){
 return `<article><a href="#used/${u.id}"><div class="visual">${usedImg(u)}</div><small class="usedState">Б/У · ${u.sample?'Пример':E(u.status)}</small><h3>${E(u.name)}</h3><div class="variant">${E(usedText(u))}</div><strong>${money(u.price)}</strong><span class="selectItem">Состояние</span></a></article>`
}
function searchSection(q){
 const key=normalize(q)
 if(/^(?:trade ?in|трейд ?ин|обмен)$/.test(key))return {url:'#trade',label:'Trade-In · оценить iPhone',icon:'exchange'}
 if(/^(?:контакты|адрес|самовывоз|горбушка|горбушкин двор|как добраться)$/.test(key))return {url:'#support',label:'Контакты и маршрут',icon:'pin'}
}
function match(q){
 const limit=q.match(/(?:^|\s)до\s*(\d[\d\s]*)\s*(?:₽|руб\.?)?\s*$/iu)
 if(limit){
  const amount=Number(limit[1].replace(/\s/g,''))
  const query=q.slice(0,limit.index).trim()
  return (query?matchProducts(query):db.map(p=>({...p,chosen:cheapest(p)}))).filter(p=>rowPrice(p)<=amount)
 }
 return matchProducts(q)
}
function matchProducts(q){
 const normalized=normalize(q)
 const second=/(?:^| )(?:б у|бу|подержан[а-я]*|с пробегом|used)(?= |$)/g
 const usedQuery=normalized.replace(second,' ').trim()
 const words=usedQuery.split(/ +/).filter(Boolean)
 const onlyUsed=usedQuery!==normalized
 if(!words.length&&!onlyUsed)return []
 const available=stock.filter(u=>['В наличии','В резерве'].includes(u.status)).filter(u=>{
  const fields=normalize([u.name,u.color,u.capacity,'телефон смартфон'].join(' ')).split(' ')
  return words.every(w=>fields.some(v=>/^\d+$/.test(w)?v===w:v.startsWith(w)))
 }).map(preowned=>({preowned,name:preowned.name}))
 if(onlyUsed)return available
 return [...newMatches(q),...available]
}
function newMatches(q){
 const onlyESIM=/только\s*(?:e[\s-]?sim|[еэ]сим)/iu.test(q)
 const part=normalize(q).match(/\b[am]\s*\d+/)?.[0]
 const words=normalize(q.replace(/только\s*(?:e[\s-]?sim|[еэ]сим)/giu,'esim')).split(/\s+/).filter(Boolean)
 if(!words.length)return []
 return db.flatMap(p=>{
  const variants=p.variants.filter(v=>{
   if(onlyESIM&&v.sim!=='eSIM')return false
   const chip=p.specs.find(([k])=>k==='Чип')?.[1]||''
   if(part&&!normalize(chip).split(' ').join('').includes(part.replace(/\s/g,'')))return false
   const fields=normalize([p.name,aliases[p.group],desc(v),v.color,part?chip:''].join(' ')).split(' ')
   return words.every(w=>fields.some(x=>/^\d+$/.test(w)?x===w:x.startsWith(w)))
  })
  return variants.length?[{...p,chosen:cheapest({variants})}]:[]
 })
}
function returnLink(title,url){
 const origin=history.state?.origin
 if(!origin)return back(title,url)
 const label={'#home':'На главную','#favorites':'В избранное','#cart':'К корзине','#bundle':'К комплекту','#pick':'К подбору'}[origin]||'К результатам'
 return `<a class="back" data-a="return" href="${E(origin)}">${label}</a>`
}
const back=(title,url='home')=>`<a class="back" href="#${url}">${title}</a>`
const empty=t=>`<section class="empty"><h2>${t}</h2><a href="#catalog" class="pill">В каталог</a></section>`

const payments=()=>`<div class="pay">${['Наличные','Карта +15%'].map((t,i)=>btn('mode:'+i,t,t,mode===i?'sel':'')).join('')}</div>`
function detail(p,v){
 current=p;variant=v
 const options=(key,title,values)=>values.length?`<section class="option" data-option="${key}"><b>${title}</b> ${key==='color'?'<span>'+E(v.label)+'</span>':''}<div class="choices">${values.map((value,i)=>{
 const selected=v[key]===value, c=p.variants.find(a=>a[key]===value)
 return `<button aria-pressed="${selected}" class="${selected?'sel':''}" data-a="opt:${key}:${p.variants.indexOf(c)}" aria-label="${E(key==='color'?c.label:value)}" title="${E(key==='color'?c.label:value)}">${key==='color'?swatch(c):E(value)}</button>`
 }).join('')}</div></section>`:''
 const capacity=t=>parseInt(t)*(t.includes('ТБ')?1024:1)
 const values=k=>[...new Set(p.variants.map(x=>x[k]).filter(Boolean))]
 const pics=photos(p,v)
 const storage=values('storage').sort((a,b)=>capacity(a)-capacity(b))
 const kits=values('kit').filter(kit=>p.variants.some(x=>x.kit===kit&&x.ram===v.ram&&x.ssd===v.ssd))
 const storageTitle=p.group==='MacBook'&&!v.ram?'Конфигурация':p.group==='Watch'?'Размер и ремешок':storage.length>6?'Конфигурация':p.slug==='ipad-mini-7'?'Память и связь':'Память'
 return returnLink(p.group,'catalog/'+p.group)+`<div class="detail"><section><div class="gallery">${btn('zoom',img(p,v,photo)+I('zoom'),'Увеличить фото',p.group==='iPhone'&&!photo?'large primaryShot':'large')}${heart(p,v)}${compareButton(v)}</div>
 ${p.captions?.[pics[photo]]?`<div class="galleryNote" aria-live="polite">${E(p.captions[pics[photo]]||v.label||p.name)}</div>`:''}
 <div class="thumbs">${pics.map((_,i)=>btn('photo:'+i,img(p,v,i),'Фото '+(i+1),i===photo?'sel':'')).join('')}</div></section>
 <section class="config"><h1 class="pageTitle">${E(p.name)}</h1>
 ${options('color','Цвет',values('color'))}
 ${v.ram?options('ram','Оперативная память',values('ram').sort((a,b)=>parseInt(a)-parseInt(b)))+
 options('ssd','Накопитель SSD',values('ssd').sort((a,b)=>capacity(a)-capacity(b)))+
 (kits.length>1?options('kit','Вариант поставки',kits):'')+
 (v.kit==='Версия RU'?'<p class="note">Уточните раскладку клавиатуры и комплект у Салима.</p>':v.kit==='Стандартная'?'<p class="note">Мощность адаптера уточним перед заказом.</p>':'<p class="note">Адаптер питания · 70 Вт</p>'):options('storage',storageTitle,storage)}

${options('sim','Связь',values('sim').sort().reverse())}
 ${v.sim?`<p class="note">${v.sim==='eSIM'?'eSIM — цифровая SIM-карта. Слота для обычной SIM нет.':'Можно использовать обычную nano-SIM и цифровую eSIM.'}</p>`:''}
 <div class="price"><strong>${money(pay(v))}</strong><span>${mode?'картой (+15%)':'наличными'}</span></div>
 <div class="secondPrice">${money(cost(v,1-mode))} ${mode?'наличными':'картой (+15%)'}</div>${appraisal(pay(v))}
 ${p.slug==='ipad-air'?'<p class="clarify">Размер экрана уточним у Салима при заказе — 11″ или 13″.</p>':''}
 ${payments()}<div class="buy">${desc(v)?`<div class="buyVersion" aria-live="polite">${p.group==='iPhone'?`<span class="buyColor">${E(v.label)} · </span>${E([v.storage,v.sim].filter(Boolean).join(' · '))}`:E(desc(v))}</div>`:''}<button class="pill" data-a="add">${cart[v.id]?'К корзине':'В корзину'} <span>${money(pay(v))}</span></button></div>
 <div class="fulfilment"><button class="pickupInline" data-a="pickup">${I('pin')}Горбушкин двор · VIP-39</button><button data-a="delivery" class="delivery">Доставка ${I('right')}</button></div>
 <details class="extras"><summary>Обмен, цена и другие действия</summary>
 <div class="productActions">${sizes[p.slug]?btn('bodySize',I('size')+'Размеры','Сравнить размеры '+p.name):''}${watchButton(v)}</div>
 <button class="trade" data-a="trade">${I('swap')}<span><b>Trade-In</b>${trade?'Проверить данные для обмена':'Оценить мой iPhone'}</span></button>
 <button class="requestDeal" data-a="priceRequest">${I("msg")}Предложить свою цену</button>
 ${!demo&&location.protocol!=='file:'?btn('share','Скопировать ссылку','Скопировать ссылку','share'):''}
 </details>
 ${saving(p,v)}${p.group==='iPhone'?upgrade(p,v)+priceGuide(p,v)+alternativePhones(v):''}
 <details><summary>О модели</summary><p>${E(p.description)}</p></details>
 <details><summary>Характеристики</summary>${[['Модель',p.name],['Цвет',v.label],[storageTitle,v.storage],['Тип SIM',v.sim],...p.specs].filter(a=>a[1]).map(([k,t])=>`<div class="row spec">${k}<b>${E(t)}</b></div>`).join('')}</details>${warranty}</section></div>`
}
const fullMotion=matchMedia('(prefers-reduced-motion: no-preference)')
const slideDelay=6500
let motionPreference=fullMotion.matches
let rotationTimer,rotationPaused=!motionPreference,heroVisible=false,heroHeld=false
const rotationTitle=()=>rotationPaused?'Включить автопрокрутку':'Остановить автопрокрутку'
function rotationButton(){
 return `<button type="button" class="rotation" data-a="rotation" data-paused="${rotationPaused}" aria-label="${rotationTitle()}"><svg viewBox="0 0 24 24" aria-hidden="true"><circle class="track" cx="12" cy="12" r="10"/><circle class="progress" cx="12" cy="12" r="10" pathLength="100"/><path class="playIcon" d="M9 7L17 12L9 17Z"/><path class="pauseIcon" d="M8 7H10.8V17H8ZM13.2 7H16V17H13.2Z"/></svg></button>`
}
// Decode the incoming photo before committing the new model, price and link.
// Only the latest request can replace the visible banner.
let slideRequest=0
async function showSlide(index){
 const root=$('#hero')
 if(!root)return
 const token=++slideRequest
 clearTimeout(rotationTimer)
 slide=index
 const current=root.querySelector('.aHero')
 if(!current){
  root.innerHTML=banner()
  scheduleRotation()
  return
 }
 const from=Number(current.dataset.model)
 const changingModel=from!==index
 const direction=(index-from+covers.length)%covers.length===1?1:-1
 const part=document.createElement('div')
 part.innerHTML=cover()
 const incoming=part.firstElementChild
 const photo=incoming.querySelector('img')
 const stillCurrent=()=>token===slideRequest&&current.isConnected
 root.setAttribute('aria-busy','true')
 try{
  if(photo.decode)await photo.decode()
  else if(!photo.complete)await new Promise((ok,fail)=>{photo.onload=ok;photo.onerror=fail})
 }catch{}
 if(!stillCurrent())return
 const moving=interactions.get(current.querySelector('.cut:not(.leaving)'))
 if(moving?.playState==='running'){
  await moving.finished.catch(()=>{})
  if(!stillCurrent())return
 }
 if(current.querySelector('.airPhoto img').src===photo.src){
  root.removeAttribute('aria-busy')
  scheduleRotation()
  return
 }
 if(!photo.naturalWidth){
  root.removeAttribute('aria-busy')
  slide=from
  finishBySlide[from]=Number(current.querySelector('[aria-pressed=true]').dataset.a.split(':')[1])
  setRotationPaused(true)
  notify('Фото не загрузилось. Попробуйте ещё раз.')
  return
 }
 const get=selector=>current.querySelector(selector)
 const next=selector=>incoming.querySelector(selector)
 const fade=fullMotion.matches&&typeof current.animate==='function'
 const oldSurface=getComputedStyle(current).backgroundImage
 const art=get('.airPhoto')
 const old=art.querySelector('.cut:not(.leaving)')
 const fresh=next('.cut')
 const step=direction*Math.round(old.getBoundingClientRect().width*1.06)
 const previousShadow=getComputedStyle(old.firstElementChild).boxShadow
 current.querySelectorAll('.leaving').forEach(node=>node.remove())
 current.className=incoming.className
 current.dataset.model=index
 const commit=()=>{
  if(!fresh.isConnected)return
  current.dataset.visible=index
  for(const selector of ['.airPhoto','.aChoose']){
   get(selector).href=next(selector).getAttribute('href')
   get(selector).setAttribute('aria-label',next(selector).getAttribute('aria-label'))
  }
  for(const selector of ['.previous','.next'])get(selector).dataset.a=next(selector).dataset.a
  for(const selector of ['.aText h1','.aText p','.aShop strong']){
   const el=get(selector)
   if(el.innerHTML===next(selector).innerHTML)continue
   el.innerHTML=next(selector).innerHTML
   if(fullMotion.matches&&fade)motion(el,[{opacity:.52,translate:'0 3px'},{opacity:1,translate:'0 0'}],200)
  }
  const swatches=incoming.querySelectorAll('.airColors button')
  current.querySelectorAll('.airColors button').forEach((button,i)=>{
   for(const key of ['aria-label','aria-pressed'])button.setAttribute(key,swatches[i].getAttribute(key))
   button.firstElementChild.style.cssText=swatches[i].firstElementChild.style.cssText
  })
  if(stillCurrent())root.removeAttribute('aria-busy')
 }
 old.classList.add('leaving')
 old.firstElementChild.style.boxShadow=previousShadow
 art.prepend(fresh)
 if(fade){
  const tint=document.createElement('span')
  tint.className='previousTint leaving'
  tint.setAttribute('aria-hidden','true')
  tint.style.backgroundImage=oldSurface
  current.prepend(tint)
  const fadeOut=(node,frames,ms,easing)=>{
   const effect=motion(node,frames,ms,easing)
   if(!effect){node.remove();return}
   effect.finished.then(()=>node.remove(),()=>node.remove())
  }
  for(const selector of ['.aText h1','.aText p','.aShop strong']){
   const el=get(selector)
   if(el.innerHTML!==next(selector).innerHTML)
    motion(el,[{opacity:1},{opacity:.52}],changingModel?155:105,'ease-in')
  }
  const glide='cubic-bezier(.35,0,.18,1)'
  fadeOut(tint,[{opacity:1},{opacity:0}],changingModel?620:370,glide)
  if(changingModel){
   fadeOut(old,[{opacity:1,translate:'0 0'},{opacity:0,translate:-step+'px 0'}],550,glide)
   motion(fresh,[{opacity:0,translate:step+'px 0'},{opacity:1,translate:'0 0'}],550,glide)
  }else{
   fadeOut(old,[{opacity:1},{opacity:1,offset:.55},{opacity:0}],320)
   motion(fresh,[{opacity:0},{opacity:1}],300)
  }
  const transition=interactions.get(fresh)
  // Track the eased position, including slowed animations and reduced-motion changes.
  let committed=false
  const reveal=()=>{
   if(committed||!fresh.isConnected)return
   committed=true
   commit()
   if(stillCurrent())scheduleRotation()
  }
  const sync=()=>{
   if(committed||!fresh.isConnected)return
   const progress=transition?.effect.getComputedTiming().progress
   if(progress!=null&&progress<.5)requestAnimationFrame(sync)
   else reveal()
  }
  transition?.finished.then(reveal,reveal)
  requestAnimationFrame(sync)
 }else{
  old.remove()
  commit()
  scheduleRotation()
 }
}

function canRotate(){
 if(fullMotion.matches!==motionPreference)return false
 const hero=$('#hero')
 return heroVisible&&hero&&!hero.hasAttribute('aria-busy')&&!rotationPaused&&!heroHeld&&!document.hidden&&!dlg.open&&!$('#suggest a')&&document.activeElement?.id!=='query'&&
  !hero.querySelector(':focus-visible')
}
function scheduleRotation(){
 clearTimeout(rotationTimer)
 const clock=$('#hero .rotation .progress')
 if(clock)interactions.get(clock)?.cancel()
 if(!canRotate())return
 if(clock)motion(clock,[{strokeDashoffset:100},{strokeDashoffset:0}],slideDelay,'linear')
 rotationTimer=setTimeout(()=>{
  if(canRotate())showSlide((slide+1)%covers.length)
 },slideDelay)
 warmNextCover()
}
function setRotationPaused(paused){
 rotationPaused=paused
 const control=$('#hero .rotation')
 if(control){
  control.dataset.paused=rotationPaused
  control.setAttribute('aria-label',rotationTitle())
 }
 scheduleRotation()
}
const heroObserver=new IntersectionObserver(entries=>{
 const last=entries[entries.length-1]
 if(last.target!==$('#hero'))return
 heroVisible=last.intersectionRatio>=0.35
 scheduleRotation()
},{threshold:0.35})
let pressedCover=null
document.addEventListener('pointerdown',e=>{
 const link=e.target.closest('.airPhoto,.aChoose')
 pressedCover=link&&e.isPrimary&&e.button===0?{link,href:link.hash}:null
},true)
window.addEventListener('pointercancel',()=>{pressedCover=null},true)
function watchHero(){
 syncMotionPreference()
 heroObserver.disconnect()
 heroVisible=heroHeld=false
 clearTimeout(rotationTimer)
 const hero=$('#hero')
 if(!hero||designLook)return
 heroObserver.observe(hero)
 hero.addEventListener('pointerdown',()=>{heroHeld=true;clearTimeout(rotationTimer)})
 hero.addEventListener('focusin',scheduleRotation)
 hero.addEventListener('focusout',scheduleRotation)
}
function releaseHero(){
 if(heroHeld){heroHeld=false;scheduleRotation()}
}
window.addEventListener('pointerup',releaseHero,true)
window.addEventListener('pointercancel',releaseHero,true)
document.addEventListener('visibilitychange',()=>{heroHeld=false;scheduleRotation()})
dlg.addEventListener('close',scheduleRotation)
// Each node owns at most one transient effect. CSS handles reversible states.
const interactions=new Map()
fullMotion.addEventListener('change',syncMotionPreference)
function syncMotionPreference(){
 if(motionPreference===fullMotion.matches)return
 motionPreference=fullMotion.matches
 for(const effect of interactions.values())effect.cancel()
 interactions.clear()
 setRotationPaused(!motionPreference)
}
function motion(el,frames,duration,easing='cubic-bezier(.2,0,0,1)'){
 if(!el?.isConnected||!el.animate||!fullMotion.matches)return
 interactions.get(el)?.cancel()
 const effect=el.animate(frames,{duration,easing})
 interactions.set(el,effect)
 const clear=()=>{if(interactions.get(el)===effect)interactions.delete(el)}
 effect.onfinish=effect.oncancel=clear
 return effect
}
function addedToCart(id){
 const button=$('main [data-a="buyNow:'+id+'"]')
 document.querySelectorAll('a[href="#cart"]>svg').forEach(el=>motion(el,[{translate:'0 2px',scale:'.92'},{translate:'0 -2px',scale:'1.05'},{translate:'0 0',scale:'1'}],250))
 motion(button,[{scale:'.97'},{scale:'1'}],210)
 updateBadge('cart')
}
function updateBadge(route){
 document.querySelectorAll('a[href="#'+route+'"] b').forEach(el=>
  motion(el,[{opacity:.45,scale:'.78'},{opacity:1,scale:'1'}],210))
}
function selectFeedback(control){
 motion(control,[{opacity:.68,scale:'.96'},{opacity:1,scale:'1'}],160)
}
function revealPhoto(previous,direction){
 const image=$('.large img')
 if(!image||!previous||image.src===previous.src)return
 const holder=image.parentElement
 previous.className='outgoing'
 previous.alt=''
 previous.setAttribute('aria-hidden','true')
 holder.append(previous)
 const start=()=>{
  if(!image.isConnected)return
  previous.classList.add('fading')
  const fade=motion(previous,[{opacity:1,translate:'0 0'},{opacity:0,translate:(-direction*22)+'px 0'}],210)
  if(fade)fade.finished.then(()=>previous.remove(),()=>previous.remove())
  else previous.remove()
  motion(image,[{opacity:0,translate:(direction*30)+'px 0'},{opacity:1,translate:'0 0'}],300)
 }
 if(image.complete&&image.naturalWidth)start()
 else{
  image.addEventListener('load',start,{once:true})
  image.addEventListener('error',()=>previous.remove(),{once:true})
 }
}
const colorVisibility=new IntersectionObserver(entries=>{
 for(const entry of entries){
  if(entry.target.isConnected)main.classList.toggle('colorVisible',entry.isIntersecting)
 }
},{rootMargin:'-66px 0px -130px 0px'})
function watchColor(){
 colorVisibility.disconnect()
 main.classList.remove('colorVisible')
 const color=main.querySelector('.option[data-option=color]>span')
 if(color)colorVisibility.observe(color)
}
function showPhoto(index,direction=Math.sign(index-photo)){
 if(index===photo)return
 const previous=$('.large .outgoing:not(.fading)')||$('.large img')
 photo=index
 main.innerHTML=detail(current,variant)
 watchColor()
 revealPhoto(previous,direction)
}
function priceChange(){
 motion($('.price strong'),[{opacity:.45,transform:'translateY(4px)'},{opacity:1,transform:'translateY(0)'}],180)
}
function selectVariant(next){
 tapFeedback()
 const previous=$('.large .outgoing:not(.fading)')||$('.large img'),oldPrice=pay(variant)
 const colorChanged=photos(current,variant)!==photos(current,next)
 if(dlg.open)dlg.close()
 if(colorChanged)photo=0
 history.replaceState(history.state,'',linkP(current,next))
 remember(next.id)
 main.innerHTML=detail(current,next)
 watchColor()
 if(demo)header()
 if(colorChanged||previous?.classList.contains('outgoing'))revealPhoto(previous,0)
 if(oldPrice!==pay(next))priceChange()
}
function changeOption(key,index){
 const value=current.variants[index][key]
 const other=(variant.ram?['color','ram','ssd','kit']:['color','storage','sim']).filter(k=>k!==key)
 const choices=current.variants.filter(x=>x[key]===value)
 const exact=choices.find(x=>other.every(k=>x[k]===variant[k]))
 if(exact===variant)return
 if(exact){
  selectVariant(exact)
  selectFeedback($('.choices [data-a^="opt:'+key+':"][aria-pressed=true]'))
  return
 }
 const score=x=>other.filter(k=>x[k]===variant[k]).length
 choices.sort((a,b)=>score(b)-score(a)||pay(a)-pay(b))
 modal('Другие комплектации',`<p>Такого сочетания нет. Сейчас выбрано — ${E(desc(variant))}.</p>
 ${choices.map(v=>btn('choose:'+v.id,`<span>${E(desc(v))}</span><b>${money(pay(v))}</b>`,desc(v),'alternative')).join('')}
 <button class="pill" data-a="close">Оставить как есть</button>`)
}
const deliveryNames=['Самовывоз','Курьер по Москве и области','Доставка по России']

const seller='https://t.me/Nazar_1_s'
const address='Москва, Багратионовский проезд, 7, корп. 3'
const map='https://yandex.ru/maps/?text='+encodeURIComponent(address+', Горбушкин двор')
const pickupBlock=`<div class="routeBox"><b>Горбушкин двор · VIP-39</b><p>${address}</p><div class="path"><span>м. Багратионовская</span><span>ТЦ «Горбушкин двор»</span><span>Павильон VIP-39</span></div>
<div class="routeActions"><a target="_blank" rel="noopener noreferrer" href="${map}">${I('pin')}На карте</a><a target="_blank" rel="noopener noreferrer" href="https://t.me/iphonesalim/77"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M6 4v16l13-8Z"/></svg>Видео маршрута</a></div></div>`
const deliveryTexts=['Перед поездкой уточните наличие и время самовывоза.','Пришлите район и удобное время. Салим уточнит стоимость и срок доставки в Telegram.','Выберите СДЭК или Яндекс Доставку. Стоимость и условия оплаты уточните в Telegram.']
const draft={}
const field=(key,label,hint,type='text',max=90)=>`<label>${label}<input id="${key}" data-field type="${type}" placeholder="${hint}" maxlength="${max}" autocomplete="off" value="${E(draft[key])}"></label>`

function shipping(){
 if(!delivery)return pickupBlock+`<div class="fields">${field('visit','Когда хотите приехать','Например, в субботу после 15:00','text',52)}</div>`
 const region=delivery===2
 return `<div class="fields">${region?`<label>Служба доставки<select id="carrier" data-field>${['СДЭК','Яндекс Доставка','Уточню в чате'].map(t=>`<option ${draft.carrier===t?'selected':''}>${t}</option>`).join('')}</select></label>${field('cityName','Город','Город доставки','text',52)}${field('point','Пункт выдачи','Адрес или код пункта')}`:field('street','Куда доставить','Населённый пункт, улица и дом')}
 ${field('recipient','Телефон получателя','Можно указать в чате','tel',25)}
 <p class="note">Адрес и телефон можно сообщить в чате. Если укажете их здесь, скопируйте заявку и вставьте в Telegram вручную.</p></div>`
}

const itemsFor=basket=>Object.keys(basket).map(find).filter(Boolean)
const items=()=>itemsFor(cart)
function addToCart(payment){
 tapFeedback(true)
 storedMode=payment
 cart[variant.id]=cart[variant.id]||1
 save()
 go('#cart')
}
const total=()=>items().reduce((n,{v})=>n+pay(v)*cart[v.id],0)
function basket(){
 if(!items().length)return empty('Корзина пуста')
 return back('Вернуться в каталог','catalog')+`<div class="findTitle"><h2>Корзина</h2>${demo?'':btn('shareCart','Поделиться','Поделиться корзиной')}</div>${items().length>1?btn('toCheckout','К оформлению · '+money(total()),'Перейти к доставке и оплате','toCheckout'):''}<div class="basket"><section>${items().map(({p,v})=>`<div class="item"><a href="${linkP(p,v)}">${img(p,v)}</a><div><h3>${p.name}</h3><p>${E(desc(v))}</p><b>${money(pay(v)*cart[v.id])}</b><div class="qtyEdit"><div class="qty">${icon('dec:'+v.id,'minus','Уменьшить количество')}${cart[v.id]}${icon('inc:'+v.id,'plus','Увеличить количество')}</div>${p.variants.length>1?btn('editItem:'+v.id,'Изменить','Изменить комплектацию '+p.name,'editItem'):''}</div></div>${icon('remove:'+v.id,'trash','Удалить товар')}</div>`).join('')}
 <div class="cartAmount"><span>Товары · ${Object.values(cart).reduce((n,q)=>n+q,0)} шт.</span><b>${money(total())}</b></div>
 <label><input type="checkbox" id="trade" ${trade?'checked':''}> Хочу оценить устройство по Trade-In</label>${trade?tradeFields():''}</section>
 <section class="summary"><h3 tabindex="-1">Как получить заказ?</h3>${deliveryNames.map((x,i)=>`<label><input type="radio" name="delivery" value="${i}" ${delivery===i?'checked':''}> ${x}</label>`).join('')}${shipping()}<p class="note">${deliveryTexts[delivery]}</p><h3>Оплата</h3>${payments()}<div class="row spec"><b>Итого</b><strong>${money(total())}</strong></div>${appraisal(total())}<p class="note">${delivery?'Без стоимости доставки. ':''}${trade?'Скидку по Trade-In согласуем после осмотра. ':''}Цена и наличие требуют подтверждения.</p><button class="pill" data-a="order">Проверить заявку</button></section></div>`
}
function modal(title,body){
 dlg.setAttribute('aria-labelledby','dialogHeading')
 dlg.innerHTML=`<div class="row heading"><h3 id="dialogHeading">${title}</h3>${icon('close','close','Закрыть')}</div>${body}`
 if(!dlg.open){
  dlg.showModal()
  const sheet=$('.quickSheet')&&matchMedia('(max-width:800px)').matches
  motion(dlg,[{opacity:0,transform:sheet?'translateY(22px)':'translateY(8px) scale(.99)'},{opacity:1,transform:'none'}],sheet?350:260)
 }
 dlg.scrollTop=0
}


let firstCompare=''
function syncCompare(){
 $('.pairTray')?.remove()
 document.querySelectorAll('.compareBtn').forEach(b=>{
  const active=b.dataset.a==='compareWith:'+firstCompare
  b.setAttribute('aria-pressed',active)
  b.setAttribute('aria-label',active?'Убрать из сравнения':'Сравнить')
 })
 if(!firstCompare||!['home','catalog','search','favorites','item','pick'].includes(page()))return
 const {p,v}=find(firstCompare)
 main.insertAdjacentHTML('beforebegin',`<div class="pairTray"><a href="#catalog">${I('bars')}<span>${E(p.name)} · ${money(pay(v))}<small>Выберите второй товар для сравнения</small></span></a>${icon('cancelCompare','close','Отменить сравнение')}</div>`)
}
function compareWith(id){
 tapFeedback()
 if(!firstCompare||firstCompare===id||!id){
  firstCompare=id===firstCompare?'':id
  syncCompare()
  if(firstCompare)motion($('.pairTray'),[{opacity:0,translate:'0 8px'},{opacity:1,translate:'0 0'}],220)
  return
 }
 const dest='#compare/'+firstCompare+'/'+id
 firstCompare=''
 history.replaceState({...history.state,position:scrollY},'',location.href)
 history.pushState({origin:location.hash||'#home'},'',isShared()?withPayment(dest):dest)
 render(true)
}
function priceRequest(){
 modal('Предложить свою цену',`<form id="priceRequest"><strong>${E(current.name)}</strong><p>${E(desc(variant))}</p>${dualPrices(variant)}
 <label for="wanted">Мой бюджет, ₽</label><input id="wanted" inputmode="numeric" required maxlength="14" autocomplete="off" placeholder="Введите сумму">
 <p class="note">Перед отправкой в Telegram вы сможете проверить текст.</p>
 <button class="pill">Подготовить сообщение</button></form>`)
}
dlg.addEventListener('submit',e=>{
 if(e.target.id!=='priceRequest')return
 e.preventDefault()
 const input=$('#wanted'),amount=parseBudget(input.value)
 if(!amount||amount>=pay(variant)){
  input.setCustomValidity('Введите сумму от 1 до '+money(pay(variant)-1))
  input.reportValidity()
  input.oninput=()=>input.setCustomValidity('')
  return
 }
 chatPreview(`Здравствуйте, Салим! Интересует ${current.name} · ${desc(variant)}. Бюджет до ${money(amount)}, оплата ${mode?'картой':'наличными'}. Если появится такой вариант, сообщите, пожалуйста.`,'Запрос цены')
})
function publishedURL(hash){
 return 'https://bxlichw-cpu.github.io/salim/air/'+withPayment(hash)
}
async function shareCart(){
 const ids=items().map(({v})=>v.id+'~'+cart[v.id]).join(',')
 const url=publishedURL('#shared/'+ids)
 if(url.length>1900||!readShared(ids))return notify('Слишком большая корзина для ссылки')
 let copied=false
 try{await navigator.clipboard.writeText(url);copied=true}catch{}
 modal(copied?'Ссылка скопирована':'Ссылка на корзину',`<p>По ссылке видны товары, количество и способ оплаты. Адрес, контакты и данные Trade-In остаются у вас.</p><textarea readonly rows="3" aria-label="Ссылка на корзину">${E(url)}</textarea>${copied?'':btn('copy','Скопировать ссылку','Скопировать ссылку на корзину','line')}<a class="line" href="${E(withPayment('#shared/'+ids))}">Посмотреть подборку ${I('right')}</a>`)
 if(!copied)selectForCopy($('dialog textarea'))
}
function readShared(data){
 const result=new Map()
 if(!data||data.length>1900)return
 for(const line of data.split(',')){
  const match=/^([a-z0-9-]+)~([1-9]\d{0,2})$/i.exec(line)
  if(!match||result.has(match[1])||!find(match[1]))return
  result.set(match[1],Number(match[2]))
 }
 return result
}
function sharedCart(data){
 const lines=location.hash.split('?')[0]==='#shared/'+data&&readShared(data)
 if(!lines)return empty('Ссылка неполная или товары больше недоступны')
 let amount=0
 const rows=Array.from(lines,([id,n])=>{
  const {p,v}=find(id)
  amount+=n*pay(v)
  return `<div class="item"><a href="${linkP(p,v)}">${img(p,v)}</a><div><h3>${E(p.name)}</h3><p>${E(desc(v))}</p><b>${n} шт. · ${money(n*pay(v))}</b></div></div>`
 }).join('')
 const has=items().length>0
 const note=has?'Товары добавятся к вашим. Количество одинаковых товаров суммируется.'+(mode!==storedMode?' Сохранится ваш способ оплаты — '+(storedMode?'картой (+15%)':'наличными')+'. Итого изменится.':''):''
 return back('Моя корзина','cart')+`<div class="sharedSet"><h2>Подборка по ссылке</h2>${rows}<div class="row spec"><b>${paymentLabel()}</b><strong>${money(amount)}</strong></div><p class="note">Цена и наличие требуют подтверждения. ${note}</p>${btn('importCart','Добавить в мою корзину','Добавить в мою корзину','pill')}</div>`
}
function importCart(){
 if(page()!=='shared')return
 const lines=readShared(location.hash.slice(8).split('?')[0])
 if(!lines)return
 if(!items().length)storedMode=mode
 lines.forEach((n,id)=>cart[id]=(cart[id]||0)+n)
 save();tapFeedback(true);go('#cart')
}
const warranty=`<details class="warranty"><summary>Проверка и гарантия</summary><p>Проверьте устройство до оплаты. Магазин указывает срок проверки 14 дней. Уточните у Салима условия возврата и что сохранить из комплекта.</p><a target="_blank" rel="noopener noreferrer" href="https://t.me/iphonesalim/83">Условия в канале магазина ${I('right')}</a></details>`
const showroom=()=>`<section class="showroom"><img src="${asset('gorbushka.webp')}" loading="lazy" decoding="async" alt="Вход в ТЦ Горбушкин двор" width="1060" height="706"><div><h2>Горбушкин двор</h2><p>м. Багратионовская · Павильон VIP-39</p><div class="directions">${btn('pickup',I('pin')+'Как добраться','Схема проезда','pill')}<a target="_blank" rel="noopener noreferrer" href="https://t.me/iphonesalim/77">Видео маршрута ${I('right')}</a></div><p class="arrival">Перед поездкой уточните наличие и время самовывоза.</p>${warranty}${btn('reviews','Запросить отзывы '+I('right'),'Запросить отзывы у Салима','reviewBtn')}</div></section>`
const realUsed=`<div class="usedPosts"><h3>Фото из канала Салима</h3><p class="note">Объявления от 9 ноября. Уточните у Салима, какие телефоны ещё в продаже.</p>${[[408,'iPhone 15 · 128 ГБ','Голубой · АКБ 79%'],[407,'iPhone 16 Pro Max · 512 ГБ','Натуральный титан · АКБ 90%']].map(([id,name,info])=>`<div><a href="https://t.me/iphonesalim_opt/${id}" target="_blank" rel="noopener noreferrer">${name}<small>${info} · Открыть фото</small></a>${btn('askVideo:'+id,'Запросить видео','Запросить видео '+name)}</div>`).join('')}</div>`
let bridge
function tapFeedback(add=false){
 try{if(add)bridge?.HapticFeedback?.impactOccurred('light');else bridge?.HapticFeedback?.selectionChanged()}catch{}
}
function syncBack(){
 if(!bridge)return
 if(dlg.open||page()!=='home'||document.activeElement?.id==='query'||$('#suggest')?.childElementCount)bridge.BackButton.show()
 else bridge.BackButton.hide()
}
function setupTelegram(){
 const tg=window.Telegram?.WebApp
 if(bridge||!tg||!tg.initData&&(!tg.platform||tg.platform==='unknown'))return
 tg.ready?.()
 if(!tg.isVersionAtLeast?.('6.1')||!tg.BackButton)return
 bridge=tg
 tg.BackButton.onClick(()=>{
  if(history.state?.zoom)return history.back()
  if(dlg.open)return dlg.close()
  if(document.activeElement?.id==='query'||$('#suggest')?.childElementCount){
   $('#suggest')?.replaceChildren()
   $('#query')?.blur()
   syncBack()
   return
  }
  if(history.state?.origin||history.state?.tradeOrigin)return history.back()
  const up=main.querySelector('.back[href^="#"]')?.hash||main.querySelector('.crumbs a:last-child')?.hash
  go(up||'#home')
 })
 new MutationObserver(syncBack).observe(dlg,{attributes:true,attributeFilter:['open']})
 syncBack()
}
window.addEventListener('telegram-ready',setupTelegram)
document.addEventListener('focusin',e=>{if(e.target.id==='query'){syncBack();scheduleRotation()}})
document.addEventListener('focusout',e=>{
 if(e.target.closest('#search'))setTimeout(()=>{
  if(!document.activeElement?.closest('#search')){
   $('#suggest')?.replaceChildren()
   syncBack()
   scheduleRotation()
  }
 },180)
})
document.addEventListener('click',e=>{
 if(!bridge||!e.target.closest('a[href^="https://t.me/"]')||e.defaultPrevented||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button!==0)return
 const link=e.target.closest('a')
 if(typeof bridge.openTelegramLink==='function'){
  try{bridge.openTelegramLink(link.href);e.preventDefault()}catch{}
 }
})

const contacts=`<img class="storeEntry" src="${asset('gorbushka.webp')}" alt="Вход в ТЦ Горбушкин двор в Москве" loading="lazy">${pickupBlock}${warranty}${btn("reviews","Запросить отзывы","Запросить отзывы","line")}<p>${deliveryTexts[0]}</p><a class="line" href="tel:+79800901623">${I('phone')} +7 980 090-16-23</a><a class="line" target="_blank" rel="noopener noreferrer" href="${seller}">${I('msg')}Написать Салиму</a>`
const clean=k=>(draft[k]||'').trim()
function order(){
 const phone=clean('recipient')
 if(delivery&&phone&&(!/^\+?[\d\s()-]+$/.test(phone)||!/^\d{10,15}$/.test(phone.replace(/\D/g,'')))){
  const input=$('#recipient');input.setCustomValidity('Введите от 10 до 15 цифр или оставьте поле пустым');input.reportValidity();return
 }
 const ship=!delivery?['Горбушкин двор · VIP-39',clean('visit')?'Удобное время — '+clean('visit')+'. Подтвердите, пожалуйста.':'Когда можно забрать заказ?']:
 [deliveryNames[delivery],delivery===2?[clean('carrier')||'СДЭК',clean('cityName'),clean('point')].filter(Boolean).join(' · '):clean('street'),clean('recipient')?'Телефон получателя — '+clean('recipient'):'','Подскажите стоимость и срок доставки.']
 const txt=['Здравствуйте, Салим! Подскажите, пожалуйста, актуальную цену и наличие.',...items().map(({p,v})=>[p.name,desc(v),cart[v.id]+' шт.',money(pay(v)*cart[v.id])].filter(Boolean).join(' · ')),items().some(({p})=>p.slug==='ipad-air')?'Подскажите, у этого iPad Air экран 11″ или 13″?':'',...ship,(delivery===2?'Предпочтительная оплата':'Оплата')+(mode?' картой (+15%)':' наличными'),trade?tradeSummary():'','Итого за товары — '+money(total())+'.'].filter(Boolean).join('\n')
 const url=seller+'?text='+encodeURIComponent(txt)
 const manual=url.length>1950||!!(delivery?(clean('recipient')||(delivery===2?clean('point')||clean('cityName'):clean('street'))):false)
 const tg=`<a class="pill" id="openChat" href="${manual?seller:url}" rel="noopener noreferrer" target="_blank">${I('msg')}${manual?'Открыть чат':'Открыть черновик в Telegram'}</a>`
 modal('Проверьте заявку',`<p class="note">${demo?'Тестовая заявка останется в этом браузере.':manual?'Скопируйте заявку и вставьте её в чат с Салимом.':'Сообщение уйдёт Салиму, только когда вы нажмёте «Отправить» в Telegram.'}</p>
 <textarea aria-label="Текст заявки" readonly rows="8">${E(txt)}</textarea>
 <div class="orderBtns">${!demo&&!manual?tg:''}<button class="${manual&&!demo?'pill':'secondary'}" data-a="copy">Скопировать текст</button>${!demo&&manual?tg:''}${demo?'<button class="pill" data-a="makeLead">Создать тестовую заявку</button>':''}</div><button class="line" data-a="close">Изменить заказ</button>`)
}
document.addEventListener('input',e=>{if(e.target.matches('[data-field]')){draft[e.target.id]=e.target.value;e.target.setCustomValidity('')}})
document.addEventListener('change',e=>{if(e.target.matches('select[data-field]'))draft[e.target.id]=e.target.value})


function management(tab,id){
 const orders=tab==='orders',stock=tab==='used',rates=tab==='trade'
 const {p,v}=find(id)||list[0]
 return `<div class="manager"><div class="row heading"><h2>${stock?'Б/У iPhone':rates?'Оценка Trade-In':orders?'Заявки':'Цены'}</h2><a href="#home">На витрину ${I('right')}</a></div>
 <p class="note">Изменения видны только в этом браузере. В демонстрации нет реальных клиентов.</p>
 <div class="tabbar"><a href="#manage/prices" class="${orders||stock||rates?'':'selected'}">Прайс</a><a href="#manage/orders" class="${orders?'selected':''}">Заявки · ${leads.length}</a><a href="#manage/used" class="${stock?'selected':''}">Б/У</a><a href="#manage/trade" class="${rates?'selected':''}">Trade-In</a></div>
 ${stock?stockPanel(id):rates?ratesPanel():orders?ordersPanel():`<div class="editorGrid"><form id="editor"><label>Модель<select id="model">${db.map(x=>`<option value="${x.slug}" ${x===p?'selected':''}>${E(x.name)}</option>`).join('')}</select></label>
 <label>Комплектация<select id="version">${p.variants.map(x=>`<option value="${x.id}" ${x===v?'selected':''}>${E(desc(x)||'Базовая')}</option>`).join('')}</select></label>
 <div class="editorItem">${img(p,v)}<div><b>${E(p.name)}</b><p>${E(desc(v))}</p><a href="${linkP(p,v)}">В карточку ${I('right')}</a></div></div>
 <label>Цена наличными, ₽<input id="amount" required type="number" inputmode="numeric" min="1" max="9999999" step="1" value="${price(v)}"></label>
 <div class="rate">Картой (+15%) <b id="rate">${money(cost(v,1))}</b></div>
 <button class="pill">Сохранить и открыть товар</button>${price(v)!==v.price?btn('restore:'+v.id,'Вернуть '+money(v.price),'Вернуть цену из прайса','secondary'):''}</form>
 <section><button class="line" data-a="bulk">${I('grid')}Обновить цены из CSV ${I('right')}</button>
 <p class="note">Скачайте шаблон, измените цены и загрузите его обратно. Перед сохранением увидите разницу.</p>
 ${Object.keys(prices).length?btn('clearPrices','Сбросить изменения цен ('+Object.keys(prices).length+')','Сбросить цены','line'):''}</section></div>`}</div>`
}
function ordersPanel(){
 return `<p class="note">Покупку отмечаете вы. Напоминания идут от бота с согласия клиента. В демо виден только пример текста.</p>
 ${leads.length?leads.map((l,i)=>`<section class="lead">
 <b>Заявка № ${l.num} · ${money(l.sum)}</b><p>${E(l.name)}</p><p>${E(l.ship)}</p>
 <label>Статус<select data-status="${i}">${['Новая','Продано','Не купил','Неактуально'].map((t,j)=>`<option value="${j}" ${l.status===j?'selected':''}>${t}</option>`).join('')}</select></label>
 <label><input type="checkbox" data-allow="${i}" ${l.allow?'checked':''}> Клиент разрешил сообщения</label>
 <div class="remind" role="status">${reminder(l)}</div></section>`).join(''):`<section class="example"><h3>Проверьте, как работает напоминание</h3><p class="note">Создайте пример или соберите заказ в демо и нажмите «Создать тестовую заявку».</p><button class="pill" data-a="example">Добавить пример заявки</button></section>`}
 ${leads.length?btn('clearLeads','Удалить тестовые заявки','Удалить тестовые заявки','line'):''}`
}
function reminder(l){
 if(l.status===1||l.status===3)return 'Заявка закрыта. Напоминания отключены.'
 return l.allow?'Пример от бота · Здравствуйте! Вы интересовались '+E(l.product)+'. Подсказать актуальную цену?':'Нет разрешения. Бот не напомнит о товаре.'
}
function newLead(sample){
 const rows=sample?[list[0]]:items()
 if(!rows.length)return
 const first=rows[0]
 leads.unshift({num:(leads[0]?.num||0)+1,name:rows.map(({p,v})=>[p.name,desc(v),(sample?1:cart[v.id])+' шт.'].join(' · ')).join('\n'),product:first.p.name,
 sum:sample?price(first.v):total(),ship:sample?'Самовывоз · Наличными':[deliveryNames[delivery],paymentLabel(),trade?tradeSummary():''].filter(Boolean).join(' · '),status:0,allow:false})
 save();go('#manage/orders')
}
function editVersion(id){
 history.replaceState(null,'','#manage/prices/'+id)
 render()
}
document.addEventListener('input',e=>{
 if(!demo||e.target.id!=='amount')return
 $('#rate').textContent=e.target.validity.valid?money(Math.round(Number(e.target.value)*115/100)):'—'
})
document.addEventListener('change',e=>{
 if(!demo)return
 const el=e.target
 if(el.id==='model')editVersion(product(el.value).variants[0].id)
 if(el.id==='version')editVersion(el.value)
 if(el.matches('[data-status],[data-allow]')){
  const l=leads[el.dataset.status??el.dataset.allow]
  if('status' in el.dataset)l.status=+el.value
  else l.allow=el.checked
  save();el.closest('.lead').querySelector('.remind').innerHTML=reminder(l)
 }
})
document.addEventListener('submit',e=>{
 if(!demo||e.target.id!=='editor')return
 e.preventDefault()
 const {p,v}=find($('#version').value),n=Number($('#amount').value)
 if(!Number.isInteger(n)||n<1||n>9999999)return
 if(v.price===n)delete prices[v.id];else prices[v.id]=n
 save();go(linkP(p,v));notify('Цена сохранена в демо')
})
document.addEventListener('click',e=>{
 if(!demo)return
 const [a,id]=(e.target.closest('[data-a]')?.dataset.a||'').split(':')
 if(a==='restore'){delete prices[id];save();render();notify('Исходная цена восстановлена')}
 if(a==='makeLead'||a==='example')newLead(a==='example')
 if(a==='clearLeads'||a==='clearPrices')modal('Подтвердите действие',`<p>${a==='clearPrices'?'Вернуть исходные цены всех товаров в демо?':'Удалить все тестовые заявки из этого браузера?'}</p>${btn('confirm:'+a,'Подтвердить','Подтвердить','pill')}${btn('close','Отмена','Отмена','line')}`)
 if(a==='confirm'){
  if(id==='clearPrices')prices={}
  if(id==='clearLeads')leads=[]
  save();render()
 }
})

let pending=[]
function importDialog(){
 pending=[]
 modal('Обновление прайса',`<p class="note">Скачайте текущие цены и измените последний столбец в таблице. Сохраните файл в CSV с разделителем «точка с запятой». Строки сопоставляются по коду комплектации.</p>
 <button class="line" data-a="export">Скачать текущие цены · CSV</button>
 <label class="file">Выбрать CSV<input id="file" type="file" accept=".csv,text/csv"></label>
 <button class="line" data-a="sample">Посмотреть пример с двумя ценами</button>
 <div id="diff" aria-live="polite"></div>`)
}
function toCsv(sample=false){
 return ['Код;Модель;Вариант;Цена',...(sample?list.slice(0,2):list).map(({p,v})=>[v.id,p.name,desc(v),price(v)+(sample?500:0)].join(';'))].join('\r\n')
}
function previewCsv(raw){
 pending=[]
 const lines=raw.replace(/^\uFEFF/,'').trim().split(/\r?\n/)
 const changes=[],seen=new Set(),issues=[]
 if(lines.length<2||lines.length>2001||lines.shift().trim()!=='Код;Модель;Вариант;Цена')issues.push('Используйте шаблон CSV в UTF-8, от 1 до 2 000 строк.')
 else lines.forEach((line,i)=>{
 const cols=line.split(';').map(x=>x.trim().replace(/^"|"$/g,'').replaceAll('""','"'))
 const [id,model,variant,amount]=cols,entry=find(id),n=Number(amount?.replace(/\s/g,''))
 if(cols.length!==4||!entry||seen.has(id)||model!==entry.p.name||variant!==desc(entry.v)||!/^\d+$/.test(amount?.replace(/\s/g,''))||n<1||n>9999999){
 issues.push('Строка '+(i+2)+' · проверьте код, модель, повтор строки и цену.');return
 }
 seen.add(id)
 if(price(entry.v)!==n)changes.push({id,n,old:price(entry.v),label:model+' '+variant})
 })
 const box=$('#diff')
 if(issues.length){box.textContent=issues.slice(0,4).join(' ');return}
 pending=changes
 box.innerHTML=changes.length?`<h3>Изменения · ${changes.length}</h3><div class="changes">${changes.map(x=>`<p>${E(x.label)}<br><s>${money(x.old)}</s> <b>${money(x.n)}</b></p>`).join('')}</div><button class="pill" data-a="apply">Применить в демо</button>`:'Все цены совпадают'
}
document.addEventListener('change',async e=>{
 if(!demo||e.target.id!=='file')return
 const file=e.target.files[0]
 if(!file)return
 const target=$('#diff')
 e.target.dataset.busy="yes";pending=[];target.textContent='Проверка файла…'
 try{
 if(file.size>1000000)throw Error()
 const raw=await file.text()
 if(target.isConnected&&e.target.files[0]===file&&e.target.dataset.busy==='yes')previewCsv(raw)
 }catch{target.textContent='Не удалось прочитать CSV. Максимальный размер 1 МБ.'}
})
document.addEventListener('click',e=>{
 if(!demo)return
 const a=e.target.closest('[data-a]')?.dataset.a
 if(a==='bulk')importDialog()
 if(a==='sample'){$('#file').value='';previewCsv(toCsv(true))}
 if(a==='export'){
 const link=document.createElement('a')
 link.href=URL.createObjectURL(new Blob(['\uFEFF',toCsv()],{type:'text/csv;charset=utf-8'}))
 link.download='Salim.csv';link.click();setTimeout(()=>URL.revokeObjectURL(link.href),10000)
 }
 if(a==='apply'&&pending.length){
 const first=pending[0],count=pending.length
 for(const {id,n} of pending){if(find(id).v.price===n)delete prices[id];else prices[id]=n}
 pending=[];save();go('#manage/prices/'+first.id);notify('Обновлено цен в демо · '+count)
 }
})
function page(){
 const route=location.hash.slice(1).split('?')[0].split('/')[0]
 return !route||route.startsWith('tgWebApp')?'home':route
}
function productPage(p,id){
 const selected=p?.variants.find(v=>v.id===id)
 if(!p)return empty('Модель не найдена')
 if(id&&!selected)return `<section class="empty"><h2>Этой комплектации нет в каталоге</h2><p>Выберите другую версию ${E(p.name)}.</p><a class="pill" href="${linkP(p)}">Посмотреть варианты</a></section>`
 remember((selected||cheapest(p)).id)
 return detail(p,selected||cheapest(p))
}
let firstView=true
function render(reset=false){
 if(reset){
  document.activeElement?.blur()
  if($('#notice').dataset.route!==location.hash){clearTimeout(timer);$('#notice').className=''}
 }
 if(dlg.open)dlg.close()
 let [route,k,id]=location.hash.slice(1).split('?')[0].split('/')
 mode=isShared()?Number(sharedMode()==='card'):storedMode
 if(reset){photo=0;series=history.state?.series||'';sort=history.state?.sort||'default'}
 term='';if(route==='search')try{term=decodeURIComponent(k||'')}catch{}
 const p=product(k)
 if(demo&&route==="item"&&p){current=p;variant=p.variants.find(x=>x.id===id)||cheapest(p)}
 header()
 main.innerHTML=route==='shared'?sharedCart(k):route==='trade'?tradePage(k):route==='used'?usedPage(k):route==='manage'&&demo?management(k,id):route==='bundle'?bundle():route==='pick'?picker():route==='compare'?comparison(k,id):route==='item'?productPage(p,id):route==='cart'?basket():route==='favorites'?favorites():route==='support'?back('Главная')+'<h2>Контакты</h2>'+contacts:route==='catalog'||route==='search'?catalog(route==='catalog'&&groups.includes(k)?k:'',id):home()
 const heading=main.querySelector('h2')
 if(!main.querySelector('h1')&&heading){
  const title=document.createElement('h1')
  for(const attr of heading.attributes)title.setAttribute(attr.name,attr.value)
  title.classList.add('pageTitle')
  title.append(...heading.childNodes)
  heading.replaceWith(title)
  // Section headings directly below the page heading have no intermediate group.
  for(const sub of main.querySelectorAll('h2,h3')){
   if(sub.tagName==='H2')break
   sub.setAttribute('aria-level','2')
  }
 }
 watchHero()
 watchColor()
 const scroller=$('.chips')
 if(scroller)scroller.scrollLeft=history.state?.chipOffset||0
 const chosen=$('.models [aria-pressed=true]')
 if(chosen&&chosen.parentElement.scrollWidth>chosen.parentElement.clientWidth)chosen.parentElement.scrollLeft=chosen.offsetLeft-(chosen.parentElement.clientWidth-chosen.offsetWidth)/2
 syncCompare();syncBack()
 if(route==='bundle')refreshKits()
 if(route==='pick'&&history.state?.pinned&&!$('.pinInfo'))history.replaceState({...history.state,pinned:null},'',location.href)
 if(route==='used'||route==='search'||(demo&&route==='manage'&&k==='used'))loadPictures()
 const sectionTitle={cart:'Корзина',favorites:'Избранное',search:term?'Поиск — '+term:'Поиск',catalog:titles[k]||'Каталог',trade:'Trade-In',used:'Б/У iPhone',support:'Контакты',bundle:'Комплект',pick:'Подбор iPhone',compare:'Сравнение',shared:'Подборка'}
 document.title=(route==='item'&&p?p.name:sectionTitle[route]||'Магазин техники')+' · iPhone by Salim'
 if(reset){
  const returnTo=history.state?.returnTo
  const anchor=returnTo&&Array.from(main.querySelectorAll('a[href]')).find(a=>a.hash===returnTo)
  const destination=anchor||main
  if(!firstView)destination.focus({preventScroll:true})
  firstView=false
  motion($('nav .navlink.active>svg'),[{opacity:.6,translate:'0 2px'},{opacity:1,translate:'0 0'}],150)
  scrollTo(0,history.state?.position||0)
  const content=$('.kits, .detail .gallery, .basket, .comparison, .finder, main>.grid,.branches')
  if(!$('#hero')&&content)motion(content,[{opacity:.55,transform:'translateY(8px)'},{opacity:1,transform:'translateY(0)'}],210)
 }
}
function filterCatalog(){history.replaceState({...history.state,position:0,shown:8,series,sort},'',location.href);render()}
function go(url){dlg.close();if(location.hash===url)render(true);else location.hash=url}
document.addEventListener('submit',e=>{
 e.preventDefault()
 if(e.target.id==='kitForm'){refreshKits();$('#kitLimit').blur();return}
 if(e.target.id==='picker'){if(applyFilters(true))$('#budget').blur();return}
 if(e.target.id==='search'){
  const q=$('#query').value.trim(),section=searchSection(q)
  if(section?.url==='#trade'&&page()!=='trade')openTrade(section.url)
  else go(section?.url||(q?'#search/'+encodeURIComponent(q):'#catalog'))
 }

})
function fitSearch(){
 const box=$('#suggest')
 if(!box?.childElementCount)return
 const view=window.visualViewport
 const bottom=view?view.offsetTop+view.height:innerHeight
 box.style.setProperty('--room',Math.max(0,bottom-$('#search').getBoundingClientRect().bottom-16)+'px')
}
for(const view of [window,window.visualViewport])for(const event of ['resize','scroll'])view?.addEventListener(event,fitSearch,{passive:true})
document.addEventListener('input',e=>{
 if(e.target.id==='budget'&&!e.isComposing){applyFilters();return}
 if(e.target.id!=='query')return
 const q=e.target.value.trim(),section=searchSection(q),results=section?[]:match(q)
 $('#suggest').innerHTML=section?`<a class="sectionResult" href="${section.url}">${I(section.icon)}<span>${section.label}</span>${I('right')}</a>`:q?(results.slice(0,5).map(p=>p.preowned?`<a href="#used/${p.preowned.id}">${usedImg(p.preowned)}<span>Б/У ${E(p.name)}<span class="variant">${E(usedText(p.preowned))}</span></span><small>${money(p.preowned.price)}<span class="cardPay">${p.preowned.sample?'Пример':E(p.preowned.status)}</span></small></a>`:`<a href="${linkP(p,p.chosen)}">${img(p,p.chosen)}<span>${E(p.name)}<span class="variant">${E(desc(p.chosen))}</span></span><small>${money(pay(p.chosen))}<span class="cardPay">${paymentLabel()}</span></small></a>`).join('')||'<p>Моделей не найдено</p>'):''
 if(demo&&results.some(x=>x.preowned))loadPictures()
 announce(section?section.label:q?(results.length?'Подсказок по запросу «'+q+'» — '+Math.min(results.length,5):'Моделей не найдено'):'')
 $('#suggest').scrollTop=0
 fitSearch()
})
const updates=document.createElement('div')
updates.className='srOnly'
updates.setAttribute('role','status')
updates.setAttribute('aria-atomic','true')
document.body.append(updates)
function announce(text){updates.textContent=text||''}
document.addEventListener('keydown',e=>{
 if(!e.target.closest('#search')||e.isComposing)return
 const input=$('#query'),box=$('#suggest')
 if(e.key==='Escape'&&!box.hasChildNodes()&&page()!=='search'){
  e.preventDefault()
  $('.lookup').classList.remove('visible')
  const trigger=$('[data-a=lookup]')
  trigger.setAttribute('aria-expanded','false')
  trigger.focus()
  return
 }
 if(e.key==='Escape'&&box.hasChildNodes()){
  e.preventDefault()
  box.replaceChildren()
  input.focus({preventScroll:true})
  announce('')
  return
 }
 if(!['ArrowUp','ArrowDown'].includes(e.key))return
 const links=Array.from(box.querySelectorAll('a'))
 if(!links.length)return
 e.preventDefault()
 const i=links.indexOf(e.target)
 const next=e.key==='ArrowDown'?(i+1)%links.length:i===0?-1:i<0?links.length-1:i-1
 ;(links[next]||input).focus({preventScroll:true})
 if(next>=0)links[next].scrollIntoView({block:'nearest'})
})
document.addEventListener('focusout',e=>{
 if(e.target.id==='budget'){
  const value=parseBudget(e.target.value)
  if(value)e.target.value=value.toLocaleString('ru-RU')
 }
})
document.addEventListener('change',e=>{
 const el=e.target

 if(el.id==='memory'||el.id==='connection'){applyFilters();return}
 if(el.id==='chooseSeries'){go('#catalog/'+el.value);return}
 if(el.id==='sort'){sort=el.value;filterCatalog();$('#sort')?.focus({preventScroll:true})}
 if(el.id==='trade'){trade=el.checked;if(!trade)deviceInfo=null;save();render();$('#trade')?.focus({preventScroll:true})}
 if(el.name==='delivery'){
  delivery=Number(el.value);save();render()
  $('input[name=delivery]:checked')?.focus({preventScroll:true})
 }

})
document.addEventListener('click',async e=>{
 const link=e.target.closest('a[href^="#"]')
 if(link&&!e.defaultPrevented&&!e.metaKey&&!e.ctrlKey&&!e.shiftKey&&!e.altKey&&e.button===0){
  const dest=e.detail&&pressedCover?.link===link?pressedCover.href:link.getAttribute('href')
  pressedCover=null
  if((dest==='#trade'||dest==='#trade/cart')&&page()!=='trade'){
   e.preventDefault();openTrade(dest);return
  }
  if((dest===location.hash||dest==='#home'&&!location.hash)&&link.matches('.navlink,.findTitle a')){
   e.preventDefault()
   if(link.matches('.findTitle a'))history.replaceState(null,'',dest)
   render(true);return
  }
  if(/^#(item|compare|used)\//.test(dest)&&['catalog','pick','search','favorites','compare','bundle','home','shared','cart'].includes(page())&&!link.closest('#suggest')){
   e.preventDefault()
   history.replaceState({...history.state,position:scrollY,returnTo:dest},'',location.href)
   history.pushState({origin:location.hash||'#home'},'',dest)
   render(true);return
  }
 }
 if(!e.target.closest('#search')&&$('#suggest').childElementCount){
  $('#suggest').replaceChildren()
  syncBack();scheduleRotation()
 }
 if(link?.closest('#suggest')&&!e.defaultPrevented&&!e.metaKey&&!e.ctrlKey&&!e.shiftKey&&!e.altKey&&e.button===0){
  e.preventDefault()
  if(link.matches('.sectionResult')){go(link.hash);return}
  const origin='#search/'+encodeURIComponent($('#query').value.trim())
  if(location.hash!==origin)history.pushState(null,'',origin)
  else history.replaceState(null,'',origin)
  history.pushState({origin},'',link.hash)
  render(true);return
 }
 if(e.target.closest('dialog a[href^="#"]'))dlg.close()
 const b=e.target.closest('[data-a]');if(!b)return
 const [a,k,n]=b.dataset.a.split(':')
 switch(a){
 case 'cardNext':cardPhoto(b.closest('article').querySelector('.visual'),1);break
 case 'editItem':quickSheet(k,k);break
 case 'swapItem':{
  const original=$('.quickSheet').dataset.original
  if(page()!=='cart'||!cart[original]||find(k)?.p!==find(original)?.p)break
  if(k===original){dlg.close();break}
  cart[k]=(cart[k]||0)+cart[original]
  delete cart[original]
  save();tapFeedback(true);render();notify('Комплектация изменена')
  break
 }
 case 'quick':quickSheet(k);break
 case 'quickPick':{
  const keyboard=e.detail===0
  quickPick(k,n)
  if(keyboard&&!b.isConnected)dlg.querySelector('[data-a="'+b.dataset.a+'"]')?.focus({preventScroll:true})
  if($('#otherOptions')?.textContent)announce('Такого сочетания нет. Выберите подходящий вариант.')
  break
 }
 case 'deal':selectVariant(find(k).v);$('.config').scrollIntoView({block:'start'});break
 case 'compareWith':compareWith(k);break
 case 'cancelCompare':compareWith('');break
 case 'priceRequest':priceRequest();break
 case 'shareCart':await shareCart();break
 case 'collection':collection();break
 case 'bodySize':chooseBody(current);break
 case 'layout':{
  const view=b.closest('.bodyView')
  view.dataset.view=k
  view.querySelectorAll('.bodyTabs button').forEach(x=>x.setAttribute('aria-pressed',x===b))
  break
 }
 case 'watch':watchDialog(k);break
 case 'track':case 'unwatch':updateWatch(k,+n,a==='unwatch');break
 case 'importCart':importCart();break
 case 'reviews':chatPreview('Здравствуйте, Салим! Пришлите, пожалуйста, ссылку на отзывы покупателей вашего магазина.','Отзывы покупателей');break
 case 'askVideo':{
  const u=usedFind(k)
  const model=u?[u.name,u.color,u.capacity].join(' · '):k==='408'?'iPhone 15 · 128 ГБ · голубой':'iPhone 16 Pro Max · 512 ГБ · натуральный титан'
  const ref=u?(u.sample?'':' · АКБ '+u.battery+'%'):' из публикации https://t.me/iphonesalim_opt/'+k
  chatPreview('Здравствуйте, Салим! Есть ли сейчас Б/У '+model+ref+'? Пришлите, пожалуйста, видео корпуса, экрана и состояния аккумулятора.','Запрос видео')
  break
 }
 case 'return':e.preventDefault();history.back();break
 case 'menu':modal('Меню',`<a class="line" href="#catalog">Каталог</a><a class="line" href="#bundle">Собрать комплект</a><a class="line" href="#pick">Подобрать iPhone</a><a class="line" href="#used">Б/У iPhone</a><button class="line" data-a="delivery">Доставка и оплата</button><button class="line" data-a="tradeinfo">Trade-In</button><button class="line" data-a="contacts">Контакты</button>`);break
 case 'forget':remember(null);$('.recent')?.remove();notify('История просмотров очищена');break
 case 'network':{
  const facets={...history.state?.facets}
  if(facets.sim===b.dataset.sim)delete facets.sim
  else facets.sim=b.dataset.sim
  tapFeedback()
  setFacets(facets)
  const picked=Array.from(document.querySelectorAll('.networks button')).find(x=>x.dataset.sim===b.dataset.sim)
  picked?.focus({preventScroll:true})
  picked?.scrollIntoView({block:'nearest',inline:'nearest'})
  announce($('.seriesTitle small')?.textContent)
  break
 }
 case 'capacity':case 'onlyModel':case 'removeFacet':{
  const capacity=b.dataset.capacity
  const previous=a==='onlyModel'&&fullMotion.matches?$('.models .tabMarker')?.getBoundingClientRect():null
  const facets={...history.state?.facets}
  if(a==='capacity')facets.storage=capacity
  else if(a==='onlyModel'&&k)facets.slug=k
  else delete facets[a==='onlyModel'?'slug':k]
  tapFeedback();setFacets(facets)
  if(capacity){
   const picked=Array.from(document.querySelectorAll('.capacity button')).find(x=>x.dataset.capacity===capacity)
   picked?.focus({preventScroll:true})
   picked?.scrollIntoView({block:'nearest',inline:'nearest'})
   selectFeedback(picked)
  }
  announce($('.seriesTitle small')?.textContent)
  if(a==='onlyModel'){
   const active=$('.models [aria-pressed=true]')
   active?.focus({preventScroll:true})
   const marker=active?.querySelector('.tabMarker')
   if(previous&&marker){
    const next=marker.getBoundingClientRect()
    if(next.width&&previous.width&&Math.abs(previous.y-next.y)<2&&Math.abs(previous.x-next.x)>1){
     const dx=previous.x-next.x+(previous.width-next.width)/2
     motion(marker,[{transform:'translateX('+dx+'px) scaleX('+previous.width/next.width+')'},{transform:'none'}],280)
    }
   }
  }
  break
 }
 case 'facets':openFacets();break
 case 'resetFacets':setFacets({});break
 case 'applyFacets':setFacets(readFacets());break
 case 'buyNow':{
  if(cart[k])go('#cart')
  else{
   cart[k]=1;save();header();tapFeedback(true)
   if(dlg.open)dlg.close()
   document.querySelectorAll('main [data-a="buyNow:'+k+'"]').forEach(el=>{el.classList.add('inCart','justAdded');el.textContent='В корзине';el.setAttribute('aria-label','Открыть корзину')})
   addedToCart(k)
   b.textContent='В корзине'
   b.setAttribute('aria-label','Открыть корзину')
   notify('Добавлено в корзину')
  }
  break
 }
 case 'minKit':$('#kitLimit').value=k;refreshKits();break
 case 'addKit':{
  const cap=parseBudget($('#kitLimit').value)
  if(cap===null||cap&&pay(find(k).v)+pay(find(n).v)>cap){refreshKits();break}
  cart[k]=cart[k]||1;cart[n]=cart[n]||1;save();go('#cart');break
 }
 case 'moreRows':{
  const old=history.state?.shown||8,pos=scrollY
  history.replaceState({...history.state,shown:old+8},'',location.href)
  render()
  scrollTo(0,pos)
  document.querySelectorAll('article>a')[old]?.focus({preventScroll:true})
  break
 }
 case 'lookup':{
  const box=$('.lookup')
  const visible=page()==='search'||box.classList.toggle('visible')
  b.setAttribute('aria-expanded',String(visible))
  if(visible){
   $('#query').focus()
   motion(box,[{opacity:.35,translate:'0 -5px'},{opacity:1,translate:'0 0'}],180)
  }
  break
 }
 case 'finish':{
  setRotationPaused(true)
  slide=Number(b.closest('.aHero').dataset.visible)
  finishBySlide[slide]=Number(k)
  showSlide(slide)
  if(!e.detail)b.focus({preventScroll:true})
  break
 }
 case 'rotation':setRotationPaused(!rotationPaused);break
 case 'slide':{
  const keyboard=e.detail===0
  tapFeedback()
  const step=b.classList.contains('previous')?-1:1
  showSlide((slide+step+covers.length)%covers.length)
  if(keyboard)$('#hero .'+(b.classList.contains('previous')?'previous':'next'))?.focus({preventScroll:true})
  break
 }
 case 'magnify':$('.zoom').classList.toggle('magnified');break
 case 'close':if(history.state?.zoom)history.back();else dlg.close();break
 case 'pickup':modal('Как нас найти',contacts);break
 case 'contacts':modal('Контакты',contacts);break
 case 'delivery':modal('Доставка и оплата',deliveryNames.map((t,i)=>`<b>${t}</b>${i?'':pickupBlock}<p>${deliveryTexts[i]}</p>`).join('')+'<p>При выборе оплаты картой цены в каталоге и корзине увеличиваются на 15%. Окончательные условия уточняйте у продавца.</p>');break
 case 'tradeinfo':case 'trade':openTrade(a==='trade'?withPayment('#trade/'+variant.id):'#trade');break
case 'fav':{
  const added=!favs.includes(k)
  favs=added?[k,...favs]:favs.filter(x=>x!==k)
  save()
  if(page()==='favorites'){
   const index=Array.from(document.querySelectorAll('main [data-a^="fav:"]')).indexOf(b)
   render()
   const left=document.querySelectorAll('main [data-a^="fav:"]')
   if(e.detail===0)(left[index]||left[left.length-1]||$('main a'))?.focus()
   announce('Удалено из избранного')
   break
  }
  header()
  document.querySelectorAll('[data-a="fav:'+k+'"]').forEach(el=>{
   el.classList.toggle('liked',added)
   el.setAttribute('aria-pressed',added)
   el.setAttribute('aria-label',added?'Убрать из избранного':'В избранное')
  })
  updateBadge('favorites')
  break
 }
 case 'choose':{
  const guide=b.closest('.priceGuide')
  selectVariant(current.variants.find(v=>v.id===k))
  if(guide) $('.config').scrollIntoView({block:'start'})
  break
 }
 case 'opt':{
  const keyboard=e.detail===0
  changeOption(k,+n)
  if(keyboard&&!b.isConnected)$('[data-a="'+b.dataset.a+'"]')?.focus({preventScroll:true})
  break
 }
 case 'photo':showPhoto(+k);break
 case 'zoom':history.pushState({...history.state,zoom:true},'',location.href);modal(current.name,`<div class="zoom" data-a="magnify">${img(current,variant,photo)}</div>${E(current.captions?.[photos(current,variant)[photo]])}`);break
 case 'pin':pin(k);break
 case 'nolimit':$('#budget').value='';applyFilters();break
 case 'share':await shareLink();break
 case 'mode':
  if(mode===+k)break
  if(page()==='pick'&&!applyFilters(true))break
  if(page()==='bundle')keepKit()
  mode=+k
  if(isShared())history.replaceState(history.state,'',withPayment(location.hash))
  else{storedMode=mode;save()}
  render();priceChange();if(page()==='compare')scrollTo(0,0);break
 case 'add':
  if(items().length&&mode!==storedMode){
   const next={...cart,[variant.id]:cart[variant.id]||1}
   const sum=m=>itemsFor(next).reduce((n,{v})=>n+cost(v,m)*next[v.id],0)
   const choice=m=>btn('addAs:'+m,(m?'Картой (+15%)':'Наличными')+' · '+money(sum(m)),'Выбрать способ оплаты '+(m?'картой':'наличными'),'pill')
   modal('Оплата всей корзины',`<p>Сейчас в корзине выбрана оплата ${storedMode?'картой':'наличными'}, а по ссылке — ${mode?'картой':'наличными'}. Как оплатить все товары?</p><div class="cartChoices">${choice(storedMode)}${choice(mode)}</div>`)
   break
  }
  addToCart(mode);break
 case 'addAs':addToCart(+k);break
 case 'inc':case 'dec':case 'remove':
 cart[k]=a==='remove'?0:cart[k]+(a==='inc'?1:-1);if(!cart[k])delete cart[k]
 if(!items().length){
  trade=false;deviceInfo=null
  for(const key of Object.keys(draft))delete draft[key]
 }
 save();render()
 updateBadge('cart')
 if(e.detail===0)($('[data-a="'+b.dataset.a+'"]')||$('.qty button')||$('main a'))?.focus({preventScroll:true})
 announce($('.cartAmount')?.innerText||'Корзина пуста')
 motion($('.cartAmount b'),[{opacity:.6,translate:'0 3px'},{opacity:1,translate:'0 0'}],160)
 break
 case 'toCheckout':{
  const title=$('.summary h3')
  title.focus({preventScroll:true})
  title.scrollIntoView({block:'start'})
  break
 }
 case 'order':order();break
 case 'copy':{
  const t=dlg.querySelector('textarea[readonly]')
  if(!t?.value.trim()){b.textContent='Нет текста для копирования';break}
  try{
   await navigator.clipboard.writeText(t.value)
   b.textContent='Скопировано'
  }catch{
   selectForCopy(t)
   b.textContent='Скопируйте выделенный текст'
  }
  break
 }




 }
})
let start
let swipeTarget,swipeUntil=0
main.addEventListener('touchstart',e=>{
 start=e.touches.length===1?e.touches[0]:null
 swipeTarget=null
},{passive:true})
main.addEventListener('touchcancel',()=>{start=null},{passive:true})
main.addEventListener('click',e=>{
 if(e.detail&&swipeTarget?.contains(e.target)&&performance.now()<swipeUntil){
  e.preventDefault();e.stopImmediatePropagation()
 }
},true)
main.addEventListener('touchend',e=>{
 if(!start||e.touches.length)return
 const dx=e.changedTouches[0].clientX-start.clientX,dy=e.changedTouches[0].clientY-start.clientY
 if(Math.abs(dx)<45||Math.abs(dx)<Math.abs(dy)*1.5)return
 start=null
 swipeTarget=e.target.closest('.shopCard .visual,.large,#hero')
 if(swipeTarget)swipeUntil=performance.now()+380
 const step=dx<0?1:-1
 const area=e.target.closest('.shopCard .visual')
 if(area){cardPhoto(area,step);return}
 if(e.target.closest('#hero'))showSlide((slide+step+covers.length)%covers.length)
 if(e.target.closest('.large')){let l=photos(current,variant).length;showPhoto((photo+step+l)%l,step)}
},{passive:true})
dlg.addEventListener('cancel',e=>{
 if(history.state?.zoom){e.preventDefault();history.back()}
})
window.addEventListener('popstate',()=>{
 if(dlg.open&&$('.zoom')&&!history.state?.zoom)dlg.close()
 else if(history.state?.zoom&&page()==='item'&&current&&!dlg.open)
  modal(current.name,`<div class="zoom" data-a="magnify">${img(current,variant,photo)}</div>${E(current.captions?.[photos(current,variant)[photo]])}`)
})
window.addEventListener('hashchange',()=>render(true))
if(history.state?.zoom)history.replaceState({...history.state,zoom:false},'',location.href)
window.addEventListener('storage',e=>{if(e.key===keyName)location.reload()})

// Illustrative rates only. The actual amount is confirmed after inspection.
const tradeModels=[
 ['17 Pro Max',76000,[256,512,1024,2048]],['17 Pro',68000,[256,512,1024]],['17',45000,[256,512]],['Air',42000,[256,512,1024]],
 ['16 Pro Max',55000,[256,512,1024]],['16 Pro',49000],['16 Plus',38000],['16',35000],['16e',28000],
 ['15 Pro Max',44000,[256,512,1024]],['15 Pro',38000],['15 Plus',31000],['15',28500],
 ['14 Pro Max',33500],['14 Pro',29000],['14 Plus',24500],['14',21000],
 ['13 Pro Max',24500],['13 Pro',21500],['13',16500],['13 mini',14500],['12',11000,[64,128,256]]]
const modelRow=x=>tradeModels.find(([m])=>m===x)
const memorySizes=m=>modelRow(m)?.[2]||(/Pro/.test(m)?[128,256,512,1024]:[128,256,512])
const gb=n=>+n>=1024?(+n/1024)+' ТБ':n+' ГБ'
function fromStore(key,fallback){try{return JSON.parse(localStorage.getItem(key))??fallback}catch{return fallback}}
let rateBook=demo?fromStore('salim.air.demoRates',{}):{}
let deviceInfo=trade?load().deviceInfo||null:null
const rateFor=m=>rateBook[m]??modelRow(m)?.[1]
function ratesPanel(){
 return `<p class="note">Тестовые цены за минимальную память и отличное состояние. Изменения влияют только на калькулятор в демо.</p>
 <form id="rates" class="fields"><label>iPhone<select name="device">${tradeModels.map(([m])=>`<option value="${m}">iPhone ${m} · ${gb(memorySizes(m)[0])}</option>`).join('')}</select></label>
 <label>Базовая оценка, ₽<input name="base" required min="1" max="999999" type="number" inputmode="numeric" value="${rateFor(tradeModels[0][0])}"></label>
 <button class="pill">Сохранить и проверить</button></form>${rules()}`
}
const rules=()=>`<details><summary>Как считается примерная сумма</summary><p>За каждую следующую ступень памяти добавляем 5%. Вычитаем 8% за мелкие царапины на экране, 6% за потёртости на корпусе и 15% за вмятины. Аккумулятор от 80 до 89% снижает оценку на 6%, ниже 80% — на 15%. Замена батареи снижает её на 5%, другой ремонт — на 15%. Без коробки и кабеля вычитаем 2%.</p><p>Это тестовые условия. При неисправностях, трещинах или неизвестной истории ремонта потребуется оценка продавца.</p></details>`
const tradeSelect=(label,k,rows,val)=>`<label>${label}<select name="${k}" required><option value="">Выберите</option>${rows.map(v=>`<option ${String(val)===v?'selected':''}>${E(v)}</option>`).join('')}</select></label>`
function estimate(d){
 if(!modelRow(d.model)||!d.capacity||!d.screen||!d.body||!d.repair||!d.kit||!d.working||!d.battery)return
 if(d.working!=='Всё работает'||d.screen==='Есть трещины'||d.body==='Есть трещины'||['Не знаю','Попадала вода'].includes(d.repair)||d.battery==='Не знаю')return null
 const memory=memorySizes(d.model).map(gb).indexOf(d.capacity)
 if(memory<0)return null
 const points=100+memory*5-(d.screen==='Мелкие царапины'?8:0)-(d.body==='Потёртости'?6:d.body==='Вмятины'?15:0)-(d.battery==='80–89%'?6:d.battery==='Ниже 80%'?15:0)-(d.repair==='Только аккумулятор'?5:d.repair==='Без ремонта'?0:15)-(d.kit==='Только телефон'?2:0)
 return Math.max(0,Math.round(rateFor(d.model)*points/100))
}
function readDevice(){return Object.fromEntries(new FormData($('#tradeForm')))}
function tradeSummary(d=deviceInfo){
 if(!d)return 'Хочу обсудить Trade-In.'
 return ['Trade-In · iPhone '+d.model+' · '+d.capacity,'Экран — '+d.screen.toLowerCase()+', корпус — '+d.body.toLowerCase()+'.','Аккумулятор — '+d.battery+'. Ремонт — '+d.repair.toLowerCase()+'.',d.working+'. '+d.kit+'.',d.comment?.trim()].filter(Boolean).join('\n')
}
function tradeFields(){
 return `<div class="tradeRecap">${deviceInfo?`<b>iPhone ${E(deviceInfo.model)} · ${E(deviceInfo.capacity)}</b><p>${E(deviceInfo.working)} · Аккумулятор ${E(deviceInfo.battery)}</p>`:'Модель и состояние можно указать до отправки заявки.'}<a href="#trade/cart">${deviceInfo?'Изменить анкету':'Оценить iPhone'} ${I('right')}</a></div>`
}

function openTrade(url,previewModel){
 if(page()==='trade'){dlg.close();return}
 dlg.close()
 const tradeOrigin=location.hash||'#home'
 const tradeLabel=page()==='item'&&current?current.name:page()==='cart'?'Корзина':page()==='home'?'Главная':page()==='manage'?'Ставки Trade-In':'Назад'
 history.replaceState({...history.state,position:scrollY},'',location.href)
 history.pushState({tradeOrigin,tradeLabel,previewModel},'',url)
 render(true)
}
function tradePage(id){
 const target=find(id),basketMode=id==='cart'&&items().length
 const d=history.state?.previewModel?{model:history.state.previewModel}:deviceInfo||{}
 const source=basketMode?'cart':target?withPayment('item/'+target.p.slug+'/'+target.v.id):'home'
 const mem=memorySizes(d.model)
 const previous=history.state?.tradeOrigin
 const backLabel=history.state?.tradeLabel||(basketMode?'Корзина':target?target.p.name:'Главная')
 const nav=previous?`<a class="back" data-a="return" href="${E(previous)}">${E(backLabel)}</a>`:back(backLabel,source)
 return nav+`<section class="tradePage"><h2>Trade-In</h2><p class="note">Укажите состояние iPhone. Точную сумму Салим назовёт после осмотра.</p>
 <div class="tradeGrid"><form id="tradeForm" data-target="${target?.v.id||''}" class="fields">
 <div class="two"><label>Модель<select name="model" required><option value="">Выберите</option>${tradeModels.map(([m])=>`<option value="${m}" ${m===d.model?'selected':''}>iPhone ${m}</option>`).join('')}</select></label>
 ${tradeSelect('Память','capacity',d.model?mem.map(gb):[],d.capacity)}</div>
 <div class="two">${tradeSelect('Экран','screen',['Без дефектов','Мелкие царапины','Есть трещины'],d.screen)}${tradeSelect('Корпус','body',['Без дефектов','Потёртости','Вмятины','Есть трещины'],d.body)}</div>
 <div class="two">${tradeSelect('Аккумулятор','battery',['90–100%','80–89%','Ниже 80%','Не знаю'],d.battery)}${tradeSelect('Комплект','kit',['Коробка и кабель','Только телефон'],d.kit)}</div>
 ${tradeSelect('Что меняли или ремонтировали?','repair',['Без ремонта','Только аккумулятор','Дисплей','Корпус','Другой ремонт','Попадала вода','Не знаю'],d.repair)}
 ${tradeSelect('Работа камер, Face ID и кнопок','working',['Всё работает','Есть неисправности','Не проверял'],d.working)}
 <label>Комментарий к оценке<textarea rows="2" name="comment" placeholder="Например, меняли стекло камеры" maxlength="220">${E(d.comment)}</textarea></label></form>
 <section class="estimate">${target?`<div class="editorItem">${img(target.p,target.v)}<div><b>${E(target.p.name)}</b><p>${E(desc(target.v))}</p><b>${money(pay(target.v))}</b></div></div>`:''}<div id="quote" aria-live="polite">${quote(d,target,basketMode)}</div>
 <button class="pill" form="tradeForm">${basketMode?'Сохранить и вернуться в корзину':target?'Добавить товар с Trade-In':items().length?'Добавить оценку к заказу':'Сохранить и выбрать товар'}</button>
 <button class="secondary" data-a="tradeDraft">Подготовить запрос Салиму</button>${rules()}</section></div></section>`
}
function quote(d,target,basketMode){
 const n=estimate(d),amount=target?pay(target.v):basketMode?total():0
 return `<div class="quote">${d.model?`<b class="quoteModel">iPhone ${E(d.model)}${d.capacity?' · '+E(d.capacity):''}</b>`:''}<small>Предварительная оценка · демо</small><strong>${n===undefined?'Заполните анкету':n===null?'Нужен осмотр':money(n)}</strong>${amount&&n>0?n>amount?`<p>Оценка выше цены покупки на ${money(n-amount)}. Уточните условия обмена у Салима.</p>`:`<p>Доплата ${money(amount-n)}</p>`:''}<p>${n===null?'Опишите дефекты в комментарии и приложите фото в Telegram.':'Расчёт по тестовым ставкам. Скидку согласуем после осмотра.'}</p></div>`
}

document.addEventListener('change',e=>{
 const el=e.target
 if(el.closest('#rates')&&el.name==='device')$('#rates [name=base]').value=rateFor(el.value)
 if(!el.closest('#tradeForm'))return
 if(el.name==='model')$('#tradeForm [name=capacity]').innerHTML='<option value="">Выберите</option>'+(el.value?memorySizes(el.value).map(n=>`<option>${gb(n)}</option>`).join(''):'')
 $('#quote').innerHTML=quote(readDevice(),find($('#tradeForm').dataset.target),location.hash==='#trade/cart')
})
document.addEventListener('submit',e=>{
 const form=e.target
 if(form.id==='rates'&&demo){
  const m=form.elements.device.value
  rateBook[m]=Number(form.elements.base.value)
  try{localStorage.setItem('salim.air.demoRates',JSON.stringify(rateBook))}catch{notify('Изменения доступны до перезагрузки')}
  openTrade('#trade',m);return
 }
 if(form.id!=='tradeForm')return
 const target=find(form.dataset.target)
 if(target&&items().length&&mode!==storedMode){
  const next={...cart,[target.v.id]:cart[target.v.id]||1}
  const option=m=>btn('tradePay:'+m,(m?'Картой (+15%)':'Наличными')+' · '+money(itemsFor(next).reduce((n,{v})=>n+cost(v,m)*next[v.id],0)),'Выбрать оплату '+(m?'картой':'наличными'),'pill')
  modal('Оплата всей корзины',`<p>В корзине выбран другой способ оплаты. Как посчитать итог до оценки Trade-In?</p><div class="cartChoices">${option(storedMode)}${option(mode)}</div>`)
  return
 }
 saveTrade(target,mode)
})
function saveTrade(target,payment){
 deviceInfo=readDevice();trade=true
 if(target){storedMode=payment;cart[target.v.id]=cart[target.v.id]||1}
 save();go(items().length?'#cart':'#catalog/iPhone')
}
document.addEventListener('click',e=>{
 const a=e.target.closest('[data-a^="tradePay:"]')
 if(a)saveTrade(find($('#tradeForm').dataset.target),+a.dataset.a.split(':')[1])
})
function chatPreview(text,title){
 const url=seller+'?text='+encodeURIComponent(text)
 const manual=url.length>1950
 modal(title,`<p class="note">${demo?'Демо · сообщение не отправляется.':manual?'Скопируйте текст и вставьте его в чат с Салимом.':'Проверьте сообщение перед отправкой в Telegram.'}</p><textarea readonly rows="8" aria-label="Сообщение">${E(text)}</textarea><div class="orderBtns">${!demo?`<a class="pill" href="${E(manual?seller:url)}" target="_blank" rel="noopener noreferrer">Открыть Telegram</a>`:''}<button class="secondary" data-a="copy">Скопировать текст</button></div>`)
}
document.addEventListener('click',e=>{
 if(!e.target.closest('[data-a="tradeDraft"]')||!$('#tradeForm').reportValidity())return
 const x=find($('#tradeForm').dataset.target)
 chatPreview('Здравствуйте, Салим! Хочу оценить iPhone.\n'+tradeSummary(readDevice())+(x?'\nХочу купить '+x.p.name+' · '+desc(x.v):''),'Запрос на оценку')
})



// A separate set of listings for each sandbox. No customer data or uploads leave this browser.
const stockKey='salim.air.used7'
const examples=[
 ['14','Голубой','512 ГБ',87,31900,'Мелкие следы на рамке. Экран без сколов.',db[0].used14],
 ['15','Зелёный','128 ГБ',93,38500,'Небольшая потёртость на углу. В комплекте кабель.',product('iphone-15').gallery.Green],
 ['16','Бирюзовый','128 ГБ',96,49000,'Без видимых царапин. Сохранилась коробка.',product('iphone-16').gallery.Teal]
].map(([m,color,capacity,battery,price,condition,pics],i)=>({id:'example'+i,name:'iPhone '+m,color,capacity,battery,price,condition,pics,status:'В наличии',sample:true,url:'',files:[]}))
let stock=demo?fromStore(stockKey,examples):examples
const usedFind=id=>stock.find(u=>u.id===id)
const usedText=u=>[u.color,u.capacity,'АКБ '+u.battery+'%'].join(' · ')
const videoValid=s=>/^https:\/\/t\.me\/[A-Za-z0-9_]{4,32}\/[1-9]\d*(\?single)?$/.test(s)
let usedPhotos=new Map()
function photoDB(mode,task){
 return new Promise((resolve,reject)=>{
  const req=indexedDB.open('salimImages7',1)
  req.onupgradeneeded=()=>req.result.createObjectStore('pictures')
  req.onerror=()=>reject(req.error)
  req.onsuccess=()=>{
   const db=req.result,tx=db.transaction('pictures',mode)
   let result
   tx.oncomplete=()=>{db.close();resolve(result?.result)}
   tx.onabort=()=>{db.close();reject(tx.error)}
   try{result=task(tx.objectStore('pictures'))}catch(error){tx.abort();reject(error)}
  }
 })
}
async function loadPictures(){
 if(!demo)return
 for(const img of document.querySelectorAll('img[data-photo]')){
  const key=img.dataset.photo
  try{
   if(!usedPhotos.has(key)){
    const file=await photoDB('readonly',os=>os.get(key))
    if(!file)throw Error()
    if(!usedPhotos.has(key))usedPhotos.set(key,URL.createObjectURL(file.bytes?new Blob([file.bytes],{type:file.mime}):file))
   }
   if(img.isConnected&&img.dataset.photo===key)img.src=usedPhotos.get(key)
  }catch{img.alt='Фото недоступно'}
 }
}
function usedImg(u,i=0){
 const key=u.files[i]
 return `<img alt="${E(u.name)} · ${i+1}" ${key?`data-photo="${E(key)}"`:`src="${asset(u.pics[i])}"`}>`
}
function usedPage(id){
 const u=usedFind(id)
 if(id){
  if(!u||u.status==='Скрыто')return back('Б/У iPhone','used')+empty('Объявление снято')
  const count=u.files.length||u.pics.length
  return returnLink('Б/У iPhone','used')+`<div class="usedDetail"><section><div class="usedLarge">${usedImg(u)}</div><div class="thumbs">${Array.from({length:count},(_,i)=>btn('usedPic:'+u.id+':'+i,usedImg(u,i),'Фото '+(i+1),i?'':'sel')).join('')}</div></section>
   <section><h2>${E(u.name)}</h2><div class="price"><strong>${money(u.price)}</strong><span>${E(u.status)}</span></div>
   ${u.sample?'<p class="sampleNote">Демо · на фото пример модели. Цена, состояние и наличие условные.</p>':''}
   ${[['Цвет',u.color],['Память',u.capacity],['Аккумулятор',u.battery+'%']].map(([a,b])=>`<div class="row spec"><span>${a}</span><b>${E(b)}</b></div>`).join('')}<h3>Состояние</h3><p class="note">${E(u.condition)}</p>
   ${videoValid(u.url)?`<a class="line" href="${E(u.url)}" target="_blank" rel="noopener noreferrer">${I('msg')}Видео этого iPhone в Telegram ${I('right')}</a>`:btn('askVideo:'+u.id,I('msg')+'Запросить видео','Запросить видео','line')}
   ${u.status==='В наличии'?btn('askUsed:'+u.id,'Уточнить наличие','Подготовить сообщение','pill'):''}
   ${demo?`<a href="#manage/used/${u.id}" class="line">Изменить объявление</a>`:''}
   <button class="delivery" data-a="pickup">${I('pin')}Горбушкин двор · VIP-39 ${I('right')}</button></section></div>`
 }
 const visible=stock.filter(x=>['В наличии','В резерве'].includes(x.status))
 return crumbs([['home','Главная'],['catalog','Каталог']])+`<div class="row heading"><h2>Б/У iPhone</h2>${demo?'<a href="#manage/used">Управление</a>':''}</div>
 ${realUsed}${visible.some(x=>x.sample)?'<p class="sampleNote">Примеры объявлений. Фотографии и цены для демонстрации.</p>':''}
 <div class="grid">${visible.map(usedCard).join('')}</div>${visible.length?'':'<p>Сейчас нет доступных устройств.</p>'}`
}
function stockPanel(id){
 const u=usedFind(id)
 if(!id)return `<div class="row stockTop"><a class="pill" href="#manage/used/new">${I('plus')}Добавить iPhone</a><a href="#used">Открыть Б/У</a></div>
 ${stock.map(x=>`<a class="line stockRow" href="#manage/used/${x.id}">${usedImg(x)}<span><b>${E(x.name)} · ${money(x.price)}</b><small>${E(usedText(x))}</small><small>${x.sample?'Пример · ':''}${E(x.status)}</small></span>${I('right')}</a>`).join('')}`
 const item=u||{id:'new',name:'iPhone ',status:'В наличии',files:[]}
 const input=(k,t,h='',type='text',more='')=>`<label>${t}<input name="${k}" placeholder="${h}" type="${type}" value="${E(item[k])}" ${k==='url'?'':'required'} ${more}></label>`
 return `<a class="back" href="#manage/used">Все объявления</a><form id="listing" data-id="${item.id}" class="fields">
 ${input('name','Модель','iPhone 15 Pro','text','maxlength="55"')}
 <div class="two">${input('color','Цвет','Чёрный','text','maxlength="32"')}${input('capacity','Память','256 ГБ','text','maxlength="16"')}</div>
 <div class="two">${input('battery','АКБ, %','','number','min="1" max="100"')}${input('price','Цена, ₽','','number','min="1" max="9999999"')}</div>
 <label>Состояние и комплект<textarea name="condition" rows="4" required maxlength="800" placeholder="Экран, корпус, ремонт, комплект">${E(item.condition)}</textarea></label>
 <label>Фотографии · до 6 файлов<input type="file" accept="image/jpeg,image/webp,image/png" multiple name="pictures" ${u?'':'required'}></label><div class="photoList">${u?Array.from({length:u.files.length||u.pics.length},(_,i)=>usedImg(u,i)).join(''):''}</div>
 <small>JPEG, PNG или WebP до 12 МБ каждый. ${u?'Новый набор заменит предыдущие снимки.':''} Фотографии хранятся на этом устройстве.</small>
 ${input('url','Видео в Telegram · необязательно','https://t.me/канал/номер','url','maxlength="145"')}
 ${tradeSelect('Статус','status',['В наличии','В резерве','Продано','Скрыто'],item.status)}
 <p class="formError" role="alert"></p><button class="pill">Сохранить в демо</button></form>`
}
function imageType(file){
 const ext=file.name.split('.').pop().toLowerCase()
 return ({jpg:'image/jpeg',jpeg:'image/jpeg',png:'image/png',webp:'image/webp'})[ext]||file.type
}
function imageBlob(file){return file.slice(0,file.size,imageType(file))}
async function validImage(file){
 const data=new Uint8Array(await file.slice(0,12).arrayBuffer())
 const head=String.fromCharCode(...data)
 return imageType(file)==='image/jpeg'?data[0]===255&&data[1]===216&&data[2]===255:
  imageType(file)==='image/png'?head.startsWith('\x89PNG\r\n\x1A\n'):
  imageType(file)==='image/webp'&&head.startsWith('RIFF')&&head.endsWith('WEBP')
}
let staging=[]
function clearStaging(){staging.forEach(url=>URL.revokeObjectURL(url));staging=[]}
window.addEventListener('hashchange',clearStaging)
document.addEventListener('change',e=>{
 if(!demo||e.target.name!=='pictures')return
 clearStaging()
 const files=Array.from(e.target.files)
 const err=$('#listing .formError')
 err.textContent=''
 if(files.length>6||files.some(f=>!['image/jpeg','image/png','image/webp'].includes(imageType(f))||f.size>12*1024*1024)){
  err.textContent='Выберите до 6 изображений JPEG, PNG или WebP по 12 МБ максимум.'
  e.target.value='';return
 }
 staging=files.map(f=>URL.createObjectURL(imageBlob(f)))
 $('.photoList').innerHTML=staging.map((u,i)=>`<img src="${E(u)}" alt="Фото ${i+1}">`).join('')
})
document.addEventListener('submit',async e=>{
 if(!demo||e.target.id!=='listing')return
 const form=e.target,err=form.querySelector('.formError'),submit=form.querySelector('button')
 const old=usedFind(form.dataset.id), files=Array.from(form.elements.pictures.files)
 const item={...old,id:old?.id||'item'+Date.now(),files:old?.files||[]}
 for(const k of ['name','color','capacity','condition','price','battery','url','status']){
  const v=form.elements[k].value.trim()
  if(!v&&k!=='url'){err.textContent='Заполните обязательные поля.';return}
  item[k]=['price','battery'].includes(k)?Number(v):v
 }
 if(item.url&&!videoValid(item.url)){err.textContent='Вставьте ссылку на конкретный пост вида https://t.me/канал/123.';return}
 if(!files.length&&!old){err.textContent='Добавьте фото устройства.';return}
 submit.disabled=true
 try{
  if(files.length){
   try{for(const f of files)if(!await validImage(f))throw Error()
    for(const img of form.querySelectorAll('.photoList img'))await img.decode()}catch{err.textContent='Не удалось открыть снимок. Выберите другой файл.';return}
   if(!form.isConnected)return
   item.files=files.map((_,i)=>item.id+'-'+Date.now()+'-'+i)
   const data=await Promise.all(files.map(async file=>({bytes:await file.arrayBuffer(),mime:imageType(file)})))
   await photoDB('readwrite',os=>data.forEach((stored,i)=>os.put(stored,item.files[i])))
   item.sample=false;delete item.pics
  }
  const next=old?stock.map(x=>x===old?item:x):[item,...stock]
  localStorage.setItem(stockKey,JSON.stringify(next));stock=next
  if(files.length&&old?.files.length)photoDB('readwrite',os=>old.files.forEach(k=>{os.delete(k);if(usedPhotos.has(k))URL.revokeObjectURL(usedPhotos.get(k));usedPhotos.delete(k)})).catch(()=>{})
  if(form.isConnected)go(item.status==='Скрыто'||item.status==='Продано'?'#manage/used':'#used/'+item.id)
 }catch(error){console.warn('Stock storage',error.name);err.textContent='Не удалось сохранить. Проверьте свободное место и доступ к хранилищу браузера.'}
 finally{submit.disabled=false}
})
document.addEventListener('click',e=>{
 const [a,id,n]=(e.target.closest('[data-a]')?.dataset.a||'').split(':')
 if(a==='askUsed'){
  const u=usedFind(id)
  chatPreview(`Здравствуйте! Подскажите, есть ли Б/У ${u.name}, ${usedText(u)}?${u.sample?'':' Цена '+money(u.price)+'. '+u.url}`,'Уточнить наличие')
 }
 if(a==='usedPic'){
  $('.usedLarge').innerHTML=usedImg(usedFind(id),+n)
  document.querySelectorAll('.thumbs button').forEach((b,i)=>b.classList.toggle('sel',i===+n))
  loadPictures()
 }
})


render(true)
setupTelegram()

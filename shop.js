const $=s=>document.querySelector(s), main=$('main'), dlg=$('dialog')
const icons={
pin:'M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0 M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
phone:'M4 3h4l2 5-3 2q2 5 7 7l2-3 5 2v4q0 2-4 1Q5 18 3 7q-1-4 1-4',
search:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0M16 16l5 5',
grid:'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
heart:'M12 21 4 13C-3 6 6 0 12 6c6-6 15 0 8 7z',
bag:'M4 7h16l1 14H3L4 7zm4 2V6a4 4 0 0 1 8 0v3',
home:'M3 10 12 3l9 7v11h-6v-7H9v7H3z',
right:'M9 5l7 7-7 7',left:'M15 5l-7 7 7 7',next:'M3 12h17m-7-7 7 7-7 7',
close:'M5 5l14 14M5 19 19 5',plus:'M4 12h16M12 4v16',minus:'M4 12h16',
swap:'M3 8h17l-5-5M21 16H4l5 5',msg:'M21 11a9 9 0 0 1-12 9l-6 1 1-6a9 9 0 1 1 17-4M8 10h8M8 14h5',
trash:'M3 6h18M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7m4-7v7',
check:'M4 12l5 5L20 6',menu:'M3 6h18M3 12h18M3 18h18',zoom:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0M16 16l5 5M7 10.5h7M10.5 7v7'}
const I=n=>`<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${icons[n]}"/></svg>`
const logo=`<a href="#home" class="logo"><svg viewBox="0 0 42 42" aria-hidden="true"><path fill="currentColor" stroke="none" d="M40 4H17C9 4 5 10 3 18h23l-3 5H2L0 29h22L19 34H1l-1 4h23c8 0 12-6 14-14H14l3-5h21l2-6H18l3-5h18Z"/></svg><span>iPhone <em>by</em> Salim</span></a>`
const E=t=>String(t??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const money=n=>n.toLocaleString('ru-RU')+' ₽'
const product=k=>db.find(p=>p.slug===k),groups=[...new Set(db.map(p=>p.group))]
const list=db.flatMap(p=>p.variants.map(v=>({p,v}))), find=id=>list.find(x=>x.v.id===id)
const desc=v=>[v.label,v.storage,v.sim].filter(Boolean).join(' · ')
const load=()=>{try{return JSON.parse(localStorage.getItem('salim.showcase1'))||{}}catch{return {}}}
let {favs=[],cart={},prices={},mode=0,trade=false,delivery=0}=load()
// Previous versions saved only the product slug.
favs=[...new Set(favs.map(id=>find(id)?.v.id||product(id)?.variants[0]?.id).filter(Boolean))]
const save=()=>{try{localStorage.setItem('salim.showcase1',JSON.stringify({favs,cart,prices,mode,trade,delivery}))}catch{notify('Изменения сохранятся только до закрытия страницы')}}
let slide=0,photo=0,sort='default',series='',current,variant,term='',timer
const price=v=>prices[v.id]??v.price, pay=v=>mode?Math.round(price(v)*115/100):price(v)
const cheapest=p=>p.variants.reduce((a,b)=>price(a)<=price(b)?a:b)
const asset=k=>'media/'+k
const img=(p,v=cheapest(p),i=0)=>`<img src="${asset(p.gallery[v.color][i])}" alt="${E(p.name+' '+v.label)}" draggable="false">`
const btn=(act,a,label,cl='')=>`<button type="button" class="${cl}" data-a="${act}" aria-label="${E(label)}">${a}</button>`
const icon=(act,n,label,cl='')=>btn(act,I(n),label,'ib '+cl)
function notify(t){clearTimeout(timer);$('aside').textContent=t;$('aside').className='show';timer=setTimeout(()=>$('aside').className='',2300)}
function header(){
 document.body.dataset.page=page()
 const count=Object.values(cart).reduce((a,b)=>a+b,0)
 const link=(route,n,title,num=0)=>`<a href="#${route}" class="navlink ${route===page()?'active':''}">${I(n)}${num?' <b>'+num+'</b>':''}<span>${title}</span></a>`
 const heart=link('favorites','heart','Избранное',favs.length),bag=link('cart','bag','Корзина',count)
 $('header').innerHTML=`<div class="top"><div class="wrap row"><button data-a="contacts">${I('pin')} Москва<span> · Горбушка</span></button><div class="fill"></div><button data-a="delivery">Доставка и оплата</button><button data-a="tradeinfo">Trade-In</button><button data-a="contacts">Контакты</button><a href="tel:+79800901623">${I('phone')} +7 980 090-16-23</a></div></div>
 <div class="bar wrap row">${logo}<a href="#catalog" class="catalogBtn">${I('grid')}Каталог</a>
 <form id="search" role="search">${I('search')}<input id="query" type="search" autocomplete="off" aria-label="Поиск" placeholder="Поиск по магазину" value="${E(term)}"><div id="suggest"></div></form>
 <div class="desk row">${heart}${bag}</div><div class="mobile"><button class="city" data-a="contacts">${I("pin")}Москва</button>${icon('contacts','phone','Контакты')}${icon('menu','menu','Меню')}</div></div>`
 $('nav').innerHTML=link('home','home','Главная')+link('catalog','grid','Каталог')+heart+bag+link('support','msg','Связь')
 $('footer').innerHTML=`<div class="row">${logo}<div class="fill"></div><button data-a="delivery">Доставка и оплата</button><button data-a="contacts">Контакты</button></div><p>Предпросмотр · Москва · Цены из тестового каталога. Заявки не отправляются.</p>`
}
const heart=(p,v)=>icon('fav:'+v.id,'heart',favs.includes(v.id)?'Убрать из избранного':'В избранное',favs.includes(v.id)?'liked':'')
const linkP=(p,v)=>'#item/'+p.slug+(v?'/'+v.id:'')
const swatch=v=>`<i style="--c:${v.hex}"></i>`
const colors=p=>[...new Map(p.variants.map(v=>[v.color,v])).values()]
function card(p){
 let v=p.chosen||cheapest(p)
 return `<article>${heart(p,v)}<a href="${linkP(p,p.chosen)}"><div class="visual">${img(p,v)}</div><div class="dots">${(p.chosen?[v]:colors(p)).filter(x=>x.color).map(swatch).join('')}</div><h3>${E(p.name)}</h3>${p.chosen&&desc(v)?`<div class="variant">${E(desc(v))}</div>`:''}<strong>${!p.chosen&&p.variants.length>1?'<small>от </small>':''}${money(pay(v))}</strong></a></article>`
}
const grid=arr=>`<div class="grid">${arr.map(card).join('')}</div>`
const heroData=[['iphone-18-pro','Glacier',2],['iphone-17-pro','Cosmic Orange',0],['iphone-air','Blue',0]]
function banner(){
 const [key,c,i]=heroData[slide],p=product(key),v=p.variants.find(x=>x.color===c)
 return `<div class="banner s${slide}"><div class="art">${img(p,v,i)}</div><a class="heroLink" aria-label="Открыть ${p.name}" href="${linkP(p,v)}"></a>
 <div class="copy"><div class="eyebrow">${['Серия 18','Серия 17','Линейка Air'][slide]}</div><h1>${p.name.replace(" 1","<wbr> 1").replace(" Pro","&nbsp;Pro")}</h1><p>${money(pay(v))}</p><a class="pill" href="${linkP(p,v)}">Выбрать</a></div>
 <div class="pager">${heroData.map((_,i)=>btn('slide:'+i,'','Баннер '+(i+1),slide===i?'on':'')).join('')}</div>
 <div class="arrows">${icon('slide:'+((slide+2)%3),'left','Предыдущий баннер')}${icon('slide:'+((slide+1)%3),'right','Следующий баннер')}</div></div>`
}
function cats(){
 return `<div class="cats">${groups.map((g,i)=>{let p=product(['iphone-17-pro','macbook-air','ipad-air','apple-watch-series-11','airpods-pro-3'][i]);return `<a href="#catalog/${g}">${img(p,i===0?p.variants.find(v=>v.color==='Cosmic Orange'):cheapest(p))}<b>${g}</b></a>`}).join('')}</div>`
}
const finderLink=()=>`<a class="finderLink" href="#pick">${I('search')}<span>Подобрать iPhone по бюджету</span>${I('right')}</a>`
const phones=db.filter(p=>p.group==='iPhone')
const phoneById=id=>list.find(x=>x.v.id===id&&x.p.group==='iPhone')
const asGB=s=>parseInt(s)*(s.includes('ТБ')?1024:1)
const diffMoney=n=>n===0?'Та же цена':(n>0?'+':'−')+money(Math.abs(n))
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
 <form id="picker"><label>Бюджет, ₽<input inputmode="numeric" autocomplete="off" enterkeyhint="done" maxlength="9" id="budget" placeholder="Без лимита" value="${limit?limit.toLocaleString("ru-RU"):''}"></label>
 <label>Память<select id="memory">${opts([[0,'Любая'],[128,'128 ГБ'],[256,'256 ГБ'],[512,'512 ГБ'],[1024,'1 ТБ'],[2048,'2 ТБ']],size)}</select></label>
 <label>Тип SIM<select id="connection">${opts([['any','Любой'],['slot','SIM + eSIM'],['digital','Только eSIM']],type)}</select></label>
 ${payments()}</form>
 <div id="matches" aria-live="polite">${recommend()}</div></section>`
}
function recommend(){
 const {limit}=readFilters(),all=offers(),ok=all.filter(x=>!limit||pay(x.v)<=limit)
 const pinned=phoneById(history.state?.pinned)
 const rows=ok.map(({p,v})=>{
  const selected=pinned?.v.id===v.id
  const action=selected?btn('pin:','Убрать из сравнения','Убрать из сравнения','pinned'):pinned?`<a class="pair" href="#compare/${pinned.v.id}/${v.id}">Сравнить с ${E(pinned.p.name)}</a>`:btn('pin:'+v.id,'Сравнить','Сравнить '+p.name,'pair')
  return `<section class="offer"><a href="${linkP(p,v)}">${img(p,v)}<span><b>${E(p.name)}</b><span class="variant">${E(desc(v))}</span><strong>${money(pay(v))}</strong></span>${I('right')}</a>${action}</section>`
 }).join('')
 const more=all.length&&limit&&!ok.length?`<p>Самый доступный вариант — ${E(all[0].p.name)} за ${money(pay(all[0].v))}. До него не хватает ${money(pay(all[0].v)-limit)}.</p><button class="pill" data-a="nolimit">Убрать лимит</button>`:''
 return `<div class="matchnote">${ok.length?'Найдено моделей — '+ok.length+'. Для каждой указана минимальная цена с учётом фильтров.':'Нет подходящих моделей. Измените условия подбора.'}</div>
 ${pinned?`<div class="pinInfo"><span>Сравниваем с <b>${E(pinned.p.name)}</b> · ${E(desc(pinned.v))}</span>${icon('pin:','close','Убрать из сравнения')}</div>`:''}
 ${more}<div class="offerRows">${rows}</div>`
}
function applyFilters(){
 const input=$('#budget')
 const digits=input.value.replace(/\D/g,'').slice(0,7)
 if(document.activeElement===input)input.value=digits
 const url='#pick/'+(Number(digits)||0)+'/'+$('#memory').value+'/'+$('#connection').value
 if(location.hash!==url)history.replaceState(null,'',url)
 $('#matches').innerHTML=recommend()
}
function pin(id){
 history.replaceState({pinned:id},'',location.href)
 $('#matches').innerHTML=recommend()
 if(id)$('#matches').scrollIntoView({block:'start'})
}
function comparison(a,b){
 const pair=[phoneById(a),phoneById(b)]
 if(!pair.every(Boolean)||a===b)return empty('Выберите два разных iPhone для сравнения')
 const delta=pay(pair[1].v)-pay(pair[0].v)
 const row=(key,f)=>`<div class="versusRow"><span>${key}</span>${pair.map(x=>`<b>${E(f(x))}</b>`).join('')}</div>`
 return `<section class="comparison">${back('Подобрать iPhone','pick')}<div class="findTitle"><h2>Сравнение</h2>${location.protocol==='file:'?'':btn('share','Ссылка','Скопировать ссылку')}</div>
 <div class="versusHead">${pair.map(({p,v})=>`<a href="${linkP(p,v)}">${img(p,v)}<b>${E(p.name)}</b><strong>${money(pay(v))}</strong></a>`).join('')}</div>
 <div class="difference">${delta?E(pair[1].p.name)+' '+(delta>0?'дороже':'дешевле')+' на '+money(Math.abs(delta)):'Обе версии стоят одинаково'}</div>
 ${payments()}${row('Память',x=>x.v.storage)}${row('Тип SIM',x=>x.v.sim)}${row('Цвет',x=>x.v.label)}
 ${['Экран','Чип','Вес'].map(key=>row(key,x=>x.p.specs.find(([k])=>k===key)?.[1]||'Нет данных')).join('')}
 <div class="versusHead">${pair.map(({p,v})=>`<a class="pill" href="${linkP(p,v)}">Выбрать</a>`).join('')}</div></section>`
}
function priceGuide(p,v){
 const related=p.variants.filter(x=>x.storage===v.storage&&x.id!==v.id).sort((a,b)=>pay(a)-pay(b))
 if(!related.length)return ''
 return `<details class="priceGuide"><summary>Цены по цветам и SIM · ${E(v.storage)}</summary>
 <p>Разница с выбранной версией</p>${related.map(x=>btn('choose:'+x.id,`${swatch(x)}<span>${E(x.label)}<small>${E(x.sim)}</small></span><b>${money(pay(x))}<small>${diffMoney(pay(x)-pay(v))}</small></b>`,desc(x)+' '+money(pay(x)),'alternative')).join('')}</details>`
}
async function shareLink(){
 if(location.protocol==='file:'){modal('Ссылка на витрину','<p>Поделиться комплектацией можно в онлайн-версии магазина.</p>');return}
 const url=page()==='item'?new URL(linkP(current,variant),location.href).href:location.href
 try{await navigator.clipboard.writeText(url);notify('Ссылка скопирована')}
 catch{modal('Ссылка',`<textarea readonly rows="4">${E(url)}</textarea>`);$('textarea').select()}
}


function home(){
 return `<section id="hero">${banner()}</section>${cats()}${finderLink()}<div class="row heading"><h2>Выбор Салима</h2><a href="#catalog">Весь каталог </a></div>${grid(['iphone-18-pro-max','iphone-17','airpods-pro-3','macbook-air','iphone-17-pro','apple-watch-series-11','ipad-air','iphone-air'].map(product))}
 <button class="trade wide" data-a="tradeinfo">${I('swap')}<span><b>Trade-In</b>Узнайте стоимость вашего устройства</span></button>`
}
function normalize(s){
 return s.toLowerCase().replaceAll('ё','е').replace(/айфон/g,'iphone').replace(/айп[эа]д/g,'ipad')
 .replace(/макбук/g,'macbook').replace(/(?:э[йи]р|аир)подс[ы]?/g,'airpods').replace(/эппл/g,'apple')
 .replace(/макс/g,'max').replace(/про/g,'pro').replace(/мини/g,'mini').replace(/эйр/g,'air').replace(/ультра/g,'ultra')
 .replace(/вотч/g,'watch').replace(/гб/g,'gb').replace(/тб/g,'tb').replace(/(?:е|э)сим/g,'esim').replace(/сим/g,'sim')
 .replace(/[^а-яa-z0-9]+/g,' ').replace(/([a-zа-я])(\d)/g,'$1 $2').replace(/(\d)([a-zа-я])/g,'$1 $2').trim()
}
const aliases={iPhone:'телефон смартфон',iPad:'планшет',MacBook:'ноутбук',Watch:'часы',AirPods:'наушники'}
function match(q){
 const words=normalize(q).split(/\s+/).filter(Boolean)
 if(!words.length)return []
 return db.flatMap(p=>{
  const variants=p.variants.filter(v=>{
   const fields=normalize([p.name,aliases[p.group],desc(v),v.color].join(' ')).split(' ')
   return words.every(w=>fields.some(x=>/^\d+$/.test(w)?x===w:x.startsWith(w)))
  })
  return variants.length?[{...p,chosen:cheapest({variants})}]:[]
 })
}
const back=(title,url='home')=>`<a class="back" href="#${url}">${title}</a>`
const empty=t=>`<section class="empty"><h2>${t}</h2><a href="#catalog" class="pill">В каталог</a></section>`
function catalog(g){
 let a=term?match(term):db.filter(p=>!g||p.group===g)
 let filters=''
 if(g==='iPhone'&&!term){
 filters=`<div class="filters">${['','18','17','Air','16','15'].map(n=>btn('series:'+n,n?'iPhone '+n:'Все серии',n||'Все серии',series===n?'sel':'')).join('')}</div>`
 if(series)a=a.filter(p=>p.name.includes(' '+series))
 }
 if(sort!=='default')a.sort((x,y)=>(pay(x.chosen||cheapest(x))-pay(y.chosen||cheapest(y)))*(sort==='asc'?1:-1))
 return back(g?'Каталог':'Главная',g?'catalog':'home')+`<div class="row heading"><h2>${term?'Поиск':g||'Каталог'}</h2><select aria-label="Сортировка" id="sort">${['По умолчанию','Сначала дешевле','Сначала дороже'].map((t,i)=>`<option value="${['default','asc','desc'][i]}" ${sort===['default','asc','desc'][i]?'selected':''}>${t}</option>`).join('')}</select></div>`+(!g&&!term?cats():'')+filters+(g==='iPhone'?finderLink():'')+(a.length?grid(a):empty('Ничего не нашлось'))
}
const payments=()=>`<div class="pay">${['Наличные','Карта +15%'].map((t,i)=>btn('mode:'+i,t,t,mode===i?'sel':'')).join('')}</div>`
function detail(p,v){
 current=p;variant=v
 const options=(key,title,values)=>values.length?`<section class="option"><b>${title}</b> ${key==='color'?'<span>'+E(v.label)+'</span>':''}<div class="choices">${values.map((value,i)=>{
 const selected=v[key]===value, c=p.variants.find(a=>a[key]===value)
 return `<button aria-pressed="${selected}" class="${selected?'sel':''}" data-a="opt:${key}:${p.variants.indexOf(c)}" aria-label="${E(key==='color'?c.label:value)}" title="${E(key==='color'?c.label:value)}">${key==='color'?swatch(c):E(value)}</button>`
 }).join('')}</div></section>`:''
 const capacity=t=>parseInt(t)*(t.includes('ТБ')?1024:1)
 const values=k=>[...new Set(p.variants.map(x=>x[k]).filter(Boolean))]
 const pics=p.gallery[v.color]
 const storage=values('storage').sort((a,b)=>capacity(a)-capacity(b))
 const storageTitle=p.group==='Watch'?'Размер и ремешок':storage.length>6?'Конфигурация':p.slug==='ipad-mini-7'?'Память и связь':'Память'
 return back(p.group,'catalog/'+p.group)+`<div class="detail"><section><div class="gallery">${btn('zoom',img(p,v,photo)+I('zoom'),'Увеличить фото','large')}${heart(p,v)}</div>
 <div class="thumbs">${pics.map((_,i)=>btn('photo:'+i,img(p,v,i),'Фото '+(i+1),i===photo?'sel':'')).join('')}</div></section>
 <section class="config"><h2>${E(p.name)}</h2><div class="price"><strong>${money(pay(v))}</strong><span>${mode?'картой (+15%)':'наличными'}</span></div>
 ${options('color','Цвет',values('color'))}
 ${v.ram?options('ram','Оперативная память',values('ram').sort((a,b)=>parseInt(a)-parseInt(b)))+
 options('ssd','Накопитель SSD',values('ssd').sort((a,b)=>capacity(a)-capacity(b)))+
 options('kit','Маркировка в прайсе',values('kit')):options('storage',storageTitle,storage)}

${options('sim','Связь',values('sim').sort().reverse())}
 ${v.sim?`<p class="note">${v.sim==='eSIM'?'eSIM — цифровая SIM-карта. У этой версии нет слота для пластиковой карты.':'Один слот для физической nano-SIM и поддержка цифровой eSIM.'}</p>`:''}
 ${p.group==='iPhone'?priceGuide(p,v):''}
 <button class="trade" data-a="trade">${I('swap')}<span><b>Trade-In</b>${trade?'Оценка добавлена к заказу':'Сдайте старое устройство в зачёт покупки'}</span></button>
 ${payments()}<div class="buy"><button class="pill" data-a="add">${cart[v.id]?'Перейти в корзину':'В корзину'} <span>${money(pay(v))}</span></button></div>
 <button data-a="delivery" class="delivery">${I('pin')}Самовывоз и доставка </button>
 ${location.protocol!=='file:'?btn('share','Скопировать ссылку на эту версию','Скопировать ссылку','share'):''}
 <details><summary>О модели</summary><p>${E(p.description)}</p></details>
 <details><summary>Характеристики</summary>${[['Модель',p.name],['Цвет',v.label],[storageTitle,v.storage],['Тип SIM',v.sim],...p.specs].filter(a=>a[1]).map(([k,t])=>`<div class="row spec">${k}<b>${E(t)}</b></div>`).join('')}</details></section></div>`
}
const fullMotion=matchMedia('(prefers-reduced-motion: no-preference)')
function motion(el,frames,duration){
 if(!el?.animate)return
 const fade=!fullMotion.matches
 el.animate(fade?[{opacity:.7},{opacity:1}]:frames,{
  duration:fade?100:duration,easing:'cubic-bezier(.2,0,0,1)'
 })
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
  previous.remove()
  motion(image,[{opacity:.35,transform:'translateX('+direction*14+'px)'},{opacity:1,transform:'translateX(0)'}],220)
 }
 if(image.complete)start()
 else{
  image.addEventListener('load',start,{once:true})
  image.addEventListener('error',()=>previous.remove(),{once:true})
 }
}
function showPhoto(index,direction=Math.sign(index-photo)){
 if(index===photo)return
 const previous=$('.large .outgoing')||$('.large img')
 photo=index
 main.innerHTML=detail(current,variant)
 revealPhoto(previous,direction)
}
function priceChange(){
 motion($('.price strong'),[{opacity:.45,transform:'translateY(4px)'},{opacity:1,transform:'translateY(0)'}],180)
}
function selectVariant(next){
 const previous=$('.large .outgoing')||$('.large img'),oldPrice=pay(variant)
 const colorChanged=variant.color!==next.color
 if(dlg.open)dlg.close()
 if(variant.color!==next.color)photo=0
 history.replaceState(null,'',linkP(current,next))
 main.innerHTML=detail(current,next)
 if(colorChanged||previous?.classList.contains('outgoing'))revealPhoto(previous,0)
 if(oldPrice!==pay(next))priceChange()
}
function changeOption(key,index){
 const value=current.variants[index][key]
 const other=(variant.ram?['color','ram','ssd','kit']:['color','storage','sim']).filter(k=>k!==key)
 const choices=current.variants.filter(x=>x[key]===value)
 const exact=choices.find(x=>other.every(k=>x[k]===variant[k]))
 if(exact===variant)return
 if(exact)return selectVariant(exact)
 const score=x=>other.filter(k=>x[k]===variant[k]).length
 choices.sort((a,b)=>score(b)-score(a)||pay(a)-pay(b))
 modal('Другие комплектации',`<p>Такого сочетания нет. Сейчас выбрано — ${E(desc(variant))}.</p>
 ${choices.map(v=>btn('choose:'+v.id,`<span>${E(desc(v))}</span><b>${money(pay(v))}</b>`,desc(v),'alternative')).join('')}
 <button class="pill" data-a="close">Оставить как есть</button>`)
}
const deliveryNames=['Самовывоз','Курьер по Москве','Доставка по России']
const deliveryTexts=['Москва, Горбушка. Перед поездкой согласуйте с Салимом время и место встречи в Telegram.','Адрес, стоимость и время доставки согласуем в Telegram.','СДЭК или Яндекс Доставка. Пункт выдачи, стоимость и оплату согласуем в Telegram.']
const items=()=>Object.keys(cart).map(find).filter(Boolean)
const total=()=>items().reduce((n,{v})=>n+pay(v)*cart[v.id],0)
function basket(){
 if(!items().length)return empty('Корзина пуста')
 return back('Вернуться в каталог','catalog')+`<h2>Корзина</h2><div class="basket"><section>${items().map(({p,v})=>`<div class="item"><a href="${linkP(p,v)}">${img(p,v)}</a><div><h3>${p.name}</h3><p>${E(desc(v))}</p><b>${money(pay(v)*cart[v.id])}</b><div class="qty">${icon('dec:'+v.id,'minus','Уменьшить количество')}${cart[v.id]}${icon('inc:'+v.id,'plus','Увеличить количество')}</div></div>${icon('remove:'+v.id,'trash','Удалить товар')}</div>`).join('')}
 <label><input type="checkbox" id="trade" ${trade?'checked':''}> Хочу оценить устройство по Trade-In</label></section>
 <section class="summary"><h3>Как получить заказ?</h3>${deliveryNames.map((x,i)=>`<label><input type="radio" name="delivery" value="${i}" ${delivery===i?'checked':''}> ${x}</label>`).join('')}<p class="note">${deliveryTexts[delivery]}</p><h3>Оплата</h3>${payments()}<div class="row spec"><b>Итого</b><strong>${money(total())}</strong></div><p class="note">${delivery?'Без стоимости доставки. ':''}${trade?'Оценка Trade-In пока не учтена. ':''}Цена и наличие требуют подтверждения.</p><button class="pill" data-a="order">Подготовить заявку </button></section></div>`
}
function modal(title,body){
 dlg.innerHTML=`<div class="row heading"><h3>${title}</h3>${icon('close','close','Закрыть')}</div>${body}`
 if(!dlg.open){
  dlg.showModal()
  motion(dlg,[{opacity:0,transform:'translateY(8px) scale(.99)'},{opacity:1,transform:'translateY(0) scale(1)'}],280)
 }
 dlg.scrollTop=0
}
const contacts=`<p>Москва · Горбушка</p><p>Точное место встречи и время выдачи уточняйте до поездки.</p><a class="line" href="tel:+79800901623">${I('phone')} +7 980 090-16-23</a><a class="line" target="_blank" rel="noopener" href="https://t.me/Nazar_1_s">${I('msg')} Связаться в Telegram</a>`
function order(){
 const txt=['Здравствуйте! Хочу уточнить наличие и цену.',...items().map(({p,v})=>[p.name,desc(v),cart[v.id]+' шт.',money(pay(v)*cart[v.id])].filter(Boolean).join(' · ')),deliveryNames[delivery],mode?'Оплата картой (+15%)':'Оплата наличными',trade?'Прошу оценить устройство по Trade-In.':'','Итого за товары '+money(total())].filter(Boolean).join('\n')
 modal('Заявка в Telegram',`<p class="note">Это предпросмотр. Ничего не отправлено.</p><textarea readonly rows="8">${E(txt)}</textarea><button class="pill" data-a="copy">Скопировать текст</button>`)
}
function page(){return location.hash.slice(1).split('/')[0]||'home'}
function render(reset=false){
 if(reset)document.activeElement?.blur()
 if(dlg.open)dlg.close()
 let [route,k,id]=location.hash.slice(1).split('/')
 if(reset){photo=0;series=history.state?.series||'';sort=history.state?.sort||'default'}
 term='';if(route==='search')try{term=decodeURIComponent(k||'')}catch{}
 const p=product(k)
 header()
 main.innerHTML=route==='pick'?picker():route==='compare'?comparison(k,id):route==='item'&&p?detail(p,p.variants.find(x=>x.id===id)||cheapest(p)):route==='cart'?basket():route==='favorites'?(favs.length?back('Главная')+'<h2>Избранное</h2>'+grid(favs.map(find).filter(Boolean).map(({p,v})=>({...p,chosen:v}))):empty('В избранном пока пусто')):route==='support'?back('Главная')+'<h2>Контакты</h2>'+contacts:route==='catalog'||route==='search'?catalog(route==='catalog'&&groups.includes(k)?k:''):home()
 document.title=(route==='item'&&p?p.name:'Магазин техники')+' · iPhone by Salim'
 if(reset){
  scrollTo(0,0)
  const content=$('.detail .gallery, .basket, .comparison, .finder, main>.grid')
  if(!$('#hero')&&content)motion(content,[{opacity:.55,transform:'translateY(8px)'},{opacity:1,transform:'translateY(0)'}],210)
 }
}
function filterCatalog(){history.replaceState({series,sort},'',location.href);render()}
function go(url){dlg.close();if(location.hash===url)render(true);else location.hash=url}
document.addEventListener('submit',e=>{
 e.preventDefault()
 if(e.target.id==='picker'){$('#budget').blur();applyFilters();return}
 if(e.target.id==='search')go($('#query').value.trim()?'#search/'+encodeURIComponent($('#query').value.trim()):'#catalog')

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
 if(e.target.id==='budget'){applyFilters();return}
 if(e.target.id!=='query')return
 const q=e.target.value.trim(),results=match(q)
 $('#suggest').innerHTML=q?(results.slice(0,5).map(p=>`<a href="${linkP(p,p.chosen)}">${img(p,p.chosen)}<span>${E(p.name)}<span class="variant">${E(desc(p.chosen))}</span></span><small>${money(pay(p.chosen))}</small></a>`).join('')||'<p>Моделей не найдено</p>'):''
 $('#suggest').scrollTop=0
 fitSearch()
})
document.addEventListener('keydown',e=>{if(e.key==='Escape')$('#suggest').innerHTML=''})
document.addEventListener('focusout',e=>{
 if(e.target.id==='budget'&&Number(e.target.value))e.target.value=Number(e.target.value).toLocaleString('ru-RU')
})
document.addEventListener('change',e=>{
 const el=e.target

 if(el.id==='memory'||el.id==='connection'){applyFilters();return}
 if(el.id==='sort'){sort=el.value;filterCatalog()}
 if(el.id==='trade'){trade=el.checked;save();render()}
 if(el.name==='delivery'){delivery=Number(el.value);save();render()}

})
document.addEventListener('click',async e=>{
 if(!e.target.closest('#search'))$('#suggest').innerHTML=''
 if(e.target.closest('#suggest a')){e.preventDefault();go(e.target.closest('a').hash);return}
 if(e.target.closest('dialog a'))dlg.close()
 const b=e.target.closest('[data-a]');if(!b)return
 const [a,k,n]=b.dataset.a.split(':')
 switch(a){
 case 'menu':modal('Меню',`<a class="line" href="#catalog">Каталог</a><button class="line" data-a="delivery">Доставка и оплата</button><button class="line" data-a="tradeinfo">Trade-In</button><button class="line" data-a="contacts">Контакты</button>`);break
 case 'slide':slide=+k;$('#hero').innerHTML=banner();break
 case 'magnify':$('.zoom').classList.toggle('magnified');break
 case 'close':dlg.close();break
 case 'contacts':modal('Контакты',contacts);break
 case 'delivery':modal('Доставка и оплата',deliveryNames.map((t,i)=>`<b>${t}</b><p>${deliveryTexts[i]}</p>`).join('')+'<p>При выборе оплаты картой цены в каталоге и корзине увеличиваются на 15%. Окончательные условия уточняйте у продавца.</p>');break
 case 'tradeinfo':case 'trade':modal('Trade-In',`<p>Сообщите Салиму модель, объём памяти и состояние вашего устройства. После осмотра он назовёт сумму, которую можно зачесть при покупке.</p><button class="pill" data-a="toggle">${trade?'Убрать оценку из заявки':'Добавить оценку к заявке'}</button>`);break
 case 'toggle':trade=!trade;save();render();notify(trade?'Оценка включена в заявку':'Оценка убрана');break
 case 'series':series=k;filterCatalog();break
 case 'fav':{
  const added=!favs.includes(k)
  favs=added?[k,...favs]:favs.filter(x=>x!==k)
  save()
  if(page()==='favorites'){render();break}
  header()
  const entry=find(k)
  b.outerHTML=heart(entry.p,entry.v)
  const target=$('[data-a="fav:'+k+'"] svg')
  motion(target,[{transform:'scale(.8)'},{transform:'scale(1.14)',offset:.55},{transform:'scale(1)'}],250)
  break
 }
 case 'choose':selectVariant(current.variants.find(v=>v.id===k));break
 case 'opt':changeOption(k,+n);break
 case 'photo':showPhoto(+k);break
 case 'zoom':modal(current.name,`<div class="zoom" data-a="magnify">${img(current,variant,photo)}</div>`);break
 case 'pin':pin(k);break
 case 'nolimit':$('#budget').value='';applyFilters();break
 case 'share':await shareLink();break
 case 'mode':if(mode===+k)break;mode=+k;if(page()==='pick')history.replaceState(null,'',location.href);save();render();priceChange();break
 case 'add':cart[variant.id]=cart[variant.id]||1;save();go('#cart');break
 case 'inc':case 'dec':case 'remove':
 cart[k]=a==='remove'?0:cart[k]+(a==='inc'?1:-1);if(!cart[k])delete cart[k];save();render();break
 case 'order':order();break
 case 'copy':{const t=$('textarea');t.select();try{await navigator.clipboard.writeText(t.value);b.textContent='Скопировано'}catch{b.textContent='Скопируйте выделенный текст'}break}



 }
})
let start
main.addEventListener('touchstart',e=>{start=e.touches[0]},{passive:true})
main.addEventListener('touchend',e=>{
 if(!start||e.touches.length)return
 const dx=e.changedTouches[0].clientX-start.clientX,dy=e.changedTouches[0].clientY-start.clientY
 if(Math.abs(dx)<45||Math.abs(dx)<Math.abs(dy)*1.5)return
 const step=dx<0?1:-1
 if(e.target.closest('#hero')){slide=(slide+step+3)%3;$('#hero').innerHTML=banner()}
 if(e.target.closest('.large')){let l=current.gallery[variant.color].length;showPhoto((photo+step+l)%l,step)}
},{passive:true})
window.addEventListener('hashchange',()=>render(true))
window.addEventListener('storage',e=>{if(e.key==='salim.showcase1')location.reload()})
render(true)

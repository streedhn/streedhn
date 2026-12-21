'use strict';
const T=TIENDA,P=PRODUCTOS,$=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const byId=id=>P.find(p=>p.id===id),url=p=>'producto.html?id='+encodeURIComponent(p.id);
const money=n=>(T.moneda==='HNL'?'L ':T.moneda+' ')+n.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});
const price=p=>money(p.precio)+(p.precioEjemplo?' <small>Ejemplo</small>':'');
const wa=msg=>'https://wa.me/'+T.whatsapp+'?text='+encodeURIComponent(msg);
const contact=(label,topic)=>'<a target="_blank" rel="noopener" href="'+wa('Hola, STREED. Quiero consultar sobre '+topic+'.')+'">'+esc(label)+' ↗</a>';
const icons={heart:'M12 21 3 12C-3 5 6-1 12 6 18-1 27 5 21 12Z',bag:'M4 7h16l1 14H3zM8 9V6a4 4 0 0 1 8 0v3',search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0ZM15 15l6 6',menu:'M2 8h20M2 16h20',close:'M4 4l16 16M20 4 4 20',left:'M21 12H3m7-7-7 7 7 7',right:'M3 12h18m-7-7 7 7-7 7'};
const icon=k=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+icons[k]+'"/></svg>';
const button=(action,label,body)=>'<button data-action="'+esc(action)+'" aria-label="'+esc(label)+'">'+body+'</button>';
const image=(src,alt)=>'<img loading="lazy" src="'+esc(src)+'" alt="'+esc(alt)+'">';
const logo='<a class="logo" href="index.html" aria-label="STREED, inicio">'+image(T.logo,T.nombre)+'</a>';
const info=k=>button('info:'+k,k,k);
const mainLink=(id,text)=>'<a href="'+($('#ficha')?'index.html':'')+'#'+id+'">'+text+'</a>';
const cats=[...new Set(P.map(p=>p.categoria))];
const groups=[...new Set(P.map(p=>p.coleccion).filter(Boolean))].map(nombre=>({nombre,...T.colecciones.find(c=>c.nombre===nombre)}));
const looks=T.looks.filter(l=>l.productos.every(byId)&&l.productos.length);
const studio='<a class="studio" href="'+esc(T.personalizador)+'">Personalizador 3D <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19 19 5M6 5h13v13"/></svg></a>';
const nav=(T.secciones.novedades?mainLink('novedades','Novedades'):'')+cats.map(k=>button('category:'+k,k,esc(k))).join('')+(T.secciones.colecciones&&groups.length?mainLink('colecciones','Colecciones'):'');
function available(p,color,size){
 return !!p&&p.disponible!==false&&!groups.some(c=>c.nombre===p.coleccion&&c.disponible===false)&&p.tallas.includes(size)&&p.colores.includes(color)&&!p.agotadas?.includes(color+':'+size);
}
const firstColor=(p,t)=>p.colores.find(c=>available(p,c,t));
const sold=p=>!p.tallas.some(t=>firstColor(p,t));
function read(key){try{const a=JSON.parse(localStorage.getItem(key));return Array.isArray(a)?a:[]}catch{return []}}
let bag=[],saved=new Set();
function restore(){
 bag=read('streed6.bag').filter(x=>x&&available(byId(x.id),x.color,x.size)&&Number.isInteger(x.qty)&&x.qty>0);
 saved=new Set(read('streed6.fav').filter(byId));
}
restore();
const panel=$('#panel');
function sync(){
 try{localStorage.setItem('streed6.bag',JSON.stringify(bag));localStorage.setItem('streed6.fav',JSON.stringify([...saved]))}catch{}
 for(const [id,count] of [['#count',bag.reduce((a,x)=>a+x.qty,0)],['#favcount',saved.size]]){
  const e=$(id);if(e.textContent!==String(count)){e.textContent=count;if(!matchMedia('(prefers-reduced-motion: reduce)').matches)e.animate([{scale:1.25},{scale:1}],{duration:220})}
 }
 all('[data-fav]').forEach(b=>{b.setAttribute('aria-pressed',saved.has(b.dataset.fav));b.setAttribute('aria-label',(saved.has(b.dataset.fav)?'Quitar de favoritos ':'Guardar ')+byId(b.dataset.fav).nombre)});
}
const fav=p=>'<button class="fav" data-fav="'+esc(p.id)+'" aria-label="Guardar">'+icon('heart')+'</button>';
const ticker='<div>'+Array(4).fill(T.anuncios.map(a=>'<span>'+esc(a)+'</span>').join('')).join('')+'</div>';
$('#barra').innerHTML=ticker+ticker;$('#barra').setAttribute('aria-hidden','true');
$('header').innerHTML='<nav>'+nav+studio+'</nav>'+button('menu','Abrir menú',icon('menu'))+logo+'<div class="tools">'+button('favorites','Favoritos',icon('heart')+'<b id="favcount"></b>')+'<span>Honduras / '+T.moneda+'</span>'+button('search','Buscar',icon('search'))+button('bag','Bolsa',icon('bag')+'<b id="count"></b>')+'</div>';
const groupLinks=groups.map(c=>button('drop:'+c.nombre,c.nombre,esc(c.nombre))).join('');
const col=(name,body)=>'<div><h3>'+name+'</h3>'+body+'</div>';
$('footer').innerHTML='<div class="cols">'+col('Colecciones',groupLinks+nav)+col('Ayuda',Object.keys(T.informacion).slice(0,5).map(info).join(''))+col('STREED STUDIOS',info('Sobre nosotros')+contact('Contacto','la tienda')+info('Política de privacidad')+info('Términos y condiciones'))+col('Redes sociales',Object.entries(T.redes).filter(([,u])=>u.startsWith('https://')).map(([n,u])=>'<a target="_blank" rel="noopener" href="'+esc(u)+'">'+esc(n)+' ↗</a>').join('')+contact('WhatsApp','First Drop'))+'</div>'+logo+'<div class="legal"><span>WEAR YOUR WAY.</span><span>Honduras / '+T.moneda+'</span><span>© '+new Date().getFullYear()+' STREED STUDIOS. Todos los derechos reservados.</span></div>';
window.addEventListener('scroll',()=>$('header').classList.toggle('small',scrollY>70),{passive:true});
window.addEventListener('pageshow',()=>{restore();sync()});

// Galerías nativas con desplazamiento táctil
function gallery(p,detail=false){
 const photos=p.imagenes.map((src,i)=>detail?button('zoom:'+i,'Ampliar imagen '+(i+1),image(src,p.nombre)): '<a href="'+url(p)+'">'+image(src,p.nombre)+'</a>').join('');
 return '<div class="gallery"><div class="rail">'+photos+'</div>'+(p.imagenes.length>1?'<div class="dots">'+p.imagenes.map((_,i)=>button('slide:'+i,'Imagen '+(i+1),'')).join('')+'</div>':'')+'</div>';
}
function rails(){
 all('.rail').forEach(r=>{
  const dots=r.nextElementSibling?.children;
  if(!dots)return;
  r.onscroll=()=>[...dots].forEach((b,i)=>b.classList.toggle('current',i===Math.round(r.scrollLeft/r.clientWidth)));
  r.onscroll();
  if(r.closest('.card')&&matchMedia('(hover:hover)').matches){
   r.onmouseenter=()=>r.scrollTo({left:r.clientWidth});
   r.onmouseleave=()=>r.scrollTo({left:0});
  }
 });
}
const quick=p=>'<div class="quick">'+p.tallas.map(t=>'<button data-quick="'+esc(p.id)+'" data-size="'+esc(t)+'" aria-label="Añadir '+esc(p.nombre)+' talla '+esc(t)+'" '+(!firstColor(p,t)?'disabled':'')+'>'+esc(t)+'</button>').join('')+'</div>';
function card(p){
 return '<article class="card"><div class="frame">'+gallery(p)+fav(p)+(sold(p)||p.nuevo?'<span class="tag">'+(sold(p)?'Agotado':'Nuevo')+'</span>':'')+quick(p)+'</div><a class="caption" href="'+url(p)+'"><strong>'+esc(p.nombre)+'</strong><span>'+price(p)+'</span><span>'+esc(p.colores.join(' / '))+'</span></a></article>';
}
let slide=0;
function showLook(){
 const l=looks[slide],items=l.productos.map(byId).filter(Boolean);
 $('#look').innerHTML='<div class="scene">'+(l.foto?image(l.foto,l.nombre):items.map(p=>image(p.imagenes[0],p.nombre)).join(''))+'</div><div class="pieces"><h3>'+esc(l.nombre)+'</h3>'+items.map(p=>'<a href="'+url(p)+'">'+image(p.imagenes[0],p.nombre)+'<span>'+esc(p.nombre)+'<br>'+price(p)+'</span>↗</a>'+selector(p,'look-'+p.id)).join('')+'<button id="set" class="solid" '+(items.some(sold)?'disabled':'')+'>Añadir conjunto a la bolsa</button></div>';
 $('#set').onclick=()=>add(items.map(p=>selection(p,'look-'+p.id)));
 let start;const scene=$('.scene');
 scene.ontouchstart=e=>start=e.touches[0].clientX;
 scene.ontouchend=e=>{const dx=e.changedTouches[0].clientX-start;if(Math.abs(dx)>50)move(dx<0?1:-1)};
}
function move(n){slide=(slide+n+looks.length)%looks.length;showLook()}
function home(){
 const h=T.hero;
 $('#hero').innerHTML='<picture>'+(h.mobile?'<source media="(max-width:640px)" srcset="'+esc(h.mobile)+'">':'')+'<img fetchpriority="high" src="'+esc(h.desktop)+'" alt="Tres personas con camisetas estampadas vistas desde arriba en una calle"></picture><div>'+(h.mostrarTexto?'<h1>'+esc(h.titulo)+'</h1><p>'+esc(h.eslogan)+'</p>':'')+(h.mostrarBoton?mainLink(['novedades','categorias','lookbook','colecciones'].find(k=>T.secciones[k]&&(k!=='lookbook'||looks.length))||'contenido','Explorar colección '+icon('right')):'')+'</div>';
 $('#hero img').onerror=()=>$('#hero source')?.remove();
 if(T.secciones.novedades)$('#novedades').innerHTML='<div class="heading"><h2>Novedades</h2>'+info('Guía de tallas')+'</div><div class="grid">'+P.map(card).join('')+'</div>';
 if(T.secciones.categorias)$('#categorias').innerHTML=cats.filter(c=>T.categorias[c]).map(c=>button('category:'+c,'Ver colección '+c,image(T.categorias[c],c)+'<span>'+esc(c)+'<small>Ver colección ↗</small></span>')).join('');
 if(T.secciones.lookbook&&looks.length){
  $('#lookbook').innerHTML='<div class="heading"><h2>Shop the look</h2>'+(looks.length>1?'<div>'+button('prev','Look anterior',icon('left'))+button('next','Look siguiente',icon('right'))+'</div>':'')+'</div><div id="look"></div>';showLook()
 }
 if(T.secciones.colecciones)$('#colecciones').innerHTML=groups.map(c=>button('drop:'+c.nombre,'Ver '+c.nombre,image(c.portada||P.find(p=>p.coleccion===c.nombre).imagenes[0],c.nombre)+'<span>'+esc(c.nombre)+'<small>'+[c.fecha?.split('-').reverse().join('.'),c.descripcion,c.disponible===false?'Agotada':'Ver colección ↗'].filter(Boolean).map(esc).join(' · ')+'</small></span>')).join('');
}

// Tallas, ficha individual y compra
function selector(p,id){
 const options=p.colores.flatMap(c=>p.tallas.map(t=>({c,t}))).filter(x=>available(p,x.c,x.t));
 return '<label class="variant">'+esc(p.categoria)+'<select id="'+esc(id)+'">'+(options.length?options.map(x=>'<option data-color="'+esc(x.c)+'" data-size="'+esc(x.t)+'">'+esc(x.c)+' / '+esc(x.t)+'</option>').join(''):'<option>Agotado</option>')+'</select></label>';
}
function selection(p,id){
 const o=document.getElementById(id).selectedOptions[0];
 return {id:p.id,color:o.dataset.color,size:o.dataset.size,qty:1}
}
const params=new URLSearchParams(location.search);
const current=byId(params.get('id'));
function detail(p){
 if(!p){$('#ficha').innerHTML='<p>Prenda no encontrada. <a href="index.html">Volver a la colección</a></p>';return}
 document.title=p.nombre+' — '+T.nombre;
 const fields={'Descripción':p.descripcion,'Materiales':p.materiales,'Cuidados':p.cuidados,'Envíos':T.informacion['Envíos'],'Cambios y devoluciones':T.informacion['Cambios y devoluciones']};
 $('#ficha').innerHTML='<section class="photos">'+gallery(p,true)+'<div class="thumbs">'+p.imagenes.map((src,i)=>button('thumb:'+i,'Ver foto '+(i+1),image(src,''))).join('')+'</div></section><section class="details"><a href="index.html">← Volver a la tienda</a><div class="heading"><h1>'+esc(p.nombre)+'</h1>'+fav(p)+'</div><p class="price">'+price(p)+'</p><p>'+esc(p.descripcion)+'</p><label class="variant">Color<select id="color">'+p.colores.map(c=>'<option '+(p.tallas.some(t=>available(p,c,t))?'':'disabled')+'>'+esc(c)+'</option>').join('')+'</select></label><div class="heading"><strong>Talla</strong>'+info('Guía de tallas')+'</div><div id="sizes"></div><label class="variant">Cantidad<input id="quantity" type="number" step="1" min="1" max="20" value="1"></label><p>'+(sold(p)?'Agotado':p.disponible===null?'Disponibilidad por confirmar':'Disponible')+'</p><div class="buy"><button id="add" class="solid">Añadir a la bolsa</button><button id="direct" class="solid">Pedir por WhatsApp ↗</button></div>'+Object.entries(fields).slice(1).map(([k,v])=>'<details><summary>'+k+'</summary><p>'+(v?esc(v):contact('Consultar con STREED',k+' de '+p.nombre))+'</p></details>').join('')+'</section>';
 const color=$('#color'),qty=$('#quantity');
 function update(){
  const size=$('#sizes input:checked')?.value;
  const valid=available(p,color.value,size)&&qty.validity.valid&&Number(qty.value)>0;
  $('#add').disabled=$('#direct').disabled=!valid;
  $('#add').textContent=valid?'Añadir a la bolsa · '+money(qty.value*p.precio):sold(p)?'Agotado':'Revisa la cantidad';
 }
 const note=document.createElement('small');
 note.textContent='La foto muestra la camiseta blanca. Tu selección es negra.';
 color.parentElement.after(note);
 function sizes(){
  note.hidden=!(p.categoria==='Camisetas'&&color.value==='Negro'&&p.imagenes.length===1);
  const previous=$('#sizes input:checked')?.value||params.get('talla');
  $('#sizes').innerHTML=p.tallas.map(t=>'<label><input type="radio" name="talla" value="'+esc(t)+'" '+(available(p,color.value,t)?'':'disabled')+'><span>'+esc(t)+'</span></label>').join('');
  const first=all('#sizes input:enabled').find(o=>o.value===previous)||$('#sizes input:enabled');if(first)first.checked=true;update()
 }
 const pref=firstColor(p,params.get('talla'));if(pref)color.value=pref;
 color.onchange=sizes;qty.oninput=update;$('#sizes').onchange=update;sizes();
 const line=()=>({id:p.id,color:color.value,size:$('#sizes input:checked').value,qty:Number(qty.value)});
 $('#add').onclick=()=>add([line()]);
 $('#direct').onclick=()=>window.open(order([line()]),'_blank','noopener,noreferrer');
}
function drawer(name,content,side=''){
 panel.className=side;
 panel.innerHTML='<div class="heading"><h2 id="panelTitle">'+esc(name)+'</h2>'+button('close','Cerrar',icon('close'))+'</div>'+content;
 if(!panel.open)panel.showModal();panel.scrollTop=0;sync()
}
function results(items,empty){
 return items.length?items.map(p=>'<div class="result"><a href="'+url(p)+'">'+image(p.imagenes[0],p.nombre)+'<span>'+esc(p.nombre)+'<br>'+price(p)+'</span></a>'+fav(p)+quick(p)+'</div>').join(''):'<p>'+empty+'</p>'
}
function find(){
 drawer('Buscar','<input type="search" id="query" placeholder="Prenda, categoría o color" aria-label="Buscar prendas"><div id="matches" aria-live="polite"></div>');
 const norm=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
 const q=$('#query');q.oninput=()=>{
  const terms=norm(q.value.trim()).split(/\s+/);
  $('#matches').innerHTML=results(P.filter(p=>terms.every(t=>norm([p.nombre,p.categoria,...p.colores].join(' ')).includes(t))),'No encontramos prendas. Prueba con otro nombre o color.');sync()
 };q.oninput();q.focus()
}
function favorites(){drawer('Favoritos',results(P.filter(p=>saved.has(p.id)),'Todavía no has guardado prendas.'),'favorites')}
const total=items=>items.reduce((sum,x)=>sum+x.qty*byId(x.id).precio,0);
const example=items=>items.some(x=>byId(x.id).precioEjemplo);
function order(items){
 const msg=['Hola, STREED STUDIOS. Quiero realizar el siguiente pedido:'];
 items.forEach((x,i)=>{
  const p=byId(x.id);
  msg.push('',(i+1)+'. '+p.nombre,'Color: '+x.color,'Talla: '+x.size,'Cantidad: '+x.qty,'Precio unitario: '+money(p.precio),'Importe: '+money(x.qty*p.precio))
 });
 msg.push('',(example(items)?'Subtotal de ejemplo: ':'Subtotal: ')+money(total(items)),'','¿Me confirman disponibilidad, métodos de pago y costo de envío?');
 return wa(msg.join('\n'))
}
function add(items){
 const next=bag.map(x=>({...x}));
 for(const x of items){
  if(!available(byId(x.id),x.color,x.size))return;
  const prev=next.find(y=>y.id===x.id&&y.size===x.size&&y.color===x.color);
  if(prev)prev.qty+=x.qty;else next.push(x)
 }
 bag=next;sync();showBag()
}
function showBag(){
 const rows=bag.map((x,i)=>{
  const p=byId(x.id);
  return '<div class="line"><a href="'+url(p)+'">'+image(p.imagenes[0],p.nombre)+'</a><div><strong>'+esc(p.nombre)+'</strong><p>'+esc(x.color)+' / '+esc(x.size)+' · '+money(p.precio)+' c/u</p><div class="step">'+button('minus:'+i,'Reducir cantidad','−')+x.qty+button('plus:'+i,'Aumentar cantidad','+')+button('remove:'+i,'Quitar '+p.nombre,'Quitar')+'</div></div><strong>'+money(x.qty*p.precio)+'</strong></div>'
 }).join('');
 drawer('Bolsa', (rows?rows+'<div class="checkout"><div class="heading"><strong>Subtotal</strong><strong>'+money(total(bag))+'</strong></div><p>'+(example(bag)?'Precios de ejemplo. ':'')+'Envío y disponibilidad por confirmar.</p><a class="solid" target="_blank" rel="noopener" href="'+order(bag)+'">Finalizar por WhatsApp ↗</a></div>':'<p>Tu bolsa está vacía.</p>')+'<a class="continue" href="index.html#novedades">Seguir comprando</a>')
}
function moveTo(rail,i){rail.scrollTo({left:rail.clientWidth*i})}
document.addEventListener('click',e=>{
 const b=e.target.closest('button');
 if(!b)return;
 if(b.dataset.fav){
  const id=b.dataset.fav;saved.has(id)?saved.delete(id):saved.add(id);sync();
  if(panel.open&&panel.className==='favorites')favorites();return
 }
 if(b.dataset.quick){
  const p=byId(b.dataset.quick),size=b.dataset.size;
  if(p.colores.length>1){location.href=url(p)+'&talla='+encodeURIComponent(size);return}
  add([{id:p.id,size,color:firstColor(p,size),qty:1}]);return
 }
 const [act,...parts]=(b.dataset.action||'').split(':'),key=parts.join(':'),i=Number(key);
 switch(act){
 case 'menu':drawer('Menú','<nav>'+studio+nav+(T.secciones.lookbook&&looks.length?mainLink('lookbook','Shop the look'):'')+info('Guía de tallas')+contact('Contacto','la tienda')+'</nav>','menu');break;
 case 'close':panel.close();break;
 case 'favorites':favorites();break;
 case 'bag':showBag();break;
 case 'search':find();break;
 case 'prev':move(-1);break;
 case 'next':move(1);break;
 case 'slide':moveTo(b.closest('.gallery').querySelector('.rail'),i);break;
 case 'thumb':moveTo($('.photos .rail'),i);break;
 case 'zoom':$('#zoom img').src=current.imagenes[i];$('#zoom img').alt=current.nombre;$('#zoom').showModal();break;
 case 'category':drawer(key,results(P.filter(p=>p.categoria===key),'Sin prendas disponibles.'));break;
 case 'drop':drawer(key,results(P.filter(p=>p.coleccion===key),'Sin prendas disponibles.'));break;
 case 'info':drawer(key,'<p>'+esc(T.informacion[key]||'Consulta el documento vigente directamente con STREED.')+'</p>'+contact('Consultar por WhatsApp',key));break;
 case 'plus':case 'minus':case 'remove':
  if(act==='remove')bag.splice(i,1);else bag[i].qty=Math.max(1,bag[i].qty+(act==='plus'?1:-1));
  sync();showBag();break;
 }
});
panel.addEventListener('click',e=>{if(e.target.closest('a[href^="#"]')||e.clientX<panel.getBoundingClientRect().left||e.clientX>panel.getBoundingClientRect().right)panel.close()});
$('#zoom').onclick=e=>{if(e.target.matches('img'))e.target.classList.toggle('large');else $('#zoom').close()};
$('#zoom').onclose=()=>$('#zoom img').classList.remove('large');
if($('#ficha'))detail(current);else home();
rails();sync();

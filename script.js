
const datos={
casa:[['Cucarachas','Cocina, baños y coladeras'],['Chinches de cama','Colchones, bases y muebles'],['Alacranes','Interiores, patios y contorno'],['Arañas','Rincones, techos y patios'],['Ratones y roedores','Entradas, bodegas y cocina'],['Plagas urbanas','Las plagas comunes de la ciudad']],
neg:[['Cucarachas en cocina','Debajo de equipos y rincones'],['Roedores','Bodegas, almacenes y entradas'],['Plagas urbanas','Restaurantes, comercios y bodegas'],['Certificado para salubridad','Documento para tu negocio']],
otro:[['Bodega o almacén','Dinos qué plaga tienes'],['Caja seca o tráiler','Dinos dónde está la unidad'],['Oficina','Dinos qué plaga tienes'],['Escuela o clínica','Dinos qué plaga tienes'],['Condominio','Áreas comunes y viviendas'],['Hotel o Airbnb','Recámaras y áreas comunes'],['Otro lugar','Cuéntanos tu caso']]};
let sel={lugar:'Casa',plaga:'Cucarachas',extra:'Sin extra'};
const $=s=>document.querySelector(s);
function pintarCards(){document.querySelectorAll('.grid').forEach(g=>{const zona=g.closest('.zona').id;const iconos={'Cucarachas':'🪳','Cucarachas en cocina':'🪳','Chinches de cama':'🛏️','Alacranes':'🦂','Arañas':'🕷️','Ratones y roedores':'🐀','Roedores':'🐀','Plagas urbanas':'🏙️','Certificado para salubridad':'📋','Bodega o almacén':'📦','Caja seca o tráiler':'🚛','Oficina':'🏢','Escuela o clínica':'🏫','Condominio':'🏘️','Hotel o Airbnb':'🏨','Otro lugar':'📍'};
g.innerHTML=datos[zona].map(([t,d])=>`<button type="button" class="card" data-zona="${zona}" data-v="${t}"><span class="icono">${iconos[t]||'🐜'}</span><b>${t}</b><span>${d}</span><em>Cotizar esta plaga →</em></button>`).join('')});
document.querySelectorAll('.card').forEach(c=>c.onclick=()=>{const z=c.dataset.zona;
 const v=c.dataset.v;
 if(z==='otro'){sel.lugar={'Bodega o almacén':'Bodega','Otro lugar':'Otro'}[v]||v;sel.plaga='Por indicar'}
 else{sel.lugar=z==='casa'?'Casa':'Negocio';
  if(v==='Certificado para salubridad'){sel.extra='Certificado';sel.plaga='Por indicar'}
  else sel.plaga={'Cucarachas en cocina':'Cucarachas','Roedores':'Ratones y roedores'}[v]||v}
 sincronizar();document.querySelector('#cotizacion').scrollIntoView({behavior:'smooth'})})}
function opciones(id,vals,clave){const el=$(id);el.innerHTML=vals.map(v=>`<button type="button" class="op" data-v="${v}">${v}</button>`).join('');
 el.querySelectorAll('.op').forEach(b=>b.onclick=()=>{sel[clave]=b.dataset.v;sincronizar()})}
opciones('#lugares',['Casa','Restaurante','Negocio','Bodega','Caja seca o tráiler','Oficina','Escuela o clínica','Condominio','Hotel o Airbnb','Otro'],'lugar');
opciones('#plagaOps',['Cucarachas','Chinches de cama','Alacranes','Arañas','Ratones y roedores','Plagas urbanas','Otra plaga'],'plaga');
opciones('#extras',['Sin extra','Certificado','Factura','Certificado y factura'],'extra');
function sincronizar(){
 document.querySelectorAll('#lugares .op').forEach(b=>b.classList.toggle('sel',b.dataset.v===sel.lugar));
 document.querySelectorAll('#plagaOps .op').forEach(b=>b.classList.toggle('sel',b.dataset.v===sel.plaga));
 document.querySelectorAll('#extras .op').forEach(b=>b.classList.toggle('sel',b.dataset.v===sel.extra));
 const zona=$('#colonia').value.trim();
 $('#rLugar').textContent=sel.lugar;$('#rPlaga').textContent=sel.plaga;$('#rZona').textContent=zona||'Por indicar';$('#rExtra').textContent=sel.extra;
 const nom=$('#nombre').value.trim(),tel=$('#telefono').value.trim(),cor=$('#correo').value.trim(),med=sel.medio||'WhatsApp';$('#rContacto').textContent=med+(nom?': '+nom:'');const t=`Hola Carlos, quiero conseguir un servicio de control de plagas.\nLugar: ${sel.lugar}\nPlaga: ${sel.plaga}\nColonia o zona: ${zona}\nExtra: ${sel.extra}\nNombre: ${nom}\nTeléfono: ${tel}\nCorreo: ${cor}\nPrefiero que me contacten por: ${med}`;
 $('#enviar').href='https://wa.me/523317200609?text='+encodeURIComponent(t)}
['colonia','nombre','telefono','correo'].forEach(id=>$('#'+id).addEventListener('input',sincronizar));document.querySelectorAll('#medios .op').forEach(b=>b.onclick=()=>{sel.medio=b.dataset.v;document.querySelectorAll('#medios .op').forEach(x=>x.classList.toggle('sel',x===b));sincronizar()});
document.querySelectorAll('.tab').forEach(b=>b.onclick=()=>{document.querySelectorAll('.tab').forEach(x=>x.setAttribute('aria-pressed',x===b));
 document.querySelectorAll('.zona').forEach(z=>z.hidden=z.id!==b.dataset.t);sel.lugar=b.dataset.t==='casa'?'Casa':b.dataset.t==='neg'?'Negocio':'Otro';sincronizar()});
document.querySelectorAll('[data-ir]').forEach(b=>b.onclick=()=>{document.querySelector(`.tab[data-t="${b.dataset.ir}"]`).click();document.querySelector('#plagas').scrollIntoView({behavior:'smooth'})});
pintarCards();sincronizar();


(function(){var pista=document.querySelector('.carrusel-pista');if(!pista)return;var total=pista.children.length,i=0,puntos=document.querySelector('.carrusel-puntos');
for(var n=0;n<total;n++){(function(n){var b=document.createElement('button');b.setAttribute('aria-label','Foto '+(n+1));b.onclick=function(){ir(n)};puntos.appendChild(b)})(n)}
function ir(n){i=(n+total)%total;pista.style.transform='translateX(-'+(i*100)+'%)';for(var k=0;k<total;k++)puntos.children[k].classList.toggle('activo',k===i)}
document.querySelector('.carrusel-btn.ant').onclick=function(){ir(i-1)};
document.querySelector('.carrusel-btn.sig').onclick=function(){ir(i+1)};
var x=null;pista.addEventListener('touchstart',function(e){x=e.touches[0].clientX});
pista.addEventListener('touchend',function(e){if(x===null)return;var d=e.changedTouches[0].clientX-x;if(Math.abs(d)>40)ir(i+(d<0?1:-1));x=null});
ir(0);setInterval(function(){ir(i+1)},5000)})();

document.querySelectorAll('.mini-pista img').forEach(function(img,i){img.onclick=function(){var total=document.querySelectorAll('.carrusel-puntos button').length;document.querySelectorAll('.carrusel-puntos button')[i%total].click()}});
(function(){var items=[].slice.call(document.querySelectorAll('.mosaico-item img')),lb=document.querySelector('.lightbox'),img=lb.querySelector('img'),cap=lb.querySelector('p'),i=0;function show(n){i=(n+items.length)%items.length;img.src=items[i].src;cap.textContent=items[i].alt;lb.hidden=false}items.forEach(function(el,n){el.parentNode.onclick=function(){show(n)}});lb.querySelector('.lb-cerrar').onclick=function(){lb.hidden=true};lb.querySelector('.lb-ant').onclick=function(e){e.stopPropagation();show(i-1)};lb.querySelector('.lb-sig').onclick=function(e){e.stopPropagation();show(i+1)};lb.onclick=function(e){if(e.target===lb)lb.hidden=true}})();
(function(){var els=document.querySelectorAll('section .wrap, .card, .punto, .paso, .mosaico-item, .foot > div, .foot-bottom');els.forEach(function(el,i){el.classList.add('revelar');el.style.transitionDelay=(i%4)*70+'ms'});var io=new IntersectionObserver(function(en){en.forEach(function(e){if(e.isIntersecting){e.target.classList.add('visible');io.unobserve(e.target)}})},{threshold:.12});els.forEach(function(el){io.observe(el)})})();
document.querySelector('.flotante.llamar').onclick=function(){var m=document.querySelector('.menu-llamadas');m.hidden=!m.hidden};
document.querySelectorAll('.hero-stats div').forEach(function(el,i){el.onclick=function(){document.querySelector(['#nosotros','#cotizacion','#cotizacion','#cotizacion'][i]).scrollIntoView({behavior:'smooth'})}});
document.querySelector('#enviar').addEventListener('click',function(){setTimeout(function(){['colonia','nombre','telefono','correo'].forEach(function(id){document.querySelector('#'+id).value=''});sel.lugar='Casa';sel.plaga='Cucarachas';sel.extra='Sin extra';sel.medio='WhatsApp';document.querySelectorAll('#medios .op').forEach(function(x){x.classList.toggle('sel',x.dataset.v==='WhatsApp')});sincronizar()},300)});

// Marca en el menú la sección que se está viendo
(function(){var links=[].slice.call(document.querySelectorAll('.links a'));
function marcar(){var activo=links[0];links.forEach(function(a){var s=document.querySelector(a.getAttribute('href'));if(s&&s.getBoundingClientRect().top<=120)activo=a});
if(window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-2)activo=links[links.length-1];
links.forEach(function(a){a.classList.toggle('activo',a===activo)})}
window.addEventListener('scroll',marcar,{passive:true});marcar()})();

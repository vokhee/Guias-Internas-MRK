const areas=[
{id:'comercial',name:'Comercial',n:'01',desc:'Guía para orientar el registro y seguimiento de solicitudes del área Comercial.'},
{id:'creatividad',name:'Creatividad',n:'02',desc:'Guía para orientar las solicitudes gestionadas por el área de Creatividad.'},
{id:'compras',name:'Compras',n:'03',desc:'Guía para orientar el registro y seguimiento de solicitudes del área de Compras.'},
{id:'produccion',name:'Producción',n:'04',desc:'Guía para orientar las solicitudes gestionadas por el área de Producción.'},
{id:'cobertura',name:'Cobertura',n:'05',desc:'Guía para orientar el registro y seguimiento de solicitudes del área de Cobertura.'}
];
const cards=document.getElementById('cards'),guide=document.getElementById('guide'),home=[document.getElementById('home'),document.getElementById('areas'),cards];
cards.innerHTML=areas.map(a=>`<button class="area" data-open="${a.id}"><span class="number">ÁREA ${a.n}</span><h3>${a.name}</h3><p>${a.desc}</p></button>`).join('');
function openArea(id){const a=areas.find(x=>x.id===id);if(!a)return;home.forEach(x=>x.classList.add('hidden'));guide.classList.remove('hidden');document.getElementById('tag').textContent=`GUÍA INTERNA / ÁREA ${a.n}`;document.getElementById('title').textContent=a.name;document.getElementById('desc').textContent=a.desc;document.getElementById('num').textContent=a.n;document.getElementById('steps').innerHTML=[['ANTES DE INICIAR','Se incorporarán aquí los requisitos y la información que la persona solicitante debe preparar.'],['REGISTRO DE SOLICITUD',`Se documentarán los campos y las indicaciones del formulario de ${a.name}.`],['SEGUIMIENTO','Se explicará cómo consultar el estado de la solicitud y comunicar cambios o aclaraciones.'],['CONSIDERACIONES','Se agregarán las observaciones y recomendaciones específicas del área.']].map((s,i)=>`<article class="step"><small>SECCIÓN 0${i+1}</small><h3>${s[0]}</h3><p>${s[1]}</p></article>`).join('');history.replaceState(null,'','#'+id);document.getElementById('nav').classList.remove('open');document.getElementById('menuToggle').setAttribute('aria-expanded','false');window.scrollTo(0,0)}
function homePage(){guide.classList.add('hidden');home.forEach(x=>x.classList.remove('hidden'));history.replaceState(null,'','#inicio');window.scrollTo(0,0)}
cards.addEventListener('click',e=>{const b=e.target.closest('[data-open]');if(b)openArea(b.dataset.open)});
document.querySelectorAll('[data-area]').forEach(x=>x.addEventListener('click',e=>{e.preventDefault();openArea(x.dataset.area)}));
document.querySelectorAll('[data-home]').forEach(x=>x.addEventListener('click',e=>{e.preventDefault();homePage()}));
document.getElementById('back').addEventListener('click',homePage);
document.getElementById('menuToggle').addEventListener('click',()=>{const nav=document.getElementById('nav');nav.classList.toggle('open');document.getElementById('menuToggle').setAttribute('aria-expanded',nav.classList.contains('open')?'true':'false')});
const initial=location.hash.slice(1);if(areas.some(a=>a.id===initial))openArea(initial);

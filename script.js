const areas = [
  {
    id: 'creatividad', name: 'Creatividad', n: '01',
    desc: 'Orientación para registrar solicitudes de diseño y consultar su recepción, revisión y seguimiento.',
    status: 'Guía de consulta interna', statusType: 'complete',
    intro: 'El registro de solicitudes permite organizar el trabajo, reunir la información necesaria para comprender cada proyecto y mantener su seguimiento en un mismo lugar.',
    sections: [
      {title:'Antes de comenzar', text:'Prepara la información del proyecto que permita explicar con claridad qué necesitas. La guía recomienda proporcionar la mayor cantidad de detalles posible para que el equipo comprenda el alcance del trabajo.', bullets:['Describe el objetivo y el requerimiento.','Incluye detalles, referencias y aclaraciones relevantes.','Revisa que la información esté completa antes de enviar.']},
      {title:'¿Cómo enviar una solicitud de diseño?', steps:['Ingresa al enlace del formulario mensual de solicitudes.','Completa todos los campos con la mayor cantidad de información posible.','Revisa los detalles antes de enviar el formulario.'], text:'La guía incluye ejemplos visuales de cómo describir un proyecto y cómo no hacerlo. La indicación central es evitar descripciones incompletas o poco claras.'},
      {title:'¿Qué sucede después del envío?', subgroups:[{title:'Solicitud recibida',text:'Si la información es suficiente para iniciar el proyecto, recibirás un correo con el asunto “Solicitud Recibida”. El mensaje incluye un resumen de la información enviada, la confirmación de recepción y un resumen de los proyectos que están en proceso.'},{title:'Solicitud rechazada',text:'Si faltan datos necesarios, recibirás un correo con el asunto “Solicitud Rechazada”. En él se indicará que se necesita información adicional para comenzar el proyecto.'}]},
      {title:'¿Cómo solicitar cambios en un proyecto?', steps:['En Tables, ubica el proyecto en el que necesitas solicitar cambios.','Despliega el menú de opciones del proyecto.','Selecciona “Agregar comentarios”.','Describe de forma clara y detallada los cambios que necesitas.'], text:'Incluye en un solo comentario toda la información posible, como textos, referencias, ejemplos o aclaraciones. Esto ayuda a reducir los tiempos de revisión.'}
    ],
    note: 'La guía fuente establece que toda solicitud debe enviarse mediante el formulario correspondiente. Las solicitudes enviadas por correo, mensajes, llamadas o conversaciones informales no se agregan a la cola de proyectos.'
  },
  {
    id: 'impresion', name: 'Impresión', n: '02',
    desc: 'Guía para organizar la información de los trabajos de impresión y consultar su avance.',
    status: 'Guía interna', statusType: 'standard',
    image: 'assets/impresion-tabla.webp', imageAlt: 'Vista de la tabla de Impresión con proyectos, clientes, estados y enlaces.',
    intro: 'La tabla de Impresión reúne los trabajos que requieren producción impresa y permite consultar la información principal de cada proyecto. Mantener los datos del registro organizados facilita la identificación del trabajo, la consulta de los materiales vinculados y el seguimiento de su estado.',
    sections: [
      {title:'¿Qué información encontrarás?', text:'Cada registro reúne datos que permiten reconocer el trabajo y relacionarlo con su cliente y sus recursos de producción.', bullets:['Proyecto: nombre que identifica el trabajo solicitado.','Cliente: persona o empresa a la que corresponde el proyecto.','Estado: indica la etapa actual del trabajo. El equipo de Impresión es responsable de actualizar este campo conforme avanza el proceso. Los estados utilizados son “Recibido”, “Imprimiendo”, “Impreso”, “Troquelando” y “Troquelado”.','Enlace: acceso al material o archivo relacionado con el proyecto.','Orden: campo destinado a la referencia de la orden asociada.','Solicitado: persona que aparece vinculada a la solicitud.','Ingreso: fecha en la que se incorporó el registro a la tabla.']},
      {title:'Antes de consultar un trabajo', text:'Ten presente el nombre del proyecto o el cliente para localizar el registro correcto. Si necesitas revisar los archivos relacionados, utiliza el enlace que aparece en la misma fila.', bullets:['Identifica el proyecto que necesitas consultar.','Comprueba que el cliente corresponda al trabajo.','Ubica el enlace asociado para acceder al material disponible.','Revisa la información de la orden y de la persona solicitante.']},
      {title:'¿Cómo consultar un registro?', steps:['Localiza el proyecto en la columna “Proyecto”.','Verifica el nombre del cliente en la columna correspondiente.','Consulta “Estado” para conocer la etapa que está registrada.','Selecciona el enlace asociado al trabajo cuando necesites revisar el material.','Comprueba los datos de “Orden”, “Solicitado” e “Ingreso” para tener el contexto del registro.']},
      {title:'¿Cómo dar seguimiento?', text:'El campo “Estado” permite reconocer la situación registrada para cada trabajo. El equipo de Impresión mantiene actualizado el estado de cada trabajo. Para consultar el avance, localiza el proyecto y revisa el valor registrado en la columna “Estado”: “Recibido”, “Imprimiendo”, “Impreso”, “Troquelando” o “Troquelado”. La actualización de este campo corresponde al equipo de Impresión.'},
      {title:'Revisión de archivos y datos', text:'Antes de utilizar un enlace, confirma que corresponde al proyecto que estás consultando. Si identificas información incompleta o un archivo que no corresponde, comunica la situación al responsable del proceso por el canal interno establecido.'},
      {title:'Buenas prácticas', bullets:['Utiliza el nombre del proyecto para identificar cada trabajo.','Comprueba el cliente antes de consultar o compartir un enlace.','Mantén los archivos relacionados con el proyecto correctamente identificados.','Consulta el estado registrado para conocer el avance real del trabajo; la actualización de ese campo corresponde al equipo de Impresión.']}
    ],
    note: 'Las solicitudes de cambios se gestionan en la tabla de Creatividad. Esta tabla de Impresión se utiliza para consultar y dar seguimiento a los trabajos registrados. Para completar esta guía con el procedimiento operativo del área, es necesario confirmar los requisitos de los archivos, el uso específico del campo “Orden”, el canal para comunicar consultas sobre el estado de los trabajos.'
  },
  {
    id: 'compras', name: 'Compras', n: '03',
    desc: 'Guía para organizar los requerimientos de materiales y consultar su seguimiento.',
    status: 'Guía interna', statusType: 'standard',
    image: 'assets/compras-tabla.webp', imageAlt: 'Vista de la tabla Compra Materiales con proyectos, materiales, solicitantes y fechas.',
    intro: 'La tabla de Compras centraliza los requerimientos de materiales asociados a los proyectos de MRK. Su información permite identificar qué se necesita, para cuál proyecto se solicita, quién realiza el requerimiento y cuál es la fecha límite indicada.',
    sections: [
      {title:'¿Qué información encontrarás?', text:'Cada registro organiza los datos principales del requerimiento de materiales.', bullets:['Proyecto: identifica el proyecto al que corresponde la compra.','Material: describe el artículo, insumo o cantidad requerida.','Solicitado por: identifica a la persona asociada al requerimiento.','Fecha límite: indica la fecha registrada como límite para atender la solicitud.','Estado: permite consultar la situación del requerimiento cuando se actualiza.','Ingreso: registra la fecha y hora en que se incorporó la solicitud.']},
      {title:'Antes de realizar un requerimiento', text:'Prepara la información que permita reconocer el proyecto y entender con precisión qué material se necesita. Una descripción clara ayuda a distinguir artículos, cantidades y características.', bullets:['Identifica el proyecto al que se destinará el material.','Describe el material de forma específica.','Incluye cantidades y características necesarias para reconocer lo solicitado.','Define la fecha límite requerida y comprueba que esté correctamente indicada.']},
      {title:'¿Cómo consultar una solicitud?', steps:['Busca el proyecto en la columna “Proyecto”.','Lee el contenido de “Material” para identificar el requerimiento.','Revisa “Solicitado por” para reconocer a la persona asociada.','Consulta “Fecha límite” para conocer la fecha indicada.','Verifica “Estado” e “Ingreso” para revisar la información de seguimiento disponible.']},
      {title:'Seguimiento del requerimiento', text:'Utiliza el registro para consultar la información del material y la fecha límite. Cuando el campo “Estado” tenga una actualización, revisa el valor indicado para conocer la situación que se ha registrado. La fecha de ingreso permite identificar cuándo se incorporó el requerimiento a la tabla.'},
      {title:'Claridad en la descripción del material', text:'La descripción debe permitir distinguir el material solicitado sin depender de explicaciones externas. Cuando corresponda, especifica el nombre del artículo, la cantidad, las medidas, el color, el acabado u otra característica necesaria para identificarlo.'},
      {title:'Buenas prácticas', bullets:['Relaciona cada material con el proyecto correcto.','Evita descripciones generales que puedan generar confusión.','Revisa cantidades y características antes de registrar el requerimiento.','Indica una fecha límite realista y revisa que sea correcta.','Consulta el registro para dar seguimiento a la solicitud.']}
    ],
    note: 'Las solicitudes de cambios se gestionan en la tabla de Creatividad. Esta tabla de Compras se utiliza para registrar y dar seguimiento a los requerimientos de materiales. Para completar el procedimiento del área, es necesario confirmar los datos obligatorios del formulario, los criterios para establecer fechas límite, las etapas de aprobación y la forma de confirmar la recepción de materiales.'
  },
  {
    id: 'coberturas', name: 'Coberturas', n: '04',
    desc: 'Guía para organizar la información de montajes, eventos y activaciones.',
    status: 'Guía interna', statusType: 'standard',
    image: 'assets/coberturas-tabla.webp', imageAlt: 'Vista de la tabla Coberturas con datos de empresa, cliente, proyecto, ubicación y horarios.',
    intro: 'La tabla de Coberturas reúne la información necesaria para identificar y coordinar montajes, eventos y activaciones. En cada registro se relacionan los datos del cliente y del proyecto con la ubicación, la programación y los detalles de la actividad.',
    sections: [
      {title:'¿Qué información encontrarás?', text:'Los campos permiten consultar los datos generales del proyecto y distinguir la programación del montaje de la programación del evento.', bullets:['Empresa: organización asociada a la cobertura.','Cliente: cliente para quien se realiza el proyecto o actividad.','Proyecto: nombre o referencia del evento, montaje o activación.','Solicitado por: persona vinculada a la solicitud.','Ubicación: lugar donde se realizará el montaje o la actividad.','Fecha montaje y Hora montaje: programación correspondiente al montaje.','Fecha evento / activación y Hora evento / activación: programación de la actividad principal.','Detalles: información complementaria sobre el requerimiento.']},
      {title:'Antes de consultar o preparar una cobertura', text:'Reúne los datos que permitan identificar el proyecto y ubicar la actividad. Es importante diferenciar cuándo se realiza el montaje y cuándo ocurre el evento o activación.', bullets:['Identifica la empresa y el cliente.','Confirma el nombre del proyecto o evento.','Ten clara la ubicación exacta.','Distingue la fecha y hora del montaje de las del evento o activación.','Prepara los detalles que ayuden a comprender las necesidades de la actividad.']},
      {title:'¿Cómo consultar un registro?', steps:['Localiza el proyecto en la columna “Proyecto”.','Comprueba la empresa y el cliente relacionados.','Identifica a la persona que aparece en “Solicitado por”.','Revisa la ubicación indicada para el montaje o la actividad.','Consulta la fecha y hora de montaje.','Consulta por separado la fecha y hora del evento o activación.','Lee “Detalles” para conocer la información complementaria del proyecto.']},
      {title:'Organización de fechas y horarios', text:'La tabla diferencia dos momentos de programación: el montaje y el evento o activación. Consulta ambos campos por separado para evitar confundir la hora de preparación con la hora de inicio de la actividad.'},
      {title:'Revisión de detalles', text:'El campo “Detalles” complementa la información general del registro. Puede contener indicaciones sobre el montaje, la dinámica, los requerimientos o aspectos particulares de la actividad. Revisa su contenido junto con la ubicación y la programación.'},
      {title:'Buenas prácticas', bullets:['Escribe el nombre del proyecto de forma que pueda identificarse fácilmente.','Registra la ubicación con suficiente precisión.','Mantén separadas las fechas y horas de montaje y de evento.','Incluye en “Detalles” la información necesaria para comprender la actividad.','Revisa la programación antes de coordinar el montaje.']}
    ],
    note: 'Las solicitudes de cambios se gestionan en la tabla de Creatividad. Esta tabla de Coberturas se utiliza para consultar y dar seguimiento a la información de montajes y eventos. Para completar el procedimiento del área, es necesario confirmar los tiempos de anticipación, los datos obligatorios de cada solicitud, el proceso de asignación de personal y la forma de confirmar la programación de ubicación y horarios.'
  }
];

const cards = document.getElementById('cards');
const guide = document.getElementById('guide');
const home = [document.getElementById('home'), document.getElementById('areas'), cards];

cards.innerHTML = areas.map(a => `
  <button class="area" data-open="${a.id}">
    <span class="number">GUÍA ${a.n}</span>
    <span class="card-status">GUÍA DE CONSULTA INTERNA</span>
    <h3>${a.name}</h3><p>${a.desc}</p><span class="card-cta">CONSULTAR GUÍA ↗</span>
  </button>`).join('');

function renderSection(section, index) {
  let body = '';
  if (section.text) body += `<p>${section.text}</p>`;
  if (section.bullets) body += `<ul>${section.bullets.map(item => `<li>${item}</li>`).join('')}</ul>`;
  if (section.steps) body += `<ol class="instruction-list">${section.steps.map(item => `<li>${item}</li>`).join('')}</ol>`;
  if (section.subgroups) body += `<div class="subgroups">${section.subgroups.map(group => `<div class="subgroup"><h4>${group.title}</h4><p>${group.text}</p></div>`).join('')}</div>`;
  return `<section class="guide-section page-section"><div class="section-heading"><span class="section-number">${String(index + 1).padStart(2, '0')}</span><h3>${section.title}</h3></div><div class="section-body">${body}</div></section>`;
}

let currentAreaId = '';

function buildDropdowns() {
  areas.forEach(area => {
    const dropdown = document.querySelector(`[data-dropdown="${area.id}"]`);
    dropdown.innerHTML = area.sections.map((section, index) => `<a href="#${area.id}/${index}" data-subsection="${area.id}:${index}">${section.title}</a>`).join('');
  });
}
buildDropdowns();

function openArea(id, subsectionIndex = 0) {
  const area = areas.find(item => item.id === id);
  if (!area) return;
  currentAreaId = id;
  home.forEach(element => element.classList.add('hidden'));
  guide.classList.remove('hidden');
  document.getElementById('tag').textContent = `GUÍA INTERNA / ${area.n} DE 04`;
  document.getElementById('title').textContent = area.name;
  document.getElementById('desc').textContent = area.desc;
  document.getElementById('num').textContent = area.n;

  const content = document.getElementById('guideContent');
  const section = area.sections[subsectionIndex];
  if (!section) return;
  const prev = subsectionIndex > 0 ? `<button class="page-nav-button" data-page="${subsectionIndex - 1}">← ${area.sections[subsectionIndex - 1].title}</button>` : '<span></span>';
  const next = subsectionIndex < area.sections.length - 1 ? `<button class="page-nav-button next" data-page="${subsectionIndex + 1}">${area.sections[subsectionIndex + 1].title} →</button>` : '<span></span>';
  content.innerHTML = `${renderSection(section, subsectionIndex)}<div class="section-pager">${prev}${next}</div>`;
  content.querySelectorAll('[data-page]').forEach(button => button.addEventListener('click', () => openArea(id, Number(button.dataset.page))));
  const note = document.getElementById('validationNote');
  note.innerHTML = '';
  note.classList.add('hidden');
  history.replaceState(null, '', subsectionIndex === null ? `#${id}` : `#${id}/${subsectionIndex}`);
  document.getElementById('nav').classList.remove('open');
  document.getElementById('menuToggle').setAttribute('aria-expanded', 'false');
  window.scrollTo(0, 0);
}

function homePage() {
  guide.classList.add('hidden');
  home.forEach(element => element.classList.remove('hidden'));
  history.replaceState(null, '', '#inicio');
  window.scrollTo(0, 0);
}

cards.addEventListener('click', event => {
  const button = event.target.closest('[data-open]');
  if (button) openArea(button.dataset.open);
});
document.querySelectorAll('[data-area]').forEach(link => link.addEventListener('click', event => { event.preventDefault(); openArea(link.dataset.area); }));
document.querySelectorAll('[data-subsection]').forEach(link => link.addEventListener('click', event => { event.preventDefault(); const [areaId, index] = link.dataset.subsection.split(':'); openArea(areaId, Number(index)); }));
document.querySelectorAll('[data-home]').forEach(link => link.addEventListener('click', event => { event.preventDefault(); homePage(); }));
document.getElementById('back').addEventListener('click', homePage);
document.getElementById('menuToggle').addEventListener('click', () => {
  const nav = document.getElementById('nav');
  nav.classList.toggle('open');
  document.getElementById('menuToggle').setAttribute('aria-expanded', nav.classList.contains('open') ? 'true' : 'false');
});
const initial = location.hash.slice(1);
const [initialArea, initialSection] = initial.split('/');
if (areas.some(area => area.id === initialArea)) openArea(initialArea, initialSection === undefined ? 0 : Number(initialSection));

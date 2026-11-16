(() => {
  'use strict';
  const $ = s => document.querySelector(s);
  const $$ = s => [...document.querySelectorAll(s)];
  $('#year').textContent = new Date().getFullYear();
  const menu = $('#menu-dialog');
  const menuButton = $('.menu-toggle');
  menuButton.addEventListener('click', () => { menu.showModal(); document.body.classList.add('locked'); menuButton.setAttribute('aria-expanded','true'); });
  $('[data-close-menu]').addEventListener('click', () => menu.close());
  menu.addEventListener('close', () => { document.body.classList.remove('locked'); menuButton.setAttribute('aria-expanded','false'); });
  $$('#menu-dialog nav a').forEach(a => a.addEventListener('click', () => menu.close()));

  $$('.hero-choice').forEach(button => button.addEventListener('click', () => {
    const selected = Number(button.dataset.scene);
    $$('.hero-choice').forEach((b,i) => { b.classList.toggle('active',i===selected); b.setAttribute('aria-pressed',String(i===selected)); });
    $$('.hero-scene').forEach((image,i) => image.classList.toggle('active',i===selected));
    $('.hero-counter').textContent = '0'+(selected+1)+' — 03';
  }));

  const cards = $$('.project-card');
  $$('.project-filters button').forEach(button => button.addEventListener('click', () => {
    const filter=button.dataset.filter;
    $$('.project-filters button').forEach(b => {b.classList.toggle('active',b===button);b.setAttribute('aria-pressed',String(b===button));});
    cards.forEach(card => {card.hidden=filter!=='all'&&card.dataset.category!==filter;});
    $('#project-status').textContent=filter==='all'?'Показаны все направления':'Работ в подборке: '+cards.filter(card=>!card.hidden).length;
  }));

  const subjects = $$('#subject option').map(o=>o.textContent);
  const selectSubject = value => { if(subjects.includes(value))$('#subject').value=value; };
  $$('[data-subject]').forEach(a => a.addEventListener('click',()=>selectSubject(a.dataset.subject)));
  $$('.service-list details').forEach(detail=>detail.addEventListener('toggle',()=>{if(detail.open)$$('.service-list details').forEach(other=>{if(other!==detail)other.open=false;});}));


  const projects = {
    facade:{title:'Вентилируемые фасады',category:'Фасадные работы',subject:'Фасады и остекление',description:'В подборке — фасады зданий на разных объектах: монтаж подсистемы, утеплителя и облицовки. Фотографии показывают рабочие этапы и внешний облик.',images:[['tower','Высотное здание с вентилируемым фасадом'],['facade-detail','Детали фасада в солнечном свете'],['facade','Монтаж фасадной подсистемы и утеплителя']]},
    interior:{title:'Внутренняя отделка квартиры',category:'Ремонт помещений',subject:'Ремонт и реконструкция',description:'От внутренних работ до готового жилого пространства. Фотографии из подборки по внутренней отделке квартиры.',images:[['interior','Светлая спальня с большим окном'],['interior-before','Помещение квартиры на этапе отделки']]},
    structure:{title:'Распорная система котлована',category:'Конструкции и основания',subject:'Котлованы и основания',description:'Монтаж металлической распорной системы. На фотографиях — конструкции и работы в котловане.',images:[['steel','Работы по монтажу распорной системы'],['pit','Металлическая система распорок котлована']]},
    roof:{title:'Капитальный ремонт мягкой кровли',category:'Кровельные работы',subject:'Кровельные работы',description:'Обновление мягкой кровли здания. Фотография из подборки работ по капитальному ремонту кровли с заменой светопрозрачных конструкций.',images:[['roof','Обновлённая плоская кровля здания']]},
    pavilion:{title:'Конструкции зон отдыха',category:'Металлоконструкции',subject:'Металлоконструкции',description:'Металлические каркасы для общественных пространств и зон отдыха. В подборке представлены разные решения и рабочие этапы.',images:[['pavilion','Павильон с металлическим каркасом'],['terrace','Деревянная терраса и металлические конструкции']]},
    public:{title:'Общественные помещения',category:'Ремонт и переоборудование',subject:'Ремонт и реконструкция',description:'В подборке — капитальный ремонт спортивного зала и переоборудование здания под МФЦ. У каждого пространства — своё назначение и задачи.',images:[['hall','Спортивный зал после ремонта'],['mfc','Помещение многофункционального центра']]}
  };
  const dialog=$('#project-dialog');
  let project=null,photo=0,opener=null;
  const renderPhoto=()=>{
    const [src,alt]=project.images[photo];
    $('#dialog-image').src='assets/'+src+'.webp';$('#dialog-image').alt=alt;
    $('#photo-count').textContent=String(photo+1).padStart(2,'0')+' / '+String(project.images.length).padStart(2,'0');
    $('#previous-photo').disabled=project.images.length<2;$('#next-photo').disabled=project.images.length<2;
  };
  cards.forEach(card=>card.addEventListener('click',()=>{
    project=projects[card.dataset.project];photo=0;opener=card;
    $('#dialog-title').textContent=project.title;$('#dialog-category').textContent=project.category;$('#dialog-description').textContent=project.description;
    renderPhoto();dialog.showModal();document.body.classList.add('locked');
  }));
  $('.project-close').addEventListener('click',()=>dialog.close());
  dialog.addEventListener('close',()=>{document.body.classList.remove('locked');opener?.focus({preventScroll:true});});
  dialog.addEventListener('click',event=>{const r=dialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)dialog.close();});
  const step=direction=>{photo=(photo+direction+project.images.length)%project.images.length;renderPhoto();};
  $('#previous-photo').addEventListener('click',()=>step(-1));$('#next-photo').addEventListener('click',()=>step(1));
  dialog.addEventListener('keydown',event=>{if(event.key==='ArrowRight'){event.preventDefault();step(1);}if(event.key==='ArrowLeft'){event.preventDefault();step(-1);}});
  $('#dialog-contact').addEventListener('click',()=>{selectSubject(project.subject);dialog.close();});
})();

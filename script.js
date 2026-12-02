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

  const cards = $$('.project-card');
  const more = $('.more');
  more.addEventListener('click', () => {
    const expand = more.getAttribute('aria-expanded') === 'false';
    cards.slice(4).forEach(card => { card.hidden = !expand; });
    more.setAttribute('aria-expanded', String(expand));
    more.textContent = expand ? 'Свернуть подборки' : 'Ещё 3 подборки фотографий';
    if (expand) cards[4].focus({preventScroll:true});
  });
  const request = $('#request');
  $$('a[href="#contact"]').forEach(link => link.addEventListener('click', () => {request.open = true;}));
  if (location.hash === '#contact') request.open = true;
  $('#show-cottage').addEventListener('click', event => {
    event.preventDefault();
    cards[0].click();
  });

  const subjects = $$('#subject option').map(o=>o.textContent);
  const selectSubject = value => { if(subjects.includes(value))$('#subject').value=value; };
  $$('[data-subject]').forEach(a => a.addEventListener('click',()=>selectSubject(a.dataset.subject)));
  $$('.service-list details').forEach(detail=>detail.addEventListener('toggle',()=>{if(detail.open)$$('.service-list details').forEach(other=>{if(other!==detail)other.open=false;});}));


  const projects = {
    house:{title:'Реконструкция коттеджа',category:'Частное домостроение',subject:'Частное домостроение',description:'Демонтаж существующей кровли, строительство третьего этажа и устройство новой кровли. В галерее — кладка стен и фронтонов, кровельные работы и внешний вид коттеджа.',images:[['house','Фасад коттеджа после надстройки третьего этажа'],['house-open','Кладка стен нового этажа после демонтажа кровли'],['house-walls','Возведение фронтона третьего этажа'],['house-roof-detail','Новая кровля: примыкание к дымоходу и ендова'],['house-roof','Новая кровля коттеджа с мансардными окнами'],['house-entrance','Внешний вид коттеджа со стороны входа']]},
    facade:{title:'Вентилируемые фасады',category:'Фасадные работы',subject:'Фасады и остекление',description:'В подборке — фасады зданий на разных объектах: монтаж подсистемы, утеплителя и облицовки. Фотографии показывают рабочие этапы и внешний облик.',images:[['tower','Высотное здание с вентилируемым фасадом'],['facade-detail','Детали фасада в солнечном свете'],['facade','Монтаж фасадной подсистемы и утеплителя']]},
    interior:{title:'Внутренняя отделка квартиры',category:'Ремонт помещений',subject:'Ремонт и реконструкция',description:'От внутренних работ до готового жилого пространства. Фотографии из подборки по внутренней отделке квартиры.',images:[['interior','Светлая спальня с большим окном'],['interior-before','Помещение квартиры на этапе отделки']]},
    structure:{title:'Распорная система котлована',category:'Конструкции и основания',subject:'Котлованы и основания',description:'Монтаж металлической распорной системы. На фотографиях — конструкции и работы в котловане.',images:[['steel','Работы по монтажу распорной системы'],['pit','Металлическая система распорок котлована']]},
    roof:{title:'Капитальный ремонт мягкой кровли',category:'Кровельные работы',subject:'Кровельные работы',description:'Обновление мягкой кровли здания. Фотография из подборки работ по капитальному ремонту кровли с заменой светопрозрачных конструкций.',images:[['roof','Обновлённая плоская кровля здания']]},
    pavilion:{title:'Конструкции зон отдыха',category:'Металлоконструкции',subject:'Металлоконструкции',description:'Металлические каркасы для общественных пространств и зон отдыха. В подборке представлены разные решения и рабочие этапы.',images:[['pavilion','Павильон с металлическим каркасом'],['terrace','Деревянная терраса и металлические конструкции']]},
    public:{title:'Общественные помещения',category:'Ремонт и переоборудование',subject:'Ремонт и реконструкция',description:'В подборке — капитальный ремонт спортивного зала и переоборудование здания под МФЦ. У каждого пространства — своё назначение и задачи.',images:[['hall','Спортивный зал после ремонта'],['mfc','Помещение многофункционального центра']]}
  };
  const sequence = $('.sequence');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      sequence.classList.add('sequence-traced');
      observer.disconnect();
    }, { threshold: 0.25 });
    observer.observe(sequence);
  }

  const dialog=$('#project-dialog');
  const galleryImage = $('#dialog-image');
  galleryImage.addEventListener('load', () => {
    if (dialog.open) galleryImage.classList.add('photo-ready');
  });
  let project=null,photo=0,opener=null;
  const renderPhoto=()=>{
    const [src,alt]=project.images[photo];
    galleryImage.classList.remove('photo-ready');
    galleryImage.alt = alt;
    galleryImage.src = 'assets/' + src + '.webp';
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

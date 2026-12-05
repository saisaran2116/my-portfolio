// Local applications share their content with the book and the project index.
export function setupComputer(dialog, spreads, workSheet) {
  const desktop=dialog.querySelector('.pc-surface');
  const taskbar=dialog.querySelector('.pc-taskbar');
  const menu=dialog.querySelector('.pc-start');
  const win=dialog.querySelector('.pc-window');
  const title=win.querySelector('h2');
  const content=win.querySelector('.pc-content');
  const task=taskbar.querySelector('.active-task');
  const startButton=taskbar.querySelector('[data-command=start]');
  const names={projects:'Projects',resume:'Portfolio',photos:'Photos',contact:'Contact'};
  let app='', page=0, maximized=false, drag=null, clockTimer=0;
  const photos=[['mountains-print.jpg','Mountain study'],['woodland-print.jpg','Woodland study'],['manhattan.jpg','Manhattan skyline']];
  function setMenu(open){
    menu.hidden=!open;
    startButton.setAttribute('aria-expanded',String(open));
    if(open)menu.querySelector('button').focus();
  }
  function resizeWindow(full){
    maximized=full;
    win.classList.toggle('maximized',full);
    win.style.removeProperty('transform');
    const sizeButton=win.querySelector('[data-command=maximize]');
    sizeButton.textContent=full?'Restore':'Maximize';
    sizeButton.setAttribute('aria-label',full?'Restore window':'Maximize window');
  }
  function showApp(next,startPage=0){
    if(next!==app){page=startPage;resizeWindow(false);}
    app=next;win.hidden=false;task.hidden=false;task.textContent=names[app];title.textContent=names[app];
    content.replaceChildren();content.scrollTop=0;setMenu(false);
    if(app==='projects'){
      const list=document.createElement('div');list.className='pc-files';
      for(const project of workSheet.querySelectorAll('article')){
        const row=document.createElement('details');
        const label=document.createElement('summary');label.textContent=project.querySelector('h3').textContent;
        row.append(label,project.querySelector('p').cloneNode(true),project.querySelector('a').cloneNode(true));list.append(row);
      }
      content.append(list);
    }else if(app==='contact'){
      content.append(workSheet.querySelector('footer').cloneNode(true));
      const credits=document.createElement('a');
      credits.href='./assets/model-credits.txt';credits.target='_blank';credits.rel='noopener';credits.textContent='3D model credits';
      content.append(credits);
    }else if(app==='photos'){
      const image=document.createElement('img');image.className='pc-photo';
      image.src='./assets/'+photos[page][0];image.alt=photos[page][1];content.append(image);
      pageButtons(photos.length);
    }else{
      for(const [label,heading,body] of spreads[page]){
        const article=document.createElement('article');
        for(const [tag,text] of [['small',label],['h3',heading],['p',body]]){
          const e=document.createElement(tag);e.textContent=text;article.append(e);
        }
        content.append(article);
      }
      pageButtons(spreads.length);
    }
  }
  function pageButtons(count){
    const nav=document.createElement('nav');
    for(const [text,dir] of [['Previous',-1],['Next',1]]){
      const b=document.createElement('button');b.textContent=text;b.disabled=page+dir<0 || page+dir>=count;
      b.onclick=()=>{page+=dir;showApp(app);};nav.append(b);
    }
    content.append(nav);
  }
  function clock(){
    taskbar.querySelector('time').textContent=new Intl.DateTimeFormat('en-IN',{timeZone:'Asia/Kolkata',hour:'numeric',minute:'2-digit'}).format(new Date());
  }
  dialog.addEventListener('click',event=>{
    const b=event.target.closest('button');
    if(b?.dataset.app){showApp(b.dataset.app);return;}
    switch(b?.dataset.command){
      case 'start':setMenu(menu.hidden);break;
      case 'leave':dialog.close();break;
      case 'minimize':win.hidden=true;task.focus();break;
      case 'restore':win.hidden=!win.hidden;break;
      case 'maximize':resizeWindow(!maximized);break;
      case 'close':win.hidden=task.hidden=true;app='';startButton.focus();break;
      default:if(!menu.contains(event.target))setMenu(false);
    }
  });
  dialog.addEventListener('cancel',event=>{
    if(!menu.hidden){event.preventDefault();setMenu(false);startButton.focus();}
  });
  const bar=win.querySelector('header');
  bar.addEventListener('pointerdown',e=>{
    if(maximized || e.target.closest('button') || innerWidth<620 || e.button!==0)return;
    const bounds=win.getBoundingClientRect(),area=desktop.getBoundingClientRect();
    drag={x:e.clientX,y:e.clientY,left:bounds.left-area.left,top:bounds.top-area.top};
    bar.setPointerCapture(e.pointerId);
  });
  bar.addEventListener('pointermove',e=>{
    if(!drag)return;
    const left=Math.max(0,Math.min(desktop.clientWidth-win.offsetWidth,drag.left+e.clientX-drag.x));
    const top=Math.max(0,Math.min(desktop.clientHeight-taskbar.offsetHeight-48,drag.top+e.clientY-drag.y));
    win.style.left=left+'px';win.style.top=top+'px';win.style.transform='none';
  });
  bar.addEventListener('lostpointercapture',()=>{drag=null;});
  function resetPosition(){win.style.left='';win.style.top='';win.style.transform='';}
  bar.addEventListener('dblclick',e=>{if(!e.target.closest('button')){resetPosition();resizeWindow(!maximized);}});
  dialog.addEventListener('close',()=>{clearInterval(clockTimer);setMenu(false);resetPosition();});
  return {open(initialApp,initialPage){
    if(dialog.open)return;
    win.hidden=task.hidden=true;app='';resizeWindow(false);setMenu(false);
    dialog.showModal();clock();clockTimer=setInterval(clock,15000);
    if(initialApp)showApp(initialApp,initialPage);
  }};
}

import { PROJECTS, ICON_FILES, resolveLocalReply, nextTypedLength, nextScrollTop } from './portfolio-data.mjs';
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
const element = (tag, cls = '', text) => {
  const node = document.createElement(tag); node.className = cls;
  if (text !== undefined) node.textContent = text;
  return node;
};
function prompt(path = '~/Projects') {
  const p = element('p', 'mvc-git-prompt'); p.setAttribute('aria-hidden', 'true');
  p.append(element('span','mvc-git-user','LEI@Lei'), ' ', element('span','mvc-git-env','MINGW64'), ' ', element('span','mvc-git-path',path));
  return p;
}
function renderOutput(node, text, typing = false, error = false) {
  node.replaceChildren();
  const rows = text.split('\n');
  rows.forEach((row, index) => {
    const line = element('span','mvc-output-line');
    if (error && index === 0) line.classList.add('mvc-git-env');
    else if (row.trim().startsWith('./')) line.classList.add('mvc-git-path');
    const match = row.match(/^(\s*(?:commands:|\S+\s{2,}))(.*)$/);
    if (match && !error) line.append(element('span','mvc-git-muted',match[1]),element('span','',match[2]));
    else line.textContent = row;
    if (typing && index === rows.length - 1) {
      const cursor=element('span','mvc-cursor','▍');cursor.setAttribute('aria-hidden','true');line.append(cursor);
    }
    node.append(line);
  });
}
function initScatter(stage) {
  const items = [...stage.querySelectorAll('.skill-burst-item, .cert-burst-item')];
  const activate = (item) => items.forEach(other => {
    other.classList.toggle('is-active',other === item);
    other.classList.toggle('is-muted',Boolean(item) && other !== item);
  });
  items.forEach(item => {
    const logo=item.querySelector('.skill-logo, .cert-logo');
    logo.addEventListener('pointerenter',event => { if(event.pointerType === 'mouse') activate(item); });
    logo.addEventListener('pointerleave',event => { if(event.pointerType === 'mouse') activate(null); });
    logo.addEventListener('focus',() => activate(item));
    logo.addEventListener('blur',() => activate(null));
    logo.addEventListener('pointerdown',event => {
      if(event.pointerType === 'mouse') return;
      event.preventDefault();event.stopPropagation();activate(item.classList.contains('is-active') ? null : item);
    });
    logo.addEventListener('click',event => event.stopPropagation());
  });
  stage.addEventListener('click',()=>activate(null));
  const targets=stage.querySelectorAll('.skill-burst-item, .cert-burst-item, .skills-flash, .skills-shockwave, .cert-flash, .cert-shockwave');
  const explode = value => targets.forEach(node=>node.classList.toggle('is-exploded',value));
  if(reduce.matches || !('IntersectionObserver' in window)) { explode(true);return; }
  const io = new IntersectionObserver(entries => {
    const entry=entries[0];if(!entry)return;
    if(entry.isIntersecting)explode(true);
    else if(entry.boundingClientRect.top > innerHeight*.85) { activate(null);explode(false); }
  },{threshold:.2});io.observe(stage);
  reduce.addEventListener('change',()=>{if(reduce.matches){io.disconnect();explode(true);}});
}
function initProjects(shell) {
  const title=shell.querySelector('[data-project-title]');
  const output=shell.querySelector('#project-output');
  const buttons=[...shell.querySelectorAll('[data-project]')];
  let timer, version=0;
  function openProject(button,event) {
    const project=PROJECTS.find(p=>p.name === button.dataset.project);if(!project)return;
    clearInterval(timer);const current=++version;
    buttons.forEach(b=>{
      const selected=b===button;b.setAttribute('aria-pressed',String(selected));
      b.querySelector('.mvc-selected-marker').textContent=selected ? '>' : '';
    });
    title.textContent=`MING64: c/Lei/Projects/${project.name}`;
    output.replaceChildren();output.setAttribute('aria-busy','true');
    const command=`grep -A 12 '^## details' ./${project.name}/README.md`;
    const row=element('p','mvc-command mvc-command-row');row.setAttribute('aria-label',`$ ${command}`);
    const reserve=element('span','mvc-command-reserve',`$ ${command} ▍`);reserve.setAttribute('aria-hidden','true');
    const live=element('span','mvc-command-live');live.setAttribute('aria-hidden','true');row.append(reserve,live);
    const article=element('article','project-result');article.setAttribute('aria-label',`${project.name} details`);article.hidden=true;
    article.append(element('h3','project-name mvc-project-heading',project.name));
    const dl=element('dl','mvc-project-details');
    const description=element('dd','',project.description);
    const pipeline=element('dd','',project.flow.join(' → '));
    const stack=element('dd');const list=element('ul','mvc-project-stack');list.setAttribute('aria-label',`${project.name} tools`);
    project.tags.forEach(tag=>{
      const li=element('li');const file=ICON_FILES[tag];
      if(file){const frame=element('span','mvc-stack-icon');const img=element('img');img.alt='';img.src=shell.dataset.assetBase+file;frame.append(img);li.append(frame);}
      li.append(element('span','',`.${tag}`));list.append(li);
    });stack.append(list);
    [['description',description],['pipeline',pipeline],['stack',stack]].forEach(([label,dd])=>{const group=element('div');group.append(element('dt','mvc-git-muted',label),dd);dl.append(group);});article.append(dl);
    // Reserve the full result height while typing so switching projects does not shift the page.
    article.hidden=false;article.style.visibility='hidden';article.setAttribute('aria-hidden','true');
    const ready=element('div','mvc-project-ready');ready.append(prompt(),element('p','mvc-command','$ ▍'));ready.style.visibility='hidden';ready.setAttribute('aria-hidden','true');
    output.append(prompt(),row,article,ready);
    let shown=0;
    const finish=()=>{
      clearInterval(timer);live.textContent=`$ ${command}`;article.style.visibility='';article.removeAttribute('aria-hidden');ready.style.visibility='';output.setAttribute('aria-busy','false');
    };
    if(reduce.matches)finish();
    else {live.textContent='$ ▍';timer=setInterval(()=>{
      if(current!==version){clearInterval(timer);return;}
      shown=nextTypedLength(shown,command.length,3);live.textContent=`$ ${command.slice(0,shown)}${shown < command.length ? ' ▍' : ''}`;
      if(shown===command.length)finish();
    },20);}
    if(event.detail>0 && matchMedia('(max-width:767px)').matches)requestAnimationFrame(()=>output.scrollIntoView({block:'start',behavior:reduce.matches?'instant':'smooth'}));
  }
  buttons.forEach((button,index)=>{
    button.addEventListener('click',event=>openProject(button,event));
    button.addEventListener('keydown',event=>{
      if(!['ArrowUp','ArrowDown','Home','End'].includes(event.key))return;event.preventDefault();
      const next=event.key==='Home'?0:event.key==='End'?buttons.length-1:(index+(event.key==='ArrowDown'?1:-1)+buttons.length)%buttons.length;buttons[next]?.focus();
    });
  });
}
function initChat() {
  const panel=document.querySelector('#lei-terminal');const fab=document.querySelector('.mvc-chat-fab');if(!panel || !fab)return;
  const body=panel.querySelector('.mvc-chat-body'),history=panel.querySelector('.mvc-chat-history'),entry=panel.querySelector('.mvc-chat-entry');
  const input=panel.querySelector('.mvc-chat-input'),form=panel.querySelector('.mvc-chat-form'),status=panel.querySelector('.mvc-chat-status');
  let timer,scrollFrame,request,version=0,finishTyping;
  function follow(){
    cancelAnimationFrame(scrollFrame);
    const move=()=>{const maximum=Math.max(0,body.scrollHeight-body.clientHeight);if(body.scrollTop>=maximum)return;
      body.scrollTop=reduce.matches ? maximum : nextScrollTop(body.scrollTop,maximum);
      if(body.scrollTop<maximum)scrollFrame=requestAnimationFrame(move);
    };scrollFrame=requestAnimationFrame(move);
  }
  function setOpen(open){
    panel.hidden=!open;panel.setAttribute('aria-hidden',String(!open));fab.setAttribute('aria-expanded',String(open));
    fab.setAttribute('aria-label',open?'Close lei.ai assistant':'Open lei.ai assistant');
    if(open){if(!entry.hidden)input.focus();follow();}
    else {++version;clearInterval(timer);request?.abort();finishTyping?.();finishTyping=null;entry.hidden=false;input.disabled=false;status.textContent='';cancelAnimationFrame(scrollFrame);fab.focus();}
  }
  fab.addEventListener('click',()=>setOpen(panel.hidden));panel.querySelector('.mvc-chat-close').addEventListener('click',()=>setOpen(false));
  addEventListener('keydown',event=>{if(event.key==='Escape' && !panel.hidden)setOpen(false);});
  body.addEventListener('click',event=>{if(!entry.hidden && !getSelection()?.toString() && event.target===body)input.focus();});
  const flip=()=>{
    const r=fab.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
    fab.dataset.on=[...document.querySelectorAll('.surface-dark')].some(node=>{const b=node.getBoundingClientRect();return x>=b.left && x<=b.right && y>=b.top && y<=b.bottom;})?'dark':'light';
  };addEventListener('scroll',flip,{passive:true});addEventListener('resize',flip,{passive:true});flip();
  function typeReply(node,text,error=false){
    let shown=0;status.textContent='Receiving reply.';
    const finish=()=>{clearInterval(timer);renderOutput(node,text,false,error);entry.hidden=false;input.disabled=false;status.textContent='Reply complete.';finishTyping=null;follow();if(!panel.hidden)input.focus();};
    finishTyping=finish;
    if(reduce.matches){finish();return;}
    renderOutput(node,'',true,error);
    timer=setInterval(()=>{shown=nextTypedLength(shown,text.length);renderOutput(node,text.slice(0,shown),true,error);follow();if(shown===text.length)finish();},18);
  }
  form.addEventListener('submit',async event=>{
    event.preventDefault();if(input.disabled)return;
    const raw=input.value.trim();if(!raw)return;input.value='';
    const cmd=raw.toLowerCase();
    if(cmd==='exit'){setOpen(false);return;}
    if(cmd==='clear'){clearInterval(timer);history.replaceChildren();follow();return;}
    const current=++version;
    const incoming=element('div','mvc-chat-in');incoming.append(prompt('~/lei.ai'),element('p','mvc-output','$ '+raw));history.append(incoming);
    const reply=element('div','mvc-output mvc-chat-out');history.append(reply);entry.hidden=true;input.disabled=true;
    const local=resolveLocalReply(raw);if(local){typeReply(reply,local);return;}
    // Preserve the existing MVC endpoint for natural-language queries. No credentials live here.
    if(!panel.dataset.chatEndpoint){typeReply(reply,`bash: ${raw}: command not found\nType 'help' to list available commands.`,true);return;}
    request=new AbortController();status.textContent='Waiting for reply.';renderOutput(reply,'',true);follow();
    const timeout=setTimeout(()=>request?.abort(),30000);
    try {
      const token=document.querySelector('#contact-form input[name="__RequestVerificationToken"]')?.value;
      const headers={'Content-Type':'application/json'};if(token)headers['RequestVerificationToken']=token;
      const response=await fetch(panel.dataset.chatEndpoint,{method:'POST',credentials:'same-origin',headers,body:JSON.stringify({message:raw}),signal:request.signal});
      if(!response.ok)throw new Error('Request failed');const data=await response.json();
      if(typeof data.reply!=='string' || !data.reply.trim())throw new Error('Empty reply');
      if(current!==version)return;typeReply(reply,data.reply);
    } catch(error) {
      if(current!==version)return;
      typeReply(reply,"bash: unable to reach the AI endpoint\nType 'help' for local portfolio commands.",true);
    } finally {clearTimeout(timeout);}
  });
}
document.querySelectorAll('[data-scatter]').forEach(initScatter);
document.querySelectorAll('[data-project-terminal]').forEach(initProjects);
initChat();

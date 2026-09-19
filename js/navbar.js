/* NAVBAR JS */
(() => {
  const nav=document.querySelector('[data-tc-navbar]');
  const menu=document.querySelector('[data-tc-menu]');
  const button=document.querySelector('[data-tc-menu-btn]');
  const dropdown=document.querySelector('[data-services-dropdown]');
  const trigger=document.querySelector('[data-services-trigger]');
  if(!nav)return;

  const setScrolled=()=>nav.classList.toggle('is-scrolled',window.scrollY>20);
  setScrolled();window.addEventListener('scroll',setScrolled,{passive:true});

  if(trigger&&dropdown){
    trigger.addEventListener('click',e=>{
      if(window.innerWidth<=930){
        e.preventDefault();
        const open=dropdown.classList.toggle('is-open');
        trigger.setAttribute('aria-expanded',String(open));
      }
    });
    dropdown.addEventListener('mouseenter',()=>trigger.setAttribute('aria-expanded','true'));
    dropdown.addEventListener('mouseleave',()=>{if(window.innerWidth>930)trigger.setAttribute('aria-expanded','false')});
  }

  if(button&&menu){
    button.addEventListener('click',()=>{
      const isOpen=menu.classList.toggle('is-open');button.classList.toggle('is-open',isOpen);button.setAttribute('aria-expanded',String(isOpen));
    });
    menu.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{
      menu.classList.remove('is-open');button.classList.remove('is-open');button.setAttribute('aria-expanded','false');
      dropdown?.classList.remove('is-open');trigger?.setAttribute('aria-expanded','false');
    }));
    document.addEventListener('click',event=>{
      if(!nav.contains(event.target)){
        menu.classList.remove('is-open');button.classList.remove('is-open');button.setAttribute('aria-expanded','false');
        dropdown?.classList.remove('is-open');trigger?.setAttribute('aria-expanded','false');
      }
    });
  }

  const links=[...document.querySelectorAll('.tc-nav__links > a[href^="#"]')];
  const targets=links.map(link=>({link,target:document.querySelector(link.getAttribute('href'))})).filter(x=>x.target);
  const updateActive=()=>{const y=window.scrollY+130;let active=targets[0];targets.forEach(x=>{if(x.target.offsetTop<=y)active=x});links.forEach(l=>l.classList.remove('is-active'));if(active)active.link.classList.add('is-active')};
  updateActive();window.addEventListener('scroll',updateActive,{passive:true});
})();

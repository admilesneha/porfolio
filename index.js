  jQuerySafeInit();
    function jQuerySafeInit(){
      const menuToggle=document.getElementById('menuToggle');
      const navLinks=document.getElementById('navLinks');
      menuToggle.addEventListener('click',function(){
        const isOpen=navLinks.classList.toggle('open');
        document.body.classList.toggle('menu-open',isOpen);
        menuToggle.setAttribute('aria-expanded',String(isOpen));
        menuToggle.setAttribute('aria-label',isOpen?'Close navigation':'Open navigation');
        menuToggle.textContent=isOpen?'×':'☰';
      });
      navLinks.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{
        navLinks.classList.remove('open');document.body.classList.remove('menu-open');
        menuToggle.setAttribute('aria-expanded','false');menuToggle.textContent='☰';
      }));
      document.getElementById('year').textContent=new Date().getFullYear();
      const revealObserver=new IntersectionObserver(entries=>{
        entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');revealObserver.unobserve(entry.target);}});
      },{threshold:.12});
      document.querySelectorAll('.reveal').forEach(el=>revealObserver.observe(el));
      const sections=document.querySelectorAll('main section[id]');
      const navItems=navLinks.querySelectorAll('a[href^="#"]');
      const activeObserver=new IntersectionObserver(entries=>{
        entries.forEach(entry=>{if(entry.isIntersecting){navItems.forEach(link=>link.classList.toggle('active',link.getAttribute('href')==='#'+entry.target.id));}});
      },{rootMargin:'-35% 0px -55% 0px'});
      sections.forEach(section=>activeObserver.observe(section));
    }
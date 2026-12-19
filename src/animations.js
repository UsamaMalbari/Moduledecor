(() => {
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const behavior = calm ? 'auto' : 'smooth';
  const bar = Object.assign(document.createElement('div'), {id:'progress'});
  const top = Object.assign(document.createElement('button'), {id:'totop', textContent:'↑', ariaLabel:'Back to top'});
  document.body.append(bar, top);
  top.onclick = () => scrollTo({top:0, behavior});

  const onScroll = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? Math.min(scrollY / max, 1) : 0})`;
    top.classList.toggle('show', scrollY > 600);
  };
  addEventListener('scroll', onScroll, {passive:true});

  /* fade and slide things in as they reach the screen */
  const targets = '#app section .eyebrow, #app section h2, #app section .lead, #app section .card, #app section .tile, #app section .split>*, #app .masonry figure, #app .cta, #app .filters, #app .form, #app details';
  const observer = new IntersectionObserver(entries => {
    let order = 0;
    entries.filter(e => e.isIntersecting).forEach(({target}) => {
      observer.unobserve(target);
      target.style.setProperty('--delay', `${Math.min(order++, 7) * 80}ms`);
      target.classList.replace('pre', 'reveal');
      target.addEventListener('animationend', function done(e){
        if(e.target !== target) return;
        target.classList.remove('reveal');
        target.removeEventListener('animationend', done);
      });
    });
  }, {threshold:.08});

  function setup(){
    observer.disconnect();
    onScroll();
    if(calm) return;
    document.querySelectorAll(targets).forEach(el => {
      if(el.parentElement.closest('.pre, .split>*')) return;  // parent already animates
      el.classList.add('pre');
      observer.observe(el);
    });
  }
  addEventListener('hashchange', setup);
  setup();
})();

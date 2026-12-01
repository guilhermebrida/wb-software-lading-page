{
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');

  document.querySelectorAll('[data-viewer]').forEach((viewer) => {
    const tabList = viewer.querySelector('[role="tablist"]');
    const tabs = [...tabList.querySelectorAll('[role="tab"]')];
    const panels = tabs.map((tab) => document.getElementById(tab.getAttribute('aria-controls')));

    function select(index) {
      tabs.forEach((tab, i) => {
        const active = i === index;
        tab.setAttribute('aria-selected', active);
        tab.tabIndex = active ? 0 : -1;
        panels[i].tabIndex = active ? 0 : -1;
        panels[i].classList.toggle('on', active);
        panels[i].setAttribute('aria-hidden', !active);
      });
    }

    tabs.forEach((tab, index) => {
      tab.addEventListener('click', () => select(index));
      tab.addEventListener('keydown', (event) => {
        let next;
        switch (event.key) {
          case 'ArrowLeft': next = (index - 1 + tabs.length) % tabs.length; break;
          case 'ArrowRight': next = (index + 1) % tabs.length; break;
          case 'Home': next = 0; break;
          case 'End': next = tabs.length - 1; break;
          default: return;
        }
        event.preventDefault();
        select(next);
        tabs[next].focus();
      });
    });
    select(0);
    tabList.hidden = false;
  });

  const reel = document.getElementById('reel');
  const controls = document.querySelector('.works-nav');

  function scrollWorks(direction) {
    const card = reel.querySelector('.work');
    const gap = parseFloat(getComputedStyle(reel).columnGap);
    const distance = card.getBoundingClientRect().width + gap;
    reel.scrollBy({ left: direction * distance, behavior: motion.matches ? 'instant' : 'smooth' });
  }

  controls.querySelectorAll('[data-scroll]').forEach((button) => {
    button.addEventListener('click', () => scrollWorks(Number(button.dataset.scroll)));
  });
  controls.hidden = false;
  reel.addEventListener('keydown', (event) => {
    if (event.target !== reel || !['ArrowRight', 'ArrowLeft'].includes(event.key)) return;
    event.preventDefault();
    scrollWorks(event.key === 'ArrowRight' ? 1 : -1);
  });

  if ('IntersectionObserver' in window) {
    if (!motion.matches) {
      const observed = new WeakSet();
      const reveal = new IntersectionObserver((entries) => entries.forEach((entry) => {
        if (entry.isIntersecting) {
          if (observed.has(entry.target)) entry.target.classList.add('in');
          reveal.unobserve(entry.target);
        } else {
          observed.add(entry.target);
        }
      }));
      document.querySelectorAll('.rv').forEach((element) => reveal.observe(element));
    }

    const links = [...document.querySelectorAll('[data-case]')];
    const indicator = document.querySelector('.case-indicator');
    let current = links[0];

    function positionIndicator() {
      indicator.style.transform = `translateY(${current.offsetTop}px)`;
      indicator.style.height = current.offsetHeight + 'px';
    }

    function mark(id) {
      current.removeAttribute('aria-current');
      current = links.find((link) => link.dataset.case === id);
      current.setAttribute('aria-current', 'location');
      positionIndicator();
    }

    const spy = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) mark(entry.target.id);
    }), { rootMargin: '-45% 0px -50% 0px' });
    document.querySelectorAll('.chapter').forEach((chapter) => spy.observe(chapter));
    window.addEventListener('resize', positionIndicator);
    document.fonts?.ready.then(positionIndicator);
    mark(current.dataset.case);
  }
}

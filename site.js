import { initAnalytics, track } from './analytics.js';

{
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');

  document.querySelectorAll('[data-viewer]').forEach((viewer) => {
    const tabList = viewer.querySelector('[role="tablist"]');
    const tabs = [...tabList.querySelectorAll('[role="tab"]')];
    const panels = tabs.map((tab) => document.getElementById(tab.getAttribute('aria-controls')));

    let selected = 0;

    function select(index, direction) {
      if (index !== selected && direction) {
        track('carousel_navigation', {
          project_name: viewer.closest('.chapter').id,
          section_name: 'cases',
          navigation_direction: direction,
          slide_index: index + 1
        });
      }
      selected = index;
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
      tab.addEventListener('click', () => select(index, index < selected ? 'previous' : 'next'));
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
        const direction = ['ArrowLeft', 'Home'].includes(event.key) ? 'previous' : 'next';
        select(next, direction);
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

  const cards = [...reel.querySelectorAll('.work')];

  function activeCardIndex() {
    const scrollLeft = reel.scrollLeft;
    const firstLeft = cards[0].getBoundingClientRect().left;
    const maxScroll = reel.scrollWidth - reel.clientWidth;
    let nearest = 0;
    let distance = Infinity;
    cards.forEach((card, index) => {
      const snap = Math.min(maxScroll, card.getBoundingClientRect().left - firstLeft);
      const difference = Math.abs(snap - scrollLeft);
      if (difference < distance) {
        nearest = index;
        distance = difference;
      }
    });
    return nearest;
  }

  let activeCard = activeCardIndex();
  let settleTimer;

  function trackReelPosition() {
    const next = activeCardIndex();
    if (next === activeCard) return;
    const project = cards[next].dataset.analyticsProject;
    track('carousel_navigation', {
      section_name: 'trabalhos',
      navigation_direction: next < activeCard ? 'previous' : 'next',
      slide_index: next + 1,
      project_name: project
    });
    activeCard = next;
  }

  if ('onscrollend' in reel) {
    reel.addEventListener('scrollend', trackReelPosition);
  } else {
    reel.addEventListener('scroll', () => {
      clearTimeout(settleTimer);
      settleTimer = setTimeout(trackReelPosition, 180);
    }, { passive: true });
  }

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

initAnalytics();

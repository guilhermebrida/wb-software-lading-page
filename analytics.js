const measurementId = 'G-GFVNVREHRX';
const preferenceKey = 'wb-analytics-consent-v1';
const cookiePrefix = 'wb';
const production = location.protocol === 'https:' &&
  ['wbsoftware.com.br', 'www.wbsoftware.com.br'].includes(location.hostname);
const disableKey = `ga-disable-${measurementId}`;
const denied = {
  analytics_storage: 'denied',
  ad_storage: 'denied',
  ad_user_data: 'denied',
  ad_personalization: 'denied'
};

let preference = null;
let tag;
let ready = false;
let configured = false;
let pending = [];
let observer;
const viewed = new Set();
const caseLinks = [...document.querySelectorAll('[data-case]')];

function gtag() {
  window.dataLayer.push(arguments);
}

function readPreference() {
  try {
    const saved = localStorage.getItem(preferenceKey);
    return ['granted', 'denied'].includes(saved) ? saved : null;
  } catch {
    return null;
  }
}

function activateTag() {
  if (preference !== 'granted') return;

  window[disableKey] = false;
  gtag('consent', 'update', { ...denied, analytics_storage: 'granted' });
  if (!configured) {
    configured = true;
    gtag('js', new Date());
    gtag('config', measurementId, {
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      page_location: location.origin + '/',
      page_referrer: getReferrerOrigin()
    });
  }
  pending.forEach(([name, params]) => gtag('event', name, params));
  pending = [];
}

function getReferrerOrigin() {
  try {
    const referrer = new URL(document.referrer);
    if (['http:', 'https:'].includes(referrer.protocol)) return referrer.origin;
  } catch {
    // Acesso direto.
  }
  return '';
}

function loadTag() {
  if (ready) {
    activateTag();
    return;
  }
  if (tag) return;

  window.dataLayer = window.dataLayer || [];
  window.gtag = gtag;
  gtag('consent', 'default', denied);
  gtag('set', {
    ads_data_redaction: true,
    cookie_prefix: cookiePrefix,
    cookie_domain: 'none'
  });

  tag = document.createElement('script');
  tag.async = true;
  tag.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
  tag.addEventListener('load', () => {
    ready = true;
    activateTag();
  });
  tag.addEventListener('error', () => {
    tag.remove();
    tag = null;
    pending = [];
  });
  document.head.append(tag);
}

export function track(name, params) {
  if (!production || preference !== 'granted') return;
  if (ready) gtag('event', name, params);
  else if (tag && pending.length < 50) pending.push([name, params]);
}

function observeViews() {
  if (observer || !('IntersectionObserver' in window)) return;
  const targets = new Map();
  document.querySelectorAll('[data-analytics-section]').forEach((section) => {
    const heading = section.querySelector('h1, h2');
    if (heading) targets.set(heading, [
      ['section_view', { section_name: section.dataset.analyticsSection }]
    ]);
  });
  document.querySelectorAll('.chapter').forEach((chapter) => {
    const heading = chapter.querySelector('h2');
    if (heading) targets.set(heading, [
      ...(targets.get(heading) || []),
      ['case_view', { project_name: chapter.id, section_name: 'cases' }]
    ]);
  });

  observer = new IntersectionObserver((entries, current) => {
    if (observer !== current || document.hidden) return;
    for (const entry of entries) {
      if (entry.intersectionRatio < 0.75 || viewed.has(entry.target)) continue;
      viewed.add(entry.target);
      current.unobserve(entry.target);
      targets.get(entry.target).forEach(([name, params]) => track(name, params));
    }
  }, { rootMargin: '-88px 0px 0px', threshold: 0.75 });

  for (const target of targets.keys()) {
    if (!viewed.has(target)) observer.observe(target);
  }
}

function stopObserving() {
  observer?.disconnect();
  observer = null;
}

function applyPreference(value) {
  preference = value;
  if (!production) return;
  if (value === 'granted') {
    loadTag();
    if (!document.hidden) observeViews();
    return;
  }

  window[disableKey] = true;
  if (tag) gtag('consent', 'update', denied);
  pending = [];
  stopObserving();
  for (const cookie of document.cookie.split(';')) {
    const name = cookie.split('=')[0].trim();
    if (/^wb_ga(?:_[A-Z0-9]+)?$/i.test(name)) {
      document.cookie = `${name}=; Max-Age=0; Path=/; Secure`;
    }
  }
}

function trackLink(event) {
  if (event.type === 'auxclick' && event.button !== 1) return;
  const link = event.target.closest('a[href]');
  if (!link) return;

  const buttonLocation = link.dataset.contactLocation;
  if (buttonLocation) {
    const method = link.dataset.brand || 'secao_contato';
    const params = { button_location: buttonLocation, contact_method: method };
    track('contact_click', params);
    if (method === 'email' || method === 'whatsapp') track(`${method}_click`, params);
  }

  if (link.matches('a.work[data-analytics-project]')) {
    track('project_click', { project_name: link.dataset.analyticsProject, section_name: 'trabalhos' });
  }

  if (link.closest('[data-brand="social"]')) {
    const host = new URL(link.href).hostname;
    const linkedin = host === 'linkedin.com' || host.endsWith('.linkedin.com');
    if (linkedin || host === 'github.com' || host === 'www.github.com') {
      track(linkedin ? 'linkedin_click' : 'github_click', { button_location: 'rodape' });
    }
  }

  if (link.dataset.case) {
    const current = caseLinks.findIndex((item) => item.hasAttribute('aria-current'));
    const next = caseLinks.indexOf(link);
    if (current === next) return;
    track('carousel_navigation', {
      project_name: link.dataset.case,
      section_name: 'cases',
      navigation_direction: next < current ? 'previous' : 'next',
      slide_index: next + 1
    });
  }
}

export function initAnalytics() {
  const panel = document.getElementById('cookie-panel');
  const settings = document.getElementById('cookie-settings');
  const title = document.getElementById('cookie-title');
  const buttons = [...panel.querySelectorAll('[data-analytics-consent]')];
  let openedFromFooter = false;

  function showPanel(open) {
    panel.hidden = !open;
    settings.setAttribute('aria-expanded', String(open));
    buttons.forEach((button) => {
      button.setAttribute('aria-pressed', String(button.dataset.analyticsConsent === preference));
    });
  }

  settings.hidden = false;
  applyPreference(readPreference());
  showPanel(preference === null);

  settings.addEventListener('click', () => {
    openedFromFooter = true;
    showPanel(true);
    title.focus({ preventScroll: true });
  });
  panel.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape' || !openedFromFooter) return;
    showPanel(false);
    settings.focus({ preventScroll: true });
    openedFromFooter = false;
  });
  buttons.forEach((button) => {
    button.addEventListener('click', () => {
      const value = button.dataset.analyticsConsent;
      try {
        localStorage.setItem(preferenceKey, value);
      } catch {
        // A escolha continua valendo nesta página.
      }
      applyPreference(value);
      showPanel(false);
      if (openedFromFooter) settings.focus({ preventScroll: true });
      openedFromFooter = false;
    });
  });

  window.addEventListener('storage', (event) => {
    if (event.storageArea !== localStorage || (event.key !== preferenceKey && event.key !== null)) return;
    applyPreference(readPreference());
    showPanel(preference === null || openedFromFooter && !panel.hidden);
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stopObserving();
    else if (production && preference === 'granted') observeViews();
  });
  document.addEventListener('click', trackLink);
  document.addEventListener('auxclick', trackLink);
}

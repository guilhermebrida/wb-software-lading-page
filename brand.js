/* ---------- Marca: textos, logo, contato e painel de identidade ---------- */
(function brand() {
  const B = window.BRAND;
  const $$ = (s) => document.querySelectorAll(s);
  document.querySelector('.logo').setAttribute('aria-label', B.name + ' — página inicial');
  const esc = (v) => String(v).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  const markHtml = B.logo.image
    ? `<img class="logo-img" src="${esc(B.logo.image)}" alt="">`
    : `<span class="logo-mark">${esc(B.logo.left)}<i class="logo-bar" aria-hidden="true"></i>${esc(B.logo.right)}</span>`;
  const logoHtml = markHtml +
    (B.logo.word ? ` <span class="logo-word">${esc(B.logo.word).replace(/\//g, '<span class="logo-slash">/</span>')}</span>` : '');
  $$('[data-brand="logo"]').forEach((el) => {
    if (B.logo.image === el.querySelector('img')?.getAttribute('src') &&
        B.logo.word === el.querySelector('.logo-word')?.textContent) return;
    el.innerHTML = logoHtml;
  });
  $$('[data-brand="name"]').forEach((el) => { el.textContent = B.name; });
  $$('[data-brand="tagline"]').forEach((el) => { el.textContent = B.tagline; });
  $$('[data-brand="status"]').forEach((el) => { el.textContent = B.status; });
  $$('[data-brand="year"]').forEach((el) => { el.textContent = new Date().getFullYear(); });
  $$('[data-brand="email"]').forEach((el) => { el.href = 'mailto:' + B.contact.email; });
  $$('[data-brand="email-text"]').forEach((el) => { el.textContent = B.contact.email; });
  $$('[data-brand="whatsapp"]').forEach((el) => {
    if (!B.contact.whatsapp) { el.remove(); return; }
    el.href = 'https://wa.me/' + B.contact.whatsapp; el.target = '_blank'; el.rel = 'noopener';
  });
  $$('[data-brand="social"]').forEach((el) => {
    B.social.forEach(({ label, url }) => {
      try {
        const destination = new URL(url);
        if (destination.protocol !== 'https:' && destination.protocol !== 'http:') return;
        const link = document.createElement('a');
        link.href = destination.href;
        link.target = '_blank';
        link.rel = 'noopener';
        link.textContent = label;
        el.appendChild(link);
      } catch {
        // Ignora fragmentos e outros destinos sem URL absoluta.
      }
    });
    el.hidden = !el.childElementCount;
  });

  /* Painel (engrenagem) */
  const btn = document.getElementById('brand-toggle');
  const panel = document.getElementById('brand-panel');
  if (B.showPanel === false) return;
  btn.hidden = false;
  panel.hidden = false;
  const state = window.brandState;
  const themesBox = document.getElementById('brand-themes');
  const accentBox = document.getElementById('brand-accents');
  const custom = document.getElementById('brand-custom');
  const fontSel = document.getElementById('brand-font');

  function save() {
    window.applyBrand(state);
    try { localStorage.setItem('wb-brand', JSON.stringify(state)); } catch (e) { /* armazenamento indisponível */ }
    sync();
  }
  function sync() {
    const t = B.themes[state.theme];
    const accent = (state.accent || t.colors.accent).toLowerCase();
    themesBox.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.value === state.theme));
    accentBox.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.value.toLowerCase() === accent));
    custom.value = accent;
    fontSel.value = state.display || t.fonts.display;
  }

  Object.entries(B.themes).forEach(([key, t]) => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'theme-option'; b.dataset.value = key;
    b.innerHTML = `<span class="theme-preview" style="background:${t.colors.bg};color:${t.colors.fg};font-family:'${t.fonts.display}';font-weight:${t.displayWeight}">Aa<i style="background:${t.colors.accent}"></i></span>${esc(t.label)}`;
    b.onclick = () => { state.theme = key; state.accent = ''; state.display = ''; save(); };
    themesBox.appendChild(b);
  });
  B.accents.forEach((c) => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'swatch'; b.dataset.value = c.value;
    b.style.background = c.value; b.setAttribute('aria-label', c.name); b.title = c.name;
    b.onclick = () => { state.accent = c.value; save(); };
    accentBox.appendChild(b);
  });
  B.displayFonts.forEach((f) => {
    const o = document.createElement('option'); o.value = f; o.textContent = f; fontSel.appendChild(o);
  });
  custom.addEventListener('input', () => { state.accent = custom.value; save(); });
  fontSel.addEventListener('change', () => { state.display = fontSel.value; save(); });
  document.getElementById('brand-reset').onclick = () => { state.theme = B.theme; state.accent = ''; state.display = ''; save(); };
  document.getElementById('brand-export').onclick = async () => {
    const snippet = `theme: '${state.theme}'` + (state.accent ? `\n// em themes.${state.theme}.colors: accent: '${state.accent}'` : '') +
      (state.display ? `\n// em themes.${state.theme}.fonts: display: '${state.display}'` : '');
    const out = document.getElementById('brand-export-out');
    try { await navigator.clipboard.writeText(snippet); out.textContent = 'Copiado. Cole em brand.config.js.'; }
    catch (e) { out.textContent = snippet; }
  };

  function setOpen(open) {
    panel.dataset.open = open;
    btn.setAttribute('aria-expanded', open);
    if (open) {
      window.loadBrandFonts(Object.values(B.themes).map((theme) => theme.fonts.display));
      panel.querySelector('button').focus();
    }
  }
  btn.onclick = () => setOpen(panel.dataset.open !== 'true');
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && panel.dataset.open === 'true') { setOpen(false); btn.focus(); } });
  document.addEventListener('pointerdown', (e) => {
    if (panel.dataset.open === 'true' && !panel.contains(e.target) && !btn.contains(e.target)) setOpen(false);
  });
  sync();
})();

/* Aplica o tema antes da primeira pintura (sem "piscar"). */
(function () {
  var B = window.BRAND;
  var FONT_SPEC = {
    'Montserrat': 'Montserrat:wght@500;600;700;800',
    'Inter': 'Inter:wght@400;500;600',
    'Inter Tight': 'Inter+Tight:wght@400;500;600',
    'Instrument Serif': 'Instrument+Serif:ital@0;1',
    'Space Grotesk': 'Space+Grotesk:wght@400;500;600;700',
    'Fraunces': 'Fraunces:ital,wght@0,400;0,600;1,400',
    'JetBrains Mono': 'JetBrains+Mono:wght@400;500'
  };
  // As famílias do tema Tech e do logo já estão no HTML.
  var loadedFonts = new Set(['Inter', 'JetBrains Mono', 'Montserrat']);
  window.loadBrandFonts = function (fonts) {
    var missing = [...new Set(fonts)].filter(function (font) {
      return FONT_SPEC[font] && !loadedFonts.has(font);
    });
    if (!missing.length) return;

    var link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = 'https://fonts.googleapis.com/css2?' + missing.sort().map(function (font) {
      return 'family=' + FONT_SPEC[font];
    }).join('&') + '&display=swap';
    missing.forEach(function (font) { loadedFonts.add(font); });
    link.addEventListener('error', function () {
      missing.forEach(function (font) { loadedFonts.delete(font); });
      link.remove();
    });
    document.head.appendChild(link);
  };

  var stack = function (f, fallback) { return "'" + f + "', " + fallback; };
  window.applyBrand = function (state) {
    var t = B.themes[state.theme] || B.themes[B.theme];
    var c = t.colors;
    var accent = state.accent || c.accent;
    var display = state.display || t.fonts.display;
    window.loadBrandFonts([display, t.fonts.body, t.fonts.mono, B.logo.font]);
    var serif = display === 'Instrument Serif' || display === 'Fraunces';
    var vars = {
      '--bg': c.bg, '--fg': c.fg, '--muted': c.muted, '--faint': c.faint,
      '--line': c.line, '--line-2': c.line2, '--surface': c.surface, '--surface-2': c.surface2,
      '--a': accent, '--on-a': state.accent ? onColor(accent) : c.onAccent,
      '--font-display': stack(display, serif ? 'Georgia, serif' : 'system-ui, sans-serif'),
      '--font-body': stack(t.fonts.body, 'system-ui, sans-serif'),
      '--font-mono': stack(t.fonts.mono, 'ui-monospace, monospace'),
      '--font-logo': stack(B.logo.font, 'system-ui, sans-serif'), '--logo-weight': B.logo.weight,
      '--display-weight': state.display ? (serif ? 400 : Math.max(600, t.displayWeight)) : t.displayWeight,
      '--display-tracking': t.displayTracking,
      '--em-style': state.display ? (serif ? 'italic' : 'normal') : t.emStyle,
      '--radius-btn': t.radiusBtn, '--radius-card': t.radiusCard
    };
    var root = document.documentElement;
    Object.keys(vars).forEach(function (k) { root.style.setProperty(k, vars[k]); });
    root.style.colorScheme = luminance(c.bg) > 0.5 ? 'light' : 'dark';
  };
  // Texto legível sobre a cor de destaque (preto ou branco, pelo contraste).
  function luminance(hex) {
    var n = parseInt(hex.slice(1), 16), r = (n >> 16) / 255, g = (n >> 8 & 255) / 255, b = (n & 255) / 255;
    var f = function (v) { return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
    return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
  }
  function onColor(hex) { return luminance(hex) > 0.22 ? '#0A0A0A' : '#FFFFFF'; }

  var saved = {};
  try { saved = JSON.parse(localStorage.getItem('wb-brand') || '{}'); } catch (e) { saved = {}; }
  if (!saved || B.showPanel === false) saved = {};
  if (!Object.hasOwn(B.themes, saved.theme)) saved.theme = B.theme;
  window.brandState = { theme: saved.theme || B.theme, accent: saved.accent || '', display: saved.display || '' };
  window.applyBrand(window.brandState);
})();

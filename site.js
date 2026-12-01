{
  /* ---------- Conteúdo ---------- */
  const DATA = {
    cases: [
      { id: 'intellicare', name: 'IntelliCare', sector: 'Saúde' },
      { id: 'marykay', name: 'Consultora Mary Kay', sector: 'Vendas diretas' },
      { id: 'autoconfig', name: 'Autoconfiguração remota', sector: 'Indústria · IoT' }
    ],
    viewers: {
      intellicare: [
        ['Agenda semanal', 'assets/intellicare-agenda-semanal.webp'],
        ['Agenda mensal', 'assets/intellicare-agenda-mensal.webp'],
        ['Pacientes', 'assets/intellicare-pacientes.webp'],
        ['Dashboard', 'assets/intellicare-dashboard.webp'],
        ['Novo paciente', 'assets/intellicare-novo-paciente.webp']
      ],
      marykay: [
        ['Dashboard', 'assets/marykay-dashboard.webp'],
        ['Login', 'assets/marykay-login.webp']
      ]
    },
    flows: [
      ['2 dias antes', 'Confirmação da consulta'], ['1 dia antes', 'Lembrete para reduzir faltas'],
      ['No dia', 'Boas-vindas com o horário'], ['1 semana depois', 'Acompanhamento da medicação'],
      ['4 semanas depois', 'Evolução dos sintomas'], ['A cada 2 meses', 'Acompanhamento contínuo'],
      ['1 a 12 meses', 'Lembrete de retorno'], ['Aniversário', 'Mensagem personalizada'],
      ['Fim de ano', 'Mensagem a todos os pacientes ativos']
    ],
    icFacts: [
      ['Agenda clínica', 'Visões diária, semanal e mensal, com status de cada consulta.'],
      ['Cadastro inteligente', 'Cole os dados em texto livre e o sistema organiza os campos.'],
      ['Mensagens com IA', 'Orientações personalizadas a partir das recomendações do médico.'],
      ['Dashboard do dia', 'Atendimentos, confirmações e histórico em um só lugar.']
    ],
    mkFacts: [
      ['Registro de vendas', 'Cada transação lançada em segundos, por cliente e produto.'],
      ['Saldo, receita e lucro', 'Os números do mês no topo, sem abrir planilha.'],
      ['Vendas parceladas', 'Controle do que ainda falta receber de cada cliente.'],
      ['Desempenho em 6 meses', 'Gráfico de lucro e saldo para enxergar a evolução.'],
      ['Gastos por categoria', 'Perfume, blush, base: onde o dinheiro está indo.'],
      ['Pronta para virar SaaS', 'Login com Clerk e pagamentos com Stripe integrados.']
    ],
    pipeline: [
      ['Dispositivos', 'Equipamentos em campo, protocolos proprietários.'],
      ['Gateway UDP · Kotlin', 'Threads em paralelo e retry automático até o ACK.'],
      ['Redis', 'Cache e mensageria em tempo real.'],
      ['Dashboard · Next.js', 'Métricas, progresso e status, persistidos em PostgreSQL.']
    ],
    works: [
      { name: 'Giro Certo Elétrica', kind: 'Curadoria de ferramentas para eletricistas, landing editorial de afiliados.', img: 'assets/giro-certo.webp', href: 'https://giro-certo-el-trica-essencial.vercel.app/' },
      { name: 'Hamburgueria gourmet', kind: 'Direção de arte escura e dourada, cardápio e pedido por delivery.', img: 'assets/hamburgueria.webp' },
      { name: 'Padaria artesanal', kind: 'Cardápio organizado por horário do dia, do café da manhã ao leve para casa.', img: 'assets/padaria.webp' },
      { name: 'Plataforma OTA de firmware', kind: 'Atualização remota de firmware com dashboard em tempo real.', img: 'assets/ota.webp' },
      { name: 'Cadence Click', kind: 'Landing de produto para afiliados, focada em conversão.', href: 'https://click-cadence-prime.vercel.app/' }
    ],
    layers: [
      ['Interface', 'Sites e landing pages', 'Páginas rápidas, bonitas e feitas para converter, do texto à publicação.'],
      ['Produto', 'Sistemas web e SaaS', 'Painéis, áreas logadas, pagamentos e assinaturas, prontos para crescer.'],
      ['Back-end', 'APIs e integrações', 'APIs REST seguras com autenticação, documentação, testes e deploy com Docker.'],
      ['Dispositivo', 'IoT e automações', 'Gateways, protocolos de equipamentos, atualização remota e automações.']
    ],
    steps: [
      ['Imersão', 'Entendemos o negócio, o público e o problema real.'],
      ['Arquitetura', 'Escolhemos a stack certa e mostramos um protótipo cedo.'],
      ['Construção', 'Código de produção com entregas semanais visíveis.'],
      ['Lançamento', 'Deploy, performance, segurança e suporte pós-entrega.']
    ],
    chips: ['TypeScript', 'React', 'Next.js', 'NestJS', 'Node.js', 'Python · Django', 'Kotlin', 'PostgreSQL', 'Redis', 'Docker · Nginx', 'Vercel · Oracle Cloud', 'Stripe · Clerk · OpenAI']
  };

  const esc = (v) => String(v).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const $ = (s) => document.querySelector(s);
  const html = (sel, str) => { const el = $(sel); if (el) el.innerHTML = str; };

  html('#case-index', DATA.cases.map((c) =>
    `<li><a href="#${c.id}" data-case="${c.id}"><span class="ci-name">${esc(c.name)}</span><span class="ci-sector">${esc(c.sector)}</span></a></li>`).join(''));
  html('#flows', DATA.flows.map(([w, t]) => `<li><span class="when">${esc(w)}</span><span>${esc(t)}</span></li>`).join(''));
  const facts = (list) => list.map(([t, b]) => `<li><h4>${esc(t)}</h4><p>${esc(b)}</p></li>`).join('');
  html('#ic-facts', facts(DATA.icFacts));
  html('#mk-facts', facts(DATA.mkFacts));
  html('#pipeline', DATA.pipeline.map(([t, b]) => `<li><h4>${esc(t)}</h4><p>${esc(b)}</p></li>`).join(''));
  html('#reel', DATA.works.map((w) => {
    const tag = w.href ? `a href="${esc(w.href)}" target="_blank" rel="noopener"` : 'div';
    const end = w.href ? 'a' : 'div';
    const media = w.img
      ? `<div class="work-media"><img src="${esc(w.img)}" alt="${esc(w.name)}" loading="lazy"></div>`
      : `<div class="work-media work-type"><span>${esc(w.name)}</span></div>`;
    return `<${tag} class="work">${media}<div class="work-meta"><h3>${esc(w.name)}</h3><p>${esc(w.kind)}</p>${w.href ? '<span class="work-arrow" aria-hidden="true">↗</span>' : ''}</div></${end}>`;
  }).join(''));
  html('#layers', DATA.layers.map(([l, t, b], i) =>
    `<li class="layer rv" style="--d:${Math.round(Math.sqrt(i) * 90)}ms;--w:${100 - (3 - i) * 0}%"><span class="layer-tag">${esc(l)}</span><h3>${esc(t)}</h3><p>${esc(b)}</p><span class="layer-slash" aria-hidden="true"></span></li>`).join(''));
  html('#steps', DATA.steps.map(([t, b], i) =>
    `<li class="rv" style="--d:${Math.round(Math.sqrt(i) * 80)}ms"><span class="dot" aria-hidden="true"></span><h3>${esc(t)}</h3><p>${esc(b)}</p></li>`).join(''));
  html('#chips', DATA.chips.map((c) => `<li>${esc(c)}</li>`).join(''));

  /* ---------- Visualizador de telas (abas + crossfade) ---------- */
  document.querySelectorAll('[data-viewer]').forEach((box) => {
    const screens = DATA.viewers[box.dataset.viewer];
    box.innerHTML =
      `<div class="tabs" role="tablist">${screens.map(([t], i) => `<button type="button" role="tab" class="tab" aria-selected="${i === 0}">${esc(t)}</button>`).join('')}</div>` +
      `<figure class="frame stage">${screens.map(([t, src], i) => `<img class="shot${i === 0 ? ' on' : ''}" src="${esc(src)}" alt="${esc(t)}" loading="lazy">`).join('')}</figure>`;
    const tabs = box.querySelectorAll('.tab');
    const shots = box.querySelectorAll('.shot');
    const select = (i) => {
      tabs.forEach((t, j) => t.setAttribute('aria-selected', j === i));
      shots.forEach((s, j) => s.classList.toggle('on', j === i));
    };
    tabs.forEach((t, i) => {
      t.addEventListener('pointerdown', () => select(i));
      t.addEventListener('click', () => select(i));
      t.addEventListener('keydown', (e) => {
        if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
        const n = (i + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length;
        tabs[n].focus(); select(n);
      });
    });
  });

  /* ---------- Galeria horizontal ---------- */
  const reel = $('#reel');
  const step = () => (reel.querySelector('.work')?.getBoundingClientRect().width || 400) + 24;
  document.querySelectorAll('[data-scroll]').forEach((b) => b.addEventListener('click', () => {
    reel.scrollBy({ left: Number(b.dataset.scroll) * step(), behavior: 'smooth' });
  }));
  reel.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); reel.scrollBy({ left: step(), behavior: 'smooth' }); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); reel.scrollBy({ left: -step(), behavior: 'smooth' }); }
  });

  /* ---------- Entradas (uma vez) ---------- */
  const root = document.documentElement;
  root.classList.add('js');
  requestAnimationFrame(() => root.classList.add('loaded'));
  if ('IntersectionObserver' in window) {
    const reveal = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('in'); reveal.unobserve(e.target); }
    }), { rootMargin: '0px 0px -10% 0px' });
    document.querySelectorAll('.rv, .clip, .viewer .frame').forEach((el) => reveal.observe(el));

    /* Índice de cases: marca o capítulo em leitura */
    const links = [...document.querySelectorAll('[data-case]')];
    const indicator = $('.case-indicator');
    const mark = (id) => {
      links.forEach((a) => a.toggleAttribute('aria-current', a.dataset.case === id));
      const a = links.find((l) => l.dataset.case === id);
      if (a && indicator) {
        indicator.style.transform = `translateY(${a.offsetTop}px)`;
        indicator.style.height = a.offsetHeight + 'px';
      }
    };
    const spy = new IntersectionObserver((entries) => entries.forEach((e) => { if (e.isIntersecting) mark(e.target.id); }),
      { rootMargin: '-45% 0px -50% 0px' });
    document.querySelectorAll('.chapter').forEach((c) => spy.observe(c));
    mark('intellicare');
  } else {
    document.querySelectorAll('.rv, .clip').forEach((el) => el.classList.add('in'));
  }
}

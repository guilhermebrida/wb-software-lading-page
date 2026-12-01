/*
 * ============================================================
 *  IDENTIDADE VISUAL — W/B Software
 *  Tudo o que define a marca está aqui. Edite e recarregue.
 * ============================================================
 *
 *  name / logo / tagline / status ... textos da marca
 *  contact / social ................. contato e redes (rodapé)
 *  theme ............................ tema padrão (chave de `themes`)
 *  themes ........................... estilos completos: fontes, cores, cantos
 *  accents .......................... cores extras oferecidas no painel
 *  showPanel ........................ false = esconde a engrenagem em produção
 */
window.BRAND = {
  name: 'W/B Software',
  // image: caminho do símbolo (deixe '' para usar o W/B desenhado em texto)
  logo: { image: 'assets/logo-wb.png', left: 'W', right: 'B', word: 'W/B Software', font: 'Montserrat', weight: 800 },
  tagline: 'Estúdio de engenharia de software',
  status: 'Agenda aberta para novos projetos',

  contact: {
    email: 'contato@wbsoftware.com.br',
    whatsapp: '5551995163495' // só números, com DDI e DDD
  },
  social: [
    { label: 'LinkedIn', url: '#' },
    { label: 'Instagram', url: '#' },
    { label: 'GitHub', url: '#' }
  ],

  showPanel: true,
  theme: 'tech',

  themes: {
    tech: {
      label: 'Tech',
      fonts: { display: 'Montserrat', body: 'Inter', mono: 'JetBrains Mono' },
      displayWeight: 800, displayTracking: '-0.045em', emStyle: 'normal',
      radiusBtn: '10px', radiusCard: '10px',
      colors: {
        bg: '#070708', fg: '#F2F2EE', muted: '#A3A3A0', faint: '#6B6B67',
        line: '#1E1E1F', line2: '#333335', surface: '#141415', surface2: '#262628',
        accent: '#B4F23A', onAccent: '#0A0A0A'
      }
    },
    editorial: {
      label: 'Editorial',
      fonts: { display: 'Instrument Serif', body: 'Inter Tight', mono: 'JetBrains Mono' },
      displayWeight: 400, displayTracking: '-0.03em', emStyle: 'italic',
      radiusBtn: '999px', radiusCard: '6px',
      colors: {
        bg: '#0E0E0C', fg: '#EDEAE4', muted: '#A8A49C', faint: '#6F6B63',
        line: '#22221F', line2: '#34332F', surface: '#161614', surface2: '#2A2A26',
        accent: '#B4F23A', onAccent: '#0E0E0C'
      }
    },
    claro: {
      label: 'Claro',
      fonts: { display: 'Space Grotesk', body: 'Inter', mono: 'JetBrains Mono' },
      displayWeight: 600, displayTracking: '-0.045em', emStyle: 'normal',
      radiusBtn: '8px', radiusCard: '8px',
      colors: {
        bg: '#F4F3EF', fg: '#121211', muted: '#55534D', faint: '#7D7B75',
        line: '#E0DED8', line2: '#CBC8C0', surface: '#FFFFFF', surface2: '#E9E7E1',
        accent: '#4D7C0F', onAccent: '#FFFFFF'
      }
    }
  },

  accents: [
    { name: 'Lima W/B', value: '#B4F23A' },
    { name: 'Ciano', value: '#22D3EE' },
    { name: 'Verde-água', value: '#2DD4BF' },
    { name: 'Lavanda', value: '#B8A4FF' },
    { name: 'Champanhe', value: '#E8C27A' },
    { name: 'Laranja', value: '#FF5B1F' },
    { name: 'Azul', value: '#7AA2FF' },
    { name: 'Rosa', value: '#FF7AB6' },
    { name: 'Lima escuro', value: '#4D7C0F' },
    { name: 'Azul escuro', value: '#2742D9' },
    { name: 'Gelo', value: '#F2F2EE' },
    { name: 'Grafite', value: '#121211' }
  ],

  displayFonts: ['Montserrat', 'Instrument Serif', 'Space Grotesk', 'Fraunces', 'Inter Tight']
};

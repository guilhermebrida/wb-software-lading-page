# W/B Software — site (direção "Eixo")

Site estático, sem build: HTML, CSS e JavaScript puro.

- **Local:** `npx serve .`
- **Publicar:** `npx vercel`

| Arquivo | O que editar |
|---|---|
| `brand.config.js` | **Identidade visual**: nome, logo, contato, redes, temas (fontes, cores, cantos), cores do painel, `showPanel` |
| `site.js` | **Conteúdo**: cases, telas, fluxos, trabalhos, serviços (camadas), etapas, stack. Fica tudo no objeto `DATA`, no topo do arquivo |
| `index.html` | Estrutura e textos fixos (títulos e parágrafos dos cases, sobre, contato) |
| `styles.css` | Layout e movimento. Todas as cores e fontes vêm de variáveis (`--bg`, `--fg`, `--a`, `--font-display`…) |
| `boot.js` / `brand.js` | Aplicam o tema e controlam o painel da engrenagem (não precisa mexer) |

Para trocar o estilo, use a engrenagem no canto. Quando gostar do resultado, clique em "Copiar configuração atual" e cole no `brand.config.js`.

Para colocar no ar sem a engrenagem, troque `showPanel` para `false`.

## Movimento

O site anima pouco e só onde ajuda a leitura:

- A barra do hero se desenha uma vez, a partir do centro.
- As seções entram uma vez, com leve desfoque.
- As imagens se revelam de baixo para cima.
- O índice dos cases acompanha o capítulo em leitura.

Tudo usa apenas `transform`, `opacity` e `clip-path`. Com `prefers-reduced-motion`, sobram só fades curtos.

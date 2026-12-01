# W/B Software — site (direção "Eixo")

Site estático em HTML, CSS e JavaScript puro, publicado pelo GitHub Pages em [wbsoftware.com.br](https://wbsoftware.com.br/).

Para testar localmente, execute `python -m http.server 8000` na raiz do repositório e acesse `http://localhost:8000/`.

| Arquivo | O que editar |
|---|---|
| `index.html` | Conteúdo, links, telas dos cases, metadados e dados estruturados |
| `brand.config.js` | Identidade visual, contato, redes sociais, temas e disponibilidade do painel |
| `styles.css` | Layout, estilos do tema padrão e movimento |
| `boot.js` / `brand.js` | Aplicação das preferências de marca, fontes e controles do painel |
| `site.js` | Abas dos cases, galeria horizontal, índice e animações de rolagem |
| `robots.txt` / `sitemap.xml` | Rastreamento e URL pública da página |

Ao alterar o nome, logo ou contato da marca, atualize também seus equivalentes em `index.html` para manter as informações coerentes no HTML inicial e nos dados estruturados.

A engrenagem permite testar temas, cores e fontes. Para reutilizar uma combinação, clique em "Copiar configuração atual" e aplique os valores em `brand.config.js`. Para esconder a engrenagem, defina `showPanel` como `false`.

## Movimento

A abertura aparece com texto e imagem visíveis desde a primeira pintura. As seções abaixo da abertura têm uma transição curta ao entrar na tela. O índice acompanha o case em leitura. A preferência por movimento reduzido desativa as entradas e a rolagem animada da galeria.

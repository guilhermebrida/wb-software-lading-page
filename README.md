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

## Google Analytics 4

O módulo `analytics.js` carrega a biblioteca oficial `gtag.js` de forma assíncrona para o fluxo `G-GFVNVREHRX`, após autorização. A coleta só é habilitada em HTTPS em `wbsoftware.com.br` e `www.wbsoftware.com.br`. O JavaScript é servido diretamente pelo GitHub Pages.

### Consentimento e dados

O Consent Mode v2 opera no modo básico. As quatro permissões começam negadas. Aceitar concede apenas `analytics_storage` e permite as métricas automáticas do GA4 e os eventos abaixo. Recusar mantém a tag bloqueada. A escolha fica em `localStorage` na chave `wb-analytics-consent-v1` e pode ser alterada em **Privacidade e cookies**, no rodapé. Revogar bloqueia a coleta imediatamente nesta página, descarta eventos em espera e remove os cookies do GA4 criados pela integração no host atual. Uma nova autorização na mesma página reutiliza a tag e a configuração existentes.

Os eventos personalizados usam identificadores estáticos. O GA4 recebe a URL canônica do host e apenas a origem do referenciador, sem parâmetros ou fragmentos. A configuração desativa os sinais do Google e a personalização de anúncios.

**Antes de publicar**, em **Administrador → Fluxos de dados → Web → Métricas otimizadas**, desligue **Cliques de saída**, **Pesquisa no site** e **Interações com formulário**. O rastreamento automático de links pode incluir URLs completas, como a do WhatsApp, e a pesquisa pode enviar termos presentes na URL. Revise possíveis tags ou destinos adicionais conectados à tag do Google. Mantenha as visualizações de página e, se desejar, as demais métricas otimizadas pertinentes. A configuração do fluxo é feita na propriedade do GA4.

### Eventos personalizados

| Evento | Quando dispara | Parâmetros |
|---|---|---|
| `contact_click` | CTA de contato na navegação, na abertura ou na seção de contato | `button_location`, `contact_method` |
| `case_view` | Primeira entrada do título de um case na área visível | `project_name`, `section_name` |
| `carousel_navigation` | Mudança de aba, escolha de outro case pelo índice ou mudança da posição ativa na galeria de trabalhos | `section_name`, `project_name`, `navigation_direction`, `slide_index` |
| `whatsapp_click` | Ativação do link de WhatsApp | `button_location`, `contact_method` |
| `email_click` | Ativação do link de e-mail | `button_location`, `contact_method` |
| `linkedin_click` | Ativação de um link do LinkedIn, se configurado em `BRAND.social` | `button_location` |
| `github_click` | Ativação de um link do GitHub, se configurado em `BRAND.social` | `button_location` |
| `project_click` | Ativação de um trabalho com link externo | `project_name`, `section_name` |
| `section_view` | Primeira entrada do título de uma seção na área visível | `section_name` |

Cada visualização é registrada uma vez por página, a partir de 75% do título visível abaixo da navegação, com a guia ativa e após aceitação. `slide_index` começa em 1. `navigation_direction` pode ser `next` ou `previous`. Um clique de e-mail ou WhatsApp gera o evento do canal e o evento geral de contato. A página atual está em português e não oferece troca de idioma.

### Validação no GA4

1. Abra uma sessão limpa em **Network** antes de acessar o domínio publicado. Filtre por `gtag/js` e `collect`. Verifique ausência de requisições antes da escolha e após recusar. Recarregue para conferir a persistência.
2. Abra **Privacidade e cookies** e aceite. Confirme uma requisição da biblioteca e confira os eventos no parâmetro `en` das requisições de coleta. Navegue pelos cases e abas, clique nos CTAs e volte a uma seção já medida para confirmar que a visualização não se repete.
3. Conecte o domínio no [Google Tag Assistant](https://tagassistant.google.com/). Na propriedade vinculada, abra **Administrador → DebugView**, selecione seu dispositivo de depuração e confira os eventos e parâmetros. Use **Relatórios → Tempo real** para verificar a recepção de eventos de uma sessão comum.
4. Revogue em **Privacidade e cookies** e repita as interações. Confirme que não saem novas requisições de coleta, que os cookies `wb_ga*` foram removidos e que a escolha permanece após recarregar. Repita o fluxo em uma tela móvel.

Para consultar parâmetros em relatórios, abra **Administrador → Exibição de dados → Definições personalizadas → Criar dimensão personalizada**. Use o escopo **Evento** e o nome exato de cada parâmetro que deseja analisar, como `project_name`, `section_name`, `button_location`, `contact_method` e `navigation_direction`. Para tratar `slide_index` como uma categoria, cadastre-o também como dimensão de evento. Aguarde o processamento após o cadastro.

Para marcar a intenção de contato como conversão, acesse **Administrador → Exibição de dados → Eventos** e marque `contact_click` como **evento principal**, ou use **Eventos principais → Novo evento principal** com esse nome. Para medir apenas ativações de um canal, escolha `email_click` e/ou `whatsapp_click`. Marcar tanto o evento geral quanto os de canal conta duas ações principais para um mesmo clique nesses canais.

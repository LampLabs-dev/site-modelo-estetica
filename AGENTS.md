# Instruções para agentes de IA

Site modelo para profissionais de estética e saúde em HTML, CSS e JavaScript puro (sem build, sem dependências).
Cada cliente é um clone deste repositório com seus próprios dados.
Os dados de demonstração são da Dra. Mariana Alves, profissional fictícia — nunca os apresente como reais.

## Onde ficam os dados

- **Todo** dado do cliente fica em `js/cliente.js` (`window.__CLIENTE__`). A referência completa dos campos está em `docs/CLIENTE.md` — leia antes de editar.
- `js/cliente.exemplo.js` é o esqueleto comentado; mantenha-o sincronizado se a estrutura mudar.
- Arquivos do cliente: `assets/img/` (foto, compartilhamento, favicon, ícone) e `assets/casos/` (antes e depois).
- **Duplicados à mão** (as redes sociais não executam JS):
  - bloco `PREENCHER POR CLIENTE` no `<head>` do `index.html` — mapeamento campo a campo em `docs/CLIENTE.md#meta-tags-no-indexhtml`;
  - domínio em `robots.txt` e `sitemap.xml`.

## Novo cliente — roteiro

1. Preencher `js/cliente.js` com os dados recebidos (estrutura em `js/cliente.exemplo.js`).
2. Colocar as imagens em `assets/` e apagar os arquivos da demo que não forem usados.
3. Gerar `favicon.ico` e `icon.png` (512×512) com a identidade do cliente.
4. Atualizar o bloco de meta tags do `index.html` com os mesmos valores do `cliente.js` (`og:image` com URL absoluta).
5. Trocar o domínio em `robots.txt` e `sitemap.xml`.
6. `node --check js/cliente.js`, abrir o site e seguir o checklist de `docs/CLIENTE.md`.
7. Buscar "Mariana", "Alves", "Moema", "dramarianaalves", "lamplabs-dev.github.io/site-modelo" e "000000" no projeto: não deve sobrar nada além da documentação.

## Ao cadastrar ou alterar dados

- Dados do cliente ficam em `js/cliente.js`, `assets/` e nos pontos duplicados acima. Não coloque dados em `css/` nem nos outros JS.
- Ao mudar `site.*`, `profissional.nomeCurto`, `profissional.nomeCompleto` ou `imagens.compartilhamento`, atualize também o bloco de meta tags do `index.html`.
- Caminhos relativos sem `/` inicial. WhatsApp só com dígitos, com DDI e DDD.
- Redes sociais em `redes` (`instagram`, `tiktok`) só com o `usuario` sem `@`; o link é montado pelo `site.js`. Rede nova: adicionar em `REDES` e em `ICONS` no `site.js` e documentar em `docs/CLIENTE.md`.
- Não invente registro profissional, resultados, links ou depoimentos: deixe vazio o que o cliente não informou ou esconda a seção.
- Textos de saúde: sem promessas absolutas de resultado (regras dos conselhos profissionais).
- Depois de editar, rode `node --check js/cliente.js` para pegar erro de sintaxe.

## Arquitetura (ao alterar código)

Scripts clássicos carregados no fim do `<body>`, nesta ordem (não são módulos ES, para funcionar abrindo o arquivo direto):

1. `js/cliente.js` — dados
2. `js/site.js` — preenche `<head>`, schema JSON-LD, ícones e todas as seções a partir de `[data-bind]`; ao terminar, marca `<html data-site-ready>` e dispara o evento `site:ready`
3. `js/main.js` — comportamento (menu, destaque da seção visível no menu, cabeçalho ao rolar, FAQ, comparador de antes e depois, mapa). `#topo` é o hero, destino do nome no cabeçalho

- Mapa do `#consultorio`: o iframe do Google Maps só é criado no clique em “Ver no mapa”. Não carregue o mapa direto na página (peso e rastreamento antes de o visitante pedir).
- Menu: vira botão (hambúrguer) até 900px, em `style.css` e no `matchMedia` do `main.js` — mude os dois juntos.

- Texto fixo novo no HTML: adicione `data-bind="..."` no elemento, o campo correspondente em `cliente.js` e o preenchimento em `site.js`, e documente em `docs/CLIENTE.md` e `cliente.exemplo.js`.
- `404.html` é autocontida (CSS inline, sem dados do cliente) — não depende de `css/` nem de `js/`.
- Acessibilidade: manter um único `<h1>` (título do hero), o link "Pular para o conteúdo", `alt` em toda imagem e `aria-label` nos links só com ícone.
- Cores: use as variáveis de `:root` em `css/style.css`; nunca hex fixo nos componentes.
- Caminhos sempre relativos (o site roda no GitHub Pages em subpasta). Mantenha o `.nojekyll`.

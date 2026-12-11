# Referência de dados — `js/cliente.js`

Todo o conteúdo do site vem de um único objeto, `window.__CLIENTE__`, definido em `js/cliente.js`.
Este documento descreve cada campo, o que ele controla na página e o que acontece quando fica vazio.

> `js/cliente.exemplo.js` é um esqueleto comentado com a mesma estrutura — use como ponto de partida para um cliente novo.

## Sumário

- [Convenções](#convenções)
- [`profissional`](#profissional)
- [`local`](#local)
- [`contato`](#contato)
- [`redes`](#redes)
- [`site`](#site)
- [`imagens`](#imagens)
- [`hero`](#hero)
- [`nav`](#nav)
- [`casos`](#casos)
- [`servicos`](#servicos)
- [`tecnica`](#tecnica)
- [`faq`](#faq)
- [`consultorio`](#consultorio)
- [`agendamento`](#agendamento)
- [Fora do `cliente.js`](#fora-do-clientejs)
- [Receitas](#receitas)
- [Checklist de entrega](#checklist-de-entrega)
- [Problemas comuns](#problemas-comuns)

---

## Convenções

| Regra | Detalhe |
|-------|---------|
| Formato | O arquivo é **JavaScript**, não JSON: aceita comentários `//` e vírgula no último item, mas qualquer erro de sintaxe derruba o site inteiro (aparece um aviso no canto da tela). |
| Caminhos | Relativos à raiz do site, **sem** `/` no início: `assets/casos/caso-1-antes.webp`. Isso mantém o site funcionando no GitHub Pages em subpasta. |
| Links | URLs completas, com `https://`. |
| WhatsApp | Só dígitos, com DDI e DDD: `5511999999999`. |
| HTML | Aceito apenas nos campos indicados (`sobreLead`, `faq[].resposta`). Nos demais, o texto é exibido como está. |
| Conteúdo de saúde | Sem promessas absolutas de resultado e sem fotos de pacientes sem autorização — regras dos conselhos profissionais (CFO, CFM…). |

---

## `profissional`

| Campo | Obrigatório | Onde aparece |
|-------|:-----------:|--------------|
| `nomeCompleto` | sim | Rodapé, meta `author`, schema |
| `nomeCurto` | sim | Marca no topo, cartão da foto, prévia do link (`og:site_name`) |
| `nomeHeroLinha1` / `nomeHeroLinha2` | não | Título do hero em duas linhas — só quando `hero.titulo` está vazio |
| `registroOrgao` / `registroNumero` | sim | Cartão da foto, seção Sobre, rodapé e schema. Ex.: `CRO-SP` / `123456` |
| `sobreLead` | sim | Primeiro parágrafo da seção Sobre. **Aceita HTML** (`<strong>`) |
| `sobreTexto` | não | Segundo parágrafo da seção Sobre |
| `foto` | não | Retrato no hero, 4:5 (800×1000, WebP — ver [Preparar imagens](#preparar-imagens)). Vazio = hero ocupa a largura toda, sem foto |
| `fotoAlt` | não | Descrição da foto. Vazio = “Retrato de {nomeCurto}” |

---

## `local`

| Campo | Onde aparece |
|-------|--------------|
| `regiao` | Linha acima do título no hero, ao lado da especialidade |
| `regiaoCurta` | Seção Sobre (Atendimento) e rodapé |
| `areaServed` | Schema (Google). Vazio = usa `regiaoCurta` |

---

## `contato`

| Campo | Obrigatório | Detalhe |
|-------|:-----------:|---------|
| `whatsapp` | sim | Só dígitos. Gera todos os links `wa.me` do site e o telefone do schema |
| `whatsappDisplay` | sim | Número formatado para exibição: `(11) 99999-9999` |

---

## `redes`

```js
"redes": [
  { "id": "instagram", "usuario": "dra.fulana" },
  { "id": "tiktok", "usuario": "dra.fulana" }
]
```

| Campo | Detalhe |
|-------|---------|
| `id` | `instagram` ou `tiktok`. Outros são ignorados |
| `usuario` | Sem `@`. Monta o link sozinho (`instagram.com/usuario/`, `tiktok.com/@usuario`) e aparece como `@usuario` na seção Sobre |
| `url` | Opcional. Só quando o link for diferente do padrão |

- Cada rede aparece na seção **Sobre** (com o `@usuario`), no **rodapé** (ícone + nome) e no schema (`sameAs`, que ajuda o Google a ligar os perfis à profissional).
- A ordem da lista é a ordem na tela.
- Rede sem `usuario` nem `url`, ou `"redes": []`, não aparece em lugar nenhum.

---

## `site`

| Campo | Obrigatório | Uso |
|-------|:-----------:|-----|
| `dominio` | sim* | Canonical, `og:url`, schema e URL absoluta da imagem de compartilhamento. Com `/` no fim |
| `titulo` | não | Título da aba e de compartilhamento. Vazio = `profissional.nomeCurto` |
| `descricao` | sim | Meta description (Google). Ideal: 120–160 caracteres |
| `descricaoCompartilhamento` | não | Texto da prévia no WhatsApp/X/Facebook. Vazio = usa `descricao` |
| `schemaType` | não | Tipo [schema.org](https://schema.org/LocalBusiness): `Dentist`, `Physician`, `BeautySalon`, `HealthAndBeautyBusiness`… Padrão `Dentist` |
| `schemaDescricao` | não | Descrição no schema |
| `medicalSpecialty` | não | Especialidade no schema. Padrão `CosmeticDentistry` |

\* Sem domínio o site funciona, mas canonical e schema ficam incompletos.

> Os campos de `site` (e `imagens.compartilhamento`) também precisam ser copiados para o `<head>` do `index.html` — ver [Meta tags no `index.html`](#meta-tags-no-indexhtml).

---

## `imagens`

| Campo | Formato recomendado | Onde aparece |
|-------|---------------------|--------------|
| `compartilhamento` | JPG, 1200×630 | Prévia ao compartilhar o link |
| `favicon` | ICO (16, 32 e 48 px) | Aba do navegador |
| `appleIcon` | PNG, 512×512 | Atalho no celular |

Campos vazios mantêm a imagem padrão do `index.html`.

---

## `hero`

| Campo | Detalhe |
|-------|---------|
| `titulo` | Título principal (`<h1>`). Vazio = nome da profissional em duas linhas (`nomeHeroLinha1/2`) |
| `especialidade` | Texto pequeno acima do título, antes da região. Vazio = só a região |
| `lead` | Frase abaixo do título |
| `destaques` | Lista curta de tratamentos em destaque. Lista vazia = some |

O botão principal abre o WhatsApp com `agendamento.whatsappMsg`.

---

## `nav`

```js
"nav": [
  { "href": "#casos", "label": "Casos" },
  { "href": "#agendar", "label": "Agendar", "cta": true }
]
```

- Ordem da lista = ordem do menu.
- `"cta": true` deixa o item com aparência de botão.
- Ao esconder uma seção (`casos`, `tecnica`), tire o link dela daqui.

---

## `casos`

```js
{
  "antes": "assets/casos/caso-1-antes.webp",
  "depois": "assets/casos/caso-1-depois.webp",
  "alt": "sorriso de paciente com lentes de porcelana",
  "label": "Lentes de porcelana",
  "nota": "Dentes alinhados, cor uniforme e formato harmônico",
  "width": 510,
  "height": 355
}
```

| Campo | Detalhe |
|-------|---------|
| `titulo` / `intro` | Cabeçalho da seção |
| `proporcao` | Opcional. Proporção das imagens no grid, ex.: `"2 / 1"` |
| `itens[].antes` / `depois` | Com os dois = comparador arrastável |
| `itens[].imagem` | Usado quando não há antes/depois = foto simples |
| `itens[].alt` | Descrição. No comparador vira “Antes: …” e “Depois: …” |
| `itens[].label` / `nota` | Título e legenda abaixo da imagem |
| `itens[].width` / `height` | Tamanho real da imagem, evita “pulo” no carregamento. Padrão 1600 |

`"itens": []` esconde a seção. Antes e depois de um caso devem ter o **mesmo tamanho e enquadramento**.

---

## `servicos`

| Campo | Detalhe |
|-------|---------|
| `titulo` | Título da seção |
| `itens[].titulo` / `texto` | Nome e descrição do serviço |
| `itens[].icone` | `brilho`, `sorriso`, `dente`, `escudo`, `mensagem`, `objetivo`, `calendario`, `registro`, `local`. Desconhecido = `brilho` |
| `itens[].linkLabel` | Texto do link do card |
| `itens[].whatsappMsg` | Mensagem já escrita ao abrir o WhatsApp pelo card |

---

## `tecnica`

Seção escura de destaque (técnica, equipamento ou diferencial).

| Campo | Detalhe |
|-------|---------|
| `visivel` | `false` esconde a seção |
| `eyebrow` / `titulo` / `lead` / `texto` | Textos da seção |
| `ctaLabel` / `whatsappMsg` | Botão para o WhatsApp |
| `midia` | `null` = sem coluna de mídia. `src` vazio = espaço reservado “Foto ou vídeo” |
| `midia.tipo` | `"foto"` ou `"video"` (MP4 mudo, em loop, com `poster` opcional) |
| `midia.alt` | Descrição da foto ou do vídeo |

---

## `faq`

| Campo | Detalhe |
|-------|---------|
| `titulo` / `intro` | Cabeçalho da seção |
| `itens[].pergunta` / `resposta` | Resposta **aceita HTML** |
| `itens[].aberto` | `true` = começa aberta. Só uma fica aberta por vez |
| `itens[].incluirWhatsappNaResposta` | Começa a resposta com “Pelo WhatsApp (número)” com link |

---

## `consultorio`

Seção “O consultório”, entre as dúvidas e o agendamento: fotos do espaço, endereço, horários e mapa.

```js
"consultorio": {
  "titulo": "O consultório",
  "intro": "Frase curta sobre o espaço.",
  "endereco": { "rua": "Av. Exemplo, 123 · sala 4", "bairro": "Moema", "cidade": "São Paulo", "uf": "SP", "cep": "04077-000" },
  "mapaBusca": "",
  "referencia": "A 5 minutos do Metrô Moema.",
  "horarios": [{ "dias": "Segunda a sexta", "horas": "9h às 19h" }],
  "estacionamento": "Estacionamento no prédio.",
  "fotos": [{ "src": "assets/img/espaco-1.webp", "alt": "…", "legenda": "Recepção", "width": 800, "height": 600 }],
  "visivel": true
}
```

| Campo | Detalhe |
|-------|---------|
| `visivel` | `false` esconde a seção (tire também `#consultorio` do `nav`) |
| `titulo` / `intro` | Cabeçalho. Ex.: “O estúdio”, “Onde atendo” |
| `endereco.rua` | Rua, número e sala. **Vazio** = mostra só bairro e cidade, sem mapa e sem “Como chegar” (quem atende em casa ou não quer expor o endereço) |
| `endereco.bairro` / `cidade` / `uf` / `cep` | `cep` é opcional. Também vão para o Google (schema `PostalAddress`) |
| `mapaBusca` | Opcional. O que o Google Maps procura; vazio = monta a partir do endereço. Use o nome da clínica como aparece no Google Maps quando ela tiver perfil lá |
| `referencia` | Opcional. Metrô, ponto de referência, andar |
| `horarios` | Opcional. Lista de `{ "dias", "horas" }` |
| `estacionamento` | Opcional |
| `fotos` | Até 3 fotos do espaço (recepção, sala, espera). `[]` esconde a galeria. No celular viram um carrossel |

O mapa do Google **só carrega quando o visitante toca em “Ver no mapa”**: até lá a página não faz nenhuma chamada ao Google (mais leve e sem rastreamento). O botão “Como chegar” abre a rota no Google Maps (ou no app, no celular).

---

## `agendamento`

| Campo | Onde aparece |
|-------|--------------|
| `titulo` / `texto` | Seção final de agendamento |
| `passos` | Lista de 3 passos. Cada item pode ser texto ou `{ "texto": "...", "icone": "calendario" }` |
| `nota` | Texto ao lado do botão |
| `whatsappMsg` | Mensagem dos botões principais (hero, agendamento e botão flutuante) |
| `rodapeNota` | Linha de aviso no rodapé |

---

## Fora do `cliente.js`

Três lugares repetem dados do cliente e são editados à mão. Todos os outros arquivos ficam intactos.

### Meta tags no `index.html`

WhatsApp, Instagram, Facebook, X e LinkedIn **não executam JavaScript**: a prévia de um link compartilhado (título, texto e imagem) vem do HTML puro. Por isso o bloco entre `PREENCHER POR CLIENTE` e `FIM DO BLOCO POR CLIENTE`, no `<head>` do `index.html`, precisa ter os mesmos valores do `cliente.js`.

| Tag no `index.html` | Valor (de `js/cliente.js`) |
|---------------------|----------------------------|
| `<title>`, `og:title`, `twitter:title` | `site.titulo` |
| `description` | `site.descricao` |
| `og:description`, `twitter:description` | `site.descricaoCompartilhamento` |
| `author` | `profissional.nomeCompleto` |
| `canonical`, `og:url` | `site.dominio` |
| `og:site_name`, `og:image:alt`, `twitter:image:alt` | `profissional.nomeCurto` |
| `og:image`, `twitter:image` | `site.dominio` + `imagens.compartilhamento` (URL absoluta, ex.: `https://dominio.com.br/assets/img/og.jpg`) |

Regras:

- Aspas duplas dentro do texto viram `&quot;`.
- Se a imagem de compartilhamento não for 1200×630, ajuste `og:image:width` e `og:image:height`.

Depois de abrir, o `site.js` reaplica esses valores a partir do `cliente.js`; se os dois divergirem, o navegador mostra o do `cliente.js` e as redes sociais mostram o do `index.html`.

### `robots.txt` e `sitemap.xml`

Trocar o domínio da demo (`https://lamplabs-dev.github.io/site-modelo-estetica/`) por `site.dominio` nos dois arquivos.

---

## Receitas

### Preparar imagens

Nunca suba a foto original (do celular ou da câmera): redimensione e comprima antes.

| Imagem | Arquivo | Tamanho | Peso máximo |
|--------|---------|---------|-------------|
| Foto da profissional | `assets/img/profissional.webp` | 800×1000 (4:5) | 150 KB |
| Foto do destaque (`tecnica.midia`) | `assets/img/tecnica.webp` | 800×1000 (4:5); no celular vira 4:3, então deixe o assunto no centro | 150 KB |
| Casos (antes e depois) | `assets/casos/*.webp` | Até 1600 px de largura | 100 KB cada |
| Fotos do espaço (`consultorio.fotos`) | `assets/img/espaco-*.webp` | 800×600 (4:3) ou 720×960 (retrato); o recorte é automático, deixe o assunto no centro | 100 KB cada |
| Compartilhamento | `assets/img/og.jpg` | 1200×630 | 200 KB |
| Favicon | `assets/img/favicon.ico` | 16, 32 e 48 px | 20 KB |
| Ícone | `assets/img/icon.png` | 512×512 | 100 KB |

**Sem instalar nada:** abra a imagem no [Squoosh](https://squoosh.app), ajuste o tamanho em *Resize*, escolha *WebP* com qualidade ~80 e baixe.

**Com Python** (`pip install pillow`), na raiz do projeto:

```bash
# Foto da profissional: recorta em 4:5 (puxando para o rosto) e salva em WebP
python -c "from PIL import Image, ImageOps as O; im=O.exif_transpose(Image.open('foto-original.jpg')).convert('RGB'); O.fit(im,(800,1000),Image.LANCZOS,centering=(0.5,0.4)).save('assets/img/profissional.webp',quality=82,method=6)"

# Caso: só reduz (mantém a proporção) e salva em WebP
python -c "from PIL import Image; im=Image.open('antes-original.jpg').convert('RGB'); im.thumbnail((1600,1600)); im.save('assets/casos/caso-3-antes.webp',quality=80,method=6)"
```

Depois, confira `width` e `height` do caso em `casos.itens` com o tamanho final da imagem.

### Adicionar um caso de antes e depois

1. Salve as duas imagens em `assets/casos/` com o mesmo tamanho e enquadramento (WebP).
2. Copie um item de `casos.itens`, troque os caminhos, `alt`, `label`, `nota`, `width` e `height`.

### Esconder uma seção

- Casos: `"casos": { ..., "itens": [] }`.
- Destaque: `"tecnica": { ..., "visivel": false }`.
- Consultório: `"consultorio": { ..., "visivel": false }`.
- Em todos, tire o link correspondente de `nav`.

### Trocar a cor do site

As cores ficam nas variáveis de `:root` no topo de `css/style.css` (`--rose`, `--rose-deep`, `--porcelain`…). Atualize também o `theme-color` do `index.html` e do `404.html`.

---

## Checklist de entrega

- [ ] `profissional`, `local`, `contato`, `redes` e `site` preenchidos; nenhum dado da demo (Dra. Mariana Alves, Moema, “000000”, “dramarianaalves.demo”) sobrando
- [ ] Links de Instagram e TikTok abertos e conferidos
- [ ] Endereço, horários e fotos do consultório conferidos; “Ver no mapa” e “Como chegar” apontam para o lugar certo
- [ ] Registro profissional conferido com o cliente
- [ ] `site.dominio` com a URL final
- [ ] Foto, casos e imagem de compartilhamento trocados; `favicon.ico` e `icon.png` com a identidade do cliente
- [ ] Imagens dentro dos tamanhos e pesos de [Preparar imagens](#preparar-imagens)
- [ ] Imagens da demo que não são usadas apagadas de `assets/`
- [ ] Bloco de meta tags do `index.html` igual ao `cliente.js` (título, descrições, domínio, imagem com URL absoluta)
- [ ] Domínio atualizado em `robots.txt` e `sitemap.xml`
- [ ] Site aberto localmente sem aviso de erro e sem imagem quebrada
- [ ] Todos os botões de WhatsApp abrem a conversa certa, com a mensagem certa
- [ ] Prévia de compartilhamento testada após publicar (ex.: colando o link no WhatsApp)

---

## Problemas comuns

| Sintoma | Causa provável |
|---------|----------------|
| Aviso “Não foi possível carregar os dados da clínica” | Erro de sintaxe em `js/cliente.js` (vírgula ou aspas faltando). Abra o console do navegador (F12) para ver a linha |
| Página em branco abaixo do topo | Mesmo caso acima — o conteúdo só aparece depois que o `cliente.js` é lido |
| Uma seção não aparece | `casos.itens` vazio, `tecnica.visivel: false` ou `consultorio.visivel: false` |
| Mapa sem pino ou no lugar errado | `consultorio.mapaBusca` vago; use o nome da clínica no Google Maps ou o endereço completo |
| Imagem quebrada | Caminho errado ou com `/` no início; nome do arquivo com maiúscula diferente (o servidor diferencia) |
| Comparador “desalinhado” | Antes e depois com tamanhos ou enquadramentos diferentes |
| WhatsApp abre número errado | `contato.whatsapp` com espaços, traços ou sem o `55` |
| Prévia do WhatsApp sem imagem ou com dados da demo | Bloco de meta tags do `index.html` não atualizado, `og:image` sem URL absoluta, ou cache do WhatsApp (teste com `?v=2` no fim do link) |

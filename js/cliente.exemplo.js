// Exemplo de preenchimento — copie para js/cliente.js e adapte.
//
// Regras gerais:
// - Caminhos de imagem são relativos à raiz do site (ex.: "assets/casos/caso-1-antes.webp").
// - WhatsApp só com dígitos, com DDI e DDD: "5511999999999".
// - Não invente dados: o que o cliente não informou fica vazio ("") ou a seção é escondida.
// - Referência completa dos campos: docs/CLIENTE.md.
window.__CLIENTE__ = {
  "profissional": {
    "nomeCompleto": "Dra. Nome Completo",      // rodapé, meta author e schema
    "nomeCurto": "Dra. Nome Sobrenome",        // topo, cartão da foto e prévia do link
    "nomeHeroLinha1": "Dra. Nome",             // usados só quando hero.titulo fica vazio
    "nomeHeroLinha2": "Sobrenome",
    "registroOrgao": "CRO-SP",                 // conselho + UF (CRO, CRM, COREN…)
    "registroNumero": "000000",
    "sobreLead": "A <strong translate=\"no\">Dra. Nome Completo</strong> é dentista com foco em odontologia estética.", // aceita HTML
    "sobreTexto": "Atendimento com precisão técnica e atenção aos detalhes.",
    "foto": "assets/img/profissional.webp",    // retrato 4:5 (800×1000, WebP, até ~150 KB). Vazio = hero sem foto
    "fotoAlt": "Retrato da Dra. Nome Sobrenome"
  },
  "local": {
    "regiao": "Bairro — Cidade",               // linha acima do título no hero
    "regiaoCurta": "Bairro, Cidade",           // seção Sobre e rodapé
    "areaServed": "Bairro, Cidade"             // schema (Google)
  },
  "contato": {
    "whatsapp": "5511999999999",
    "whatsappDisplay": "(11) 99999-9999"
  },
  // ids aceitos: instagram, tiktok. Ordem da lista = ordem na seção Sobre e no rodapé.
  // "usuario" sem @ já monta o link; "url" só se o endereço for diferente do padrão.
  // Rede sem usuário (ou fora da lista) não aparece.
  "redes": [
    { "id": "instagram", "usuario": "usuario" },
    { "id": "tiktok", "usuario": "usuario" }
  ],
  "site": {
    "dominio": "https://seudominio.com.br/",   // URL final, com "/" no fim
    "titulo": "Dra. Nome Sobrenome | Odontologia estética",
    "descricao": "Odontologia estética com atendimento personalizado. Agende sua avaliação pelo WhatsApp.", // Google, 120–160 caracteres
    "descricaoCompartilhamento": "Atendimento personalizado em odontologia estética.", // WhatsApp, X, etc.
    "schemaType": "Dentist",                   // tipo schema.org: Dentist, Physician, BeautySalon…
    "schemaDescricao": "Dentista com foco em odontologia estética.",
    "medicalSpecialty": "CosmeticDentistry"
  },
  "imagens": {
    "compartilhamento": "assets/img/og.jpg",   // prévia ao compartilhar o link (1200×630)
    "favicon": "assets/img/favicon.ico",
    "appleIcon": "assets/img/icon.png"         // 512×512
  },
  "hero": {
    "titulo": "Sorrisos naturais, planejados em cada detalhe", // vazio = nome em duas linhas
    "especialidade": "Odontologia estética",
    "lead": "Frase curta sobre o atendimento.",
    "destaques": ["Tratamento 1", "Tratamento 2", "Tratamento 3"] // lista vazia = some
  },
  // Itens do menu. "cta": true = botão destacado.
  "nav": [
    { "href": "#casos", "label": "Casos" },
    { "href": "#servicos", "label": "Serviços" },
    { "href": "#tecnica", "label": "Destaque" },
    { "href": "#sobre", "label": "Sobre" },
    { "href": "#faq", "label": "Dúvidas" },
    { "href": "#consultorio", "label": "Consultório" },
    { "href": "#agendar", "label": "Agendar", "cta": true }
  ],
  // "itens": [] esconde a seção (tire também "#casos" do nav).
  // Com "antes" e "depois" = comparador arrastável; só "imagem" = foto simples.
  "casos": {
    "titulo": "Casos",
    "intro": "Arraste a barra para comparar o antes e o depois.",
    "proporcao": "2 / 1",                      // opcional; proporção das imagens
    "itens": [
      {
        "antes": "assets/casos/caso-1-antes.svg",
        "depois": "assets/casos/caso-1-depois.svg",
        "alt": "Caso clínico 1 — substitua estas imagens",
        "label": "Tratamento 1",
        "nota": "Descreva o resultado em uma linha",
        "width": 1600,
        "height": 1600
      }
    ]
  },
  // Ícones: brilho, sorriso, dente, escudo, mensagem, objetivo, calendario, registro, local.
  "servicos": {
    "titulo": "Serviços",
    "itens": [
      {
        "titulo": "Serviço 1",
        "icone": "dente",
        "texto": "Descreva o serviço, para quem é indicado e o diferencial do atendimento.",
        "linkLabel": "Falar sobre este serviço",
        "whatsappMsg": "Olá! Tenho interesse no serviço 1." // mensagem já escrita no WhatsApp
      }
    ]
  },
  // "visivel": false esconde a seção (tire também "#tecnica" do nav).
  // "midia": null = sem coluna de mídia; "src": "" = espaço reservado "Foto ou vídeo".
  "tecnica": {
    "eyebrow": "Destaque",
    "titulo": "Técnica ou diferencial",
    "lead": "Resumo em uma frase do que diferencia o atendimento.",
    "texto": "Texto de apoio curto. Explique o benefício sem promessas absolutas.",
    "ctaLabel": "Tirar dúvidas no WhatsApp",
    "whatsappMsg": "Olá! Quero saber mais sobre o diferencial do atendimento.",
    "midia": {
      "tipo": "foto",                          // "foto" ou "video" (mp4 mudo, em loop)
      "src": "",
      "alt": ""
    },
    "visivel": true
  },
  "faq": {
    "titulo": "Dúvidas",
    "intro": "Detalhes do seu caso são esclarecidos na avaliação.",
    "itens": [
      {
        "pergunta": "Como funciona a avaliação?",
        "resposta": "Resposta curta.",         // aceita HTML
        "aberto": true                         // começa aberta
      },
      {
        "pergunta": "Como agendar?",
        "resposta": "Informe o tratamento de interesse e combine o horário.",
        "incluirWhatsappNaResposta": true      // começa com "Pelo WhatsApp (11) 9…"
      }
    ]
  },
  // "visivel": false esconde a seção (tire também "#consultorio" do nav).
  // "rua" vazia = mostra só bairro e cidade, sem mapa (quem atende em casa).
  "consultorio": {
    "titulo": "O consultório",
    "intro": "Frase curta sobre o espaço.",
    "endereco": {
      "rua": "",                               // "Av. Exemplo, 123 · sala 4"
      "bairro": "",
      "cidade": "",
      "uf": "",
      "cep": ""                                // opcional
    },
    "mapaBusca": "",                           // opcional: nome no Google Maps; vazio = usa o endereço
    "referencia": "",                          // opcional: "A 5 minutos do metrô"
    "horarios": [
      { "dias": "Segunda a sexta", "horas": "9h às 18h" }
    ],
    "estacionamento": "",                      // opcional
    "fotos": [                                 // até 3; [] esconde a galeria
      { "src": "assets/img/espaco-1.webp", "alt": "", "legenda": "Recepção", "width": 800, "height": 600 }
    ],
    "visivel": true
  },
  "agendamento": {
    "titulo": "Agende pelo WhatsApp",
    "texto": "Conte o que você busca e tire as primeiras dúvidas.",
    "passos": ["Envie uma mensagem", "Conte seu objetivo", "Combine a avaliação"],
    "nota": "Endereço e horário confirmados no contato.",
    "whatsappMsg": "Olá! Gostaria de agendar uma avaliação.", // botões principais e flutuante
    "rodapeNota": "Agendamentos pelo WhatsApp."
  }
};

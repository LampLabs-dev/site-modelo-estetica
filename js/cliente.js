// Dados da clínica — edite este arquivo para cada cliente.
// Campos e regras explicados em docs/CLIENTE.md; esqueleto comentado em js/cliente.exemplo.js.
// Demo: Dra. Mariana Alves é uma profissional fictícia; registro, telefone e endereço não são reais.
window.__CLIENTE__ = {
  "profissional": {
    "nomeCompleto": "Dra. Mariana Alves",
    "nomeCurto": "Dra. Mariana Alves",
    "nomeHeroLinha1": "Dra. Mariana",
    "nomeHeroLinha2": "Alves",
    "registroOrgao": "CRO-SP",
    "registroNumero": "000000",
    "sobreLead": "A <strong translate=\"no\">Dra. Mariana Alves</strong> é cirurgiã-dentista com mais de 10 anos de experiência em odontologia estética e reabilitação do sorriso.",
    "sobreTexto": "Cada tratamento começa com uma conversa e um planejamento individual: o objetivo é um resultado natural, que combine com o rosto e com a rotina de quem sorri.",
    "foto": "assets/img/profissional.webp",
    "fotoAlt": "Retrato da Dra. Mariana Alves, de jaleco branco, sorrindo"
  },
  "local": {
    "regiao": "Moema — São Paulo",
    "regiaoCurta": "Moema, São Paulo",
    "areaServed": "Moema, São Paulo"
  },
  "contato": {
    "whatsapp": "5511999999999",
    "whatsappDisplay": "(11) 99999-9999"
  },
  "redes": [
    { "id": "instagram", "usuario": "dramarianaalves.demo" },
    { "id": "tiktok", "usuario": "dramarianaalves.demo" }
  ],
  "site": {
    "dominio": "https://lamplabs-dev.github.io/site-modelo-estetica/",
    "titulo": "Dra. Mariana Alves | Odontologia estética em Moema",
    "descricao": "Lentes de porcelana, clareamento e harmonização do sorriso em Moema, São Paulo. Planejamento individual e agendamento pelo WhatsApp.",
    "descricaoCompartilhamento": "Odontologia estética com planejamento individual. Agende sua avaliação pelo WhatsApp.",
    "schemaType": "Dentist",
    "schemaDescricao": "Cirurgiã-dentista com foco em odontologia estética e reabilitação do sorriso.",
    "medicalSpecialty": "CosmeticDentistry"
  },
  "imagens": {
    "compartilhamento": "assets/img/og.jpg",
    "favicon": "assets/img/favicon.ico",
    "appleIcon": "assets/img/icon.png"
  },
  "hero": {
    "titulo": "Sorrisos naturais, planejados em cada detalhe",
    "especialidade": "Odontologia estética",
    "lead": "Lentes, clareamento e harmonização com planejamento digital e um cuidado que começa na primeira conversa.",
    "destaques": [
      "Lentes de porcelana",
      "Clareamento",
      "Harmonização do sorriso"
    ]
  },
  "nav": [
    { "href": "#casos", "label": "Casos" },
    { "href": "#servicos", "label": "Serviços" },
    { "href": "#tecnica", "label": "Planejamento" },
    { "href": "#sobre", "label": "Sobre" },
    { "href": "#faq", "label": "Dúvidas" },
    { "href": "#consultorio", "label": "Consultório" },
    { "href": "#agendar", "label": "Agendar", "cta": true }
  ],
  "casos": {
    "titulo": "Casos",
    "intro": "Resultados de tratamentos realizados no consultório. Arraste a barra para comparar o antes e o depois.",
    "proporcao": "2 / 1",
    "itens": [
      {
        "antes": "assets/casos/caso-1-antes.webp",
        "depois": "assets/casos/caso-1-depois.webp",
        "alt": "sorriso de paciente com lentes de porcelana",
        "label": "Lentes de porcelana",
        "nota": "Dentes alinhados, cor uniforme e formato harmônico",
        "width": 510,
        "height": 355
      },
      {
        "antes": "assets/casos/caso-2-antes.webp",
        "depois": "assets/casos/caso-2-depois.webp",
        "alt": "lábios de paciente com preenchimento labial",
        "label": "Preenchimento labial",
        "nota": "Mais volume e contorno definido, com aspecto natural",
        "width": 996,
        "height": 440
      }
    ]
  },
  "servicos": {
    "titulo": "Serviços",
    "itens": [
      {
        "titulo": "Lentes de porcelana",
        "icone": "dente",
        "texto": "Lâminas finas que corrigem cor, formato e pequenos desalinhamentos com desgaste mínimo. O desenho é planejado e aprovado antes de qualquer etapa.",
        "linkLabel": "Falar sobre lentes",
        "whatsappMsg": "Olá, Dra. Mariana! Tenho interesse em lentes de porcelana."
      },
      {
        "titulo": "Clareamento dental",
        "icone": "brilho",
        "texto": "Clareamento de consultório, caseiro ou combinado, com acompanhamento para controlar a sensibilidade e manter o resultado.",
        "linkLabel": "Falar sobre clareamento",
        "whatsappMsg": "Olá, Dra. Mariana! Tenho interesse em clareamento dental."
      },
      {
        "titulo": "Harmonização do sorriso",
        "icone": "sorriso",
        "texto": "Preenchimento labial e ajustes de contorno que equilibram lábios, gengiva e dentes, sempre respeitando as proporções do rosto.",
        "linkLabel": "Falar sobre harmonização",
        "whatsappMsg": "Olá, Dra. Mariana! Tenho interesse em harmonização do sorriso."
      }
    ]
  },
  "tecnica": {
    "eyebrow": "Planejamento digital",
    "titulo": "Veja o novo sorriso antes de começar",
    "lead": "Fotos e escaneamento viram uma simulação do resultado, ajustada junto com você.",
    "texto": "O planejamento digital orienta cada etapa do tratamento e ajuda a alinhar expectativas. O resultado final depende da avaliação clínica de cada caso.",
    "ctaLabel": "Tirar dúvidas no WhatsApp",
    "whatsappMsg": "Olá, Dra. Mariana! Quero saber mais sobre o planejamento digital do sorriso.",
    "midia": {
      "tipo": "foto",
      "src": "assets/img/tecnica.webp",
      "alt": "Sorriso natural e harmônico após tratamento estético"
    },
    "visivel": true
  },
  "faq": {
    "titulo": "Dúvidas",
    "intro": "Detalhes do seu caso são esclarecidos na avaliação.",
    "itens": [
      {
        "pergunta": "Como funciona a avaliação?",
        "resposta": "Na avaliação presencial conversamos sobre o seu objetivo, analisamos o caso com fotos e exame clínico e apresentamos o plano de tratamento com prazos e valores.",
        "aberto": true
      },
      {
        "pergunta": "As lentes de porcelana desgastam os dentes?",
        "resposta": "Na maioria dos casos o preparo é mínimo ou nenhum. A indicação depende da posição e da cor dos dentes e é definida na avaliação."
      },
      {
        "pergunta": "Os resultados ficam naturais?",
        "resposta": "O planejamento é individualizado, com foco em equilíbrio e naturalidade para o seu rosto e o seu sorriso."
      },
      {
        "pergunta": "Como agendar?",
        "resposta": "Informe o tratamento de interesse e combine o melhor horário.",
        "incluirWhatsappNaResposta": true
      }
    ]
  },
  "consultorio": {
    "titulo": "O consultório",
    "intro": "Um espaço reservado e tranquilo em Moema, pensado para você se sentir à vontade do início ao fim.",
    "endereco": {
      "rua": "Av. Moema, 000 · sala 00",
      "bairro": "Moema",
      "cidade": "São Paulo",
      "uf": "SP",
      "cep": ""
    },
    "mapaBusca": "Avenida Moema, Moema, São Paulo - SP",
    "referencia": "A poucos minutos a pé do Metrô Moema (Linha 5-Lilás).",
    "horarios": [
      { "dias": "Segunda a sexta", "horas": "9h às 19h" },
      { "dias": "Sábado", "horas": "9h às 13h" }
    ],
    "estacionamento": "Estacionamento conveniado no prédio.",
    "fotos": [
      {
        "src": "assets/img/espaco-consultorio.webp",
        "alt": "Sala de atendimento com cadeira odontológica rosa clara e janela ampla",
        "legenda": "Sala de atendimento",
        "width": 720,
        "height": 960
      },
      {
        "src": "assets/img/espaco-recepcao.webp",
        "alt": "Recepção com balcão de madeira clara, luminárias douradas e plantas",
        "legenda": "Recepção",
        "width": 800,
        "height": 600
      },
      {
        "src": "assets/img/espaco-espera.webp",
        "alt": "Poltrona clara ao lado de uma mesa com flores secas, na sala de espera",
        "legenda": "Sala de espera",
        "width": 800,
        "height": 600
      }
    ],
    "visivel": true
  },
  "agendamento": {
    "titulo": "Agende sua avaliação",
    "texto": "O agendamento é feito direto com a equipe da Dra. Mariana. Conte o que você busca e tire as primeiras dúvidas.",
    "passos": [
      "Envie uma mensagem",
      "Conte seu objetivo",
      "Combine a avaliação"
    ],
    "nota": "Consultório em Moema, perto do Metrô Moema.",
    "whatsappMsg": "Olá, Dra. Mariana! Gostaria de agendar uma avaliação.",
    "rodapeNota": "Agendamentos pelo WhatsApp."
  }
};

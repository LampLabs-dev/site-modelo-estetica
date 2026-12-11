(() => {
  const ICONS = {
    brilho:
      '<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/><path d="M19 3v4M17 5h4"/>',
    sorriso:
      '<circle cx="12" cy="12" r="9"/><path d="M8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01"/>',
    dente:
      '<path d="M7 3C4.8 3 3 4.8 3 7c0 3 1.5 5 2 8 .4 2.5 1 6 2.5 6s2-3 2.5-5c.3-1 .7-1.5 2-1.5s1.7.5 2 1.5c.5 2 1 5 2.5 5s2.1-3.5 2.5-6c.5-3 2-5 2-8 0-2.2-1.8-4-4-4-1.8 0-3 1-5 1S8.8 3 7 3z"/>',
    escudo: '<path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z"/><path d="M9 12l2 2 4-4"/>',
    mensagem: '<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/>',
    objetivo: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
    calendario: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    registro: '<circle cx="12" cy="9" r="6"/><path d="M8.5 14L7 21l5-2.5 5 2.5-1.5-7"/>',
    local: '<path d="M12 21s-7-6.1-7-11a7 7 0 0 1 14 0c0 4.9-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',
    relogio: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    rota: '<circle cx="6" cy="19" r="2"/><circle cx="18" cy="5" r="2"/><path d="M8 19h7.5a3.5 3.5 0 0 0 0-7h-7a3.5 3.5 0 0 1 0-7H16"/>',
    carro:
      '<path d="M5 17h14M6 17v2M18 17v2M4 13l2-5.5A2 2 0 0 1 7.9 6h8.2a2 2 0 0 1 1.9 1.5L20 13v4H4z"/><path d="M7.5 13.5h.01M16.5 13.5h.01"/>',
    instagram:
      '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/>',
    tiktok: '<path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5"/><path d="M14 3c.4 2.6 2.4 4.6 5 5"/>',
    setas: '<path d="M9 6l-6 6 6 6M15 6l6 6-6 6"/>',
    midia:
      '<rect x="3" y="5" width="13" height="14" rx="2"/><path d="M16 10l5-3v10l-5-3M7 15l2.5-3 2 2 1.5-2 2 3"/>',
  };

  const FILLED_ICONS = {
    whatsapp:
      '<path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>',
  };

  const PASSO_ICONES = ["mensagem", "objetivo", "calendario"];

  const icon = (name, className = "icon") => {
    if (FILLED_ICONS[name]) {
      return `<svg class="${className}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${FILLED_ICONS[name]}</svg>`;
    }
    const paths = ICONS[name] || ICONS.brilho;
    return `<svg class="${className}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;
  };

  const waLink = (numero, mensagem) => {
    const base = `https://wa.me/${numero}`;
    if (!mensagem) return base;
    return `${base}?text=${encodeURIComponent(mensagem)}`;
  };

  const REDES = {
    instagram: { label: "Instagram", url: (u) => `https://www.instagram.com/${u}/` },
    tiktok: { label: "TikTok", url: (u) => `https://www.tiktok.com/@${u}` },
  };

  const getRedes = (c) =>
    (c.redes || [])
      .filter((r) => REDES[r.id])
      .map((r) => {
        const usuario = (r.usuario || "").replace(/^@/, "");
        return {
          id: r.id,
          label: REDES[r.id].label,
          usuario,
          url: r.url || (usuario ? REDES[r.id].url(usuario) : ""),
        };
      })
      .filter((r) => r.url);

  const redeLink = (rede, content, className = "") =>
    `<a href="${rede.url}"${className ? ` class="${className}"` : ""} target="_blank" rel="noopener noreferrer" translate="no">${content}</a>`;

  const getEndereco = (c) => {
    const cons = c.consultorio;
    if (!cons || cons.visivel === false) return null;
    const end = cons.endereco || {};
    return {
      ...end,
      regiao: [[end.bairro, end.cidade].filter(Boolean).join(", "), end.uf].filter(Boolean).join(" — "),
      busca: cons.mapaBusca || [end.rua, end.bairro, end.cidade, end.uf].filter(Boolean).join(", "),
    };
  };

  const mapsUrl = {
    rota: (busca) => `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(busca)}`,
    busca: (busca) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(busca)}`,
    embed: (busca) => `https://www.google.com/maps?q=${encodeURIComponent(busca)}&output=embed`,
  };

  const registroLabel = (c) => {
    const { registroOrgao, registroNumero } = c.profissional;
    return `${registroOrgao}\u00a0${registroNumero}`;
  };

  const absUrl = (dominio, path) => {
    if (!path) return dominio;
    if (/^https?:\/\//i.test(path)) return path;
    const base = dominio.endsWith("/") ? dominio : `${dominio}/`;
    return `${base}${path.replace(/^\//, "")}`;
  };

  const setMeta = (selector, attr, value) => {
    const el = document.querySelector(selector);
    if (el && value != null) el.setAttribute(attr, value);
  };

  const applyHead = (c) => {
    const { site, profissional, contato, local } = c;
    const imagens = c.imagens || {};
    const titulo = site.titulo || profissional.nomeCurto;
    const descricaoShare = site.descricaoCompartilhamento || site.descricao;
    const ogImage = absUrl(site.dominio, imagens.compartilhamento);

    document.title = titulo;
    setMeta('meta[name="description"]', "content", site.descricao);
    setMeta('meta[name="author"]', "content", profissional.nomeCompleto);

    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.setAttribute("href", site.dominio);

    setMeta('meta[property="og:title"]', "content", titulo);
    setMeta('meta[property="og:description"]', "content", descricaoShare);
    setMeta('meta[property="og:url"]', "content", site.dominio);
    setMeta('meta[property="og:site_name"]', "content", profissional.nomeCurto);
    setMeta('meta[property="og:image"]', "content", ogImage);
    setMeta('meta[property="og:image:alt"]', "content", profissional.nomeCurto);
    setMeta('meta[name="twitter:title"]', "content", titulo);
    setMeta('meta[name="twitter:description"]', "content", descricaoShare);
    setMeta('meta[name="twitter:image"]', "content", ogImage);
    setMeta('meta[name="twitter:image:alt"]', "content", profissional.nomeCurto);

    if (imagens.favicon) setMeta('link[rel="icon"][sizes="any"]', "href", imagens.favicon);
    if (imagens.appleIcon) {
      setMeta('link[rel="icon"][type="image/png"]', "href", imagens.appleIcon);
      setMeta('link[rel="apple-touch-icon"]', "href", imagens.appleIcon);
    }

    const digits = contato.whatsapp.replace(/\D/g, "");
    let telephone = `+${digits}`;
    if (digits.length === 13) {
      telephone = `+${digits.slice(0, 2)}-${digits.slice(2, 4)}-${digits.slice(4, 9)}-${digits.slice(9)}`;
    }

    const ld = {
      "@context": "https://schema.org",
      "@type": site.schemaType || "Dentist",
      name: profissional.nomeCompleto,
      alternateName: profissional.nomeCurto,
      description: site.schemaDescricao,
      url: site.dominio,
      image: ogImage,
      telephone,
      sameAs: getRedes(c).map((r) => r.url),
      identifier: {
        "@type": "PropertyValue",
        name: profissional.registroOrgao,
        value: profissional.registroNumero,
      },
      areaServed: {
        "@type": "AdministrativeArea",
        name: local.areaServed || local.regiaoCurta,
      },
      medicalSpecialty: site.medicalSpecialty || "CosmeticDentistry",
    };

    const endereco = getEndereco(c);
    if (endereco?.rua) {
      ld.address = {
        "@type": "PostalAddress",
        streetAddress: endereco.rua,
        addressLocality: endereco.cidade,
        addressRegion: endereco.uf,
        postalCode: endereco.cep || undefined,
        addressCountry: "BR",
      };
      ld.hasMap = mapsUrl.busca(endereco.busca);
    }

    let script = document.getElementById("schema-jsonld");
    if (!script) {
      script = document.createElement("script");
      script.type = "application/ld+json";
      script.id = "schema-jsonld";
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(ld, null, 2);
  };

  const applyNav = (c) => {
    const brand = document.querySelector("[data-bind='brand']");
    if (brand) {
      brand.setAttribute("aria-label", `${c.profissional.nomeCurto} — início`);
      const name = brand.querySelector("[data-bind='brand-name']");
      if (name) name.textContent = c.profissional.nomeCurto;
    }

    const nav = document.querySelector("[data-bind='nav']");
    if (!nav || !Array.isArray(c.nav)) return;
    nav.innerHTML = c.nav
      .map((item) => {
        const cls = item.cta ? ' class="nav-cta"' : "";
        return `<a href="${item.href}"${cls}>${item.label}</a>`;
      })
      .join("");
  };

  const applyHero = (c) => {
    const meta = document.querySelector("[data-bind='hero-meta']");
    if (meta) {
      const regiao = c.local.regiao.replace("São Paulo", "São&nbsp;Paulo");
      meta.innerHTML = c.hero.especialidade
        ? `
        <span>${c.hero.especialidade}</span>
        <span class="hero-meta-sep" aria-hidden="true"></span>
        ${regiao}
      `
        : regiao;
    }

    const title = document.querySelector("[data-bind='hero-title']");
    if (title) {
      if (c.hero.titulo) {
        title.textContent = c.hero.titulo;
      } else {
        title.classList.add("hero-title--nome");
        title.setAttribute("translate", "no");
        title.innerHTML = `
          <span class="hero-title-line">${c.profissional.nomeHeroLinha1}</span>
          <span class="hero-title-line">${c.profissional.nomeHeroLinha2}</span>
        `;
      }
    }

    const lead = document.querySelector("[data-bind='hero-lead']");
    if (lead) lead.textContent = c.hero.lead;

    const destaques = document.querySelector("[data-bind='hero-destaques']");
    if (destaques) {
      const itens = c.hero.destaques || [];
      destaques.hidden = !itens.length;
      destaques.innerHTML = itens.map((d) => `<li>${d}</li>`).join("");
    }

    const inner = document.querySelector("[data-bind='hero-inner']");
    const portrait = document.querySelector("[data-bind='hero-portrait']");
    if (portrait) {
      const foto = c.profissional.foto;
      portrait.hidden = !foto;
      inner?.classList.toggle("hero-inner--solo", !foto);
      if (foto) {
        const img = portrait.querySelector("[data-bind='hero-foto']");
        img.src = foto;
        img.alt = c.profissional.fotoAlt || `Retrato de ${c.profissional.nomeCurto}`;
        portrait.querySelector("[data-bind='hero-card-name']").textContent = c.profissional.nomeCurto;
        portrait.querySelector("[data-bind='hero-card-reg']").innerHTML =
          `${icon("registro")}<span>${registroLabel(c)}</span>`;
      }
    }

    const primary = document.querySelector("[data-bind='hero-cta-primary']");
    if (primary) {
      primary.href = waLink(c.contato.whatsapp, c.agendamento.whatsappMsg);
    }
  };

  const applyCasos = (c) => {
    const section = document.querySelector("#casos");
    if (!section) return;

    if (!c.casos?.itens?.length) {
      section.hidden = true;
      return;
    }
    section.hidden = false;

    const title = section.querySelector("[data-bind='casos-title']");
    if (title) title.textContent = c.casos.titulo;

    const intro = section.querySelector("[data-bind='casos-intro']");
    if (intro) intro.textContent = c.casos.intro;

    const grid = section.querySelector("[data-bind='casos-grid']");
    if (!grid) return;

    if (c.casos.proporcao) grid.style.setProperty("--case-ratio", c.casos.proporcao);

    const caseImg = (src, alt, item, extraClass = "") => `
        <img
          ${extraClass ? `class="${extraClass}"` : ""}
          src="${src}"
          alt="${alt}"
          width="${item.width || 1600}"
          height="${item.height || 1600}"
          loading="lazy"
          decoding="async"
        />`;

    const caseMedia = (item) => {
      if (!item.antes || !item.depois) return caseImg(item.imagem, item.alt, item);
      return `
        <div class="compare" style="--pos: 50%">
          ${caseImg(item.depois, `Depois: ${item.alt}`, item)}
          ${caseImg(item.antes, `Antes: ${item.alt}`, item, "compare-before")}
          <span class="compare-label compare-label--before" aria-hidden="true">Antes</span>
          <span class="compare-label compare-label--after" aria-hidden="true">Depois</span>
          <span class="compare-handle" aria-hidden="true">
            <span class="compare-knob">${icon("setas")}</span>
          </span>
          <input
            class="compare-range"
            type="range"
            min="0"
            max="100"
            value="50"
            aria-label="Comparar antes e depois: ${item.label}"
          />
        </div>`;
    };

    grid.innerHTML = c.casos.itens
      .map(
        (item) => `
      <figure class="case">
        ${caseMedia(item)}
        <figcaption>
          <span class="case-label">${item.label}</span>
          <span class="case-note">${item.nota}</span>
        </figcaption>
      </figure>`
      )
      .join("");
  };

  const applyServicos = (c) => {
    const section = document.querySelector("#servicos");
    if (!section) return;

    const title = section.querySelector("[data-bind='servicos-title']");
    if (title) title.textContent = c.servicos.titulo;

    const list = section.querySelector("[data-bind='servicos-list']");
    if (!list) return;

    list.innerHTML = (c.servicos.itens || [])
      .map(
        (item) => `
      <article class="service">
        <div class="service-title">
          <span class="icon-badge">${icon(item.icone)}</span>
          <h3>${item.titulo}</h3>
        </div>
        <div class="service-body">
          <p>${item.texto}</p>
          <a class="text-link" href="${waLink(c.contato.whatsapp, item.whatsappMsg)}" target="_blank" rel="noopener noreferrer">
            ${item.linkLabel}
          </a>
        </div>
      </article>`
      )
      .join("");
  };

  const applyTecnica = (c) => {
    const section = document.querySelector("#tecnica");
    if (!section) return;

    if (!c.tecnica || c.tecnica.visivel === false) {
      section.hidden = true;
      return;
    }
    section.hidden = false;

    const eyebrow = section.querySelector("[data-bind='tecnica-eyebrow']");
    if (eyebrow) eyebrow.textContent = c.tecnica.eyebrow;

    const title = section.querySelector("[data-bind='tecnica-title']");
    if (title) title.textContent = c.tecnica.titulo;

    const lead = section.querySelector("[data-bind='tecnica-lead']");
    if (lead) lead.textContent = c.tecnica.lead;

    const body = section.querySelector("[data-bind='tecnica-body']");
    if (body) body.textContent = c.tecnica.texto;

    const cta = section.querySelector("[data-bind='tecnica-cta']");
    if (cta) {
      cta.href = waLink(c.contato.whatsapp, c.tecnica.whatsappMsg);
      cta.textContent = c.tecnica.ctaLabel;
    }

    const media = section.querySelector("[data-bind='tecnica-midia']");
    if (media) {
      const midia = c.tecnica.midia;
      media.hidden = !midia;
      section.querySelector(".technique-panel")?.classList.toggle("technique-panel--solo", !midia);
      media.classList.toggle("technique-media--empty", !midia?.src);
      if (!midia) {
        media.innerHTML = "";
      } else if (!midia.src) {
        media.innerHTML = `
          <div class="media-placeholder">
            ${icon("midia", "icon media-placeholder-icon")}
            <span class="media-placeholder-title">Foto ou vídeo</span>
            <span class="media-placeholder-hint">Mostre a técnica, o consultório ou o atendimento</span>
          </div>`;
      } else if (midia.tipo === "video") {
        media.innerHTML = `
          <video src="${midia.src}" ${midia.poster ? `poster="${midia.poster}"` : ""} autoplay muted loop playsinline preload="metadata" aria-label="${midia.alt || ""}"></video>`;
      } else {
        media.innerHTML = `<img src="${midia.src}" alt="${midia.alt || ""}" loading="lazy" decoding="async" />`;
      }
    }
  };

  const applySobre = (c) => {
    const lead = document.querySelector("[data-bind='sobre-lead']");
    if (lead) lead.innerHTML = c.profissional.sobreLead;

    const texto = document.querySelector("[data-bind='sobre-texto']");
    if (texto) texto.textContent = c.profissional.sobreTexto;

    const registro = document.querySelector("[data-bind='sobre-registro']");
    if (registro) registro.textContent = registroLabel(c);

    const atendimento = document.querySelector("[data-bind='sobre-atendimento']");
    if (atendimento) atendimento.innerHTML = c.local.regiaoCurta.replace("São Paulo", "São&nbsp;Paulo");

    const meta = document.querySelector("[data-bind='sobre-meta']");
    if (meta) {
      meta.insertAdjacentHTML(
        "beforeend",
        getRedes(c)
          .map(
            (rede) => `
          <div>
            <dt>${icon(rede.id)}${rede.label}</dt>
            <dd>${redeLink(rede, rede.usuario ? `@${rede.usuario}` : rede.label)}</dd>
          </div>`
          )
          .join("")
      );
    }
  };

  const applyFaq = (c) => {
    const section = document.querySelector("#faq");
    if (!section) return;

    const title = section.querySelector("[data-bind='faq-title']");
    if (title) title.textContent = c.faq.titulo;

    const intro = section.querySelector("[data-bind='faq-intro']");
    if (intro) intro.textContent = c.faq.intro;

    const list = section.querySelector("[data-bind='faq-list']");
    if (!list) return;

    list.innerHTML = (c.faq.itens || [])
      .map((item) => {
        let resposta = item.resposta;
        if (item.incluirWhatsappNaResposta) {
          const href = waLink(c.contato.whatsapp);
          resposta = `Pelo WhatsApp <a href="${href}" target="_blank" rel="noopener noreferrer">${c.contato.whatsappDisplay}</a>. ${resposta.replace(/^Pelo WhatsApp\.?\s*/i, "")}`;
        }
        const open = item.aberto ? " open" : "";
        return `
      <details class="faq-item"${open}>
        <summary>${item.pergunta}</summary>
        <p>${resposta}</p>
      </details>`;
      })
      .join("");
  };

  const MAP_STREETS = `
    <svg class="map-streets" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <path class="map-block" d="M28 34h96v70H28zM150 22h84v56h-84zM262 40h112v62H262zM40 140h70v90H40zM140 118h110v74H140zM284 138h84v58h-84zM150 222h92v58h-92zM272 228h106v52H272z"/>
      <path class="map-road" d="M-10 116c80-6 150 8 230 0s130-16 200-4M132 -10c4 90-8 190 6 320M256 -10c-6 100 10 200 2 320M-10 212c110 8 240-4 420 6"/>
      <path class="map-avenue" d="M-10 268C90 236 150 170 214 150s120-30 196-90"/>
    </svg>`;

  const applyConsultorio = (c) => {
    const section = document.querySelector("#consultorio");
    if (!section) return;

    const cons = c.consultorio;
    const endereco = getEndereco(c);
    if (!endereco) {
      section.hidden = true;
      return;
    }
    section.hidden = false;

    const title = section.querySelector("[data-bind='consultorio-title']");
    if (title) title.textContent = cons.titulo || "O consultório";

    const intro = section.querySelector("[data-bind='consultorio-intro']");
    if (intro) {
      intro.textContent = cons.intro || "";
      intro.hidden = !cons.intro;
    }

    const gallery = section.querySelector("[data-bind='consultorio-fotos']");
    if (gallery) {
      const fotos = cons.fotos || [];
      gallery.hidden = !fotos.length;
      gallery.dataset.count = String(Math.min(fotos.length, 3));
      gallery.innerHTML = fotos
        .slice(0, 3)
        .map(
          (foto) => `
        <figure class="place-photo">
          <img src="${foto.src}" alt="${foto.alt || ""}" width="${foto.width || 800}" height="${foto.height || 600}" loading="lazy" decoding="async" />
          ${foto.legenda ? `<figcaption>${foto.legenda}</figcaption>` : ""}
        </figure>`
        )
        .join("");
    }

    const detalhes = [];
    if (endereco.rua || endereco.regiao) {
      const linhas = [endereco.rua, endereco.regiao, endereco.cep && `CEP ${endereco.cep}`].filter(Boolean);
      detalhes.push(["local", endereco.rua ? "Endereço" : "Região", linhas.join("<br />")]);
    }
    if (cons.referencia) detalhes.push(["rota", "Como chegar", cons.referencia]);
    if (cons.horarios?.length) {
      const horas = cons.horarios
        .map((h) => `<li><span>${h.dias}</span><span>${h.horas}</span></li>`)
        .join("");
      detalhes.push(["relogio", "Horários", `<ul class="place-hours">${horas}</ul>`]);
    }
    if (cons.estacionamento) detalhes.push(["carro", "Estacionamento", cons.estacionamento]);

    const dl = section.querySelector("[data-bind='consultorio-detalhes']");
    if (dl) {
      dl.innerHTML = detalhes
        .map(
          ([nome, rotulo, valor]) => `
        <div>
          <dt>${icon(nome)}${rotulo}</dt>
          <dd>${valor}</dd>
        </div>`
        )
        .join("");
    }

    const temMapa = Boolean(endereco.rua && endereco.busca);

    const rota = section.querySelector("[data-bind='consultorio-rota']");
    if (rota) {
      rota.hidden = !temMapa;
      if (temMapa) {
        rota.href = mapsUrl.rota(endereco.busca);
        rota.innerHTML = `${icon("rota")}<span>Como chegar</span>`;
      }
    }

    const info = section.querySelector("[data-bind='consultorio-info']");
    const mapa = section.querySelector("[data-bind='consultorio-mapa']");
    if (mapa) {
      mapa.hidden = !temMapa;
      info?.classList.toggle("place-info--solo", !temMapa);
      mapa.innerHTML = temMapa
        ? `
        <div class="map-facade" data-map-src="${mapsUrl.embed(endereco.busca)}" data-map-title="Mapa: ${endereco.rua}, ${endereco.regiao}">
          ${MAP_STREETS}
          <span class="map-pin">${icon("local")}</span>
          <button type="button" class="btn btn-primary map-load">Ver no mapa</button>
        </div>`
        : "";
    }
  };

  const applyAgendamento = (c) => {
    const title = document.querySelector("[data-bind='agendar-title']");
    if (title) title.textContent = c.agendamento.titulo;

    const texto = document.querySelector("[data-bind='agendar-texto']");
    if (texto) texto.textContent = c.agendamento.texto;

    const steps = document.querySelector("[data-bind='agendar-passos']");
    if (steps) {
      steps.innerHTML = (c.agendamento.passos || [])
        .map((passo, i) => {
          const texto = typeof passo === "string" ? passo : passo.texto;
          const nome = (typeof passo === "object" && passo.icone) || PASSO_ICONES[i] || "brilho";
          return `<li>${icon(nome)}<span>${texto}</span></li>`;
        })
        .join("");
    }

    const cta = document.querySelector("[data-bind='agendar-cta']");
    if (cta) {
      cta.href = waLink(c.contato.whatsapp, c.agendamento.whatsappMsg);
      const label = cta.querySelector("[data-bind='agendar-cta-label']");
      if (label) label.textContent = `WhatsApp · ${c.contato.whatsappDisplay}`;
    }

    const aside = document.querySelector("[data-bind='agendar-nota']");
    if (aside) aside.textContent = c.agendamento.nota;
  };

  const applyFooter = (c) => {
    const name = document.querySelector("[data-bind='footer-name']");
    if (name) name.textContent = c.profissional.nomeCompleto;

    const cro = document.querySelector("[data-bind='footer-cro']");
    if (cro) cro.textContent = registroLabel(c);

    const place = document.querySelector("[data-bind='footer-place']");
    if (place) place.innerHTML = c.local.regiaoCurta.replace("São Paulo", "São&nbsp;Paulo");

    const wa = document.querySelector("[data-bind='footer-whatsapp']");
    if (wa) wa.href = waLink(c.contato.whatsapp);

    if (wa) {
      wa.insertAdjacentHTML(
        "afterend",
        getRedes(c)
          .map((rede) => redeLink(rede, `${icon(rede.id)}${rede.label}`))
          .join("")
      );
    }

    const note = document.querySelector("[data-bind='footer-note']");
    if (note) note.textContent = c.agendamento.rodapeNota;
  };

  const applyFloat = (c) => {
    const float = document.querySelector("[data-bind='whatsapp-float']");
    if (!float) return;
    float.href = waLink(c.contato.whatsapp, c.agendamento.whatsappMsg);
    float.setAttribute("aria-label", "Agendar pelo WhatsApp");
  };

  const applyIcons = () => {
    document.querySelectorAll("[data-icon]").forEach((el) => {
      el.insertAdjacentHTML("afterbegin", icon(el.dataset.icon));
      el.removeAttribute("data-icon");
    });
  };

  const apply = (c) => {
    const steps = [
      applyIcons,
      applyHead,
      applyNav,
      applyHero,
      applyCasos,
      applyServicos,
      applyTecnica,
      applySobre,
      applyFaq,
      applyConsultorio,
      applyAgendamento,
      applyFooter,
      applyFloat,
    ];
    steps.forEach((step) => {
      try {
        step(c);
      } catch (err) {
        console.error(`Erro em ${step.name}:`, err);
      }
    });
    document.documentElement.dataset.siteReady = "true";
    document.dispatchEvent(new CustomEvent("site:ready", { detail: c }));
  };

  const boot = () => {
    try {
      if (!window.__CLIENTE__) throw new Error("window.__CLIENTE__ não definido");
      apply(window.__CLIENTE__);
    } catch (err) {
      console.error(err);
      const banner = document.createElement("div");
      banner.setAttribute("role", "alert");
      banner.style.cssText =
        "position:fixed;inset:auto 1rem 1rem;z-index:9999;background:#9c4a65;color:#fff;padding:0.85rem 1rem;border-radius:0.6rem;font:500 0.95rem/1.4 system-ui,sans-serif;max-width:28rem;";
      banner.textContent =
        "Não foi possível carregar os dados da clínica. Confira se js/cliente.js existe e não tem erro de digitação.";
      document.body.appendChild(banner);
    }
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();

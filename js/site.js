(() => {
  const CONFIG_URL = "cliente.json";

  const waLink = (numero, mensagem) => {
    const base = `https://wa.me/${numero}`;
    if (!mensagem) return base;
    return `${base}?text=${encodeURIComponent(mensagem)}`;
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
    document.title = site.titulo;
    setMeta('meta[name="description"]', "content", site.descricao);
    setMeta('meta[name="keywords"]', "content", site.keywords);
    setMeta('meta[name="author"]', "content", profissional.nomeCompleto);
    setMeta('meta[name="theme-color"]', "content", site.themeColor || "#f3f0ec");

    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.setAttribute("href", site.dominio);

    setMeta('meta[property="og:title"]', "content", site.ogTitulo);
    setMeta('meta[property="og:description"]', "content", site.ogDescricao);
    setMeta('meta[property="og:url"]', "content", site.dominio);
    setMeta('meta[property="og:image"]', "content", absUrl(site.dominio, site.ogImagem));
    setMeta('meta[name="twitter:title"]', "content", site.twitterTitulo);
    setMeta('meta[name="twitter:description"]', "content", site.twitterDescricao);
    setMeta('meta[name="twitter:image"]', "content", absUrl(site.dominio, site.ogImagem));

    const icon = document.querySelector('link[rel="icon"]');
    if (icon) {
      const initials = encodeURIComponent(profissional.iniciais || "??");
      const fill = encodeURIComponent("#231f20");
      const text = encodeURIComponent("#f3f0ec");
      icon.setAttribute(
        "href",
        `data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' fill='${fill}'/><text x='50' y='66' text-anchor='middle' font-size='44' font-family='Georgia, serif' fill='${text}'>${initials}</text></svg>`
      );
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
      image: absUrl(site.dominio, site.ogImagem),
      telephone,
      sameAs: [contato.instagramUrl].filter(Boolean),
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
      meta.innerHTML = `
        <span translate="no">${registroLabel(c)}</span>
        <span class="hero-meta-sep" aria-hidden="true"></span>
        ${c.local.regiao.replace("São Paulo", "São&nbsp;Paulo")}
      `;
    }

    const brand = document.querySelector("[data-bind='hero-brand']");
    if (brand) {
      brand.innerHTML = `
        <span class="hero-brand-line">${c.profissional.nomeHeroLinha1}</span>
        <span class="hero-brand-line">${c.profissional.nomeHeroLinha2}</span>
      `;
    }

    const specialty = document.querySelector("[data-bind='hero-specialty']");
    if (specialty) specialty.textContent = c.hero.especialidade;

    const lead = document.querySelector("[data-bind='hero-lead']");
    if (lead) lead.textContent = c.hero.lead;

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

    grid.innerHTML = c.casos.itens
      .map(
        (item) => `
      <figure class="case">
        <img
          src="${item.imagem}"
          alt="${item.alt}"
          width="${item.width || 1600}"
          height="${item.height || 1600}"
          loading="lazy"
          decoding="async"
        />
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
        <h3>${item.titulo}</h3>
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

    if (c.tecnica?.visivel === false) {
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

    const ig = document.querySelector("[data-bind='sobre-instagram']");
    if (ig) {
      ig.href = c.contato.instagramUrl;
      ig.textContent = `@${c.contato.instagram}`;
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

  const applyAgendamento = (c) => {
    const title = document.querySelector("[data-bind='agendar-title']");
    if (title) title.textContent = c.agendamento.titulo;

    const texto = document.querySelector("[data-bind='agendar-texto']");
    if (texto) texto.textContent = c.agendamento.texto;

    const steps = document.querySelector("[data-bind='agendar-passos']");
    if (steps) {
      steps.innerHTML = (c.agendamento.passos || []).map((s) => `<li>${s}</li>`).join("");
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

    const ig = document.querySelector("[data-bind='footer-instagram']");
    if (ig) ig.href = c.contato.instagramUrl;

    const note = document.querySelector("[data-bind='footer-note']");
    if (note) note.textContent = c.agendamento.rodapeNota;
  };

  const applyFloat = (c) => {
    const float = document.querySelector("[data-bind='whatsapp-float']");
    if (!float) return;
    float.href = waLink(c.contato.whatsapp, c.agendamento.whatsappMsg);
    float.setAttribute("aria-label", "Agendar pelo WhatsApp");
  };

  const apply = (c) => {
    applyHead(c);
    applyNav(c);
    applyHero(c);
    applyCasos(c);
    applyServicos(c);
    applyTecnica(c);
    applySobre(c);
    applyFaq(c);
    applyAgendamento(c);
    applyFooter(c);
    applyFloat(c);
    document.documentElement.dataset.siteReady = "true";
    document.dispatchEvent(new CustomEvent("site:ready", { detail: c }));
  };

  const boot = async () => {
    try {
      let config = window.__CLIENTE__;
      if (!config) {
        const res = await fetch(CONFIG_URL, { cache: "no-store" });
        if (!res.ok) throw new Error(`Não foi possível carregar ${CONFIG_URL}`);
        config = await res.json();
      }
      apply(config);
    } catch (err) {
      console.error(err);
      const banner = document.createElement("div");
      banner.setAttribute("role", "alert");
      banner.style.cssText =
        "position:fixed;inset:auto 1rem 1rem;z-index:9999;background:#7a3b47;color:#fff;padding:0.85rem 1rem;border-radius:0.6rem;font:500 0.95rem/1.4 system-ui,sans-serif;max-width:28rem;";
      banner.textContent =
        "Não foi possível carregar cliente.json. Sirva a pasta por HTTP (ex.: python -m http.server) e confira o arquivo.";
      document.body.appendChild(banner);
    }
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();

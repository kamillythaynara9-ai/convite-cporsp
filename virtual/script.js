/* Convite virtual · CPOR/SP
   Conteúdo que pode mudar fica todo aqui em cima. */

const CONVITE = {
  formulario: "https://docs.google.com/forms/d/e/1FAIpQLScrMbw4zePzA4lhYASbJx0PyK-o26TCpUtgVabwHGBZzsUp2A/viewform",
  email: "comsoc@cporsp.eb.mil.br",
  whatsapp: "5511939488270",
  whatsappTexto: "(11) 93948-8270",
  whatsappMensagem: "Olá! Gostaria de falar sobre a Solenidade de Passagem de Comando do CPOR/SP.",
  endereco: "Rua Alfredo Pujol, 681 · Santana · São Paulo (SP)",
  enderecoBusca: "Rua Alfredo Pujol, 681 - Santana, São Paulo - SP",
  prazoConfirmacao: "2027-01-08T23:59:59-03:00",
  // contar: false = aparece na programação, mas não tem contagem própria
  eventos: [
    {
      nome: "Inauguração do Retrato",
      inicio: "2027-01-14T18:30:00-03:00",
      contar: false,
      dia: "18h30",
      mes: "do Comandante Sucedido",
      quando: "Quinta · 14 de janeiro",
      traje: [
        ["Militares", "9º B2 ou correspondente"],
        ["Militares da reserva e civis", "Esporte fino"]
      ]
    },
    {
      nome: "Passagem de Comando",
      inicio: "2027-01-14T19:00:00-03:00",
      dia: "19h",
      mes: "do CPOR/SP",
      quando: "Quinta · 14 de janeiro",
      traje: [
        ["Militares", "9º B2 ou correspondente"],
        ["Militares da reserva e civis", "Esporte fino"]
      ]
    }
  ],
  comandantes: [
    ["Cap Inf", "Aurélio A. S. Ferreira", "1930-1931"],
    ["Maj Art", "Cyro Vidal", "1931-1932"],
    ["Maj Inf", "Mário Travassos", "1934-1935"],
    ["Maj Inf", "Henrique Q. Castro e Silva", "1935-1936"],
    ["Maj Inf", "Gilberto de Freitas", "1936-1937"],
    ["Maj Inf", "Carlos Vilaça", "1937-1938"],
    ["Maj Cav", "Ary de S. B. Freire", "1938-1940"],
    ["Ten Cel", "Celso F. Veloso", "1941-1943"],
    ["Cel Inf", "Otavio M. Ache", "1943-1944"],
    ["Cel Inf", "Agenor B. N. Silva", "1944-1946"],
    ["Cel Inf", "Arlindo M. C. Menezes", "1946-1947"],
    ["Cel Art", "Asdrúbal P. Escobar", "1946-1947"],
    ["Cel Cav", "Antonio R. Weinmann", "1952-1955"],
    ["Cel Inf", "Renato R. Ribas", "1955-1956"],
    ["Cel Cav", "João F. Pontes", "1957-1961"],
    ["Cel Inf", "Adalberto Guimarães", "1961-1961"],
    ["Cel Inf", "Lucídio de Arruda", "1961-1964"],
    ["Cel Inf", "Caetano F. Lopes", "1964-1966"],
    ["Cel Cav", "Mario A. M. C. Pinto", "1966-1968"],
    ["Cel Cav", "Mario R. Alencar", "1968-1970"],
    ["Cel Inf", "Antonio C. Neto", "1970-1973"],
    ["Cel Cav", "Arnaldo B. C. Braga", "1973-1976"],
    ["Cel Cav", "Horus Azambuja", "1976-1978"],
    ["Cel Cav", "Hélio A. dos Santos", "1978-1980"],
    ["Cel Art", "Lorival O. Souza", "1980-1982"],
    ["Cel Inf", "Divaldo Lima", "1982-1984"],
    ["Cel Cav", "Fernando A. C. Gonçalves", "1984-1986"],
    ["Cel Inf", "Carlos A. M. Garcia", "1986-1988"],
    ["Cel Art", "Valter da Costa", "1988-1990"],
    ["Cel Art", "Marco A. R. Briones", "1990-1992"],
    ["Cel Art", "Nilson T. Antenor", "1992-1994"],
    ["Cel Inf", "Manoel M. Almeida", "1994-1996"],
    ["Cel Eng", "Luiz A. F. Barbosa", "1996-1998"],
    ["Cel Art", "José P. C. Victorio", "1998-2000"],
    ["Cel Cav", "Paulo M. Granado", "2000-2002"],
    ["Cel Inf", "Heldo F. de Souza", "2002-2004"],
    ["Cel Cav", "Paulo R. Cardoso", "2004-2006"],
    ["Ten Cel Inf", "Sérgio L. Tratz", "2006-2008"],
    ["Cel Art", "Marcelo A. Neves", "2008-2009"],
    ["Cel Inf", "Edson B. Guimarães", "2009-2012"],
    ["Cel Art", "Carlos S. C. Saú", "2012-2014"],
    ["Cel Inf", "Heber G. Portella", "2014-2015"],
    ["Cel Art", "Ricardo P. Carmona", "2016-2018"],
    ["Cel Cav", "Richard W. S. Murray", "2018-2019"],
    ["Cel Eng", "Maurício M. de Andrade", "2020-2022"],
    ["Cel Com", "Maurício Vieira Gama", "2022-2023"],
    ["Cel Cav", "Alexandre L. M. Carrion", "1938-1940"]
  ]

};

(function () {
  "use strict";
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const calmo = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Links ---------- */
  const busca = encodeURIComponent(CONVITE.enderecoBusca);
  const links = {
    formulario: CONVITE.formulario,
    email: "mailto:" + CONVITE.email,
    whatsapp: "https://wa.me/" + CONVITE.whatsapp + "?text=" + encodeURIComponent(CONVITE.whatsappMensagem),
    maps: "https://www.google.com/maps/search/?api=1&query=" + busca,
    waze: "https://waze.com/ul?q=" + busca + "&navigate=yes"
  };
  $$("[data-link]").forEach(a => { a.href = links[a.dataset.link]; });
  $("#endereco").textContent = CONVITE.endereco;
  $("#email-texto").textContent = CONVITE.email;
  $("#whatsapp-texto").textContent = CONVITE.whatsappTexto;

  /* ---------- Abertura: a capa fechada abre em duas folhas ---------- */
  const capaFechada = $("#capa");
  let aberto = false;
  document.body.classList.add("fechado");
  $("#conteudo").setAttribute("inert", "");
  $("#topo").setAttribute("inert", "");
  function abrir() {
    if (aberto) return;
    aberto = true;
    window.scrollTo(0, 0);
    document.body.classList.remove("fechado");
    document.body.style.overflow = "hidden";
    capaFechada.classList.add("abrindo");
    const [t1, t2] = calmo ? [150, 350] : [1450, 1850];
    setTimeout(() => {
      document.body.style.overflow = "";
      $("#conteudo").removeAttribute("inert");
      $("#topo").removeAttribute("inert");
      capaFechada.classList.add("some");
    }, t1);
    setTimeout(() => { capaFechada.hidden = true; }, t2);
  }
  $("#abrir").addEventListener("click", abrir);
  capaFechada.addEventListener("click", e => { if (e.target.closest(".folha")) abrir(); });

  /* ---------- Capa: texto sempre abaixo da bandeira do Brasil ---------- */
  // Na foto cpor-aereo.jpg (1536 × 1024) a faixa da bandeira termina na linha 517.
  const FOTO = { w: 1536, h: 1024, bandeira: 517 };
  const capaEl = $(".capa"), capaImg = $(".capa-foto img");
  function posicionarCapa() {
    const w = capaEl.clientWidth, h = capaEl.clientHeight;
    const emPe = window.matchMedia("(max-aspect-ratio: 1 / 1)").matches;
    let linha;
    if (emPe) {
      // celular: a foto tem altura fixa e começa no topo
      linha = FOTO.bandeira * capaImg.clientHeight / FOTO.h;
    } else {
      // computador: object-fit cover, posição vertical 60%
      const esc = Math.max(w / FOTO.w, h / FOTO.h);
      linha = (h - FOTO.h * esc) * 0.6 + FOTO.bandeira * esc;
    }
    capaImg.style.setProperty("--linha-bandeira", linha.toFixed(1) + "px");
    capaEl.style.setProperty("--abaixo-bandeira", (linha + (emPe ? 22 : 26)).toFixed(1) + "px");
  }
  posicionarCapa();
  window.addEventListener("resize", posicionarCapa);
  if (!capaImg.complete) capaImg.addEventListener("load", posicionarCapa);

  /* ---------- Cartões da programação ---------- */
  const icVirar = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M4 12a8 8 0 0 1 13.7-5.6L20 9M20 4v5h-5M20 12a8 8 0 0 1-13.7 5.6L4 15M4 20v-5h5"/></svg>';
  $("#cartoes").innerHTML = CONVITE.eventos.map((e, i) => `
    <article class="cartao revelar" data-i="${i}" aria-label="${e.nome} ${e.mes}, ${e.quando}, às ${e.dia}">
      <div class="cartao-giro">
        <div class="face frente">
          <div class="faixa">${e.nome}</div>
          <div class="face-corpo">
            <span class="dia">${e.dia}</span>
            <span class="mes">${e.mes}</span>
            <span class="quando">${e.quando}</span>
          </div>
          <div class="face-acoes">
            <button type="button" class="mini virar" aria-label="Ver o traje da ${e.nome}">${icVirar}Traje</button>
          </div>
        </div>
        <div class="face verso" aria-hidden="true">
          <div class="face-corpo">
            <p class="traje-titulo">Traje</p>
            <ul class="traje">
              ${e.traje.map(([quem, qual]) => `<li><div class="quem">${quem}</div><div class="qual">${qual}</div></li>`).join("")}
            </ul>
          </div>
          <div class="face-acoes">
            <button type="button" class="mini virar" tabindex="-1" aria-label="Voltar para a data da ${e.nome}">${icVirar}Voltar</button>
          </div>
        </div>
      </div>
    </article>`).join("");

  $$(".cartao").forEach(c => {
    const frente = $(".frente", c), verso = $(".verso", c);
    const virar = () => {
      const v = c.classList.toggle("virado");
      frente.setAttribute("aria-hidden", v);
      verso.setAttribute("aria-hidden", !v);
      $$(".frente a, .frente button", c).forEach(el => el.tabIndex = v ? -1 : 0);
      $(".verso button", c).tabIndex = v ? 0 : -1;
      (v ? $(".verso button", c) : $(".frente .virar", c)).focus({ preventScroll: true });
    };
    c.addEventListener("click", ev => {
      if (ev.target.closest("a")) return;
      virar();
    });
  });

  /* ---------- Contagem regressiva: uma para cada data ---------- */
  const dois = n => String(n).padStart(2, "0");
  const unidades = [["d", "dias"], ["h", "horas"], ["m", "min"], ["s", "seg"]];
  const contaveis = CONVITE.eventos.filter(e => e.contar !== false);
  $("#contagens").innerHTML = contaveis.map((e, i) => `
    <div class="contagem-bloco" data-i="${i}">
      <p class="rotulo claro contagem-nome">Faltam para a ${e.nome}</p>
      <div class="relogio" role="timer" aria-live="off" aria-label="Contagem para a ${e.nome}">
        ${unidades.map(([u, nome]) => `<div><span data-u="${u}">00</span><small>${nome}</small></div>`).join("")}
      </div>
      <p class="contagem-fim" hidden></p>
    </div>`).join("");
  const blocos = $$(".contagem-bloco").map(el => ({
    el, nome: $(".contagem-nome", el), relogio: $(".relogio", el), fim: $(".contagem-fim", el),
    campos: Object.fromEntries(unidades.map(([u]) => [u, $(`[data-u="${u}"]`, el)]))
  }));
  function tique() {
    const agora = Date.now();
    let algumAtivo = false;
    contaveis.forEach((e, i) => {
      const b = blocos[i], alvo = new Date(e.inicio).getTime();
      if (alvo <= agora) {
        const hoje = new Date(agora).toDateString() === new Date(alvo).toDateString();
        b.relogio.hidden = true; b.fim.hidden = false;
        b.nome.textContent = e.nome;
        b.fim.textContent = hoje ? "É hoje" : "Realizada";
        return;
      }
      algumAtivo = true;
      const r = Math.floor((alvo - agora) / 1000);
      const v = { d: Math.floor(r / 86400), h: Math.floor(r % 86400 / 3600), m: Math.floor(r % 3600 / 60), s: r % 60 };
      for (const k in v) {
        const txt = dois(v[k]), c = b.campos[k];
        if (c.textContent !== txt) {
          c.textContent = txt;
          if (!calmo) { c.classList.remove("virou"); void c.offsetWidth; c.classList.add("virou"); }
        }
      }
    });
    return algumAtivo;
  }
  if (tique()) { const id = setInterval(() => { if (!tique()) clearInterval(id); }, 1000); }

  /* ---------- Prazo de confirmação ---------- */
  (function () {
    const ms = new Date(CONVITE.prazoConfirmacao).getTime() - Date.now();
    const dias = Math.ceil(ms / 86400000);
    let t;
    if (ms < 0) t = "O prazo terminou. Em caso de dúvida, fale com a Comunicação Social.";
    else if (dias <= 1) t = "Hoje é o último dia para confirmar.";
    else t = "Faltam " + dias + " dias para o prazo. Leva menos de um minuto.";
    $("#prazo").textContent = t;
  })();

  /* ---------- Selo postal da mensagem acompanha levemente a rolagem ---------- */
  const msg = $("#mensagem-texto");
  const selo = $(".selo-postal");
  function moverSelo() {
    if (!selo) return;
    // aparece só depois de rolar um pouco a partir da primeira página; volta a sumir lá em cima
    selo.classList.toggle("aparece", window.scrollY > capaEl.offsetHeight * 0.3);
    if (calmo) return;
    const r = msg.getBoundingClientRect(), vh = window.innerHeight;
    selo.style.setProperty("--desloca", Math.max(0, (r.top - vh / 2) * -0.06).toFixed(1) + "px");
  }
  window.addEventListener("scroll", moverSelo, { passive: true });
  moverSelo();

  /* ---------- Pontinhos dos cartões (celular) ---------- */
  const trilhoCartoes = $("#cartoes"), pontos = $$("#pontos span");
  trilhoCartoes.addEventListener("scroll", () => {
    const i = Math.round(trilhoCartoes.scrollLeft / Math.max(1, trilhoCartoes.scrollWidth - trilhoCartoes.clientWidth));
    pontos.forEach((p, k) => p.classList.toggle("ativo", k === i));
  }, { passive: true });

  /* ---------- Setas: cada uma leva à página seguinte ---------- */
  document.addEventListener("click", e => {
    const b = e.target.closest(".proxima");
    if (!b) return;
    const alvo = document.getElementById(b.dataset.para);
    if (alvo) alvo.scrollIntoView({ behavior: calmo ? "auto" : "smooth", block: "start" });
  });

  /* ---------- Selo da confirmação: só quando se chega à última página ---------- */
  const paginaConfirmar = $("#confirmar");
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(([e]) => paginaConfirmar.classList.toggle("chegou", e.intersectionRatio > .55),
      { threshold: [0, .55, 1] }).observe(paginaConfirmar);
  } else {
    paginaConfirmar.classList.add("chegou");
  }

  /* ---------- Entrada ao rolar ---------- */
  const alvos = $$(".revelar");
  if ("IntersectionObserver" in window && !calmo) {
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add("visivel"); io.unobserve(e.target); }
    }), { threshold: .15, rootMargin: "0px 0px -8% 0px" });
    alvos.forEach(a => io.observe(a));
  } else {
    alvos.forEach(a => a.classList.add("visivel"));
  }
  const dois2 = n => String(n).padStart(2, "0");
  /* ---------- Antigos Comandantes ---------- */
  const total = CONVITE.comandantes.length;
  const foto = i => "comandantes/" + dois2(i + 1) + ".jpg";
  // os cinco mais recentes na página; a galeria completa abre por cima
  $("#faixa-retratos").innerHTML = [5, 4, 3, 2, 1].map(k => `<img src="${foto(total - k)}" alt="" width="116" height="158" loading="lazy">`).join("");
  $("#ver-galeria").textContent = "Ver os " + total + " comandantes";
  $("#retratos").innerHTML = CONVITE.comandantes.map(([posto, nome, anos], i) => `
    <li><button type="button" data-i="${i}" aria-label="Ampliar retrato: ${posto} ${nome}, ${anos}">
      <img src="${foto(i)}" alt="" width="116" height="158" loading="lazy">
      <span class="retrato-posto">${posto}</span><span class="retrato-nome">${nome}</span><span class="retrato-anos">${anos}</span>
    </button></li>`).join("");

  const galeria = $("#galeria"), ampliado = $("#ampliado");
  let atual = 0, origem = null;
  const travar = on => { document.body.style.overflow = on ? "hidden" : ""; };
  $("#ver-galeria").addEventListener("click", () => { galeria.hidden = false; galeria.scrollTop = 0; travar(true); $("#galeria-fechar").focus(); });
  $("#galeria-fechar").addEventListener("click", () => { galeria.hidden = true; travar(false); $("#ver-galeria").focus(); });
  function mostrar(i) {
    atual = (i + total) % total;
    const [posto, nome, anos] = CONVITE.comandantes[atual];
    const img = $("#ampliado-img"); img.src = foto(atual); img.alt = "Retrato do " + posto + " " + nome;
    $("#ampliado-posto").textContent = posto; $("#ampliado-nome").textContent = nome; $("#ampliado-anos").textContent = anos;
    $("#ampliado-pos").textContent = (atual + 1) + " de " + total;
  }
  $("#retratos").addEventListener("click", e => {
    const b = e.target.closest("button[data-i]"); if (!b) return;
    origem = b; mostrar(+b.dataset.i); ampliado.hidden = false; $("#ampliado-fechar").focus();
  });
  const fecharAmpliado = () => { ampliado.hidden = true; if (origem) origem.focus(); };
  $("#ampliado-fechar").addEventListener("click", fecharAmpliado);
  $("#ampliado-ant").addEventListener("click", () => mostrar(atual - 1));
  $("#ampliado-prox").addEventListener("click", () => mostrar(atual + 1));
  ampliado.addEventListener("click", e => { if (e.target === ampliado) fecharAmpliado(); });
  document.addEventListener("keydown", e => {
    if (!ampliado.hidden) {
      if (e.key === "Escape") fecharAmpliado();
      if (e.key === "ArrowLeft") mostrar(atual - 1);
      if (e.key === "ArrowRight") mostrar(atual + 1);
    } else if (!galeria.hidden && e.key === "Escape") { galeria.hidden = true; travar(false); }
  });
  let x0 = null;
  ampliado.addEventListener("touchstart", e => { x0 = e.touches[0].clientX; }, { passive: true });
  ampliado.addEventListener("touchend", e => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0; x0 = null;
    if (Math.abs(dx) > 50) mostrar(atual + (dx < 0 ? 1 : -1));
  });

})();

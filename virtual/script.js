/* Passagem de Comando · CPOR/SP — convite virtual em páginas
   Todo o conteúdo que pode mudar fica aqui em cima. */

const CONVITE = {
  formulario: "https://docs.google.com/forms/d/e/1FAIpQLScrMbw4zePzA4lhYASbJx0PyK-o26TCpUtgVabwHGBZzsUp2A/viewform",
  email: "comsoc@cporsp.eb.mil.br",
  whatsapp: "5511939488270",
  whatsappTexto: "(11) 93948-8270",
  whatsappMensagem: "Olá! Gostaria de falar sobre a Solenidade de Passagem de Comando do CPOR/SP.",
  endereco: "Rua Alfredo Pujol, 681\nSantana · São Paulo (SP)",
  enderecoBusca: "Rua Alfredo Pujol, 681 - Santana, São Paulo - SP",
  prazoConfirmacao: "2027-01-08T23:59:59-03:00",
  solenidade: "2027-01-14T19:00:00-03:00",
  momentos: [
    { hora: "18h30", nome: "Inauguração do Retrato", detalhe: "do Comandante Sucedido" },
    { hora: "19h", nome: "Passagem de Comando", detalhe: "do CPOR/SP" }
  ],
  traje: [
    ["Militares", "9º B2 ou correspondente"],
    ["Militares da reserva e civis", "Esporte fino"]
  ],
  // Galeria dos Antigos Comandantes, na ordem da página impressa. Foto: comandantes/NN.jpg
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
  const dois = n => String(n).padStart(2, "0");

  /* ---------- Links e textos ---------- */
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
  $("#whatsapp-texto").textContent = "WhatsApp " + CONVITE.whatsappTexto;

  /* ---------- Abertura: a capa fechada abre em duas folhas ---------- */
  const capa = $("#capa"), main = $("#conteudo");
  document.body.classList.add("fechado");
  main.setAttribute("inert", "");
  let aberto = false;
  function abrir() {
    if (aberto) return;
    aberto = true;
    window.scrollTo(0, 0);
    document.body.classList.remove("fechado");
    document.body.classList.add("aberto");
    document.body.style.overflow = "hidden";
    capa.classList.add("abrindo");
    const [t1, t2] = calmo ? [150, 350] : [1450, 1850];
    setTimeout(() => { document.body.style.overflow = ""; main.removeAttribute("inert"); capa.classList.add("some"); }, t1);
    setTimeout(() => { capa.hidden = true; }, t2);
  }
  $("#abrir").addEventListener("click", abrir);
  capa.addEventListener("click", e => { if (e.target.closest(".folha")) abrir(); });

  /* ---------- Setas: cada uma leva à página seguinte ---------- */
  document.addEventListener("click", e => {
    const b = e.target.closest(".proxima");
    if (!b) return;
    const alvo = document.getElementById(b.dataset.para);
    if (alvo) alvo.scrollIntoView({ behavior: calmo ? "auto" : "smooth", block: "start" });
  });

  /* ---------- Programação e traje ---------- */
  $("#momentos").innerHTML = CONVITE.momentos.map(m => `
    <li class="momento"><span class="momento-hora">${m.hora}</span><span class="momento-nome">${m.nome}<em>${m.detalhe}</em></span></li>`).join("");
  $("#traje").innerHTML = CONVITE.traje.map(([quem, qual]) => `<div><dt>${quem}</dt><dd>${qual}</dd></div>`).join("");

  /* ---------- Contagem regressiva ---------- */
  const alvo = new Date(CONVITE.solenidade).getTime();
  const campos = { d: $("#dias"), h: $("#horas"), m: $("#minutos"), s: $("#segundos") };
  function tique() {
    const r = Math.floor((alvo - Date.now()) / 1000);
    if (r <= 0) {
      const hoje = new Date().toDateString() === new Date(alvo).toDateString();
      $("#relogio").hidden = true;
      $("#relogio-fim").hidden = false;
      $("#relogio-fim").textContent = hoje ? "É hoje" : "Realizada";
      return false;
    }
    campos.d.textContent = dois(Math.floor(r / 86400));
    campos.h.textContent = dois(Math.floor(r % 86400 / 3600));
    campos.m.textContent = dois(Math.floor(r % 3600 / 60));
    campos.s.textContent = dois(r % 60);
    return true;
  }
  if (tique()) { const id = setInterval(() => { if (!tique()) clearInterval(id); }, 1000); }

  /* ---------- Prazo ---------- */
  (function () {
    const ms = new Date(CONVITE.prazoConfirmacao).getTime() - Date.now();
    const dias = Math.ceil(ms / 86400000);
    $("#prazo").textContent = ms < 0 ? "O prazo terminou. Em caso de dúvida, fale com a Comunicação Social"
      : dias <= 1 ? "Hoje é o último dia para confirmar"
      : "Faltam " + dias + " dias";
  })();

  /* ---------- Antigos Comandantes ---------- */
  const total = CONVITE.comandantes.length;
  const foto = i => "comandantes/" + dois(i + 1) + ".jpg";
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

  /* ---------- Entrada suave das partes de cada página ---------- */
  const alvos = $$(".revela");
  if ("IntersectionObserver" in window && !calmo) {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("visivel"); io.unobserve(e.target); } }), { threshold: .2 });
    alvos.forEach(a => io.observe(a));
  } else { alvos.forEach(a => a.classList.add("visivel")); }

  /* ---------- Selo da confirmação: só quando se chega à última página ---------- */
  const conf = $("#confirmar");
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(([e]) => conf.classList.toggle("chegou", e.intersectionRatio > .55), { threshold: [0, .55, 1] }).observe(conf);
  } else { conf.classList.add("chegou"); }
})();

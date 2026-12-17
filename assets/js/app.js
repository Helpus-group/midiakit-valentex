/* VALENTEX · mídia kit 2027
   - loader: o ícone se desenha linha por linha
   - hero (ref. Mara Art): arco 3D de cards, fundo com a mídia ativa desfocada, ícone 3D atrás
   - contadores, copiar release, pilha de capas, players sob demanda, reels com som, hora local */
(function () {
  "use strict";
  var D = window.VALENTEX || {}, reduz = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.from((r || document).querySelectorAll(s)); };
  var lang = function () { return window.Idioma ? window.Idioma.atual() : "pt"; };
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };

  function aviso(txt) {
    var a = $("#aviso"); a.textContent = txt; a.classList.add("on");
    clearTimeout(aviso.t); aviso.t = setTimeout(function () { a.classList.remove("on"); }, 2400);
  }

  /* ---------- loader + ícones ---------- */
  var icLoader = window.Icone($("#loaderIcone"), { mouse: false });
  var icHero = window.Icone($("#heroIcone"));
  var icRedes = window.Icone($("#redesIcone"));
  icLoader.p.onda = 0; icLoader.p.desenho = 0;
  icHero.p.alfa = 0; icHero.p.onda = 0; icRedes.p.onda = 0.22;
  var entrada = 0;   // 0 → 1: os cards chegam pelo arco (primeiro trecho da rolagem)
  var INTRO = 0.14;  // fração da hero só com o ícone; depois os cards
  (function loader() {
    var t0 = performance.now(), dur = reduz ? 300 : 2100, num = $("#loaderNum");
    function passo(agora) {
      var f = clamp((agora - t0) / dur, 0, 1), e = 1 - Math.pow(1 - f, 3);
      icLoader.p.desenho = e;
      num.textContent = String(Math.round(e * 100)).padStart(3, "0");
      if (f < 1) return requestAnimationFrame(passo);
      icHero.p.alfa = 1; icHero.p.desenho = 1;
      document.body.classList.remove("carregando"); document.body.classList.add("pronto");
      setTimeout(function () { $("#loader").remove(); }, 900);
    }
    requestAnimationFrame(passo);
  })();

  /* ---------- hero: arco de cards ---------- */
  var itens = D.hero || [], arco = $("#arco"), fundo = $("#heroFundo"), hero = $(".hero");
  var cards = itens.map(function (it, i) {
    var c = document.createElement("button");
    c.type = "button"; c.className = "card"; c.setAttribute("aria-label", it.titulo[0]);
    c.innerHTML = it.tipo === "video"
      ? '<video src="' + it.src + '" poster="' + it.poster + '" muted loop playsinline preload="' + (i < 2 ? "auto" : "metadata") + '"></video>'
      : '<img src="' + it.src + '" alt="" decoding="async"' + (i > 2 ? ' loading="lazy"' : "") + ">";
    c.addEventListener("click", function () { irPara(i); });
    arco.appendChild(c);
    return c;
  });
  // fundo desfocado: duas camadas que se cruzam
  var camadas = [0, 1].map(function () { var im = document.createElement("img"); im.alt = ""; fundo.appendChild(im); return im; });
  var camadaAtiva = 0, idxAtual = -1;
  function midiaFundo(i) { var it = itens[i]; return it.tipo === "video" ? it.poster : it.src; }
  function trocar(i) {
    if (i === idxAtual) return; idxAtual = i;
    var prox = camadas[1 - camadaAtiva]; prox.src = midiaFundo(i);
    prox.classList.add("on"); camadas[camadaAtiva].classList.remove("on"); camadaAtiva = 1 - camadaAtiva;
  }
  function progressoHero() {
    var r = hero.getBoundingClientRect(), total = hero.offsetHeight - innerHeight;
    return clamp(-r.top / Math.max(1, total), 0, 1);
  }
  function irPara(i) {
    var total = hero.offsetHeight - innerHeight, alvo = hero.offsetTop + (INTRO + (1 - INTRO) * i / Math.max(1, itens.length - 1)) * total;
    window.scrollTo({ top: alvo + 2, behavior: reduz ? "auto" : "smooth" });
  }
  var pos = 0;
  function quadroHero() {
    requestAnimationFrame(quadroHero);
    var r = hero.getBoundingClientRect(); if (r.bottom < 0) return;
    var pr = progressoHero();
    var ent = clamp(pr / INTRO, 0, 1); ent = ent * ent * (3 - 2 * ent);
    entrada += (ent - entrada) * (reduz ? 1 : 0.1);
    var alvo = clamp((pr - INTRO) / (1 - INTRO), 0, 1) * (itens.length - 1);
    pos += (alvo - pos) * (reduz ? 1 : 0.09);
    var cel = innerWidth < 760, W = cards[0] ? cards[0].offsetWidth : 500;
    cards.forEach(function (c, i) {
      var kk = i - pos + (1 - entrada) * 7, a = Math.abs(kk), x, y = 0, ry, rz = 0, z, op = 1, sc = 1;
      if (kk >= 0) {
        x = (kk <= 1 ? kk * 0.64 : 0.64 + (kk - 1) * (cel ? 0.13 : 0.19)) * W;
        y = Math.pow(Math.max(kk - 0.35, 0), 1.45) * 0.07 * W;
        ry = -Math.min(kk, 1) * 56;
        rz = Math.max(kk - 0.4, 0) * 6.5;
        z = -Math.min(kk, 1) * 170 - Math.max(kk - 1, 0) * 30;
        op = 1 - clamp(kk - (cel ? 3.5 : 5.5), 0, 1);
      } else {
        x = -(a <= 1 ? a * 0.6 : 0.6 + (a - 1) * 0.16) * W;
        ry = Math.min(a, 1) * 52;
        z = -Math.min(a, 1) * 170 - Math.max(a - 1, 0) * 30;
        op = 1 - clamp(a - 1.8, 0, 1);
      }
      sc = 1 - Math.min(a, 1) * 0.06 - Math.max(a - 1, 0) * 0.045;
      c.style.transform = "translate(-50%,-50%) translate3d(" + x.toFixed(1) + "px," + y.toFixed(1) + "px," + z.toFixed(1) + "px) rotateY(" + ry.toFixed(2) + "deg) rotateZ(" + rz.toFixed(2) + "deg) scale(" + sc.toFixed(3) + ")";
      c.style.opacity = op.toFixed(3);
      c.style.zIndex = String(200 - Math.round(a * 20));
      c.style.visibility = op <= 0.01 ? "hidden" : "visible";
      c.classList.toggle("ativo", a < 0.5);
      var v = c.querySelector("video");
      if (v) { if (a < 0.7 && entrada > 0.5) { if (v.paused) v.play().catch(function () {}); } else if (!v.paused) v.pause(); }
    });
    trocar(clamp(Math.round(pos), 0, itens.length - 1));
    // ícone atrás do arco: gira com a rolagem e recua quando os cards chegam
    icHero.p.giro = pos * 0.42 + entrada * 0.5;
    if (document.body.classList.contains("pronto")) icHero.p.alfa = 1 - entrada * 0.55;
    icHero.p.onda += ((document.body.classList.contains("pronto") ? 0.35 : 0) - icHero.p.onda) * 0.015;
    hero.style.setProperty("--entrada", entrada.toFixed(3)); var intro = $(".hero-intro"); if (intro) intro.style.visibility = entrada > .45 ? "hidden" : "";
  }
  requestAnimationFrame(quadroHero);

  /* ---------- topo: menu ---------- */
  var menu = $("#menu"), bMenu = $("#abrirMenu");
  function menuAbrir(on) {
    menu.hidden = !on; bMenu.setAttribute("aria-expanded", on); document.body.classList.toggle("menu-on", on);
    bMenu.textContent = on ? lang() === "en" ? "Close" : "Fechar" : "Menu";
  }
  bMenu.addEventListener("click", function () { menuAbrir(menu.hidden); });
  $$("a", menu).forEach(function (a) { a.addEventListener("click", function () { menuAbrir(false); }); });
  window.addEventListener("scroll", function () {
    $("#topo").classList.toggle("solido", scrollY > hero.offsetHeight - innerHeight * 0.6);
  }, { passive: true });

  /* ---------- revelar ao entrar na tela + contadores ---------- */
  function contar(el) {
    var fim = parseFloat(el.dataset.contar), suf = el.dataset.sufixo || "", t0 = performance.now(), dur = 1600;
    (function passo(a) {
      var f = clamp((a - t0) / dur, 0, 1), e = 1 - Math.pow(1 - f, 4);
      el.textContent = Math.round(fim * e) + (f === 1 ? suf : "");
      if (f < 1) requestAnimationFrame(passo);
    })(t0);
  }
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      e.target.classList.add("visto");
      if (e.target.dataset.contar) contar(e.target);
      io.unobserve(e.target);
    });
  }, { rootMargin: "0px 0px -12% 0px" });
  $$(".secao-cab, .release-frase, .release-texto p, .numero-v, .obra, .sono-generos, .faixas li, .marca, .direcao-lista li, .artistas li, .tabela tr, .data, .booking-frase, .rede, .abertura > *").forEach(function (el) { el.classList.add("revela"); io.observe(el); });

  /* ---------- galeria: cada foto anda num ritmo (parallax) ---------- */
  var obras = $$(".obra");
  function parallax() {
    if (reduz || innerWidth < 760) return;
    obras.forEach(function (o, i) {
      var r = o.getBoundingClientRect(); if (r.bottom < -200 || r.top > innerHeight + 200) return;
      var c = (r.top + r.height / 2 - innerHeight / 2) / innerHeight, v = [0.06, -0.1, 0.12, -0.05, 0.09][i % 5];
      o.style.setProperty("--py", (c * v * 260).toFixed(1) + "px");
    });
  }
  window.addEventListener("scroll", parallax, { passive: true }); parallax();

  /* ---------- copiar release ---------- */
  $("#copiarRelease").addEventListener("click", function () {
    var partes = [$(".release-frase").innerText.trim()].concat($$("#releaseTexto p").map(function (p) { return p.innerText.trim(); }));
    var txt = "VALENTEX\n\n" + partes.join("\n\n");
    var ok = function () { aviso(lang() === "en" ? "Release copied" : "Release copiado"); };
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(txt).then(ok, function () { prompt("Release", txt); });
    else prompt(lang() === "en" ? "Copy the release:" : "Copie o release:", txt);
  });

  /* ---------- lançamentos: pilha de capas (ref. Patrick Jane) ---------- */
  var pilha = $("#pilha"), faixas = $$("#faixas li"), ativa = 0, sobre = false;
  var capas = faixas.map(function (li) {
    var im = document.createElement("img"); im.src = li.dataset.capa; im.alt = ""; im.loading = "lazy"; pilha.appendChild(im); return im;
  });
  function pilhaAtiva(i) {
    ativa = i;
    capas.forEach(function (im, k) {
      var d = (k - i + capas.length) % capas.length;    // 0 = em cima
      im.style.setProperty("--d", d);
      im.style.zIndex = String(50 - d);
      im.classList.toggle("topo-pilha", d === 0);
    });
    faixas.forEach(function (li, k) { li.classList.toggle("ativa", k === i); });
  }
  faixas.forEach(function (li, k) {
    li.addEventListener("pointerenter", function () { sobre = true; pilhaAtiva(k); });
    li.addEventListener("focusin", function () { pilhaAtiva(k); });
    li.addEventListener("pointerleave", function () { sobre = false; });
  });
  pilhaAtiva(0);
  var musicaVis = false;
  new IntersectionObserver(function (e) { musicaVis = e[0].isIntersecting; }).observe(pilha);
  if (!reduz) setInterval(function () { if (musicaVis && !sobre) pilhaAtiva((ativa + 1) % capas.length); }, 2800);

  /* ---------- plataformas: players só quando a seção chega ---------- */
  var plat = $("#plataformas");
  new IntersectionObserver(function (es, ob) {
    if (!es[0].isIntersecting) return;
    $$("iframe[data-src]", plat).forEach(function (f) { f.src = f.dataset.src; f.removeAttribute("data-src"); });
    ob.disconnect();
  }, { rootMargin: "400px 0px" }).observe(plat);
  // SoundCloud: link no config.js; sem link, os botões avisam "em breve"
  function soundcloud() {
    $$('a[href="#soundcloud"], a[data-sc]').forEach(function (a) {
      a.setAttribute("data-sc", "");
      if (D.soundcloud) { a.href = D.soundcloud; a.target = "_blank"; a.rel = "noopener"; a.classList.remove("em-breve"); }
      else {
        a.href = "#plataformas"; a.removeAttribute("target"); a.classList.add("em-breve");
        if (!a.dataset.scOk) { a.dataset.scOk = "1"; a.addEventListener("click", function (e) { e.preventDefault(); aviso(lang() === "en" ? "SoundCloud link coming soon" : "Link do SoundCloud em breve"); }); }
      }
    });
  }
  // depois que o accordion-cards-pro remontar os cards (ele recria os links)
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", soundcloud); else soundcloud();

  /* ---------- plataformas no celular: ao abrir uma miniatura, ela sobe pro topo; rola até lá ---------- */
  var acp = $(".plataformas [data-cx='accordion-cards-pro']");
  if (acp) acp.addEventListener("click", function (e) {
    var c = e.target.closest(".cx-acp-card");
    if (!c || e.target.closest("a") || !matchMedia("(max-width: 760px)").matches) return;
    var top = acp.getBoundingClientRect().top;
    if (top < 0 || top > innerHeight * .4) window.scrollBy({ top: top - 80, behavior: "smooth" });
  });

  /* ---------- reels: clique abre com som ---------- */
  var modal = $("#modal"), mv = $("#modalVideo");
  function fecharModal() { mv.pause(); mv.removeAttribute("src"); mv.load(); modal.hidden = true; document.body.classList.remove("modal-on"); }
  document.addEventListener("click", function (e) {
    var t = e.target.closest(".cx-shr-tela"); if (!t) return;
    var v = t.querySelector("video"); if (!v) return;
    mv.src = v.getAttribute("src"); mv.poster = v.getAttribute("poster") || "";
    modal.hidden = false; document.body.classList.add("modal-on");
    mv.muted = false; mv.currentTime = 0; mv.play().catch(function () {});
  });
  $("#modalFechar").addEventListener("click", fecharModal);
  modal.addEventListener("click", function (e) { if (e.target === modal) fecharModal(); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") { if (!modal.hidden) fecharModal(); if (!menu.hidden) menuAbrir(false); }
  });
})();

/* vídeos do telão: só tocam quando o bloco está na tela */
(() => {
  const vids = document.querySelectorAll('video.fundo-telao');
  if (!vids.length) return;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const io = new IntersectionObserver(es => es.forEach(e => {
    const v = e.target;
    if (e.isIntersecting) { v.preload = 'auto'; v.play().catch(() => {}); } else v.pause();
  }), { rootMargin: '200px 0px' });
  vids.forEach(v => io.observe(v));
})();

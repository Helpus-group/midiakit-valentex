/* Shoppable Reels · uso: <div data-cx="shoppable-reels"><video data-item data-produto data-preco ...></video></div> */
(function () {
  var poucoMov = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function lerItens(el) {
    return [].slice.call(el.querySelectorAll(":scope > [data-item]")).map(function (it) {
      var d = it.dataset, t = it.tagName;
      return { el: it, d: d, img: d.imagem || (t === "IMG" ? it.getAttribute("src") : "") || "", video: d.video || (t === "VIDEO" ? it.getAttribute("src") || (it.querySelector("source") || {}).src : "") || "",
        poster: d.poster || it.getAttribute("poster") || "", titulo: d.titulo || it.getAttribute("alt") || "", texto: d.texto || "", link: d.link || it.getAttribute("href") || "" };
    });
  }
  function midia(m, cls) {
    cls = cls ? ' class="' + cls + '"' : "";
    return m.video ? '<video' + cls + ' src="' + m.video + '"' + (m.poster || m.img ? ' poster="' + (m.poster || m.img) + '"' : "") + ' muted loop playsinline preload="metadata"></video>'
      : '<img' + cls + ' src="' + m.img + '" alt="' + (m.titulo || "").replace(/"/g, "&quot;") + '" draggable="false">';
  }
  function num(v, p) { v = parseFloat(v); return isNaN(v) ? p : v; }
  function motor(el, n, aplicar, op) {
    op = op || {};
    var loop = op.loop !== false, pos = op.inicio || 0, alvo = pos, raf = 0, k = op.suave || .12, visivel = true, sobre = false, tAuto = 0;
    var passo = op.passo || function () { return el.clientWidth / 4; };
    function lim(v) { return loop ? v : Math.max(0, Math.min(n - 1, v)); }
    function rel(i, p) { var d = i - (p === undefined ? pos : p); if (loop) { d = ((d % n) + n) % n; if (d > n / 2) d -= n; } return d; }
    function quadro() { raf = 0; var d = alvo - pos; pos = (Math.abs(d) < .0008 || poucoMov) ? alvo : pos + d * k; aplicar(pos, rel); if (pos !== alvo) raf = requestAnimationFrame(quadro); }
    function mexer() { if (poucoMov) quadro(); else if (!raf) raf = requestAnimationFrame(quadro); }
    function atual() { return ((Math.round(alvo) % n) + n) % n; }
    var ultimo = -1;
    function ir(v) { alvo = lim(v); mexer(); var a = atual(); if (a !== ultimo) { ultimo = a; if (op.mudou) op.mudou(a); el.dispatchEvent(new CustomEvent("cx-slide", { detail: { indice: a } })); } agendar(); }
    var api = { rel: rel, atual: atual, ir: ir, prox: function () { ir(Math.round(alvo) + 1); }, ant: function () { ir(Math.round(alvo) - 1); },
      irPara: function (i) { ir(Math.round(alvo) + rel(i, Math.round(alvo))); }, redesenhar: function () { aplicar(pos, rel); }, get pos() { return pos; } };
    if (op.arrastar !== false) {
      var x0 = 0, a0 = 0, ativo = false, moveu = 0, pid = 0;
      el.style.touchAction = op.vertical ? "pan-x" : "pan-y";
      el.addEventListener("pointerdown", function (e) { if (e.button || e.target.closest("button,a,input,[data-sem-arraste]")) return; ativo = true; moveu = 0; pid = e.pointerId; x0 = op.vertical ? e.clientY : e.clientX; a0 = alvo; });
      el.addEventListener("pointermove", function (e) {
        if (!ativo) return; var dx = (op.vertical ? e.clientY : e.clientX) - x0; moveu = Math.max(moveu, Math.abs(dx));
        if (moveu > 6) { if (!el.classList.contains("is-arrastando")) { el.classList.add("is-arrastando"); try { el.setPointerCapture(pid); } catch (_) {} } alvo = lim(a0 - dx / passo() * (op.forca || 1)); mexer(); }
      });
      var soltar = function () { if (!ativo) return; ativo = false; el.classList.remove("is-arrastando"); if (moveu > 6) ir(Math.round(alvo)); };
      el.addEventListener("pointerup", soltar); el.addEventListener("pointercancel", soltar);
      el.addEventListener("click", function (e) { if (moveu > 6) { e.preventDefault(); e.stopPropagation(); moveu = 0; } }, true);
    }
    if (!el.hasAttribute("tabindex")) el.tabIndex = 0;
    el.addEventListener("keydown", function (e) {
      var a = op.vertical ? ["ArrowUp", "ArrowDown"] : ["ArrowLeft", "ArrowRight"];
      if (e.key === a[0]) { e.preventDefault(); api.ant(); } else if (e.key === a[1]) { e.preventDefault(); api.prox(); }
    });
    if (op.roda) {
      var acum = 0, trava = 0;
      el.addEventListener("wheel", function (e) {
        var d = op.roda === "horizontal" ? e.deltaX : (Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY);
        if (!d || (op.roda === "horizontal" && Math.abs(e.deltaX) < Math.abs(e.deltaY))) return;
        var proximo = Math.round(alvo) + (d > 0 ? 1 : -1); if (!loop && (proximo < 0 || proximo > n - 1)) return;
        e.preventDefault(); acum += d; var agora = Date.now();
        if (Math.abs(acum) > 30 && agora - trava > 380) { trava = agora; acum = 0; ir(proximo); }
      }, { passive: false });
    }
    function agendar() {
      clearTimeout(tAuto); if (!op.auto || poucoMov || !visivel || sobre || document.hidden) return;
      tAuto = setTimeout(function () { if (!loop && Math.round(alvo) >= n - 1) ir(0); else api.prox(); }, op.auto);
    }
    if (op.auto) {
      if (op.pausar !== false) { el.addEventListener("pointerenter", function () { sobre = true; agendar(); }); el.addEventListener("pointerleave", function () { sobre = false; agendar(); }); }
      document.addEventListener("visibilitychange", agendar);
    }
    new IntersectionObserver(function (e) { visivel = e[0].isIntersecting; el.classList.toggle("is-visivel", visivel); agendar(); }, { threshold: .2 }).observe(el);
    aplicar(pos, rel); ultimo = atual(); if (op.mudou) op.mudou(ultimo);
    return api;
  }

  function chip(m) {
    var d = m.d; if (!d.produto) return ""; var t = m.link ? "a" : "div";
    return "<" + t + ' class="cx-shr-chip"' + (m.link ? ' href="' + m.link + '"' : "") + (d.cor ? ' style="background:' + d.cor + '"' : "") + ">" + (d.miniatura ? '<img src="' + d.miniatura + '" alt="">' : "") +
      '<span class="cx-shr-ct"><b>' + d.produto + "</b><span>" + (d.preco || "") + (d.precoAntigo ? " <s>" + d.precoAntigo + "</s>" : "") + (d.avaliacoes ? ' · ★ ' + d.avaliacoes : "") + "</span></span></" + t + ">";
  }
  function preparar(el) {
    var o = el.dataset, its = lerItens(el), vel = num(o.velocidade, 40), cs = num(o.centro, 1.08), x = 0, ciclo = 0, sobre = false, vis = false, raf = 0, t0 = 0;
    el.classList.add("cx-shr"); el.style.setProperty("--cx-shr-w", num(o.largura, 200) + "px"); el.style.setProperty("--cx-shr-raio", num(o.raio, 36) + "px"); if (o.moldura === "sim") el.classList.add("com-moldura");
    if (poucoMov) el.classList.add("is-estatico");
    var trilho = document.createElement("div"); trilho.className = "cx-shr-trilho"; el.appendChild(trilho);
    var html = its.map(function (m) { m.el.remove(); return '<div class="cx-shr-reel"><div class="cx-shr-tela">' + midia(m) + "</div>" + chip(m) + "</div>"; }).join("");
    trilho.innerHTML = html + (poucoMov ? "" : html + html);
    var R = [].slice.call(trilho.children);
    R.forEach(function (r) { var v = r.querySelector("video"); if (v) v.autoplay = false; });
    function medir() { ciclo = its.length && R[its.length] ? R[its.length].offsetLeft - R[0].offsetLeft : 0; }
    medir();
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { var v = e.target.querySelector("video"); if (v) { if (e.isIntersecting && !poucoMov) v.play().catch(function () {}); else v.pause(); } }); }, { root: el, threshold: .4 });
    R.forEach(function (r) { io.observe(r); });
    function centro() { var c = el.clientWidth / 2; R.forEach(function (r) { var m = r.offsetLeft + r.offsetWidth / 2 + x, a = Math.min(1, Math.abs(m - c) / r.offsetWidth); r.style.transform = "scale(" + (1 + (cs - 1) * (1 - a)).toFixed(3) + ")"; }); }
    function quadro(t) { raf = 0; var dt = Math.min(50, t - (t0 || t)) / 1000; t0 = t; if (!sobre) x -= vel * dt; if (ciclo) { while (x < -ciclo) x += ciclo; } trilho.style.transform = "translateX(" + x.toFixed(1) + "px)"; centro(); if (vis) raf = requestAnimationFrame(quadro); }
    if (o.pausar !== "nao") { el.addEventListener("pointerenter", function () { sobre = true; }); el.addEventListener("pointerleave", function () { sobre = false; }); el.addEventListener("focusin", function () { sobre = true; }); el.addEventListener("focusout", function () { sobre = false; }); }
    centro(); if (poucoMov) return;
    new IntersectionObserver(function (e) { vis = e[0].isIntersecting; t0 = 0; if (vis && !raf) raf = requestAnimationFrame(quadro); }).observe(el);
    addEventListener("resize", medir);
  }
  function iniciar() { document.querySelectorAll('[data-cx="shoppable-reels"]').forEach(function (el) { if (!el.__cx) { el.__cx = 1; preparar(el); } }); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", iniciar); else iniciar();
})();

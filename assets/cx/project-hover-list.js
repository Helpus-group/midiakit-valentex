/* Project Hover List
   Uso:
   <div data-cx="project-hover-list">
     <a data-item href="#" data-imagem="assets/img/1.webp" data-alt="..." data-categoria="Festival · 2026"><h3>Nome do projeto</h3></a>
     ...
   </div>
   (data-item pode ser <a> com link ou <div> sem link.)
   Opções: data-largura-previa (260), data-altura-previa (320), data-compacto-abaixo (680 px). */
(function () {
  var poucoMovimento = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var toque = matchMedia("(hover: none)").matches;
  function preparar(el) {
    var o = el.dataset, limite = parseFloat(o.compactoAbaixo) || 680;
    el.classList.add("cx-project-hover-list");
    if (o.larguraPrevia) el.style.setProperty("--cx-phl-w", o.larguraPrevia + "px");
    if (o.alturaPrevia) el.style.setProperty("--cx-phl-h", o.alturaPrevia + "px");
    var previa = document.createElement("div"); previa.className = "cx-phl-previa"; previa.setAttribute("aria-hidden", "true");
    var imgs = [];
    var linhas = Array.from(el.querySelectorAll(":scope > [data-item]")).map(function (f, i) {
      var h = f.querySelector("h1,h2,h3,h4,h5,h6"), titulo = h ? h.innerHTML : f.innerHTML;
      var l = document.createElement(f.tagName === "A" ? "a" : "div");
      if (f.tagName === "A") { l.href = f.getAttribute("href"); if (f.target) l.target = f.target; } else l.tabIndex = 0;
      l.className = "cx-phl-linha";
      l.innerHTML = '<span class="cx-phl-n">' + String(i + 1).padStart(2, "0") + '</span><img class="cx-phl-mini" src="' + (f.dataset.imagem || "") + '" alt="">' +
        '<span class="cx-phl-t">' + titulo + '</span><span class="cx-phl-c">' + (f.dataset.categoria || "") + "</span>";
      var im = document.createElement("img"); im.src = f.dataset.imagem || ""; im.alt = f.dataset.alt || ""; im.decoding = "async"; previa.appendChild(im); imgs.push(im);
      return l;
    });
    el.replaceChildren.apply(el, linhas); el.appendChild(previa);

    function compacto() { el.classList.toggle("is-compacto", toque || el.clientWidth < limite); }
    compacto(); new ResizeObserver(compacto).observe(el);

    var ativa = -1, alvo = { x: 0, y: 0 };
    function ativar(i) {
      ativa = i;
      el.classList.toggle("tem-ativo", i >= 0);
      linhas.forEach(function (l, k) { l.classList.toggle("is-ativa", k === i); });
      imgs.forEach(function (im, k) { im.classList.toggle("is-ativa", k === i); });
      previa.classList.toggle("is-visivel", i >= 0 && !el.classList.contains("is-compacto"));
    }
    el.addEventListener("pointerover", function (e) { var l = e.target.closest(".cx-phl-linha"); if (l && e.pointerType === "mouse") ativar(linhas.indexOf(l)); });
    el.addEventListener("pointerleave", function () { ativar(-1); });
    el.addEventListener("focusin", function (e) { var l = e.target.closest(".cx-phl-linha"); if (l) { ativar(linhas.indexOf(l)); var r = l.getBoundingClientRect(); alvo.x = r.left + r.width * .6; alvo.y = r.top + r.height / 2; } });
    el.addEventListener("focusout", function (e) { if (!el.contains(e.relatedTarget)) ativar(-1); });
    if (poucoMovimento) return;

    // molas: posição segue o cursor; a velocidade horizontal entorta a prévia (skewY)
    var pos = { x: 0, y: 0 }, vel = { x: 0, y: 0 }, inclina = 0, vInc = 0, ultimoX = 0, ultimoT = 0, rodando = false, primeiro = true;
    var W = function () { return previa.offsetWidth; }, H = function () { return previa.offsetHeight; };
    function passo() {
      var k = 300, c = 32, m = .6, dt = 1 / 60;
      ["x", "y"].forEach(function (e) { var f = -k * (pos[e] - alvo[e]) - c * vel[e]; vel[e] += f / m * dt; pos[e] += vel[e] * dt; });
      var alvoInc = Math.max(-8, Math.min(8, (vel.x / 1500) * 8));
      vInc += (-200 * (inclina - alvoInc) - 20 * vInc) * dt; inclina += vInc * dt;
      previa.style.transform = "translate(" + (pos.x + 36).toFixed(1) + "px," + (pos.y - H() / 2).toFixed(1) + "px) skewY(" + inclina.toFixed(2) + "deg)";
      if (ativa >= 0 || Math.abs(vel.x) + Math.abs(vel.y) > .5) requestAnimationFrame(passo); else rodando = false;
    }
    el.addEventListener("pointermove", function (e) {
      if (e.pointerType !== "mouse") return;
      alvo.x = e.clientX; alvo.y = e.clientY;
      if (primeiro) { pos.x = alvo.x; pos.y = alvo.y; primeiro = false; }
      if (!rodando) { rodando = true; requestAnimationFrame(passo); }
    });
    el.addEventListener("pointerleave", function () { primeiro = true; });
  }
  function iniciar() { document.querySelectorAll('[data-cx="project-hover-list"]').forEach(preparar); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", iniciar); else iniciar();
})();

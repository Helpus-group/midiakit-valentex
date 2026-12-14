/* Text Cylinder · uso: <div data-cx="text-cylinder" data-faces="12" data-voltas=".75"><span data-item>Palavra</span>...</div>
   As palavras se repetem em volta do cilindro até completar data-faces; a rolagem gira o cilindro em X. */
(function () {
  var poucoMov = matchMedia("(prefers-reduced-motion: reduce)").matches;
  function preparar(el) {
    var o = el.dataset, itens = [].slice.call(el.querySelectorAll(":scope > [data-item]")), N = parseInt(o.faces || 12, 10), voltas = parseFloat(o.voltas || .75);
    el.classList.add("cx-tcyl");
    var cil = document.createElement("div"); cil.className = "cx-tcyl-cil"; cil.setAttribute("aria-hidden", "true");
    var faces = [];
    for (var i = 0; i < N; i++) { var f = document.createElement("p"); f.className = "cx-tcyl-face"; f.innerHTML = itens[i % itens.length].innerHTML; cil.appendChild(f); faces.push(f); }
    itens.forEach(function (it) { it.classList.add("cx-tcyl-sr"); it.style.cssText = "position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)"; });
    el.appendChild(cil);
    var R = 0, ang = 0, alvo = 0, raf = 0, passo = 360 / N;
    function arrumar() {
      var h = faces[0].offsetHeight * 1.08; R = (h / 2) / Math.tan(Math.PI / N);
      cil.style.height = (R * 2) + "px";
      faces.forEach(function (f, i) { f.style.transform = "translateY(-50%) rotateX(" + (-i * passo) + "deg) translateZ(" + R.toFixed(1) + "px)"; });
      pintar();
    }
    function pintar() {
      cil.style.transform = "translateZ(" + (-R).toFixed(1) + "px) rotateX(" + ang.toFixed(2) + "deg)";
      faces.forEach(function (f, i) {
        var a = ((ang - i * passo) % 360 + 540) % 360 - 180, c = Math.cos(a * Math.PI / 180);   // 1 = de frente
        f.style.opacity = c <= 0 ? 0 : (0.12 + 0.88 * Math.pow(c, 2.2)).toFixed(3);
      });
    }
    function quadro() { raf = 0; ang += (alvo - ang) * .12; pintar(); if (Math.abs(alvo - ang) > .02) raf = requestAnimationFrame(quadro); }
    function rolar() {
      var r = el.getBoundingClientRect(), p = (innerHeight - r.top) / (innerHeight + r.height);
      p = Math.max(0, Math.min(1, p)); alvo = p * 360 * voltas;
      if (poucoMov) { ang = Math.round(alvo / passo) * passo; pintar(); } else if (!raf) raf = requestAnimationFrame(quadro);
    }
    arrumar(); addEventListener("resize", arrumar); addEventListener("scroll", rolar, { passive: true }); rolar();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(arrumar);
  }
  function iniciar() { document.querySelectorAll('[data-cx="text-cylinder"]').forEach(function (el) { if (!el.__cx) { el.__cx = 1; preparar(el); } }); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", iniciar); else iniciar();
})();

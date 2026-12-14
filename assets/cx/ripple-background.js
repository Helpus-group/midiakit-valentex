/* Ripple Background
   Uso (dentro de uma seção com position relative): <div data-cx="ripple-background"></div>
   Linhas verticais finas que ondulam com um ruído lento; o cursor "arrasta" as linhas na direção do movimento,
   como passar a mão na água, e elas voltam com amortecimento. Um ponto marca o cursor.
   Opções: data-cor (padrão --texto), data-fundo (padrão --fundo), data-espaco (8 px entre linhas e pontos),
           data-ponto (sim|nao), data-sempre (sim = anima mesmo sem mouse; padrão: só com o mouse em cima, como o original). */
(function () {
  var poucoMovimento = matchMedia("(prefers-reduced-motion: reduce)").matches;
  function ruido(x, y) { // ruído suave barato (soma de senos)
    return Math.sin(x * 1.7 + Math.sin(y * 1.3)) * .5 + Math.sin(y * 1.9 + Math.sin(x * .9 + 1.3)) * .5;
  }
  function preparar(el) {
    var area = el.parentElement; if (getComputedStyle(area).position === "static") area.style.position = "relative";
    el.classList.add("cx-ripple-background"); el.setAttribute("aria-hidden", "true");
    var o = el.dataset, ESP = Math.max(4, parseFloat(o.espaco) || 8), sempre = o.sempre === "sim";
    var tela = document.createElement("canvas"), ctx = tela.getContext("2d"); el.appendChild(tela);
    var ponto = document.createElement("span"); ponto.className = "cx-rb-ponto"; if (o.ponto !== "nao") el.appendChild(ponto);
    var dpr = Math.min(2, devicePixelRatio || 1), w = 0, h = 0, linhas = [], cor = "#fff", fundo = "#000";
    var mouse = { x: -999, y: -999, sx: -999, sy: -999, vs: 0, lx: 0, ly: 0, a: 0, dentro: false }, visivel = false, rodando = false;
    function lerCores() { var cs = getComputedStyle(el); cor = o.cor || cs.getPropertyValue("--texto").trim() || cor; fundo = o.fundo || cs.getPropertyValue("--fundo").trim() || fundo; }
    function medir() {
      w = el.clientWidth; h = el.clientHeight; tela.width = w * dpr; tela.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      linhas = [];
      var nl = Math.ceil((w + 200) / ESP), np = Math.ceil((h + 30) / ESP), x0 = (w - ESP * nl) / 2, y0 = (h - ESP * np) / 2;
      for (var i = 0; i <= nl; i++) { var l = []; for (var j = 0; j <= np; j++) l.push({ x: x0 + ESP * i, y: y0 + ESP * j, wx: 0, wy: 0, cx: 0, cy: 0, cvx: 0, cvy: 0 }); linhas.push(l); }
      quadro(performance.now());
    }
    function quadro(t) {
      // cursor suavizado + velocidade
      mouse.sx += (mouse.x - mouse.sx) * .1; mouse.sy += (mouse.y - mouse.sy) * .1;
      var dx = mouse.x - mouse.lx, dy = mouse.y - mouse.ly, d = Math.hypot(dx, dy);
      mouse.vs += (Math.min(100, d) - mouse.vs) * .1; mouse.a = Math.atan2(dy, dx); mouse.lx = mouse.x; mouse.ly = mouse.y;
      ponto.style.transform = "translate(" + mouse.sx + "px," + mouse.sy + "px)";
      var alc = Math.max(175, mouse.vs);
      ctx.fillStyle = fundo; ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = cor; ctx.lineWidth = 1; ctx.beginPath();
      for (var i = 0; i < linhas.length; i++) {
        var l = linhas[i];
        for (var j = 0; j < l.length; j++) {
          var p = l[j];
          var n = ruido((p.x + t * .008) * .003, (p.y + t * .003) * .002) * 8;
          p.wx = Math.cos(n) * 12; p.wy = Math.sin(n) * 6;
          var ddx = p.x - mouse.sx, ddy = p.y - mouse.sy, dd = Math.sqrt(ddx * ddx + ddy * ddy);
          if (dd < alc) { var f = Math.cos(dd * .001) * (1 - dd / alc); p.cvx += Math.cos(mouse.a) * f * alc * mouse.vs * .00035; p.cvy += Math.sin(mouse.a) * f * alc * mouse.vs * .00035; }
          p.cvx += -p.cx * .01; p.cvy += -p.cy * .01; p.cvx *= .95; p.cvy *= .95;
          p.cx = Math.max(-50, Math.min(50, p.cx + p.cvx)); p.cy = Math.max(-50, Math.min(50, p.cy + p.cvy));
          var X = p.x + p.wx + (j ? p.cx : 0), Y = p.y + p.wy + (j ? p.cy : 0);
          if (j === 0) ctx.moveTo(X, Y); else ctx.lineTo(X, Y);
        }
      }
      ctx.stroke();
    }
    function laco(t) { if (!visivel || document.hidden || (!mouse.dentro && !sempre && mouse.vs < .05)) { rodando = false; return; } quadro(t); requestAnimationFrame(laco); }
    function ligar() { if (!rodando && visivel && !poucoMovimento) { rodando = true; requestAnimationFrame(laco); } }
    area.addEventListener("pointermove", function (e) { var r = el.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; if (!mouse.dentro) { mouse.sx = mouse.lx = mouse.x; mouse.sy = mouse.ly = mouse.y; } mouse.dentro = true; ponto.style.opacity = 1; ligar(); });
    area.addEventListener("pointerleave", function () { mouse.dentro = false; ponto.style.opacity = 0; });
    lerCores(); medir();
    var tt; new ResizeObserver(function () { clearTimeout(tt); tt = setTimeout(function () { lerCores(); medir(); }, 150); }).observe(el);
    new IntersectionObserver(function (e) { visivel = e[0].isIntersecting; ligar(); }).observe(el);
  }
  function iniciar() { document.querySelectorAll('[data-cx="ripple-background"]').forEach(preparar); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", iniciar); else iniciar();
})();

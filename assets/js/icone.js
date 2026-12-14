/* VALENTEX · ícone em linhas, em 3D
   O ícone é a mesma geometria do PNG da Entrada (medida pixel a pixel):
   dois pontos nas pontas (esquerda e direita) e 12 chevrons cujos vértices ficam
   igualmente espaçados (127 px) sobre a linha central. Aqui cada chevron vira uma
   linha 3D que gira em volta do eixo esquerda–direita, como uma onda de frequência.
   Parado (onda = 0, giro = 0) o desenho é idêntico ao logo.

   uso: var ic = Icone(canvas, { linha: 1 });
        ic.p.desenho = 0..1   (quanto das linhas já foi traçado; loader)
        ic.p.onda    = 0..1   (amplitude da onda)
        ic.p.giro    = rad    (giro de todas as linhas em volta do eixo)
        ic.p.alfa    = 0..1
*/
(function () {
  "use strict";
  var PX = 587;                       // meia largura do eixo, em px do PNG
  var L = [-587 / PX, 9.5 / PX], R = [586 / PX, -9.5 / PX];
  var KS = [-8, -7, -6, -5, -4, -3, -2, -1, 0, 1, 2, 3];
  var PASSO = 127 / PX;
  var CENTRO_Y = (-8 * PASSO + 3 * PASSO) / 2;   // centro vertical da caixa do ícone
  var reduz = matchMedia("(prefers-reduced-motion: reduce)").matches;

  function Icone(cv, opc) {
    opc = opc || {};
    var ctx = cv.getContext("2d");
    var p = { desenho: 1, onda: 0.35, giro: 0, alfa: 1, inclina: 0, girarY: 0, brilho: 1 };
    var w = 0, h = 0, dpr = 1, vis = true, t0 = performance.now(), rato = [0, 0], ratoS = [0, 0];

    function medir() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      var r = cv.getBoundingClientRect(); w = r.width; h = r.height;
      cv.width = Math.max(1, Math.round(w * dpr)); cv.height = Math.max(1, Math.round(h * dpr));
    }
    medir();
    if (window.ResizeObserver) new ResizeObserver(medir).observe(cv);
    if (window.IntersectionObserver) new IntersectionObserver(function (e) { vis = e[0].isIntersecting; }).observe(cv);
    if (opc.mouse !== false) window.addEventListener("pointermove", function (e) {
      rato[0] = e.clientX / innerWidth - 0.5; rato[1] = e.clientY / innerHeight - 0.5;
    }, { passive: true });

    function proj(x, y, z, esc, cx, cy) {
      // giro em Y (mouse) e leve inclinação em X
      var ay = p.girarY + ratoS[0] * 0.5, ax = p.inclina + ratoS[1] * 0.25;
      var x1 = x * Math.cos(ay) + z * Math.sin(ay), z1 = -x * Math.sin(ay) + z * Math.cos(ay);
      var y1 = y * Math.cos(ax) - z1 * Math.sin(ax), z2 = y * Math.sin(ax) + z1 * Math.cos(ax);
      var f = 4.2, k = f / (f + z2);
      return [cx + x1 * esc * k, cy + y1 * esc * k];
    }

    function quadro(agora) {
      requestAnimationFrame(quadro);
      if (!vis || w < 2) return;
      var t = reduz ? 0 : (agora - t0) / 1000;
      ratoS[0] += (rato[0] - ratoS[0]) * 0.05; ratoS[1] += (rato[1] - ratoS[1]) * 0.05;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      if (p.alfa <= 0.002) return;
      // o ícone tem 2 de largura por 2,38 de altura (unidades do eixo)
      var esc = Math.min(w / 2.06, h / 2.42) * 0.98, cx = w / 2, cy = h / 2 - CENTRO_Y * esc;
      var lw = Math.max(0.9, esc / 300) * (opc.linha || 1);
      var gl = ((t * 0.18) % 1.4) * 16 - 10;          // brilho que corre pelas linhas
      var pa = proj(L[0], L[1], 0, esc, cx, cy), pb = proj(R[0], R[1], 0, esc, cx, cy);
      var grad = ctx.createLinearGradient(cx - esc, 0, cx + esc, 0);
      var s = (Math.sin(t * 0.6) + 1) / 2;
      grad.addColorStop(0, "#7d8086");
      grad.addColorStop(Math.max(0.01, Math.min(0.99, 0.2 + s * 0.6)), "#ffffff");
      grad.addColorStop(1, "#7d8086");
      ctx.lineCap = "round"; ctx.lineJoin = "miter";
      for (var i = 0; i < KS.length; i++) {
        var k = KS[i], d = k * PASSO;
        var th = p.giro + p.onda * 0.55 * Math.sin(t * 1.1 + k * 0.62);
        var dd = d * (1 + p.onda * 0.05 * Math.sin(t * 1.7 + k));
        var ax = 0.0186 * d;
        var y = dd * Math.cos(th), z = dd * Math.sin(th);
        var pc = proj(ax, y, z, esc, cx, cy);
        // traço progressivo (loader): cada linha começa um pouco depois da anterior
        var ini = (i / KS.length) * 0.55, fr = Math.max(0, Math.min(1, (p.desenho - ini) / 0.45));
        if (fr <= 0) continue;
        var g = Math.exp(-Math.pow(k - gl, 2) / 1.6) * p.brilho;
        ctx.globalAlpha = p.alfa * Math.min(1, 0.72 + 0.28 * g + (k === 0 ? 0.1 : 0));
        ctx.strokeStyle = grad;
        ctx.lineWidth = lw * (1 + g * 0.6);
        ctx.beginPath();
        // metade esquerda e metade direita, cada uma do ponto da ponta ao vértice
        var f1 = Math.min(1, fr * 2), f2 = Math.max(0, fr * 2 - 1);
        ctx.moveTo(pa[0], pa[1]);
        ctx.lineTo(pa[0] + (pc[0] - pa[0]) * f1, pa[1] + (pc[1] - pa[1]) * f1);
        if (f2 > 0) ctx.lineTo(pc[0] + (pb[0] - pc[0]) * f2, pc[1] + (pb[1] - pc[1]) * f2);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    }
    requestAnimationFrame(quadro);
    return { p: p, medir: medir };
  }
  window.Icone = Icone;
})();

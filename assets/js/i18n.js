/* VALENTEX · PT / EN
   O português fica no HTML; o inglês vai no próprio elemento:
     data-en="..."                         troca o conteúdo (innerHTML)
     data-en-alt / -aria-label / -href / -title   trocam o atributo
   A escolha fica salva (localStorage) e pode vir na URL: ?lang=en ou ?lang=pt.
   Sem escolha salva, segue o idioma do navegador.
   Roda depois dos componentes da biblioteca (eles copiam os atributos ao montar). */
(function () {
  "use strict";
  var CHAVE = "valentex-lang", ATRS = ["alt", "aria-label", "href", "title"], raiz = document.documentElement;

  function inicial() {
    var q = new URLSearchParams(location.search).get("lang");
    if (q === "en" || q === "pt") return q;
    try { var s = localStorage.getItem(CHAVE); if (s) return s; } catch (e) {}
    return /^pt/i.test(navigator.language || "pt") ? "pt" : "en";
  }

  function aplicar(l) {
    var en = l === "en";
    raiz.lang = en ? "en" : "pt-BR";
    raiz.setAttribute("data-idioma", en ? "en" : "pt");
    document.querySelectorAll("[data-en]").forEach(function (el) {
      if (el.dataset.pt === undefined) el.dataset.pt = el.innerHTML;
      el.innerHTML = en ? el.dataset.en : el.dataset.pt;
    });
    ATRS.forEach(function (a) {
      document.querySelectorAll("[data-en-" + a + "]").forEach(function (el) {
        var g = "data-pt-" + a;
        if (!el.hasAttribute(g)) el.setAttribute(g, el.getAttribute(a) || "");
        el.setAttribute(a, en ? el.getAttribute("data-en-" + a) : el.getAttribute(g));
      });
    });
    document.querySelectorAll("[data-lang]").forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.lang === (en ? "en" : "pt")); });
    document.title = en ? "VALENTEX · Media kit 2027 · DJ & Producer" : "VALENTEX · Mídia kit 2027 · DJ & Producer";
    try { localStorage.setItem(CHAVE, en ? "en" : "pt"); } catch (e) {}
    window.dispatchEvent(new CustomEvent("idioma", { detail: en ? "en" : "pt" }));
  }

  window.Idioma = {
    atual: function () { return raiz.getAttribute("data-idioma") === "en" ? "en" : "pt"; },
    t: function (pt, en) { return window.Idioma.atual() === "en" ? en : pt; },
    definir: aplicar
  };
  function ligar() {
    document.querySelectorAll("[data-lang]").forEach(function (b) {
      b.addEventListener("click", function () { aplicar(b.dataset.lang); });
    });
    aplicar(inicial());
  }
  // os componentes montam no DOMContentLoaded; este ouvinte vem depois deles
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", ligar); else ligar();
})();

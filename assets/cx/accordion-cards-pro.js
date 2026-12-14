/* Accordion Cards Pro
   Uso:
   <div data-cx="accordion-cards-pro">
     <div data-item data-imagem="assets/img/1.webp" data-alt="..." data-tag="Techno">
       <h3>Frase de impacto.</h3><p>Texto curto.</p><a data-cta href="#">Ouvir</a>
     </div>
     ...
   </div>
   Opções: data-inicial (0), data-altura (460), data-raio (0), data-gap (6), data-cresce (3.1),
           data-brilho (sim|nao), data-numero (sim|nao), data-parallax (sim|nao), data-clique (sim = abre no clique em vez do hover). */
(function () {
  var poucoMovimento = matchMedia("(prefers-reduced-motion: reduce)").matches;
  function preparar(el) {
    var o = el.dataset;
    el.classList.add("cx-accordion-cards-pro");
    [["altura", "--cx-acp-altura", "px"], ["raio", "--cx-acp-raio", "px"], ["gap", "--cx-acp-gap", "px"], ["cresce", "--cx-acp-cresce", ""]].forEach(function (p) { if (o[p[0]]) el.style.setProperty(p[1], o[p[0]] + p[2]); });
    if (o.brilho !== "nao") el.classList.add("com-brilho");
    if (o.numero === "sim") el.classList.add("com-numero");
    var parallax = o.parallax !== "nao" && !poucoMovimento;
    var cards = Array.from(el.querySelectorAll(":scope > [data-item]")).map(function (f, i) {
      var h = f.querySelector("h1,h2,h3,h4,h5,h6"), a = f.querySelector("a[data-cta]");
      var corpo = Array.from(f.children).filter(function (c) { return c !== h && c !== a; }).map(function (c) { return c.outerHTML; }).join("");
      var c = document.createElement("div"); c.className = "cx-acp-card"; c.tabIndex = 0; c.setAttribute("role", "button");
      c.setAttribute("aria-label", (f.dataset.tag || "") + " " + (h ? h.textContent : ""));
      c.innerHTML = '<img src="' + (f.dataset.imagem || "") + '" alt="' + (f.dataset.alt || "") + '" decoding="async"><span class="cx-acp-brilho"></span>' +
        '<span class="cx-acp-num">' + String(i + 1).padStart(2, "0") + "</span>" + (f.dataset.tag ? '<span class="cx-acp-tag">' + f.dataset.tag + "</span>" : "") +
        '<div class="cx-acp-info"><h3>' + (h ? h.innerHTML : "") + '</h3><div class="cx-acp-desc">' + corpo + "</div>" +
        (a ? '<a href="' + a.getAttribute("href") + '">' + a.innerHTML + "</a>" : "") + "</div>";
      return c;
    });
    el.replaceChildren.apply(el, cards);
    function abrir(i) { cards.forEach(function (c, k) { c.classList.toggle("is-aberto", k === i); c.setAttribute("aria-expanded", k === i); c.querySelectorAll("a").forEach(function (a) { a.tabIndex = k === i ? 0 : -1; }); }); }
    var clique = o.clique === "sim" || matchMedia("(hover: none)").matches;
    if (!clique) el.addEventListener("pointerover", function (e) { var c = e.target.closest(".cx-acp-card"); if (c && e.pointerType === "mouse") abrir(cards.indexOf(c)); });
    el.addEventListener("click", function (e) { var c = e.target.closest(".cx-acp-card"); if (c && !e.target.closest("a")) abrir(cards.indexOf(c)); });
    el.addEventListener("keydown", function (e) { var c = e.target.closest(".cx-acp-card"); if (c && e.target === c && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); abrir(cards.indexOf(c)); } });
    el.addEventListener("pointermove", function (e) {
      var c = e.target.closest(".cx-acp-card"); if (!c) return;
      var r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      c.style.setProperty("--gx", (x * 100).toFixed(1) + "%"); c.style.setProperty("--gy", (y * 100).toFixed(1) + "%");
      if (parallax) { c.style.setProperty("--px", ((.5 - x) * 28).toFixed(1) + "px"); c.style.setProperty("--py", ((.5 - y) * 20).toFixed(1) + "px"); }
    });
    el.addEventListener("pointerleave", function () { cards.forEach(function (c) { c.style.removeProperty("--px"); c.style.removeProperty("--py"); }); });
    abrir(Math.min(cards.length - 1, parseInt(o.inicial, 10) || 0));
  }
  function iniciar() { document.querySelectorAll('[data-cx="accordion-cards-pro"]').forEach(preparar); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", iniciar); else iniciar();
})();

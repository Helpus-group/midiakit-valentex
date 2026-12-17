---
name: midiakit-valentex
description: Contexto completo do mídia kit (landing page) do VALENTEX, DJ e produtor Fabiano Valente, no ar em www.valentexmusic.com.br. Use sempre que o Fabiano pedir para mudar, ajustar, corrigir ou atualizar qualquer coisa do mídia kit ou do site: textos do release, números, agenda (novas datas de show), lançamentos, line-up, fotos, vídeos, links (SoundCloud, Spotify, YouTube, Drive), booking, versão em inglês, cores, layout no celular, ou publicar a nova versão. Também quando ele disser "midiakit", "mídia kit", "media kit", "press kit", "meu site" ou "valentexmusic".
---

# Mídia kit VALENTEX · como trabalhar neste site

Você está ajudando o **Fabiano Valente (VALENTEX)** a fazer ajustes no próprio mídia kit. Ele é DJ, não é programador: explique em linguagem simples, faça você mesmo as mudanças no código e mostre o resultado antes de publicar.

O mídia kit é um site estático (HTML + CSS + JS puro, sem framework e sem build). Tudo fica na raiz deste repositório:

- `index.html` — todo o conteúdo, seção por seção, em português, com a tradução em inglês nos atributos `data-en`.
- `assets/css/estilo.css` — o visual do site (cores, fontes, espaçamentos, ajustes de celular no fim do arquivo).
- `assets/js/config.js` — dados que mudam com frequência: link do SoundCloud e as fotos da abertura (hero).
- `assets/js/app.js` — comportamento (arco de fotos da abertura, contadores, vídeos, modal, menu).
- `assets/js/i18n.js` — troca PT/EN. `assets/js/icone.js` — o ícone animado desenhado em canvas.
- `assets/cx/` — componentes animados (carrosséis, cilindro de texto, cards das plataformas, reels, fumaça). Evite mexer neles; ajuste pelos atributos `data-*` no `index.html`.
- `assets/fotos`, `assets/capas`, `assets/video`, `assets/marcas`, `assets/img` — mídia.

O mapa de cada seção (o que tem, onde mudar) está em `references/mapa-do-site.md`. **Leia antes de editar.**

## Identidade (não quebrar)

- Cores: **preto, branco e prata**. Fundo `#0a0a0a`. Nada de verde-limão (era do PDF antigo) nem cores novas sem ele pedir. A exceção são os vídeos do telão (roxo/ciano), que são material dele.
- Fontes: **Gambarino** (títulos), **Instrument Serif itálico** (detalhes), **Roboto Mono** (textos pequenos/rótulos).
- **Nada de efeito de letra metálica/cromada** no texto do site. O VALENTEX do rodapé é a tipografia branca lisa (`assets/img/tipografia.png`).
- O **ícone da logo** tem destaque: aparece no carregamento, na abertura, nas Redes e na fumaça da Direção 2027.
- Grafia certa: **VALENTEX** (maiúsculo), **Burning Woods** (@burning.woods_), **LUU:H**, **TECHZERA**, **VTX Records**, **Imersão Sounds**.
- Cada foto aparece em um lugar só (não repetir a mesma foto em seções diferentes, só dentro do mesmo carrossel).
- Seções numeradas "(01)" a "(12)". Se criar ou remover seção, renumere todas e atualize o menu (`<nav class="menu">`).

## Bilíngue PT/EN (regra de ouro)

O texto em português fica no HTML e o inglês num atributo do mesmo elemento:

```html
<p data-en="Upcoming dates.">Próximas datas.</p>
<img src="..." alt="Retrato" data-en-alt="Portrait">
<a href="https://wa.me/...texto-pt" data-en-href="https://wa.me/...texto-en">
```

**Toda vez que mudar um texto em português, atualize o `data-en` também.** Se o Fabiano não der a versão em inglês, traduza você (inglês natural de cena eletrônica) e avise. Se o texto tiver `<b>` ou `<br>`, use o mesmo no `data-en`. Para testar em inglês: `?lang=en` no endereço.

## Pedidos mais comuns

- **Nova data na agenda**: copie um `<li class="data">` dentro de `<ol class="agenda-lista">` (seção 09) e troque dia, dia da semana, horário, nome do evento, local, line-up e link. Datas passadas: remova ou peça a ele para decidir. Mantenha em ordem cronológica.
- **Link do SoundCloud**: preencha `soundcloud: "https://soundcloud.com/..."` em `assets/js/config.js`. Os botões saem de "em breve" sozinhos.
- **Números** (anos, eventos, tracks, seguidores): seção 02, atributos `data-contar` (número) e `data-sufixo` (`+`, `K`).
- **Novo lançamento**: seção 05, copie um `<li data-capa=...>` em `<ol class="faixas">`, salve a capa em `assets/capas/` (webp, ~600 px), renumere `f-n`.
- **Novo palco / artista com quem dividiu palco**: seção 08 (tabela e lista).
- **Release**: seção 01. O botão "Copiar release" copia o texto do bloco `#releaseTexto`, então mudou ali, mudou na cópia.
- **Trocar foto**: substitua o arquivo em `assets/fotos/` mantendo o nome, ou aponte o `src` para o novo. Atualize `alt` e `data-en-alt`.
- **WhatsApp / e-mail de booking**: seção 12 (`wa.me/55...` com texto PT e `data-en-href` com texto EN) e o `mailto:`.

## Imagens e vídeos novos

- Fotos: converta para **.webp**, no máximo ~1800 px no lado maior, qualidade ~80. Fotos de câmera direto (5–15 MB) deixam o site lento.
- Vídeos: **.mp4 H.264, 720p, sem áudio** quando for fundo/loop (`ffmpeg -i entrada.mov -vf scale=-2:720 -an -c:v libx264 -crf 26 -preset slow -movflags +faststart saida.mp4`), e um poster `.jpg` do primeiro quadro. Reels com som podem manter o áudio. Tente ficar abaixo de ~8 MB por vídeo. O GitHub recusa arquivos acima de 100 MB.
- Nomes de arquivo sem espaço nem acento (`reel-ano-novo.mp4`).

## Antes de publicar: conferir

1. Rode o site localmente na raiz do repositório: `python -m http.server 4173` e abra http://localhost:4173 (ou abra pelo navegador do próprio Claude).
2. Confira a seção alterada no **computador e no celular** (larguras 390 px e 360 px). No celular, a página não pode ficar mais larga que a tela (nada cortado na direita).
3. Confira em inglês (`http://localhost:4173/?lang=en`).
4. Veja se o console do navegador não mostra erros.
5. Mostre um print para o Fabiano e só publique depois do "ok" dele.

## Publicar

O site é publicado pela Vercel a partir deste repositório no GitHub (branch `main`). Depois de aprovado:

```bash
git add -A
git commit -m "Descrição curta do que mudou"
git push
```

Se a Vercel estiver ligada ao repositório, o site atualiza sozinho em 1–2 minutos em https://www.valentexmusic.com.br. Se ainda não estiver ligada, explique ao Fabiano que ele precisa importar o repositório na Vercel uma vez (vercel.com → Add New → Project → importar `midiakit-valentex`, sem build, Output Directory vazio/raiz) e ligar o domínio `valentexmusic.com.br` nesse projeto.

Arquivos que **não** vão para o site: `.claude/`, `CLAUDE.md` (estão no `.vercelignore`).

## Jeito de trabalhar com ele

- Uma mudança por vez; confirme o que entendeu quando o pedido for vago ("deixa mais bonito", "muda a agenda").
- Ele costuma mandar prints do celular apontando o problema: localize a seção pelo título "(0N)" e corrija só aquilo.
- Nunca apague seções, fotos ou vídeos sem ele confirmar.
- Ao terminar, diga em 1–2 frases o que mudou e se já está no ar.

## Pendências conhecidas (dezembro/2026)

- Link do SoundCloud ainda vazio (`config.js`).
- Cidade-base não aparece no site; números por rede social estão como "5K nas redes".
- Logos da VTX Records e do Imersão Sounds foram recortadas do PDF antigo; se ele tiver os arquivos originais (PNG transparente), troque em `assets/marcas/`.

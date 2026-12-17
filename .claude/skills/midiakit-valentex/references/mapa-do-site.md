# Mapa do site · seção por seção (index.html)

Ordem na página, de cima para baixo. Procure pelo `id` ou pelo comentário `<!-- 0N · NOME -->`.

| Seção | id | O que tem | Onde mudar |
|---|---|---|---|
| Carregamento | `#loader` | Ícone se desenhando linha a linha + contador 000→100 | `assets/js/icone.js` (não precisa mexer) |
| Topo | `.topo` | Logo, "Midiakit 2027", botão PT/EN, Menu | `index.html` (topo) e `<nav class="menu">` |
| Abertura (hero) | `#inicio` | Ícone grande; ao rolar, arco 3D com 4 fotos, fundo = foto ativa desfocada | Fotos em `assets/js/config.js → hero` (`src` e `titulo: [pt, en]`) |
| Abertura texto | `.abertura` | "Mídia kit · 2027", tipografia VALENTEX, "Frequência que conecta", "Música não é só som. É conexão." | `index.html` |
| (01) Sobre o artista | `#release` | Frase grande em fluido prateado + foto retrato + release em 4 parágrafos + botões "Copiar release" e "Bio / presskit" (Drive) | `index.html`; foto `assets/fotos/release-retrato.webp` |
| (02) Em números | `#numeros` | 4 contadores: 20+ anos, 60 eventos, 10 tracks, 5K nas redes. Fundo: vídeo do telão 02 | `data-contar` / `data-sufixo`; vídeo `assets/video/telao/telao-02.mp4` |
| (03) Estúdio & pista | `#galeria` | Carrossel DNA com 5 fotos repetidas 2x (10 cards) + botões das fotos em alta e Press/style (Drive) | `<div data-cx="dna-carousel">`: manter a ordem alternada para não ficarem 2 iguais juntas |
| (04) Sonoridade & performance | `#sonoridade` | Cilindro 3D girando com os 3 gêneros + lista com prévia de foto ao passar o mouse (4 itens) | Gêneros: `<span data-item>`; lista: `<a data-item data-imagem=...>` (fotos `som-1..4`) |
| (05) Música & releases | `#musica` | Pilha de capas + lista de 7 faixas com link do Spotify | `<ol class="faixas">`, capas em `assets/capas/` |
| (06) Ouça & assista | `#plataformas` | 3 cards: Spotify (player do artista), SoundCloud ("em breve" até ter link), YouTube (aftermovie). No celular: card aberto em cima, outros 2 como miniaturas 4:5 | `index.html` + regras de celular no fim de `estilo.css` |
| (07) Live experience | `#aovivo` | Faixa de reels verticais rolando; ao tocar, abre com som num modal. Botões para o aftermovie e o vídeo da VTX no YouTube | `<video data-item ... data-produto="Nome" data-preco="Legenda">`; vídeos em `assets/video/reel-*` |
| (08) Line-up | `#palcos` | Título "Line-up" com fotos dentro das letras; "Dividiu palco com" (Gui Boratto, Viktor Mora, Volac, Juicce, Gorkiz) e tabela de casas/eventos | `<ol class="artistas">` e `<table class="tabela">` |
| (09) Agenda | `#agenda` | Próximas datas (hoje: Réveillon Seu Zé Essência, 31/12/2026, Trancoso/BA) | Copiar `<li class="data">` em `<ol class="agenda-lista">` |
| (10) Projetos & marcas | `#projetos` | VTX Records e Imersão Sounds (logos + texto), ícone cheio de fumaça e lista "Direção 2027" | `index.html`; logos em `assets/marcas/` |
| (11) Acompanhe VALENTEX | `#redes` | Ícone animado com Instagram, Spotify, YouTube e SoundCloud nos 4 vértices | `index.html` (SoundCloud vem do `config.js`) |
| (12) Booking | `#booking` | "Vamos fechar uma data?", foto, botão WhatsApp (texto pronto PT/EN), e-mail, links do Drive. Fundo: vídeo do telão 01 | `index.html`; vídeo `assets/video/telao/telao-01.mp4` |
| Rodapé | `.rodape` | Tipografia VALENTEX gigante, atalhos, Instagrams, © 2027 | `index.html` |

## Contatos e links oficiais

- WhatsApp: +55 15 99695-5595 (`wa.me/5515996955595`)
- E-mail: v4lentex@gmail.com
- Instagram: https://www.instagram.com/djvalentex/ · @vtxrecord · @imersaosounds
- Spotify: https://open.spotify.com/artist/3ewQiJuRewIToJPERQXjD4
- YouTube: https://www.youtube.com/@FabianoValentex
- SoundCloud: (pendente)
- Drive · Bio/presskit: https://drive.google.com/drive/folders/1A11LmKi5tEBMxcV10Wq0yngMWVXt08yC
- Drive · Fotos: https://drive.google.com/drive/folders/1dHne813j-Z7Ms0AL0arKDU-BcuAuGi_L
- Drive · Press/style: https://drive.google.com/drive/folders/1peK3UVLg9XMgYCSSZtfyFBKe393saPE7

## Dados do artista

- Nome artístico: VALENTEX · nome civil: Fabiano Valente
- Gêneros: Melodic Techno, Progressive, Organic House
- Slogan: "Frequência que conecta" / "Frequency that connects"
- Referências: Tale Of Us, Mind Against, Vintage Culture
- Collab frequente: LUU:H
- Endereço do site: https://www.valentexmusic.com.br (valentexmusic.com.br redireciona para o www)

## Detalhes técnicos que costumam pegar

- **Celular**: `html, body, section { overflow-x: clip }` evita a página ficar mais larga que a tela. Elementos novos em grade precisam de `min-width: 0`. Títulos no celular usam `clamp(38px, 11.5vw, 72px)`.
- **Vídeos de fundo** (telão) só tocam quando a seção está na tela (`app.js`, IntersectionObserver) e são escurecidos por um gradiente (`::before`). Se trocar o vídeo, mantenha `muted loop playsinline preload="none"` e um `poster`.
- **Embeds** (Spotify/YouTube) usam `data-src` e só carregam quando o card abre. Para trocar o vídeo do YouTube, mude o ID em `youtube-nocookie.com/embed/ID`.
- Arquivos com `bourning` no nome são do evento **Burning Woods** (nome antigo só no arquivo; no texto sempre "Burning Woods").
- Os OG tags (`og:image`, `og:url`, `canonical`) apontam para www.valentexmusic.com.br; a foto de prévia no WhatsApp é `assets/fotos/hero-pista-predios.webp`.

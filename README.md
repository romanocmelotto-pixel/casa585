# Landing Page — Imóvel à Venda no Bairro São Lucas, Volta Redonda (RJ)

Landing page estática, responsiva (*mobile-first*) e pronta para publicação, desenvolvida exclusivamente para apresentação comercial do imóvel residencial com potencial comercial no bairro **São Lucas, Volta Redonda – RJ** (terreno de 350 m² — 10 × 35 m, 100 m² construídos, R$ 480.000).

## Estrutura do Projeto

- `index.html` — Estrutura semântica completa (7 seções), SEO, Open Graph para WhatsApp/redes sociais, dados estruturados (Schema.org) e links segmentados de WhatsApp.
- `styles.css` — Identidade visual minimalista contemporânea utilizando exclusivamente a tipografia **Inter** (pesos 300, 400, 500, 600 e 700).
- `app.js` — Controle da animação aérea 3D com crossfade contínuo, galeria com lightbox (*touch swipe* + teclado), compartilhamento rápido e transições suaves.
- `assets/photos/` — 8 fotografias reais do imóvel tratadas e otimizadas em WebP (desktop + versão leve para mobile) com fallback JPEG.
- `assets/renders/` — Perspectiva panorâmica conceitual da fachada reformada (`hero-fachada-conceitual`) e 3 perspectivas aéreas 3D fotorrealistas na mesma câmera e enquadramento (`cena-1-lazer`, `cena-2-comercial`, `cena-3-kitnets`).
- `assets/video/terreno-3-possibilidades.webp` — Animação em loop com crossfade suave pronta para compartilhamento ou fallback sem JavaScript.
- `assets/og-cover.jpg` — Capa 1200 × 630 otimizada para pré-visualização no WhatsApp.
- `robots.txt` — Configuração básica de indexação.

## Como Publicar Gratuitamente (Pronto para QR Code na Placa)

O projeto não requer servidor nem etapa de build — basta publicar os arquivos estáticos (`index.html`, `styles.css`, `app.js`, `robots.txt` e a pasta `assets/`):

1. **Netlify Drop (mais rápido — sem linha de comando):**
   - Acesse [app.netlify.com/drop](https://app.netlify.com/drop) e arraste a pasta do projeto.
   - Em segundos você receberá um endereço HTTPS gratuito (ex.: `https://imovel-sao-lucas-vr.netlify.app`), que pode ser personalizado nas configurações do site.
2. **Vercel / Cloudflare Pages / GitHub Pages:**
   - Suba a pasta em um repositório e conecte diretamente — o site funciona imediatamente na raiz (`index.html`).

> **Dica para o QR Code da placa:** Após publicar e testar a URL no celular, gere o QR Code apontando para a URL HTTPS final e imprima com boa margem de contraste (preto sobre branco) para leitura rápida à distância.

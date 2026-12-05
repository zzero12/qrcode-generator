# Gerador de QR Code

Gera QR codes personalizados no navegador e permite baixar em **PNG, SVG, JPEG, WebP ou PDF**.
Site 100% estático: nada é enviado para servidores.

**Stack:** Vite + React + TypeScript + Tailwind · `qr-code-styling` · `jspdf` · GitHub Pages.

## Rodando localmente

```bash
npm install
npm run dev       # desenvolvimento
npm run build     # gera o site estático em dist/
npm run preview   # serve o dist/ localmente
```

## Recursos

- Tipos de conteúdo: link, texto, Wi-Fi, e-mail, telefone, SMS e contato (vCard)
- Personalização: cores, fundo transparente, formato dos pontos e dos cantos, tamanho, margem, correção de erro e logo no centro
- Download em PNG, SVG, JPEG, WebP e PDF, além de copiar a imagem

## PWA / offline

- Instalável no celular e no desktop (botão **Instalar app** no Chrome e no Edge; no iOS, use Compartilhar → Adicionar à Tela de Início).
- Depois da primeira visita, tudo funciona sem internet, inclusive a exportação em PDF.
- Quando sai uma versão nova, aparece o aviso **Atualizar**, para a pessoa não perder o que está editando.
- O service worker **não roda no `npm run dev`**. Para testar o modo offline, use `npm run build && npm run preview`
  e marque *Offline* no DevTools (Application → Service Workers).
- Os ícones são gerados a partir de `public/favicon.svg` com `npm run icons`.
- Para funcionar, o PWA exige HTTPS. No GitHub Pages, marque **Enforce HTTPS** na configuração do domínio.

## Publicação

Veja [docs/SETUP.md](docs/SETUP.md) (GitHub Pages com domínio próprio).

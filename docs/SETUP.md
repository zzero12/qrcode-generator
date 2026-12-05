# Publicação: GitHub Pages com domínio próprio

## 1. Repositório e Pages

1. Crie o repositório no GitHub e faça push na branch `main`.
2. **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. A cada push na `main`, o [workflow](../.github/workflows/deploy.yml) faz o build e publica o site.

## 2. Verificar o domínio (recomendado)

Evita que outra pessoa use seu domínio no GitHub Pages.

1. No GitHub, abra **seu perfil → Settings → Pages → Add a domain**.
2. Crie o registro **TXT** que o GitHub indicar no seu provedor de DNS e clique em **Verify**.

## 3. DNS

Configure no provedor do domínio (Registro.br, Cloudflare, GoDaddy etc.).

### Subdomínio (ex.: `qr.seudominio.com.br`) — mais simples

| Tipo  | Nome | Valor                   |
|-------|------|-------------------------|
| CNAME | `qr` | `<seu-usuario>.github.io` |

### Domínio raiz (ex.: `seudominio.com.br`)

| Tipo | Nome | Valor |
|------|------|-------|
| A    | `@`  | `185.199.108.153` |
| A    | `@`  | `185.199.109.153` |
| A    | `@`  | `185.199.110.153` |
| A    | `@`  | `185.199.111.153` |
| AAAA | `@`  | `2606:50c0:8000::153` |
| AAAA | `@`  | `2606:50c0:8001::153` |
| AAAA | `@`  | `2606:50c0:8002::153` |
| AAAA | `@`  | `2606:50c0:8003::153` |
| CNAME | `www` | `<seu-usuario>.github.io` |

> Se usar Cloudflare, deixe os registros como **DNS only** (nuvem cinza) até o GitHub emitir o certificado HTTPS.

## 4. Apontar o domínio no repositório

1. **Settings → Pages → Custom domain**: digite o domínio e clique em **Save**.
2. Aguarde o check de DNS ficar verde. Pode levar de alguns minutos a algumas horas.
3. Marque **Enforce HTTPS** quando a opção liberar.

> Com deploy via GitHub Actions, o domínio fica salvo nas configurações do Pages. Não precisa de arquivo `CNAME` no repositório.

## Observação

O site é publicado na raiz do domínio, por isso o `vite.config.ts` usa `base: '/'`.
Se algum dia você publicar sem domínio próprio (em `usuario.github.io/<repo>/`), defina
`VITE_BASE: /<repo>/` no passo de build do workflow.

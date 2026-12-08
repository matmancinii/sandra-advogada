# Sandra Cardoso Allara — Site institucional

Site institucional da advogada **Sandra Cardoso Allara** (OAB/SP 184.852), especializada em Direito Trabalhista Empresarial. Desenvolvido a partir do protótipo do Figma Make, sem fotografia e sem formulário: o contato é feito apenas por **WhatsApp** e **e-mail**.

## Tecnologias

- React 18 + TypeScript
- Tailwind CSS 4 (configuração no próprio `src/index.css`)
- Vite 6
- Tipografia: DM Sans e Instrument Serif (Google Fonts)

## Estrutura

```
.
├── .github/workflows/deploy.yml   # publicação automática no GitHub Pages
├── public/favicon.svg
├── src/
│   ├── components/                # Header, Hero, Statement, About, Services,
│   │                              # Differentials, Contact, Footer + peças de UI
│   ├── data/site.ts               # TODO o conteúdo editável (textos, contatos, serviços)
│   ├── hooks/                     # useActiveSection, useScrolled
│   ├── lib/style.ts
│   ├── App.tsx · main.tsx · index.css
├── index.html
├── package.json · tsconfig.json · vite.config.ts
```

## Como executar

Requer Node.js 18 ou superior.

```bash
npm install
npm run dev        # desenvolvimento em http://localhost:5173
npm run build      # verificação de tipos + build de produção em /dist
npm run preview    # visualiza o build localmente
```

## Como editar o conteúdo

Telefone, e-mail, OAB, textos dos serviços e dos diferenciais ficam em `src/data/site.ts`.
As mensagens pré-preenchidas do WhatsApp também são definidas ali (cada serviço da seção "Atuação" abre uma conversa já com o assunto).

## Como publicar no GitHub

```bash
git init
git add .
git commit -m "Site institucional Sandra Cardoso Allara"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/NOME-DO-REPOSITORIO.git
git push -u origin main
```

> Rode `npm install` antes do primeiro commit e inclua o `package-lock.json` gerado: o workflow de publicação usa `npm ci`.

### GitHub Pages (opcional)

1. No repositório, abra **Settings → Pages**.
2. Em **Build and deployment → Source**, escolha **GitHub Actions**.
3. A cada `push` na branch `main`, o workflow `.github/workflows/deploy.yml` publica o site.

O site fica disponível em `https://SEU-USUARIO.github.io/NOME-DO-REPOSITORIO/`.
O `base: "./"` em `vite.config.ts` já deixa o build compatível com esse endereço.

## Decisões de design

- **Sem fotografia:** a moldura em arco do hero foi removida. A arte em linhas do monograma passou a sangrar pelo lado direito da tela e o selo de 25 anos, a OAB e a região foram reorganizados em uma faixa inferior, de modo que a composição funciona sem imagem.
- **Movimento:** a única animação automática é a abertura do hero (texto e traços do monograma). O restante responde a ações do usuário (hover, menu). `prefers-reduced-motion` é respeitado.
- **Acessibilidade:** link "ir para o conteúdo", foco visível, `aria-current` na navegação, menu móvel fecha com ESC e trava a rolagem.

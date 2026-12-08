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


## Decisões de design

- **Sem fotografia:** a moldura em arco do hero foi removida. A arte em linhas do monograma passou a sangrar pelo lado direito da tela e o selo de 25 anos, a OAB e a região foram reorganizados em uma faixa inferior, de modo que a composição funciona sem imagem.
- **Movimento:** a única animação automática é a abertura do hero (texto e traços do monograma). O restante responde a ações do usuário (hover, menu). `prefers-reduced-motion` é respeitado.
- **Acessibilidade:** link "ir para o conteúdo", foco visível, `aria-current` na navegação, menu móvel fecha com ESC e trava a rolagem.

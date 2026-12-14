# LUNA: protótipo da landing page

Protótipo navegável da landing page da LUNA, Empresa Júnior de Computação da UEPB. É um site estático publicado no GitHub Pages.

## Regras

- **Nunca faça commit nem push.** Deixe as alterações no working tree; quem faz commit é a pessoa responsável pelo projeto. Isso também vale para `git add`, `git commit --amend`, rebase, criar branches ou qualquer outro comando que altere o histórico.
- Escreva todo texto visível na página, todo comentário no código e toda resposta em português do Brasil.
- Não adicione dependências, frameworks nem etapa de build. A página tem que abrir com dois cliques no `index.html`, sem servidor.

## Estrutura

```text
index.html              página inicial, com todas as seções
paginas/                uma página por item do menu
  sobre.html
  servicos.html
  missoes.html
  como-trabalhamos.html
  tripulacao.html
  faq.html
  contato.html
css/styles.css          estilos de todas as páginas
js/conteudo.js          conteúdo editável (window.LUNA)
componentes/header.js   <site-header>: menu, menu do celular e logo
componentes/footer.js   <site-footer>: rodapé, botão do WhatsApp e modal
js/main.js              interações; cada bloco só roda se a seção existir na página
assets/favicon.svg      ícone da aba
```

- **Não altere o `index.html`** sem pedido explícito. Ele tem o próprio header e rodapé, escritos no HTML e independentes dos componentes; os links do menu e do rodapé apontam para as páginas de `paginas/`. Mudanças no header ou no rodapé das páginas internas não chegam ao index sozinhas: ao mudar um link ou item de menu, mude também no `index.html`.
- **Header e rodapé das páginas de `paginas/`** ficam só em `componentes/header.js` e `componentes/footer.js`, como os componentes `<site-header pagina="id">` e `<site-footer>`. Nunca copie o HTML deles para dentro das páginas. O atributo `pagina` marca o item atual do menu: `inicio`, `sobre`, `servicos`, `missoes`, `processo`, `tripulacao`, `faq` ou `contato`. Para adicionar um item ao menu, edite `PAGINAS` em `componentes/header.js`; o rodapé usa a mesma lista.
- **Toda página de `paginas/`** carrega, nesta ordem, `js/conteudo.js`, `componentes/header.js` e `componentes/footer.js` no `<head>`, e `js/main.js` no fim do `<body>`. Para criar uma página nova, copie uma página de `paginas/` (por exemplo `paginas/faq.html`) como modelo. As páginas de `paginas/` usam caminhos com `../` para `css/`, `js/`, `componentes/`, `assets/` e `index.html`.
- **Links do header e do rodapé** são montados a partir da raiz do site (`RAIZ` em `componentes/header.js`) e funcionam em qualquer pasta. Escreva os caminhos em `PAGINAS` a partir da raiz, como `paginas/sobre.html`.
- **Seções repetidas:** as seções continuam no `index.html` e também têm página própria. O que está escrito direto no HTML (Sobre, Como trabalhamos, Tripulação, Contato) existe em dois arquivos: ao mudar um texto, mude no `index.html` e na página da seção em `paginas/`. Serviços, missões e FAQ são montados pelo script e não têm esse problema.
- O `index.html` não carrega `js/conteudo.js`: o `js/main.js` carrega esse arquivo sozinho quando ele não está na página.
- O conteúdo que muda com frequência fica em `js/conteudo.js`: `WORDS` (palavras digitadas no H1), `SERVICES`, `CASES` e `FAQ`. Altere os dados lá em vez de mexer no HTML gerado.
- O logo (`<symbol id="luna-logo">`) está escrito no `index.html` e é inserido nas páginas de `paginas/` pelo `<site-header>`. Não o mova para um `.svg` externo: o `<use href="#luna-logo">` deixa de funcionar quando a página é aberta direto do disco (`file://`). Pelo mesmo motivo, não carregue partes da página com `fetch`.
- `paginas/contato.html?tipo=Automação` abre o formulário com a opção já marcada. Os valores aceitos são os `chip` de `SERVICES`, mais `Ainda não sei`.
- Cores, fontes e largura máxima são variáveis CSS em `:root`, no início de `css/styles.css`. Use essas variáveis em vez de valores fixos.
- Breakpoints: `900px` e `640px` (`max-width`).

## Convenções do protótipo

- Textos entre `[colchetes]` e imagens hachuradas são provisórios. Não os substitua por conteúdo inventado.
- O formulário de contato é só demonstrativo e não envia nada. Não ligue o formulário a nenhum serviço externo sem pedido explícito.
- Mantenha `noindex, nofollow` no `<head>`, para o protótipo não competir com o site oficial nos buscadores.
- Acessibilidade: preserve os atributos `aria-*`, o foco do teclado e o bloco `prefers-reduced-motion`. Toda animação nova precisa ser desligada nesse bloco.

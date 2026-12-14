# LUNA: protótipo da landing page

Protótipo navegável da landing page da LUNA, Empresa Júnior de Computação da UEPB. É um site estático publicado no GitHub Pages.

## Regras

- **Nunca faça commit nem push.** Deixe as alterações no working tree; quem faz commit é a pessoa responsável pelo projeto. Isso também vale para `git add`, `git commit --amend`, rebase, criar branches ou qualquer outro comando que altere o histórico.
- Escreva todo texto visível na página, todo comentário no código e toda resposta em português do Brasil.
- Não adicione dependências, frameworks nem etapa de build. A página tem que abrir com dois cliques no `index.html`, sem servidor.

## Estrutura

```text
index.html          estrutura da página (HTML)
css/styles.css      estilos
js/main.js          interações e conteúdo editável
assets/favicon.svg  ícone da aba
```

- O conteúdo que muda com frequência fica no topo de `js/main.js`, no bloco `conteúdo editável`: `WORDS` (palavras digitadas no H1), `SERVICES`, `CASES` e `FAQ`. Altere os dados lá em vez de mexer no HTML gerado.
- Mantenha o `<symbol id="luna-logo">` dentro do `index.html`. Se for para um arquivo externo, o `<use href="#luna-logo">` deixa de funcionar quando a página é aberta direto do disco (`file://`).
- Cores, fontes e largura máxima são variáveis CSS em `:root`, no início de `css/styles.css`. Use essas variáveis em vez de valores fixos.
- Breakpoints: `900px` e `640px` (`max-width`).

## Convenções do protótipo

- Textos entre `[colchetes]` e imagens hachuradas são provisórios. Não os substitua por conteúdo inventado.
- O formulário de contato é só demonstrativo e não envia nada. Não ligue o formulário a nenhum serviço externo sem pedido explícito.
- Mantenha `noindex, nofollow` no `<head>`, para o protótipo não competir com o site oficial nos buscadores.
- Acessibilidade: preserve os atributos `aria-*`, o foco do teclado e o bloco `prefers-reduced-motion`. Toda animação nova precisa ser desligada nesse bloco.

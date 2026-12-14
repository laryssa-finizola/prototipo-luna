# Protótipo — LUNA

Protótipo navegável da landing page da **LUNA, Empresa Júnior de Computação da UEPB**.

**Ver online:** <https://laryssa-finizola.github.io/prototipo-luna/>

- Sem dependências nem build: basta abrir o `index.html` no navegador.
- Textos entre `[colchetes]` e imagens hachuradas são provisórios.
- O formulário de contato é demonstrativo: nada é enviado.
- A página pede para não ser indexada por buscadores (`noindex`), para não competir com o site oficial.

## Estrutura

```text
index.html              página inicial, com todas as seções
paginas/                uma página para cada item do menu
                        (sobre, servicos, missoes, como-trabalhamos, tripulacao, faq, contato)
css/styles.css          estilos
js/conteudo.js          conteúdo editável: serviços, missões, FAQ
componentes/            header e rodapé, iguais em todas as páginas
js/main.js              interações (menu, carrossel, modal, formulário)
assets/favicon.svg      ícone da aba
```

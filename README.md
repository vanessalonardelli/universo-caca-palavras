# Universo Caça-Palavras

Revistinhas de caça-palavras com temas variados: filmes, música, séries e muito mais. Dá para jogar online ou baixar de graça em PDF para imprimir.

## Como rodar

Abra o `index.html` no navegador. Não precisa instalar nada.

## Estrutura

- `index.html`: estrutura da página
- `css/style.css`: visual
- `js/dados.js`: revistinhas, temas e palavras
- `js/gerador.js`: gera as grades de letras
- `js/pdf.js`: gera os PDFs (usa a biblioteca jsPDF)
- `js/app.js`: telas, menu de temas e interação

## Como adicionar um tema

Em `js/dados.js`, dentro de `pages` de uma revistinha, adicione:

```js
{ t: 'Nome do tema', w: ['Palavra1', 'Palavra2', '...'] }
```

Regras do conteúdo:

- Até 12 palavras por tema, com no máximo 15 letras cada (acentos e espaços são ignorados na grade).
- Tudo em português: use sempre o nome traduzido (o título oficial no Brasil) de filmes, séries e afins.

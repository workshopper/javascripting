O escopo determina quais variáveis você pode usar em cada ponto do código. As chaves que envolvem o corpo de um `if` formam um bloco.

Copie este código para `scope.js`.

```js
const fruit = 'apple'

if (fruit === 'apple') {
  const fruit = 'orange'
  // Mostre fruit aqui.
}

// Mostre fruit aqui.
```

Substitua cada comentário por `console.log(fruit)`. Antes de executar o código, tente prever o que cada linha vai mostrar. Confira com `node scope.js` e verifique sua solução com `javascripting verify scope.js`.

Rozsah platnosti určuje, které proměnné můžete na daném místě v kódu použít. Složené závorky kolem těla příkazu `if` tvoří blok.

Zkopírujte do souboru `scope.js` tento kód:

```js
const fruit = 'apple'

if (fruit === 'apple') {
  const fruit = 'orange'
  // Zde vypište fruit.
}

// Zde vypište fruit.
```

Oba komentáře nahraďte příkazem `console.log(fruit)`. Než program spustíte, zkuste předpovědět, co se vypíše na prvním a na druhém řádku. Spusťte `node scope.js` a porovnejte výstup se svou předpovědí. Řešení ověřte příkazem `javascripting verify scope.js`.

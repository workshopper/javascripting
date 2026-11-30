Het bereik van een variabele bepaalt waar in de code je die kunt gebruiken. De accolades rond de inhoud van een `if` vormen een blok.

Kopieer deze code naar `scope.js`.

```js
const fruit = 'apple'

if (fruit === 'apple') {
  const fruit = 'orange'
  // Toon fruit hier.
}

// Toon fruit hier.
```

Vervang elke commentaarregel door `console.log(fruit)`. Voorspel eerst wat elke regel zal tonen. Kijk met `node scope.js` of je voorspelling klopt en controleer je oplossing met `javascripting verify scope.js`.

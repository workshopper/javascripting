K prvku pole můžete přistoupit pomocí jeho číselného indexu. Indexy začínají nulou a poslední prvek má index o jedna menší než délka pole.

```js
const pets = ['cat', 'dog', 'rat']

console.log(pets[0])
```

Tento kód vypíše první prvek pole `pets`, tedy řetězec `cat`. Index se zapisuje do hranatých závorek:

```js
console.log(pets[0])
```

Zápis s tečkou před číslem je chybný:

```
console.log(pets.1);
```

## Úkol

Vytvořte soubor `accessing-array-values.js`.

Definujte pole `food`:

```js
const food = ['apple', 'pizza', 'pear']
```

Pomocí `console.log()` vypište **druhý** prvek pole.

Ověřte řešení příkazem:

```bash
javascripting verify accessing-array-values.js
```

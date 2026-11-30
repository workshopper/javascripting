Při práci s řetězci často potřebujete změnit část textu. JavaScript k tomu nabízí například metodu `.replace()`.

```js
let example = 'this example exists'
example = example.replace('exists', 'is awesome')
console.log(example)
```

Metoda vrátí nový řetězec. Aby proměnná `example` obsahovala upravený text, přiřadíme jí výsledek pomocí `=`.

## Úkol

Vytvořte soubor `revising-strings.js`.

Do proměnné `pizza` uložte řetězec `'pizza is alright'`. Pomocí `.replace()` nahraďte slovo `alright` slovem `wonderful`. Výsledek vypište pomocí `console.log()`.

Ověřte řešení příkazem:

```bash
javascripting verify revising-strings.js
```

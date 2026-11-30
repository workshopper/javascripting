Při práci s polem někdy potřebujete ponechat jen hodnoty splňující určitou podmínku. Metoda `.filter()` vytvoří nové pole z těch prvků, pro které předaná funkce vrátí `true`.

```js
const pets = ['cat', 'dog', 'elephant']

const filtered = pets.filter(function (pet) {
  return (pet !== 'elephant')
})
```

V poli `filtered` nyní zůstanou pouze řetězce `'cat'` a `'dog'`.

## Úkol

Vytvořte soubor `array-filtering.js`.

Do proměnné `numbers` uložte toto pole:

```js
[1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
```

Zavolejte `numbers.filter()` a výsledek uložte do proměnné `filtered`. Metodě předejte funkci, která vybere sudá čísla:

```js
function evenNumbers (number) {
  return number % 2 === 0
}
```

Zkontrolujte závorky a pomocí `console.log()` vypište pole `filtered`.

Ověřte řešení příkazem:

```bash
javascripting verify array-filtering.js
```

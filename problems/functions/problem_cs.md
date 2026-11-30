Funkce je blok kódu, kterému můžete předat vstup a získat výsledek.

```js
function example (x) {
  return x * 2
}
```

Funkci **zavoláte** například takto:

```js
example(5)
```

Funkce `example` dostane jako argument číslo `5` a vrátí jeho dvojnásobek, tedy `10`.

## Úkol

Vytvořte soubor `functions.js`.

Definujte funkci `eat` s parametrem `food`. Při volání jí předáte řetězec. Uvnitř funkce k němu připojte následující text a výsledek vraťte:

```js
return food + ' tasted really good.'
```

Zavolejte `eat()` s argumentem `'bananas'`. Toto volání vložte mezi závorky `console.log()`, aby se návratová hodnota vypsala.

Ověřte řešení příkazem:

```bash
javascripting verify functions.js
```

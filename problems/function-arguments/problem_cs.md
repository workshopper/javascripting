Funkce může přijímat více argumentů. Argumentem může být řetězec, číslo, pole, objekt nebo třeba jiná funkce.

```js
function example (firstArg, secondArg) {
  console.log(firstArg, secondArg)
}
```

Tuto funkci zavoláme se dvěma argumenty:

```js
example('hello', 'world')
```

V terminálu se objeví `hello world`.

## Úkol

Vytvořte soubor `function-arguments.js`.

Definujte funkci `math` se třemi parametry. Jejich názvy si zvolte sami. Funkce má vynásobit druhý argument třetím, k součinu přičíst první argument a výsledek vrátit.

Zavolejte `math()` postupně s argumenty `53`, `61` a `67`. Výsledek vypište pomocí `console.log()`.

Ověřte řešení příkazem:

```bash
javascripting verify function-arguments.js
```

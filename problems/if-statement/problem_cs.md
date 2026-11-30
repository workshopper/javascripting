Podmínka umožňuje zvolit, která část programu se provede. Rozhoduje o tom výraz v závorkách za `if`, jehož hodnota je v tomto příkladu buď `true`, nebo `false`.

```js
if (n > 1) {
  console.log('the variable n is greater than 1.')
} else {
  console.log('the variable n is less than or equal to 1.')
}
```

Když podmínka platí, provede se první blok. Jinak se provede blok za `else`. Pokud pro tento případ žádný kód nepotřebujete, můžete `else` vynechat.

## Úkol

Vytvořte soubor `if-statement.js`.

Vytvořte proměnnou `fruit` a přiřaďte jí řetězec `"orange"`.

Pokud má řetězec v proměnné `fruit` více než pět znaků, vypište pomocí `console.log()` přesně `The fruit name has more than five characters.` V opačném případě vypište `The fruit name has five characters or less.`

Ověřte řešení příkazem:

```bash
javascripting verify if-statement.js
```

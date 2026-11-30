Cyklus `for` umožňuje opakovaně provádět blok kódu. Následující příklad postupně vypíše čísla od 0 do 9.

```js
for (let i = 0; i < 10; i++) {
  // Vypište čísla od 0 do 9.
  console.log(i)
}
```

Výraz `let i = 0` se provede jednou na začátku. Proměnná `i` slouží jako počítadlo.

Před každým průchodem se vyhodnotí podmínka `i < 10`. Pokud platí, provede se tělo cyklu. Na konci průchodu zvýší `i++` hodnotu počítadla o jedna. Jakmile `i` dosáhne hodnoty 10, cyklus skončí.

## Úkol

Vytvořte soubor `for-loop.js`.

Vytvořte proměnnou `total` s počáteční hodnotou `0` a proměnnou `limit` s hodnotou `10`.

Napište cyklus `for`, ve kterém `i` začíná na nule a při každém průchodu se zvětší o jedna. Cyklus má pokračovat, dokud je `i` menší než `limit`. Při každém průchodu přičtěte `i` k průběžnému součtu:

```js
total += i
```

Proměnná `total` tak funguje podobně jako součet na pokladně při načítání položek s cenami od 0 do 9. Po skončení cyklu vypište `total` pomocí `console.log()`.

Ověřte řešení příkazem:

```bash
javascripting verify for-loop.js
```

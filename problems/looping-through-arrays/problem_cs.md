Pomocí cyklu `for` můžete postupně číst a měnit prvky pole. Každý prvek má číselný index a první index je `0`. V tomto poli má tedy řetězec `'hi'` index `1`:

```js
const greetings = ['hello', 'hi', 'good morning']
```

Takto získáte jeho hodnotu:

```js
greetings[1]
```

V cyklu můžete mezi hranaté závorky místo pevně zadaného čísla napsat proměnnou `i`.

## Úkol

Vytvořte soubor `looping-through-arrays.js`.

Do proměnné `pets` uložte následující pole:

```js
['cat', 'dog', 'rat']
```

Vytvořte cyklus `for`, který z každého anglického názvu zvířete vytvoří množné číslo přidáním písmene `s`:

```js
pets[i] = pets[i] + 's'
```

Po skončení cyklu vypište celé pole `pets` pomocí `console.log()`.

Ověřte řešení příkazem:

```bash
javascripting verify looping-through-arrays.js
```

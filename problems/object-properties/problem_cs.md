Hodnotu vlastnosti objektu můžete přečíst pomocí hranatých závorek. Do nich zapište název vlastnosti jako řetězec.

```js
const example = {
  pizza: 'yummy'
}

console.log(example['pizza'])
```

Program vypíše řetězec `'yummy'`. Pro tuto vlastnost můžete použít také zápis s tečkou. Oba následující výrazy dávají stejnou hodnotu:

```js
example.pizza

example['pizza']
```

## Úkol

Vytvořte soubor `object-properties.js`.

Vytvořte proměnnou `food` s tímto objektem:

```js
const food = {
  types: 'only pizza'
}
```

Pomocí `console.log()` vypište hodnotu vlastnosti `types` objektu `food`.

Ověřte řešení příkazem:

```bash
javascripting verify object-properties.js
```

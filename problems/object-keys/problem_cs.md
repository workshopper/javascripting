Metoda `Object.keys()` vrací pole klíčů objektu. To se hodí například tehdy, když chcete v cyklu projít jeho vlastnosti a upravit jejich hodnoty.

```js
const car = {
  make: 'Toyota',
  model: 'Camry',
  year: 2020
}
const keys = Object.keys(car)

console.log(keys)
```

Program vypíše `['make', 'model', 'year']`. Každý řetězec v poli je klíčem objektu `car`.

## Úkol

Vytvořte soubor `object-keys.js`.

Vytvořte proměnnou `car`:

```js
const car = {
  make: 'Honda',
  model: 'Accord',
  year: 2020
}
```

Do další proměnné nazvané `keys` uložte klíče objektu:

```js
const keys = Object.keys(car)
```

Pomocí `console.log()` vypište hodnotu proměnné `keys`.

Ověřte řešení příkazem:

```bash
javascripting verify object-keys.js
```

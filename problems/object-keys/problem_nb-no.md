I JavaScript kan du bruke `Object.keys()` for å hente nøklene til et objekt. Du kan gå gjennom nøklene i en løkke og bruke hver nøkkel til å lese eller endre verdien til den tilhørende egenskapen.

Her henter vi nøklene fra et objekt som beskriver en bil.

```js
const car = {
  make: 'Toyota',
  model: 'Camry',
  year: 2020
}
const keys = Object.keys(car)

console.log(keys)
```

Koden skriver ut `['make', 'model', 'year']`. Hver streng i denne lista er en nøkkel i objektet `car`.

## Oppgaven

Lag en fil som heter `object-keys.js`. Definer variabelen `car` slik i fila:

```js
const car = {
  make: 'Honda',
  model: 'Accord',
  year: 2020
}
```

Definer deretter variabelen `keys` og la den inneholde nøklene til `car`:

```js
const keys = Object.keys(car)
```

Bruk `console.log()` til å skrive ut `keys` i terminalen.

Kjør denne kommandoen for å sjekke at programmet ditt fungerer:

```bash
javascripting verify object-keys.js
```

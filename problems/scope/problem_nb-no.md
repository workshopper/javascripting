En variabels virkefelt bestemmer hvor i koden du kan bruke den. Klammeparentesene rundt innholdet i en `if`-setning danner en blokk.

Kopier denne koden til `scope.js`.

```js
const fruit = 'apple'

if (fruit === 'apple') {
  const fruit = 'orange'
  // Skriv ut fruit her.
}

// Skriv ut fruit her.
```

Bytt ut hver kommentar med `console.log(fruit)`. Hva tror du hver linje vil skrive ut? Kjør `node scope.js` for å se om du gjettet riktig, og sjekk løsningen med `javascripting verify scope.js`.

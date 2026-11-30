L’ambito determina quali variabili puoi usare in un dato punto del codice. Le parentesi graffe che racchiudono il corpo di un `if` formano un blocco.

Copia questo codice in `scope.js`.

```js
const fruit = 'apple'

if (fruit === 'apple') {
  const fruit = 'orange'
  // Stampa fruit qui.
}

// Stampa fruit qui.
```

Sostituisci ogni commento con `console.log(fruit)`. Prima di eseguire il codice, prova a prevedere cosa stamperà ciascuna riga. Controlla con `node scope.js`, poi verifica la soluzione con `javascripting verify scope.js`.

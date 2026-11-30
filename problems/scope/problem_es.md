El ámbito determina qué variables puedes usar en cada punto del código. Las llaves que rodean el cuerpo de un `if` forman un bloque.

Copia este código en `scope.js`.

```js
const fruit = 'apple'

if (fruit === 'apple') {
  const fruit = 'orange'
  // Muestra fruit aquí.
}

// Muestra fruit aquí.
```

Sustituye cada comentario por `console.log(fruit)`. Antes de ejecutar el código, predice qué mostrará cada línea. Compruébalo con `node scope.js` y verifica tu solución con `javascripting verify scope.js`.

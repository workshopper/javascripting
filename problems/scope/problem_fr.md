La portée détermine quelles variables sont accessibles à un endroit du code. Les accolades qui entourent le corps d’un `if` forment un bloc.

Copiez ce code dans `scope.js`.

```js
const fruit = 'apple'

if (fruit === 'apple') {
  const fruit = 'orange'
  // Affichez fruit ici.
}

// Affichez fruit ici.
```

Remplacez chaque commentaire par `console.log(fruit)`. Avant de lancer le programme, essayez de prévoir ce que chaque ligne affichera. Vérifiez votre prédiction avec `node scope.js`, puis votre solution avec `javascripting verify scope.js`.

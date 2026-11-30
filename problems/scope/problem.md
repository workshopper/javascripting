Scope determines which variables you can use at a given point in your code. The braces around the body of an `if` statement form a block.

Copy this code into `scope.js`.

```js
const fruit = 'apple'

if (fruit === 'apple') {
  const fruit = 'orange'
  // Print fruit here.
}

// Print fruit here.
```

Replace each comment with `console.log(fruit)`. Before running the code, predict what each line will print. Run `node scope.js` to check your prediction, then run `javascripting verify scope.js`.

スコープとは、コードのある場所でどの変数を参照できるかを表すものです。`if` の処理を囲む波括弧 `{` と `}` の部分をブロックと呼びます。

次のコードを `scope.js` にコピーしてください。

```js
const fruit = 'apple'

if (fruit === 'apple') {
  const fruit = 'orange'
  // ここで fruit を表示してください。
}

// ここで fruit を表示してください。
```

2つのコメントをそれぞれ `console.log(fruit)` に置き換えてください。実行する前に、1行目と2行目に何が表示されるか予想しましょう。`node scope.js` で予想を確かめてから、`javascripting verify scope.js` で採点できます。

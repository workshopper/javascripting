作用域決定了你在程式碼的某個位置可以使用哪些變數。包住 `if` 敘述主體的一對大括號構成一個區塊。

將以下程式碼複製到 `scope.js`。

```js
const fruit = 'apple'

if (fruit === 'apple') {
  const fruit = 'orange'
  // 在這裡輸出 fruit。
}

// 在這裡輸出 fruit。
```

將兩處註解分別換成 `console.log(fruit)`。執行前，先猜猜每一行會輸出什麼。用 `node scope.js` 檢驗你的猜測，再用 `javascripting verify scope.js` 檢查答案。

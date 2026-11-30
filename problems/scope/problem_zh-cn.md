作用域决定了你在代码的某个位置能使用哪些变量。包围 `if` 语句体的一对花括号构成一个代码块。

将下面的代码复制到 `scope.js`。

```js
const fruit = 'apple'

if (fruit === 'apple') {
  const fruit = 'orange'
  // 在这里输出 fruit。
}

// 在这里输出 fruit。
```

把两处注释分别替换为 `console.log(fruit)`。运行前，先猜猜每一行会输出什么。用 `node scope.js` 检验你的猜想，再用 `javascripting verify scope.js` 检查答案。

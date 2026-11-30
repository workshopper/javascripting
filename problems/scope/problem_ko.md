스코프는 코드의 특정 위치에서 어떤 변수를 사용할 수 있는지를 결정합니다. `if` 문의 본문을 감싸는 중괄호는 블록을 만듭니다.

다음 코드를 `scope.js`에 복사하세요.

```js
const fruit = 'apple'

if (fruit === 'apple') {
  const fruit = 'orange'
  // 여기서 fruit를 출력하세요.
}

// 여기서 fruit를 출력하세요.
```

두 주석을 각각 `console.log(fruit)`로 바꾸세요. 실행하기 전에 각 줄에 무엇이 출력될지 예상해 보세요. `node scope.js`로 예상이 맞는지 확인한 다음 `javascripting verify scope.js`로 채점하세요.

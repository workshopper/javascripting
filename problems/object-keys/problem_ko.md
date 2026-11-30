자바스크립트에서는 `Object.keys()`로 객체의 키를 배열로 가져올 수 있습니다. 이 배열을 순회하면 각 키에 해당하는 속성값을 읽거나 바꿀 수 있습니다.

다음 예제는 자동차를 나타내는 객체에서 키를 가져옵니다.

```js
const car = {
  make: 'Toyota',
  model: 'Camry',
  year: 2020
}
const keys = Object.keys(car)

console.log(keys)
```

위 코드는 `['make', 'model', 'year']`를 출력합니다. 배열의 각 문자열은 `car` 객체의 키입니다.

## 도전 과제

`object-keys.js` 파일을 만드세요. 파일 안에 다음과 같이 `car` 변수를 선언하세요.

```js
const car = {
  make: 'Honda',
  model: 'Accord',
  year: 2020
}
```

이어서 `keys` 변수를 선언하고 `car`의 키를 저장하세요.

```js
const keys = Object.keys(car)
```

`console.log()`로 `keys`를 터미널에 출력하세요.

다음 명령을 실행해 프로그램이 올바르게 동작하는지 확인하세요.

```bash
javascripting verify object-keys.js
```

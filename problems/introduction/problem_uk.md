Давайте створемо окрему директорію для цього воркшопу, щоб зберігати чистоту в наших файлах.

Запустіть цю команду, щоб створити директорію, яка називатиметься `javascripting` (або будь-як інакше):

```bash
mkdir javascripting
```

Перейдіть в директорію `javascripting` командою:

```bash
cd javascripting
```

Створіть файл `introduction.js`.

У macOS або Linux:

```bash
touch introduction.js
```

У Windows PowerShell:

```powershell
New-Item introduction.js -ItemType File
```

У командному рядку Windows (`cmd.exe`):

```bat
type NUL > introduction.js
```

Файл також можна створити в текстовому редакторі. Збережіть його в кодуванні UTF-8.

Відкрийте файл у вашому улюбленому текстовому редакторі та додайте цей текст:

```js
console.log('hello')
```
Збережіть файл, а потім перевірте вашу програму запустивши команду:

```bash
javascripting verify introduction.js
```

До речі, на процязі цього курсу ви можете можете називати файли так, як вам подобається. Якщо ви хочете назвати файл ім’ям `catsAreAwesome.js` для кожної вправи, то зробіть це. Лише не забудьте потім перевірити його:

```bash
javascripting verify catsAreAwesome.js
```

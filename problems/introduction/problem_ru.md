Для поддержания порядка давайте создадим для этого воркшопа отдельную папку.

Выполните в терминале эту команду, чтобы создать папку под названием `javascripting` (можете использовать другое название, если хотите):

```bash
mkdir javascripting
```

Перейдите в папку `javascripting`:

```bash
cd javascripting
```

Создайте файл `introduction.js`.

В macOS или Linux:

```bash
touch introduction.js
```

В Windows PowerShell:

```powershell
New-Item introduction.js -ItemType File
```

В командной строке Windows (`cmd.exe`):

```bat
type NUL > introduction.js
```

Файл также можно создать в текстовом редакторе. Сохраните его в кодировке UTF-8.

Откройте этот файл в вашем любимом редакторе и добавьте следующий текст:

```js
console.log('hello')
```

Сохраните файл, и, чтобы проверить что ваша программа работает правильно, запустите в терминале следующую команду:

```bash
javascripting verify introduction.js
```

Кстати, работая с практическими заданиями, можете называть файлы как вам нравится, если например для каждого упражнения вы хотите использовать файл с именем `catsAreAwesome.js`, полный вперёд! Просто удостоверьтесь, что вы запускаете в терминале:

```bash
javascripting verify catsAreAwesome.js
```

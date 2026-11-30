Para manter uma boa organização, vamos criar uma pasta para este workshop.

Execute este comando para criar um diretório chamado `javascripting`:

```bash
mkdir javascripting
```

Mude o diretório do console para a pasta que você acabou de criar:

```bash
cd javascripting
```

Crie um arquivo chamado `introduction.js`.

No macOS ou no Linux:

```bash
touch introduction.js
```

No Windows PowerShell:

```powershell
New-Item introduction.js -ItemType File
```

No Prompt de Comando do Windows (`cmd.exe`):

```bat
type NUL > introduction.js
```

Você também pode criar o arquivo diretamente no seu editor de texto. Salve-o com a codificação UTF-8.

Abra o arquivo no seu editor favorito, e adicione este texto:

```js
console.log('hello')
```

Salve o arquivo, e então verifique se o seu programa está correto executando este comando:

```bash
javascripting verify introduction.js
```



Para mantener el orden, procederemos a crear una carpeta para este workshop.

Ejecuta el siguiente comando, cambiando el nombre de la carpeta o colocando el path que necesites:

```bash
mkdir javascripting
```

Cambia de directorio a la carpeta que acabas de crear:

```bash
cd javascripting
```

Crea un archivo llamado `introduction.js`.

En macOS o Linux:

```bash
touch introduction.js
```

En Windows PowerShell:

```powershell
New-Item introduction.js -ItemType File
```

En el símbolo del sistema de Windows (`cmd.exe`):

```bat
type NUL > introduction.js
```

También puedes crear el archivo en tu editor de texto. Guárdalo con la codificación UTF-8.

Agrega el siguiente texto al archivo:

```js
console.log('hello')
```
  
Comprueba si tu programa es correcto ejecutando el siguiente comando:

```bash
javascripting verify introduction.js
```



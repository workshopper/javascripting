Vytvořte si pro kurz vlastní složku. Následujícím příkazem vytvoříte adresář `javascripting`. Můžete si zvolit i jiný název.

```bash
mkdir javascripting
```

Přejděte do nového adresáře:

```bash
cd javascripting
```

Vytvořte soubor `introduction.js`. V macOS nebo Linuxu použijte:

```bash
touch introduction.js
```

Ve Windows PowerShellu použijte:

```powershell
New-Item introduction.js -ItemType File
```

V příkazovém řádku Windows (`cmd.exe`) použijte:

```bat
type NUL > introduction.js
```

Soubor můžete vytvořit také přímo v textovém editoru. Uložte ho v kódování UTF-8.

Otevřete soubor ve svém oblíbeném editoru a vložte do něj tento řádek:

```js
console.log('hello')
```

Soubor uložte a ověřte svůj program:

```bash
javascripting verify introduction.js
```

V celém kurzu si můžete soubory pojmenovat podle sebe. Když soubor nazvete třeba `catsAreAwesome.js`, při ověřování použijte stejný název:

```bash
javascripting verify catsAreAwesome.js
```

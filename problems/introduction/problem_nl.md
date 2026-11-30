Om alles overzichtelijk te houden, maken we een map voor deze workshop.

Voer dit commando uit om een folder te maken met de naam `javascripting` (of een naam die je zelf kiest):

```bash
mkdir javascripting
```

Ga nu naar de `javascripting` folder:

```bash
cd javascripting
```

Maak een bestand met de naam `introduction.js`.

Op macOS of Linux:

```bash
touch introduction.js
```

In Windows PowerShell:

```powershell
New-Item introduction.js -ItemType File
```

In de Windows-opdrachtprompt (`cmd.exe`):

```bat
type NUL > introduction.js
```

Je kunt het bestand ook rechtstreeks in je teksteditor maken. Sla het op met de tekencodering UTF-8.

Open het bestand in je favoriete editor en voeg deze tekst toe:

```js
console.log('hello')
```

Bewaar het bestand en controleer of je programma goed werkt met dit commando:

```bash
javascripting verify introduction.js
```

Trouwens, in deze tutorial kun je het bestand waarmee je werkt elke naam geven die je wilt, dus als je iets als `catsAreAwesome.js` voor elke oefening wilt gebruiken, kun je dat doen. Zorg ervoor dat je dan dit commando gebruikt:

```bash
javascripting verify catsAreAwesome.js
```


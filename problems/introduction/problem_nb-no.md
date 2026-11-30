For å holde ting organisert kan vi lage en ny katalog for denne workshopen.

Kjør denne kommandoen for å lage en katalog som heter `javascripting` (eller noe annet om du ønsker):

```bash
mkdir javascripting
```

Bytt til `javascripting` katalogen:

```bash
cd javascripting
```

Lag en fil som heter `introduction.js`.

På macOS eller Linux:

```bash
touch introduction.js
```

I Windows PowerShell:

```powershell
New-Item introduction.js -ItemType File
```

I ledeteksten i Windows (`cmd.exe`):

```bat
type NUL > introduction.js
```

Du kan også opprette fila direkte i et tekstredigeringsprogram. Lagre den med UTF-8-koding.

Åpne filen i din favoritt editor og legg til følgende tekst:

```js
console.log('hello')
```

Lagre filen, deretter sjekker du om programmet er korrekt ved å kjøre følgende kommando:

```bash
javascripting verify introduction.js
```

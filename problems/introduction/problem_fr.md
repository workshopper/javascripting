Pour rester organisé, créons un dossier pour ce TP.

Exécutez cette commande pour créer un dossier nommé `javascripting` (ou quelque chose d'autre si vous préférez) :

```bash
mkdir javascripting
```

Allez dans le dossier `javascripting` avec cette commande :

```bash
cd javascripting
```

Créez un fichier nommé `introduction.js`.

Sous macOS ou Linux :

```bash
touch introduction.js
```

Dans Windows PowerShell :

```powershell
New-Item introduction.js -ItemType File
```

Dans l’invite de commandes Windows (`cmd.exe`) :

```bat
type NUL > introduction.js
```

Vous pouvez aussi créer le fichier dans votre éditeur de texte. Enregistrez-le en UTF-8.

Ouvrez le fichier dans votre éditeur favori, et ajoutez ce texte :

```js
console.log('hello')
```

Sauvegardez le fichier, puis vérifiez si votre programme s'exécute correctement avec cette commande :

```bash
javascripting verify introduction.js
```

Au passage, tout au long de ce tutoriel, vous pouvez donner nommer les fichiers comme bon vous semble, donc si vous voulez utiliser quelque chose comme `lesChatsSontGeniaux.js` comme nom de fichier pour tous les exercices, vous pouvez. Assurez-vous juste d'exécuter :

```bash
javascripting verify lesChatsSontGeniaux.js
```


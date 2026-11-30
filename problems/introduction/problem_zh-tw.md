為了讓工作環境井然有序，我們首先來建立一個新資料夾。 

執行下面的這段命令來建立一個名為 `javascripting` 的資料夾（當然你也可以使用其他你喜歡的名字）：

```bash
mkdir javascripting
```

進入 `javascripting` 資料夾：

```bash
cd javascripting
```

建立一個名為 `introduction.js` 的檔案。

在 macOS 或 Linux 中：

```bash
touch introduction.js
```

在 Windows PowerShell 中：

```powershell
New-Item introduction.js -ItemType File
```

在 Windows 命令提示字元（`cmd.exe`）中：

```bat
type NUL > introduction.js
```

你也可以直接在文字編輯器中建立檔案。請使用 UTF-8 編碼儲存。

使用你最喜歡的編輯器，打開這個檔案，然後將下面這行程式碼加入到檔案中：

```js
console.log('hello')
```

儲存檔案，執行下面的命令來檢查你的程式是否正確：

```bash
javascripting verify introduction.js
```

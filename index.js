const fs = require('node:fs')
const path = require('node:path')
const { execFileSync } = require('node:child_process')
const menuFactory = require('simple-terminal-menu/factory')
const msee = require('msee')
const { diffChars } = require('diff')
const colors = require('colors/safe')
const exercises = require('./menu.json')
const read = require('./lib/get-file')
const state = require('./lib/state')

const translations = path.join(__dirname, 'i18n')
const languages = ['en', ...fs.readdirSync(translations)
  .filter(file => file.endsWith('.json')).map(file => file.slice(0, -5))]
const usage = 'javascripting [menu | list | select NAME | print [NAME] | verify FILE | run FILE | next | current | completed | reset | lang [CODE] | lang-list | version]'

function localized (directory, base, language) {
  const translated = path.join(directory, base + '_' + language + '.md')
  return read(fs.existsSync(translated) ? translated : path.join(directory, base + '.md'))
}

function render (markdown) {
  console.log(msee.parse(markdown))
}

function execute ([command = 'menu', ...args]) {
  const locale = (process.env.LANG || 'en').split('.')[0].replace('_', '-').toLowerCase()
  const language = [state.read('lang', {})?.selected, locale, locale.split('-')[0], 'en']
    .find(code => languages.includes(code))
  const titles = language === 'en' ? {} : require(path.join(translations, language + '.json')).exercise
  const message = (english, japanese) => language === 'ja' ? japanese : english
  const title = name => titles[name] || name
  const current = state.read('current', null)
  const completed = state.read('completed', [])
  function find (value) {
    if (!value) throw new Error(message('Choose an exercise first. Run javascripting to open the menu.', '先に課題を選んでください。javascripting でメニューを開けます。'))
    const name = /^\d+$/.test(value)
      ? exercises[Number(value)]
      : exercises.find(name =>
        name === value.replace(/[_-]/g, ' ').toUpperCase() || title(name) === value)
    if (!name) throw new Error(message(`Unknown exercise "${value}". Run javascripting list to see the exercise names.`, `「${value}」という課題はありません。javascripting list で課題名を確認できます。`))
    return name
  }
  function directory (name) {
    return path.join(__dirname, 'problems', name.toLowerCase().replace(/ /g, '-'))
  }
  function problem (name) {
    render(localized(directory(name), 'problem', language))
    const footer = path.join(translations, 'footer', language + '.md')
    render(read(fs.existsSync(footer) ? footer : path.join(translations, 'footer', 'en.md')))
  }
  function choose (items, selected = 0) {
    if (!process.stdin.isTTY || !process.stdout.isTTY) {
      items.forEach(({ label, hint }) => console.log(hint ? hint + '  ' + label : label))
      return
    }
    menuFactory({ selected }, {}).create({ title: 'JAVASCRIPTING', menu: items })
  }
  const next = exercises.slice(exercises.indexOf(current) + 1).find(name => !completed.includes(name))
  switch (command) {
    case 'menu':
      return choose([...exercises.map((name, index) => ({
        label: title(name),
        marker: completed.includes(name) ? '✓' : '',
        hint: 'javascripting select ' + index,
        handler: () => execute(['select', name])
      })), { label: 'CHOOSE LANGUAGE', handler: () => execute(['lang']) }, { label: 'EXIT', handler: () => {} }],
      Math.max(0, exercises.indexOf(completed.includes(current) ? next : current)))
    case 'list': return exercises.forEach(name => console.log(title(name)))
    case 'completed': return completed.forEach(name => console.log(title(name)))
    case 'current': return console.log(title(find(current)))
    case 'select': {
      const name = find(args.join(' '))
      state.save('current', name)
      return problem(name)
    }
    case 'next':
      if (!next) return console.log('No more exercises.')
      return execute(['select', next])
    case 'print': return problem(find(args.join(' ') || current))
    case 'language-list': case 'lang-list': case 'langlist': return languages.forEach(code => console.log(code))
    case 'language': case 'lang': {
      if (!args.length) {
        return choose(languages.map(code => ({
          label: new Intl.DisplayNames([code], { type: 'language' }).of(code),
          hint: 'javascripting lang ' + code,
          handler: () => { execute(['lang', code]); execute(['menu']) }
        })), languages.indexOf(language))
      }
      const code = args[0].replace('_', '-').toLowerCase()
      if (!languages.includes(code)) throw new Error(message(`Unknown language "${code}". Run javascripting lang-list to see the language codes.`, `言語コード「${code}」は使えません。javascripting lang-list で一覧を確認できます。`))
      state.save('lang', { selected: code })
      return console.log(code)
    }
    case 'version': case '--version': case 'v': return console.log(require('./package.json').version)
    case 'help': case '--help': return console.log(usage)
    case 'reset':
      state.save('current', null)
      state.save('completed', [])
      return
    case 'run': case 'verify': {
      const example = 'javascripting ' + command + ' ' + (current || exercises[0]).toLowerCase().replace(/ /g, '-') + '.js'
      if (args.length !== 1) {
        throw new Error(message(`Give one file name. For example: ${example}. Put names containing spaces in quotes.`,
          `ファイル名を1つ指定してください。例: ${example}（名前に空白がある場合は引用符で囲んでください）`))
      }
      const name = find(current)
      if (!fs.statSync(args[0], { throwIfNoEntry: false })?.isFile()) {
        throw new Error(message(`Cannot find a file named "${args[0]}" in ${process.cwd()}. Check the file name or give the path to your file.`,
          `「${args[0]}」をファイルとして開けません。現在のフォルダーは ${process.cwd()} です。ファイル名と保存先を確認してください。`))
      }
      const output = file => execFileSync(process.execPath, [path.resolve(file)], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'inherit'] })
      const actual = output(args[0])
      if (command === 'run') return process.stdout.write(actual)
      const expected = output(path.join(__dirname, 'solutions', path.basename(directory(name)), 'index.js'))
      if (expected !== actual) {
        const diff = diffChars(expected, actual).map(part =>
          part.added ? colors.bgRed(part.value) : part.removed ? colors.bgGreen(part.value) : part.value).join('')
        const values = { solution: expected, attempt: actual, diff, filename: args[0] }
        render(localized(translations, 'troubleshooting', language).replace(/%(solution|attempt|diff|filename)%/g, (_, key) => values[key]))
        throw new Error('FAIL: ' + title(name))
      }
      if (!completed.includes(name)) state.save('completed', [...completed, name])
      console.log('PASS: ' + title(name))
      return render(localized(directory(name), 'solution', language))
    }
    default: {
      const commands = ['menu', 'list', 'select', 'print', 'verify', 'run', 'next', 'current', 'completed', 'reset', 'lang', 'lang-list', 'version', 'help']
      const distance = word => diffChars(command.toLowerCase(), word)
        .reduce((sum, part) => sum + (part.added || part.removed ? part.count : 0), 0)
      const closest = commands.map(word => ({ word, score: distance(word) })).sort((a, b) => a.score - b.score)
      const hint = closest[0].score <= 2 && closest[0].score < closest[1].score
        ? message(`Did you mean "javascripting ${closest[0].word}"?`, `もしかして javascripting ${closest[0].word} ですか？`)
        : message('Run javascripting help for a list of commands.', 'javascripting help でコマンド一覧を確認できます。')
      throw new Error(message(`Unknown command "${command}".`, `「${command}」というコマンドはありません。`) + '\n' + hint)
    }
  }
}

module.exports = { execute }

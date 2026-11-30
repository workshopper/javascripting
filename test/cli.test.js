const { test } = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const os = require('node:os')
const path = require('node:path')
const { spawnSync } = require('node:child_process')
const exercises = require('../menu.json')

test('learners select, verify and resume all exercises through the installed CLI', t => {
  const home = fs.mkdtempSync(path.join(os.tmpdir(), 'javascripting-'))
  t.after(() => fs.rmSync(home, { recursive: true, force: true }))
  const root = path.resolve(__dirname, '..')
  function run (args, status = 0) {
    const result = spawnSync(process.execPath, [path.join(root, 'bin/javascripting'), ...args], {
      cwd: home, env: { ...process.env, HOME: home, USERPROFILE: home, LANG: 'en' }, encoding: 'utf8'
    })
    assert.equal(result.status, status, result.stderr)
    return status === 0 ? result.stdout : result.stdout + result.stderr
  }

  assert.match(run(['verfiy'], 1), /Did you mean "javascripting verify"/)
  assert.match(run(['banana'], 1), /javascripting help/)
  run(['lang', 'es'])
  assert.match(run(['verfy'], 1), /¿Querías escribir «javascripting verify»/)
  run(['lang', 'ja'])
  const help = run(['help'])
  assert.equal(run(['--help']), help)
  assert.match(help, /^javascripting select 課題名\njavascripting print \[課題名\]\njavascripting verify ファイル名$/m)
  assert.match(run(['verfy'], 1), /もしかして javascripting verify/)
  assert.match(run(['verify'], 1), /javascripting verify introduction.js/)
  assert.match(run(['select', 'oops'], 1), /javascripting list/)
  assert.match(run(['lang', 'oops'], 1), /javascripting lang-list/)
  assert.match(run(['select', '0']), /はじめ|ファイル/)
  assert.match(run(['current']), /はじめの一歩/)
  assert.match(run(['verify', 'missing.js'], 1), /missing.js.*保存先/)
  fs.writeFileSync(path.join(home, 'my attempt.js'), "console.log('wrong')")
  assert.match(run(['verify', 'my attempt.js'], 1), /wrong/)
  assert.equal(run(['completed']), '')
  run(['lang', 'en'])
  for (const name of exercises) {
    run(['select', name])
    const file = path.join(root, 'solutions', name.toLowerCase().replace(/ /g, '-'), 'index.js')
    assert.match(run(['verify', file]), /PASS/)
  }
  assert.deepEqual(run(['completed']).trim().split('\n'), exercises)
  run(['reset'])
  assert.equal(run(['completed']), '')
})

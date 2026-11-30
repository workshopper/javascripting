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
    return result.stdout
  }

  run(['lang', 'ja'])
  assert.match(run(['select', '0']), /はじめ|ファイル/)
  assert.match(run(['current']), /はじめの一歩/)
  run(['verify', 'missing.js'], 1)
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

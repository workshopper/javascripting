const fs = require('node:fs')
const os = require('node:os')
const path = require('node:path')
const { randomUUID } = require('node:crypto')

const directory = path.join(os.homedir(), '.config', 'javascripting')

exports.read = function (key, fallback) {
  try {
    return JSON.parse(fs.readFileSync(path.join(directory, key + '.json'), 'utf8'))
  } catch (error) {
    if (error.code === 'ENOENT') return fallback
    throw error
  }
}

exports.save = function (key, value) {
  fs.mkdirSync(directory, { recursive: true })
  const temp = path.join(directory, randomUUID())
  fs.writeFileSync(temp, JSON.stringify(value))
  fs.renameSync(temp, path.join(directory, key + '.json'))
}

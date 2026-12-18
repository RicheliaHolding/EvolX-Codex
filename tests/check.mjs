import { spawn } from 'node:child_process'
import { createInterface } from 'node:readline'
import { readdirSync, readFileSync } from 'node:fs'
import assert from 'node:assert/strict'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('../', import.meta.url))
const read = file => readFileSync(root + file, 'utf8').replaceAll('\r', '')
const manifest = JSON.parse(read('plugin/.codex-plugin/plugin.json'))
const market = JSON.parse(read('.agents/plugins/marketplace.json'))
assert.equal(market.plugins[0].version, manifest.version)
assert.equal(market.plugins[0].name, manifest.name)
assert.equal(read('LICENSE'), read('plugin/LICENSE'))
const eccLicense = read('plugin/ECC-LICENSE.txt')
assert.equal(eccLicense, read('roles/ECC-LICENSE.txt'))
assert.match(eccLicense, /^MIT License\n\nCopyright \(c\) \d{4} .+\n\nPermission is hereby granted,/)
assert.notEqual(eccLicense, read('LICENSE'))
const skills = readdirSync(root + 'plugin/skills')
for (const name of skills) {
  const dir = 'plugin/skills/' + name
  const body = read(dir + '/SKILL.md')
  assert.match(name, /^ex-[a-z0-9-]+$/)
  assert.ok(body.startsWith('---\nname: ' + name + '\ndescription: '))
  assert.ok(JSON.parse(body.split('\n')[2].slice(13)).length > 5)
  assert.doesNotMatch(body, /claude|hermes/i)
  assert.match(read(dir + '/agents/openai.yaml'), /allow_implicit_invocation: false/)
  assert.ok(read('docs/catalogue.md').includes(dir + '/SKILL.md'))
}
const roles = readdirSync(root + 'roles').filter(file => file !== 'ECC-LICENSE.txt')
for (const file of roles) {
  const source = read('roles/' + file)
  assert.doesNotMatch(source, /claude|hermes/i)
  const lines = source.trimEnd().split('\n')
  assert.equal(lines.length, 3)
  for (const [i,key] of ['name','description','developer_instructions'].entries()) {
    const prefix = key + ' = '
    assert.ok(lines[i].startsWith(prefix))
    const value = JSON.parse(lines[i].slice(prefix.length))
    assert.ok(value.length)
    if (!i) assert.equal(value + '.toml', file)
  }
}
console.log(skills.length, 'compétences et', roles.length, 'rôles vérifiés')
if (process.argv.includes('--discovery')) {
  const child = spawn('codex',['app-server'], {stdio:['pipe','pipe','ignore']})
  const send = msg => child.stdin.write(JSON.stringify({jsonrpc:'2.0',...msg}) + '\n')
  const timer = setTimeout(() => child.kill(), 20000)
  let found = false
  try {
    send({id:1,method:'initialize',params:{clientInfo:{name:'evolx_test',version:'0.1.0'}}})
    for await (const line of createInterface({input:child.stdout})) {
      const msg = JSON.parse(line)
      if (msg.error) throw Error(msg.error.message)
      if (msg.id === 1) {
        send({method:'initialized'})
        send({id:2,method:'skills/list',params:{cwds:[process.cwd()],forceReload:true}})
      }
      if (msg.id === 2) {
        const data = msg.result.data[0]
        const names = data.skills.filter(s=>s.enabled !== false && s.name.startsWith('evolx-codex:')).map(s=>s.name.split(':').pop())
        const missing = skills.filter(n=>!names.includes(n))
        console.log('Détectées',skills.length-missing.length,'Erreurs',data.errors?.length)
        assert.deepEqual(missing,[])
        found = true
        break
      }
    }
    assert.ok(found)
  } finally {
    clearTimeout(timer)
    child.kill()
  }
}

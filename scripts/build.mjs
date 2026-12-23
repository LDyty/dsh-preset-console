/**
 * Build the host bundle: src/index.js plus the YAML parser into one ESM file.
 *
 * 中文：构建宿主端：把 src/index.js 与 YAML 解析器打进一个 ESM 文件，运行时不依赖
 * 插件的 node_modules。构建工具从 DSH checkout 的 tsdown 中取得 Rolldown。
 */

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const here = dirname(fileURLToPath(import.meta.url))
const project = resolve(here, '..')
const configured = process.env.DSH_HARNESS_ROOT
const candidates = [
  configured,
  resolve(project, '..', 'deepseek-harness'),
  resolve(project, '..', 'deepseek-harness-test1'),
  resolve(project, '..', 'dsh-workspace', 'deepseek-harness'),
].filter(value => typeof value === 'string' && value.length > 0)

const harness = candidates.find(value => {
  try {
    createRequire(join(value, 'package.json')).resolve('tsdown')
    return true
  } catch {
    return false
  }
})
if (harness === undefined) {
  console.error('[preset-console] host build needs a DSH checkout with tsdown installed; set DSH_HARNESS_ROOT')
  process.exit(1)
}

const harnessRequire = createRequire(join(harness, 'package.json'))
const tsdownEntry = harnessRequire.resolve('tsdown')
const { Rolldown } = await import(pathToFileURL(tsdownEntry).href)
const manifest = JSON.parse(readFileSync(join(project, 'package.json'), 'utf8'))

const bundle = await Rolldown.rolldown({
  input: join(project, 'src', 'index.js'),
  platform: 'node',
  external: [/^node:/],
})
const generated = await bundle.generate({
  format: 'esm',
  exports: 'named',
  sourcemap: false,
})
const chunk = generated.output.find(output => output.type === 'chunk')
if (chunk === undefined) throw new Error(`build-host: rolldown produced no chunk for ${manifest.name}`)

const target = join(project, 'lib', 'index.js')
mkdirSync(dirname(target), { recursive: true })
writeFileSync(target, `${chunk.code.trimEnd()}\n`)
console.log(`[preset-console] host bundle: ${target} (${Buffer.byteLength(chunk.code)} bytes)`)

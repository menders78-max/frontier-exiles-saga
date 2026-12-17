import { build } from 'esbuild'
import { readFileSync, writeFileSync, mkdirSync, copyFileSync } from 'node:fs'

const test = process.argv.includes('--test')

await build({
  entryPoints: ['src/main.js'],
  bundle: true,
  outfile: test ? 'tests/game.js' : 'frontier.js',
  format: 'iife',
  target: 'es2021',
  minify: true,
  define: { __TEST__: String(test) },
  legalComments: 'eof'
})

mkdirSync('assets', { recursive: true })
for (const [font, key] of [
  ['cinzel', '600-normal'],
  ['cinzel', '800-normal'],
  ['eb-garamond', '400-italic'],
  ['source-sans-3', '400-normal'],
  ['source-sans-3', '600-normal']
]) {
  const file = font + '-latin-' + key + '.woff2'
  copyFileSync('node_modules/@fontsource/' + font + '/files/' + file, 'assets/' + file)
}

const licenses = [
  'three',
  'lucide',
  '@fontsource/cinzel',
  '@fontsource/eb-garamond',
  '@fontsource/source-sans-3'
].map(name => name + '\n' + readFileSync('node_modules/' + name + '/LICENSE', 'utf8'))

writeFileSync('assets/licenses.txt', licenses.join('\n\n'))

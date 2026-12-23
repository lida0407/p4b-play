// Rebuild the closed-set Polish sentence examples from existing public speech, no network.
const fs = require('node:fs'),
  path = require('node:path'),
  vm = require('node:vm')
const { execFileSync } = require('node:child_process')
const root = path.resolve(__dirname, '..'),
  read = (name) => fs.readFileSync(path.join(root, name), 'utf8')
const { phraseFrames } = vm.runInNewContext(read('speaking/match.js') + '\nPolishSounds')
const page = path.resolve(process.argv[2] || path.join(root, '../../heart/index.html'))
const audio = JSON.parse(fs.readFileSync(page, 'utf8').match(/, AUDIO=(\{[^\n]+?\}), SCORE=/)[1])
const places = vm.runInNewContext(
  read('city.js').match(/const CITY_LINES=\{[\s\S]+?\n\};/)[0] + ';CITY_LINES',
)
const bank = {}
for (const [k, lines] of Object.entries(places)) {
  if (k === 'home') continue
  for (const line of lines) {
    const pl = line.split('|')[0],
      file = audio['guide|' + pl]
    if (!/^media\/[a-f0-9]{24}\.mp3$/.test(file)) throw Error('Missing recording for ' + pl)
    const pcm = execFileSync('ffmpeg', [
      '-v',
      'error',
      '-i',
      path.join(path.dirname(page), file),
      '-ar',
      '16000',
      '-ac',
      '1',
      '-f',
      'f32le',
      'pipe:1',
    ])
    const frames = phraseFrames(new Float32Array(Uint8Array.from(pcm).buffer))
    if (!frames) throw Error('No speech in ' + file)
    bank[pl] = [Buffer.from(frames.flat().map((n) => Math.round(n * 127) + 128)).toString('base64')]
  }
}
fs.writeFileSync(path.join(root, 'speaking/sentences.json'), JSON.stringify(bank, null, 2) + '\n')
console.log(Object.keys(bank).length, 'whole Polish sentences, ready for offline comparison')

// Maintainer job only. Ordinary Warsaw builds read the pinned kit, including offline.
// P4B_CITY=/path/to/Polish4Beginners/docs/app node tools/city-kit.cjs
const fs = require('node:fs'),
  path = require('node:path')
const { pathToFileURL } = require('node:url')
const esbuild = require('esbuild')
const here = path.resolve(__dirname, '../walk'),
  read = (f) => fs.readFileSync(f, 'utf8')
if (!process.env.P4B_CITY || esbuild.version !== '0.28.2')
  throw Error('Set P4B_CITY and provide esbuild 0.28.2')
const city = path.resolve(process.env.P4B_CITY)
const entry = `
export * as T from 'vendor/three.js'
export { Kit, seeded } from 'town/kit.js'
export { facades, townhouse, bench, lampPost, awning } from 'town/buildings.js'
export { facades as outer } from 'town/outer.js'
export { tree, seasonOf } from 'town/land.js'
export { draw, buildThing } from 'town/shapes.js'
export { friend } from 'town/people.js'
export { makeTram, makeBird, makeSwan } from 'town/folk.js'
export { createChatter } from 'city-talk'
export const CITY_STOCK = RECIPES
`
async function run() {
  const { loadCity } = await import(pathToFileURL(path.join(city, 'js/town/city.js')))
  const { things } = await loadCity()
  const adapt = {
    // Match the flat's actual rose velvet chair, amber lamp and Bolesławiec tea set.
    fotel:
      'sofa a03e4a .75; b .46 .35 .19 f0a03e ~-.23,.22,.11 @.035,.52,.025; b .47 .022 .024 ffe382 @.035,.72,.125',
    'lampka nocna': 'lamp ffc25c .55; o .081 ffe4a9 @0,.458,0',
    dzbanek:
      'o .32 f7edcf 1 .83 1 @0,.28,0; c .18 .12 .075 2d5896 18 @0,.51,0; o .06 285b92 @0,.608,0; t .163 .033 295993 @.297,.293,0; c .092 .062 .36 f9eed1 14 ~0,0,.91 @-.175,.226,0; o .073 34589a @0,.275,.315; o .046 275594 @.112,.276,.296; o .046 275594 @-.112,.276,.296; o .03 ffc263 @0,.275,.374',
    rogalik: '= rogal',
    róże: '= róża @-.23,0,0; = róża @.23,0,0; = róża @0,.16,-.08',
    tulipany: '= tulipan @-.2,0,0; = tulipan @.2,0,0; = tulipan @0,.12,-.05',
    stokrotki: '= stokrotka @-.28,0,0; = stokrotka @.28,0,0; = stokrotka @0,.18,-.08',
    ciasto:
      'b .58 .18 .4 bb7248; b .59 .045 .41 fff1d7 @0,.17,0; b .58 .09 .4 cd7c48 @0,.21,0; b .59 .05 .41 fff1d7 @0,.3,0; o .085 R @0,.39,0',
  }
  const selected = {}
  function add(key) {
    if (selected[key]) return
    if (!things[key] && !adapt[key]) throw Error('Missing stock ' + key)
    selected[key] = adapt[key] || things[key]
    for (const [, dep] of selected[key].matchAll(/= ([^@;]+)/g)) add(dep.trim())
  }
  const stops = JSON.parse(read(here + '/objects.json'))
  const flash = Object.values(stops).flat()
  for (const w of [
    ...flash,
    'samochód', 'autobus', 'taksówka', 'ciężarówka', 'motocykl', 'skuter',
    'fontanna', 'gazeta', 'śmietnik', 'bankomat', 'lody', 'ławka', 'latarnia', 'zegar',
    'fotel',
    'gramofon',
    'stolik kawowy',
    'lampka nocna',
    'dzbanek',
    'kwiat doniczkowy',
  ])
    add(w)
  const result = await esbuild.build({
    globalName: 'WarsawKit',
    stdin: { contents: entry, resolveDir: here, sourcefile: 'kit-entry.js' },
    absWorkingDir: here,
    bundle: true,
    format: 'iife',
    target: 'es2022',
    alias: { town: city + '/js/town', vendor: city + '/vendor', 'city-talk': city + '/js/chatter.js' },
    write: false,
    minify: true,
    legalComments: 'inline',
    charset: 'utf8',
    plugins: [
      {
        name: 'read-only-city',
        setup(build) {
          // Expose the individual building makers in memory only. Do not fork the generated animal sources.
          build.onLoad({ filter: /[/\\]town[/\\](buildings|outer)\.js$/ }, (args) => ({
            contents: read(args.path) + '\nexport { build as facades };',
            loader: 'js',
          }))
        },
      },
    ],
    define: { RECIPES: JSON.stringify(selected) },
  })
  const js = result.outputFiles[0].text
  if (
    !js.includes('Three.js Authors') ||
    /localStorage|indexedDB|sessionStorage|play-cloud|\/Users\/|p4b:/i.test(js)
  )
    throw Error('Check kit inputs, licence and persistence boundaries')
  fs.writeFileSync(path.join(here, 'kit.js'), read(path.join(here, 'NOTICE.txt')) + '\n' + js)
  console.log('City kit:', Buffer.byteLength(js), 'bytes,', flash.length, 'street words')
}
run().catch((e) => {
  console.error(e)
  process.exitCode = 1
})

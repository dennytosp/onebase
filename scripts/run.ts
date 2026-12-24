/**
 * Runs the app on one platform.
 *
 *   bun scripts/run.ts <web|ios|macos>            hot reload
 *   bun scripts/run.ts <web|ios|macos> release    compiled build, the one to measure frames on
 *
 * Set ONEBASE_SIM to a simulator UDID to choose the device.
 */
import { $ } from 'bun'
import { brand } from '../src/app/brand'

const [platform = '', mode = 'dev'] = process.argv.slice(2)
const device = process.env.ONEBASE_SIM ?? 'booted'
const simulator = device === 'booted' ? [] : ['--device', device]
const built = (target: string) => `.one/native/${target}/${brand.name}.app`

const runs: Record<string, { dev: () => Promise<unknown>; release: () => Promise<unknown> }> = {
  web: {
    dev: () => $`one dev`,
    release: async () => {
      await $`one build`
      await $`one serve`
    },
  },
  ios: {
    dev: () => $`one dev --target ios-simulator ${simulator}`,
    release: async () => {
      await $`one build --target ios-simulator`
      await $`xcrun simctl install ${device} ${built('ios-simulator')}`
      await $`xcrun simctl launch --terminate-running-process ${device} ${brand.bundleId}`
    },
  },
  macos: {
    dev: () => $`one dev --target macos`,
    release: async () => {
      await $`one build --target macos`
      await $`open ${built('macos')}`
    },
  },
}

const run = runs[platform]
if (!run || (mode !== 'dev' && mode !== 'release')) {
  console.error(`usage: bun scripts/run.ts <${Object.keys(runs).join('|')}> [release]`)
  process.exit(1)
}
await run[mode]()

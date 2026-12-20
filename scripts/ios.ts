/**
 * Runs onebase on an iOS simulator.
 *
 *   bun run ios            hot reload
 *   bun run ios:release    compiled build, the one to measure frames on
 *
 * Set ONEBASE_SIM to a simulator UDID to choose the device.
 */
import { $ } from 'bun'

const APP = '.one/native/ios-simulator/onebase.app'
const BUNDLE_ID = 'com.dennytosp.onebase'

const mode = process.argv[2] ?? 'dev'
const device = process.env.ONEBASE_SIM ?? 'booted'

if (mode === 'dev') {
  const target = device === 'booted' ? [] : ['--device', device]
  await $`one dev --target ios-simulator ${target}`
} else {
  await $`one build --target ios-simulator`
  await $`xcrun simctl install ${device} ${APP}`
  await $`xcrun simctl launch --terminate-running-process ${device} ${BUNDLE_ID}`
}

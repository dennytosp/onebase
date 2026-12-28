import { useUserScheme } from 'one'
import { tick } from '#services'

const schemes = [
  { id: 'system', label: 'System' },
  { id: 'light', label: 'Light' },
  { id: 'dark', label: 'Dark' },
] as const

type Scheme = (typeof schemes)[number]['id']

export function useSettingsScreen() {
  const scheme = useUserScheme()
  return {
    schemes,
    setting: scheme.setting,
    choose(next: Scheme) {
      if (next === scheme.setting) return
      tick()
      scheme.set(next)
    },
  }
}

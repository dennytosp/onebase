import { brand } from '#brand'
import { useLanded } from './hooks/use-landed'

export function useHomeScreen() {
  return {
    title: brand.name,
    note: 'Start here. Build the first screen from the reference, not from this one.',
    landed: useLanded(),
  }
}

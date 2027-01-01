import { useRouter } from 'one'
import { useCallback } from 'react'
import { account, bag, link, useStored } from '#services'
import { useLooking } from './use-looking'
import { useRadarPulse } from './use-radar-pulse'
import { useSwap } from './use-swap'

/** Everything the Nearby screen knows: who you are, who is around, and the swap under way. */
export function useNearbyScreen() {
  const handle = useStored(account)?.handle ?? 'you'
  const bagged = useStored(bag)
  const looking = useLooking()
  const swap = useSwap()
  const pulse = useRadarPulse(looking.looking)
  const router = useRouter()
  const { close } = swap

  const openGallery = useCallback(() => {
    close()
    void router.navigate('/')
  }, [close, router])

  return {
    title: 'Nearby',
    handle,
    demo: link === 'demo',
    looking,
    pulse,
    swap,
    bagged,
    openGallery,
  }
}

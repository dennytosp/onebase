import { useRouter } from 'one'
import { useMemo, useState } from 'react'
import { bag, useStored, type Work, workOf } from '#services'

/** The sheet of works in the bag, any of which can go into the conversation. */
export function useAttach(onPick: (workId: string) => void) {
  const router = useRouter()
  const [open, setOpen] = useState(false)
  const ids = useStored(bag)
  const works = useMemo(
    () => ids.map((id) => workOf(id)).filter((work): work is Work => work !== undefined),
    [ids],
  )
  return {
    open,
    works,
    show: () => setOpen(true),
    setOpen,
    pick: (workId: string) => {
      onPick(workId)
      setOpen(false)
    },
    browse: () => {
      setOpen(false)
      router.navigate('/')
    },
  }
}

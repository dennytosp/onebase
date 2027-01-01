import { useReducedMotion } from 'one'
import { useInterpolate, useValue } from 'one/values'
import { useEffect, useRef } from 'react'
import { bag, thud, tick, toggleBagged, useStored } from '#services'
import { CLAMP } from '../motion/physics'
import { springTo } from '../motion/springs'
import { palette, radius } from '../theme/tokens'
import { type } from '../theme/type'
import { Icon } from './icon'
import { Pressable } from './pressable'

type BagToggleProps = { id: string; title: string; size?: 'small' | 'large' }

/** Puts a work in the bag or takes it out. The answer is a stamp, inked where the finger was. */
export function BagToggle({ id, title, size = 'small' }: BagToggleProps) {
  const ids = useStored(bag)
  const bagged = ids.includes(id)
  const reduced = useReducedMotion()
  const ink = useValue(bagged ? 1 : 0)
  const scale = useInterpolate(ink, [0, 1], [1.35, 1], CLAMP)
  const first = useRef(true)
  useEffect(() => {
    if (first.current) {
      first.current = false
      return
    }
    if (!bagged || reduced) {
      ink.set(bagged ? 1 : 0)
      return
    }
    ink.set(0)
    void ink.setSource(springTo(1, 'pop'))
  }, [bagged, ink, reduced])

  const press = () => {
    const added = toggleBagged(id)
    if (added) thud('medium')
    else tick()
  }

  const large = size === 'large'
  return (
    <Pressable
      label={bagged ? `Take ${title} out of the bag` : `Bag ${title}`}
      selected={bagged}
      onPress={press}
      testId={`bag-${id}`}
      style={{
        minWidth: 44,
        minHeight: 44,
        width: large ? '100%' : undefined,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <span
        motion={{ scale }}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 6,
          height: large ? 52 : 32,
          flex: large ? 1 : undefined,
          padding: large ? '0 20px' : bagged ? '0 8px' : 0,
          width: large || bagged ? undefined : 32,
          justifyContent: 'center',
          borderRadius: radius.sm,
          backgroundColor: bagged ? palette.red : large ? palette.ink : palette.paper,
          boxShadow: large ? undefined : '0 2px 8px rgba(22, 19, 15, 0.25)',
          boxSizing: 'border-box',
        }}
      >
        <Icon
          name={bagged ? 'check' : 'bag'}
          size={large ? 20 : 18}
          color={bagged || large ? palette.onInk : palette.ink}
        />
        {large || bagged ? (
          <span style={{ ...type.label, fontSize: large ? 13 : 11, color: palette.onInk }}>
            {bagged ? 'Bagged' : 'Bag it'}
          </span>
        ) : null}
      </span>
    </Pressable>
  )
}

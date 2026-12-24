import { useInterpolate, useValue } from 'one/values'
import { useEffect } from 'react'
import { springTo } from '../motion/springs'
import { palette } from '../theme/tokens'
import { type } from '../theme/type'
import { Pressable } from './pressable'

type SlidingTabsProps<T extends string> = {
  items: readonly T[]
  value: T
  onChange: (value: T) => void
  width: number
  height?: number
  label: string
  background?: string
  thumb?: string
  color?: string
  activeColor?: string
}

const INSET = 4

/** Equal tabs with one thumb that slides between them. Only its translation moves. */
export function SlidingTabs<T extends string>({
  items,
  value,
  onChange,
  width,
  height = 40,
  label,
  background = palette.veil,
  thumb = palette.white,
  color = palette.mist,
  activeColor = palette.ink,
}: SlidingTabsProps<T>) {
  const index = Math.max(0, items.indexOf(value))
  const slot = (width - INSET * 2) / items.length
  const position = useValue(index)
  const translateX = useInterpolate(position, [0, 1], [0, slot])

  useEffect(() => {
    if (position.get() !== index) position.setSource(springTo(index, 'morph'))
  }, [index, position])

  return (
    <div
      role="tablist"
      aria-label={label}
      style={{
        position: 'relative',
        display: 'flex',
        boxSizing: 'border-box',
        width,
        height,
        padding: INSET,
        borderRadius: height / 2,
        backgroundColor: background,
      }}
    >
      <div
        motion={{ translateX }}
        style={{
          position: 'absolute',
          top: INSET,
          left: INSET,
          width: slot,
          height: height - INSET * 2,
          borderRadius: height / 2 - INSET,
          backgroundColor: thumb,
        }}
      />
      {items.map((item) => (
        <Pressable
          key={item}
          label={item}
          selected={item === value}
          onPress={() => onChange(item)}
          style={{
            display: 'flex',
            width: slot,
            height: height - INSET * 2,
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <span
            style={{
              ...type.label,
              fontSize: 13,
              color: item === value ? activeColor : color,
              transition: 'color 220ms ease',
            }}
          >
            {item}
          </span>
        </Pressable>
      ))}
    </div>
  )
}

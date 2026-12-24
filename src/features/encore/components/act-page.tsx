import type { Value } from 'one/values'
import type { ReactNode } from 'react'
import { Icon, type IconName, Pressable, RollingNumber, type, useStagger } from '#shared'
import { type Act, nights } from '../data'
import type { BoxOffice } from '../hooks/use-box-office'
import type { EncoreLayout } from '../lib/layout'
import { colors } from '../theme'

type ActPageProps = {
  act: Act
  boxOffice: BoxOffice
  open: boolean
  page: Value<number>
  layout: EncoreLayout
}

/**
 * What only the page has: the story, the night and how many of you there are. It waits until
 * the name and the stars have passed, which cross the same space on their way up.
 */
export function ActPage({ act, boxOffice, open, page, layout }: ActPageProps) {
  const { night, count, bought, buying, nudge, pickNight, changeCount } = boxOffice
  return (
    <div
      aria-hidden={!open}
      style={{
        position: 'absolute',
        left: layout.story.side,
        right: layout.story.side,
        top: layout.story.top,
        display: 'flex',
        flexDirection: 'column',
        gap: layout.story.gap,
        color: colors.ink,
        pointerEvents: open && !bought && !buying ? 'auto' : 'none',
      }}
    >
      <Line page={page} order={4}>
        <p style={{ ...type.body, textAlign: 'center', color: colors.soft }}>{act.about}</p>
      </Line>
      <Line page={page} order={5}>
        <div style={{ display: 'flex', gap: 10 }}>
          {nights.map((item) => (
            <Night
              key={item.id}
              {...item}
              on={item.id === night}
              onPress={() => pickNight(item.id)}
            />
          ))}
        </div>
      </Line>
      <Line page={page} order={6}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span style={type.heading}>Tickets</span>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <Step icon="minus" label="One less" onPress={() => changeCount(-1)} />
            <div
              motion={{ translateX: nudge }}
              style={{ ...type.heading, width: 16, display: 'flex', justifyContent: 'center' }}
            >
              <RollingNumber value={count} size={22} />
            </div>
            <Step icon="plus" label="One more" onPress={() => changeCount(1)} />
          </div>
        </div>
      </Line>
    </div>
  )
}

function Line({
  page,
  order,
  children,
}: {
  page: Value<number>
  order: number
  children: ReactNode
}) {
  const motion = useStagger(page, { at: 1, order, until: 9 })
  return <div motion={motion}>{children}</div>
}

type NightProps = { day: string; date: number; on: boolean; onPress: () => void }

function Night({ day, date, on, onPress }: NightProps) {
  return (
    <Pressable
      label={`${day} ${date} January`}
      selected={on}
      onPress={onPress}
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        flexGrow: 1,
        flexBasis: 0,
        height: 60,
        borderRadius: 20,
        border: `1px solid ${on ? colors.ink : colors.line}`,
        backgroundColor: on ? colors.ink : 'transparent',
        color: on ? colors.paper : colors.ink,
        transition: 'background-color 220ms ease, color 220ms ease, border-color 220ms ease',
      }}
    >
      <p style={{ ...type.caption, opacity: 0.6 }}>{day}</p>
      <p style={type.heading}>{date}</p>
    </Pressable>
  )
}

function Step({ icon, label, onPress }: { icon: IconName; label: string; onPress: () => void }) {
  return (
    <Pressable
      label={label}
      onPress={onPress}
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: 40,
        height: 40,
        borderRadius: 20,
        border: `1px solid ${colors.line}`,
      }}
    >
      <Icon name={icon} size={18} color={colors.ink} />
    </Pressable>
  )
}

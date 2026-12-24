import { useInterpolate } from 'one/values'
import { useMemo } from 'react'
import { CLAMP, deg, Pressable, type, useHero, usePull } from '#shared'
import { type Act, nights } from '../data'
import type { BoxOffice } from '../hooks/use-box-office'
import { BUTTON, type EncoreLayout } from '../lib/layout'
import { bars, GAP, halves, TICKET } from '../lib/ticket'
import { colors } from '../theme'

const fill = { position: 'absolute', inset: 0 } satisfies One.CSSProperties
const WHOLE = TICKET.main + TICKET.stub
const CODE = 108
const shapes = halves(TICKET)
const code = bars(CODE)

type TicketProps = { act: Act; boxOffice: BoxOffice; layout: EncoreLayout }

/** Comes out of the button, tears along its line, and is put back by pulling it anywhere. */
export function Ticket({ act, boxOffice, layout }: TicketProps) {
  const { night, count, ticket, hideTicket } = boxOffice
  const pull = usePull({ enabled: ticket, reach: 220, onClose: hideTicket })
  const rest = useMemo(
    () => ({ x: layout.width / 2, y: layout.button.page.y + BUTTON / 2, scale: 0.16, rotate: 0 }),
    [layout],
  )
  const hero = useMemo(
    () => ({ x: layout.width / 2, y: Math.round(layout.height * 0.5), scale: 1 }),
    [layout],
  )
  const { motion, lift } = useHero({ open: ticket, rest, hero, pull })
  const shown = useInterpolate(lift, [0, 0.12], [0, 1], CLAMP)
  const shade = useInterpolate(lift, [0, 1], [0, 0.56], CLAMP)
  const tear = {
    translateY: useInterpolate(lift, [0.72, 1], [0, GAP], CLAMP),
    rotate: useInterpolate(lift, [0.72, 1], [0, deg(4)], CLAMP),
  }
  const on = nights.find((item) => item.id === night) ?? nights[0]

  return (
    <div
      ref={pull.drag}
      aria-hidden={!ticket}
      data-testid="ticket"
      style={{
        position: 'absolute',
        inset: 0,
        zIndex: 3,
        touchAction: 'none',
        pointerEvents: ticket ? 'auto' : 'none',
      }}
    >
      <div motion={{ opacity: shade }} style={fill}>
        <Pressable
          label="Put the ticket away"
          testId="ticket-shade"
          onPress={hideTicket}
          style={{ ...fill, width: '100%', height: '100%', backgroundColor: colors.page }}
        >
          {null}
        </Pressable>
      </div>
      <div
        motion={{ ...motion, opacity: shown }}
        style={{
          position: 'absolute',
          left: -TICKET.width / 2,
          top: -WHOLE / 2,
          width: TICKET.width,
          height: WHOLE,
          color: colors.ink,
          pointerEvents: 'none',
        }}
      >
        <Sheet path={shapes.main} height={TICKET.main} top={0}>
          <div style={{ padding: '20px 20px 0' }}>
            <p style={{ ...type.caption, color: colors.soft }}>{act.tour.join(' ')}</p>
            <p style={{ ...type.title, marginTop: 2 }}>{act.name}</p>
            <div style={{ display: 'flex', gap: 28, marginTop: 20 }}>
              <Fact name="Night" value={`${on.day} ${on.date} January`} />
              <Fact name="Doors" value="20:00" />
            </div>
          </div>
        </Sheet>
        <div
          motion={tear}
          style={{ position: 'absolute', left: 0, top: 0, width: '100%', height: WHOLE }}
        >
          <Sheet path={shapes.stub} height={TICKET.stub} top={TICKET.main - shapes.rise}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                height: TICKET.stub + shapes.rise,
                padding: '0 20px',
              }}
            >
              <p style={type.heading}>{count === 1 ? 'Admit one' : `Admit ${count}`}</p>
              <Code />
            </div>
          </Sheet>
        </div>
      </div>
    </div>
  )
}

type SheetProps = { path: string; height: number; top: number; children: React.ReactNode }

function Sheet({ path, height, top, children }: SheetProps) {
  const tall = height + shapes.rise * 2
  return (
    <div style={{ position: 'absolute', left: 0, top, width: TICKET.width, height: tall }}>
      <svg
        width={TICKET.width}
        height={tall}
        viewBox={`0 0 ${TICKET.width} ${tall}`}
        aria-hidden="true"
        style={{ position: 'absolute', left: 0, top: 0 }}
      >
        <path d={path} fill={colors.paper} />
      </svg>
      <div style={{ position: 'absolute', inset: 0 }}>{children}</div>
    </div>
  )
}

function Fact({ name, value }: { name: string; value: string }) {
  return (
    <div>
      <p style={{ ...type.micro, color: colors.soft }}>{name}</p>
      <p style={{ ...type.label, marginTop: 2 }}>{value}</p>
    </div>
  )
}

function Code() {
  let left = 0
  const placed = code.map((width, at) => {
    const bar = { at, left, width, dark: at % 2 === 0 }
    left += width
    return bar
  })
  return (
    <div style={{ position: 'relative', width: CODE, height: 36 }}>
      {placed.map(({ at, left: x, width, dark }) =>
        dark ? (
          <div
            key={at}
            style={{
              position: 'absolute',
              left: x,
              top: 0,
              width,
              height: 36,
              backgroundColor: colors.ink,
            }}
          />
        ) : null,
      )}
    </div>
  )
}

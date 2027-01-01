import { BagWalls, below, Photo, palette, Seal, Stamp, space } from '#shared'
import { SignInSheet } from './components/sign-in-sheet'
import { TuckedReceipt } from './components/tucked-receipt'
import { useWelcomeScreen } from './use-welcome-screen'

/** Inside the bag: the world above, the walls around it, a receipt tucked at the bottom. */
export function WelcomeScreen() {
  const w = useWelcomeScreen()
  return (
    <main
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        overflow: 'hidden',
        backgroundColor: palette.kraft,
      }}
    >
      <div motion={w.photoMotion} style={{ position: 'absolute', inset: 0 }}>
        {w.photo ? (
          <Photo src={w.photo.src} alt={w.photo.title} color={w.photo.color} focus="center 30%" />
        ) : null}
      </div>
      <BagWalls
        open={w.open}
        width={w.width}
        height={w.height}
        mouth={w.mouth}
        paper={w.paper}
        far={
          <div motion={w.farMotion} style={{ padding: `0 0 ${space.lg}px` }}>
            <Stamp size="poster" tilt={-1}>
              kraft
            </Stamp>
          </div>
        }
      />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          pointerEvents: 'none',
        }}
      >
        <Seal size={88} motion={w.seal} />
      </div>
      {w.sign.stage === 'tucked' ? (
        <div
          motion={w.receiptMotion}
          style={{
            position: 'absolute',
            left: space.lg,
            right: space.lg,
            bottom: below('bottom', space.lg),
            display: 'flex',
            justifyContent: 'flex-end',
          }}
        >
          <div style={{ width: '100%', maxWidth: 380, transform: 'rotate(-1.5deg)' }}>
            <TuckedReceipt
              slip={w.slip}
              page={w.page}
              count={w.count}
              feed={w.feed}
              interests={w.interests}
              chosen={w.chosen}
              onChoose={w.choose}
              onNext={w.next}
              onBack={w.back}
              boxRef={w.receipt}
            />
          </div>
        </div>
      ) : (
        <SignInSheet sign={w.sign} chosen={w.chosen} />
      )}
    </main>
  )
}

import { expect, open, test } from 'one/test'

const lin = JSON.stringify({
  name: 'Lin Tran',
  handle: 'lin.tran',
  interests: ['Fashion'],
  since: 0,
})
// The web keeps One.Storage under its own prefix in localStorage; iOS keeps the bare key.
const signedIn = { 'kraft.account': lin, 'One.Storage.kraft.account': lin }
// The receipt rises on a timed spring the headless lane does not hit-test through: tap it in Chromium.
const web = { targets: ['web' as const] }

test('a new person lands in the bag, on the first slip', async () => {
  const app = await open('/')
  await app.clock.settle()
  await expect(app.getByTestId('welcome-receipt')).toExist()
  await expect(app.getByTestId('welcome-step')).toHaveText('1/3')
})

test(
  'the slips feed, and the last one asks what you are here for',
  async () => {
    const app = await open('/welcome')
    await app.clock.settle()
    // Each slip takes its time to feed; a tap during it is ignored on purpose.
    await app.getByTestId('welcome-next').tap()
    await app.clock.advance(500)
    await app.getByTestId('welcome-next').tap()
    await app.clock.advance(500)
    await expect(app.getByTestId('welcome-step')).toHaveText('3/3')
    await app.getByTestId('interest-fashion').tap()
    await expect(app.getByTestId('interest-fashion')).toExist()
  },
  web,
)

test(
  'stamping an empty sheet asks for a name',
  async () => {
    const app = await open('/welcome')
    await app.clock.settle()
    for (let slip = 0; slip < 3; slip++) {
      await app.getByTestId('welcome-next').tap()
      await app.clock.advance(800)
    }
    await app.getByTestId('sign-in-submit').tap()
    await expect(app.getByText('Write the name people know you by.')).toExist()
  },
  web,
)

test('signed in, the gallery opens with its works', async () => {
  const app = await open({ path: '/', storage: signedIn })
  await app.clock.settle()
  await expect(app.getByTestId('gallery')).toExist()
  await expect(app.getByTestId('tile-signal-red')).toExist()
})

test('a work bagged in the gallery is kept in the bag', async () => {
  const app = await open({ path: '/', storage: signedIn })
  await app.clock.settle()
  await app.getByTestId('bag-signal-red').tap()
  await app.clock.settle()
  // Chromium reports the text as the label style prints it, in capitals.
  expect((await app.getByTestId('bag-count').text()).toLowerCase()).toBe('1 in bag')
})

test('the bag prints its receipt', async () => {
  const app = await open({ path: '/bag', storage: signedIn })
  await app.clock.settle()
  await expect(app.getByTestId('bag-receipt')).toExist()
  await expect(app.getByText('@lin.tran')).toExist()
})

test('a thread opens', async () => {
  const app = await open({ path: '/chat/club-ink', storage: signedIn })
  await app.clock.settle()
  await expect(app.getByTestId('thread-screen')).toExist()
})

test('a maker has a page', async () => {
  const app = await open({ path: '/people/solefold', storage: signedIn })
  await app.clock.settle()
  await expect(app.getByTestId('person-screen')).toExist()
  await expect(app.getByTestId('follow-button')).toExist()
})

test('Make opens on its frame with every source', async () => {
  const app = await open({ path: '/make', storage: signedIn })
  await app.clock.settle()
  await expect(app.getByTestId('crop-frame')).toExist()
  await expect(app.getByTestId('make-library')).toExist()
  await expect(app.getByTestId('make-bag')).toExist()
})

test('a print is in the gallery, first', async () => {
  const post = {
    id: 'post-test',
    uri: '/art/kraft/signal-red.webp',
    width: 720,
    height: 1080,
    kind: 'fashion',
    title: 'Test print',
    treatment: 'riso',
    at: 1,
  }
  const posts = JSON.stringify([post])
  const app = await open({
    path: '/',
    storage: { ...signedIn, 'kraft.posts': posts, 'One.Storage.kraft.posts': posts },
  })
  await app.clock.settle()
  await expect(app.getByTestId('tile-post-test')).toExist()
})

for (const path of ['/drops', '/nearby', '/chat']) {
  test(`${path} opens`, async () => {
    const app = await open({ path, storage: signedIn })
    await app.clock.settle()
    await expect(app.getByTestId('page-title')).toExist()
  })
}

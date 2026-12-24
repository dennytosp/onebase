import { brand } from '#brand'
import { Navigator } from '../src/app/navigator'

/** In a browser the app also brings its document. Every other platform has a window already. */
export default function WebLayout() {
  return (
    <html lang="en" style={{ height: '100%', backgroundColor: brand.ground }}>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        <meta name="theme-color" content={brand.ground} />
        <title>{brand.name}</title>
      </head>
      {/* Screens lie over each other and give the body no height of their own. */}
      <body style={{ height: '100%', margin: 0, overflow: 'hidden' }}>
        <Navigator />
      </body>
    </html>
  )
}

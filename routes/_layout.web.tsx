import { MetaTheme, SchemeProvider } from 'one'
import { brand } from '#brand'
import { Navigator } from '../src/app/navigator'

/** In a browser the app also brings its document. Every other platform has a window already. */
export default function WebLayout() {
  return (
    <html lang="en" style={{ height: '100%' }}>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        <MetaTheme lightColor={brand.ground} darkColor={brand.groundDark} />
        <title>{brand.name}</title>
      </head>
      <body style={{ height: '100%', margin: 0, overflow: 'hidden' }}>
        <SchemeProvider>
          <Navigator />
        </SchemeProvider>
      </body>
    </html>
  )
}

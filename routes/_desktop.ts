import { defineDesktop } from 'one/desktop'
import { brand } from '#brand'

export default defineDesktop({
  windows: {
    main: { route: '/', title: brand.name, size: [1120, 760], minSize: [375, 667] },
  },
})

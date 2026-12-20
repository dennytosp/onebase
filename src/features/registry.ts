import { card as encore } from './encore/card'
import type { Feature } from './types'

export type { Feature } from './types'

/** Order on the home screen. A feature appears here once its route works end to end. */
export const features: readonly Feature[] = [encore]

import { card as encore } from '../features/encore/card'
import type { Feature } from './feature'

export type { Feature } from './feature'

/** Order on the home screen. A feature appears here once its route works end to end. */
export const features: readonly Feature[] = [encore]

import { useInterpolate } from 'one/values'
import { CLAMP } from '../motion/physics'
import { progress } from './lightbox'

/**
 * The tile an open work grew out of. It stays drawn for the first steps of the flight, under the
 * picture that covers it, so a picture that is still decoding never leaves a blank hole in the grid;
 * it steps out only once the picture has clearly left, and steps back just before it lands.
 */
export function useLeftBehind(away: boolean) {
  const opacity = useInterpolate(progress, [0.04, 0.1], [1, 0], CLAMP)
  return away ? { opacity } : undefined
}

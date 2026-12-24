import type { Value } from 'one/values'
import { Values } from 'one/values'
import type { ReactNode } from 'react'
import type { Box } from './geometry'

/** What a card hands over when it is opened. */
export type Departure = {
  id: string
  card: Box
  radius: number
  /** Width by height of the picture on the card, and where all of it lies. */
  ratio: number
  picture: Box
  /** The picture and the words of the card once more, to lie on the page while it grows. */
  photo: ReactNode
  words: ReactNode
  /** Opacity of the card on the home screen. A value, so that it changes in the very next frame. */
  shown: Value<number>
}

/** 0 on the card, 1 on the page. The home screen and the page read the same value. */
export const arrival = Values.value(0)

let current: Departure | null = null

export function depart(departure: Departure) {
  arrival.stopAnimation()
  arrival.set(0)
  current = departure
}

export const departed = () => current

/** The page lies on its card, so the card under it can go. */
export const cover = () => current?.shown.set(0)

/** Puts the card back. Call it before the page is taken off the screen. */
export function land() {
  current?.shown.set(1)
  current = null
}

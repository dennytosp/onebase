/** A stable number from a handle: the same person always shows the same count. */
export function seedOf(text: string) {
  let seed = 2166136261
  for (const letter of text) seed = Math.imul(seed ^ letter.charCodeAt(0), 16777619)
  return seed >>> 0
}

/** Invented but steady: between 120 and about 9,000 followers, spread unevenly as real ones are. */
export function followersOf(handle: string) {
  const unit = (seedOf(handle) % 10000) / 10000
  return Math.round(120 + unit * unit * 8900)
}

/** The member number typed at the top of a profile's receipt. */
export function memberOf(handle: string) {
  return String(seedOf(`member:${handle}`) % 10000).padStart(4, '0')
}

/** 1284 as "1,284": counts read like a till total. */
export function grouped(count: number) {
  return count.toLocaleString('en-US')
}

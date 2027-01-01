/**
 * The print frame's math. A photograph sits in a 4:5 aperture at `zoom` times the scale that just
 * covers it, moved by `x`, `y` points from the centre. These turn that pose into what the eye sees and
 * into the pixels the print keeps.
 */
export type Size = { width: number; height: number }
export type Pose = { zoom: number; x: number; y: number }

export const ASPECT = 5 / 4
export const MAX_ZOOM = 4

/** The aperture for a window: as wide as it can be, leaving `reserve` points for the controls below. */
export function apertureFor(screen: Size, reserve: number, gutter = 16): Size {
  const width = Math.max(
    120,
    Math.min(screen.width - gutter * 2, (screen.height - reserve) / ASPECT, 560),
  )
  return { width: Math.round(width), height: Math.round(width * ASPECT) }
}

/** The scale at which the photograph just covers the aperture. */
export function coverScale(photo: Size, frame: Size) {
  return Math.max(frame.width / photo.width, frame.height / photo.height)
}

/** How far the photograph may move each way before an edge of the aperture shows paper. */
export function slack(photo: Size, frame: Size, zoom: number) {
  const scale = coverScale(photo, frame) * zoom
  return {
    x: Math.max(0, (photo.width * scale - frame.width) / 2),
    y: Math.max(0, (photo.height * scale - frame.height) / 2),
  }
}

/** The nearest pose at rest: zoom between 1 and MAX_ZOOM, no paper showing. */
export function settle(pose: Pose, photo: Size, frame: Size): Pose {
  const zoom = Math.min(MAX_ZOOM, Math.max(1, pose.zoom))
  const room = slack(photo, frame, zoom)
  return {
    zoom,
    x: Math.min(room.x, Math.max(-room.x, pose.x)),
    y: Math.min(room.y, Math.max(-room.y, pose.y)),
  }
}

/** The pixels of the photograph inside the aperture, whole and inside the image. */
export function cropOf(pose: Pose, photo: Size, frame: Size) {
  const scale = coverScale(photo, frame) * pose.zoom
  const width = Math.min(photo.width, Math.round(frame.width / scale))
  const height = Math.min(photo.height, Math.round(frame.height / scale))
  const centreX = photo.width / 2 - pose.x / scale
  const centreY = photo.height / 2 - pose.y / scale
  const x = Math.round(Math.min(photo.width - width, Math.max(0, centreX - width / 2)))
  const y = Math.round(Math.min(photo.height - height, Math.max(0, centreY - height / 2)))
  return { x, y, width, height }
}

/**
 * Zooming around the fingers: the point under the focal point stays under it. `focal` is measured
 * from the aperture's centre.
 */
export function zoomAround(pose: Pose, zoom: number, focal: { x: number; y: number }): Pose {
  const ratio = zoom / pose.zoom
  return { zoom, x: focal.x - (focal.x - pose.x) * ratio, y: focal.y - (focal.y - pose.y) * ratio }
}

/** The crop as fractions of the photo, to show a picture that could not be cut into a file. */
export function cutOf(crop: { x: number; y: number; width: number; height: number }, photo: Size) {
  return {
    x: crop.x / photo.width,
    y: crop.y / photo.height,
    w: crop.width / photo.width,
    h: crop.height / photo.height,
  }
}

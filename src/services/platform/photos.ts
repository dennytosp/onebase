import { One } from 'one'

export type Crop = { x: number; y: number; width: number; height: number }
export type Kept = { uri: string; width: number; height: number }

const { Directory, File, Paths } = One.FileSystem

/**
 * Crops a picture, scales it to a post's size and keeps it where it survives the app closing: the
 * documents folder. Camera and picker results live in caches the system may empty.
 */
export async function keepPhoto(uri: string, crop: Crop, _name: string): Promise<Kept> {
  const out = await One.ImageManipulator.transform(uri, {
    crop,
    resize: { width: Math.min(1080, crop.width) },
    format: 'jpeg',
    quality: 0.82,
  })
  const posts = new Directory(Paths.document, 'posts')
  posts.create({ intermediates: true, idempotent: true })
  const source = new File(out.uri)
  await source.copy(posts, { overwrite: true })
  const kept = new File(posts, source.name)
  return { uri: kept.uri, width: out.width, height: out.height }
}

/** The manipulator reads only files on iOS: a picture shipped with the app is shown through a cut. */
export function canCut(uri: string) {
  return uri.startsWith('file:')
}

export type Picked = { uri: string; width: number; height: number } | null

/** One picture from the library, or null when the person closed the picker. */
export async function pickPhoto(): Promise<Picked> {
  const result = await One.ImagePicker.launchLibrary({ quality: 0.9 })
  const asset = result.canceled ? undefined : result.assets[0]
  return asset ? { uri: asset.uri, width: asset.width, height: asset.height } : null
}

export async function askCamera() {
  const permission = await One.ImagePicker.requestCameraPermissions()
  return permission.granted
}

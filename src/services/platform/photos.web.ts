import { One } from 'one'

export type Crop = { x: number; y: number; width: number; height: number }
export type Kept = { uri: string; width: number; height: number }

/**
 * On the web a cropped picture is a blob URL that dies with the page, so it is kept as a data URL in
 * storage instead: small enough at 720 pixels wide for a few dozen posts.
 */
export async function keepPhoto(uri: string, crop: Crop, name: string): Promise<Kept> {
  void name
  const out = await One.ImageManipulator.transform(uri, {
    crop,
    resize: { width: Math.min(720, crop.width) },
    format: 'jpeg',
    quality: 0.78,
  })
  const blob = await (await fetch(out.uri)).blob()
  URL.revokeObjectURL(out.uri)
  const data = await new Promise<string>((done, fail) => {
    const reader = new FileReader()
    reader.onload = () => done(String(reader.result))
    reader.onerror = () => fail(reader.error)
    reader.readAsDataURL(blob)
  })
  return { uri: data, width: out.width, height: out.height }
}

export type Picked = { uri: string; width: number; height: number } | null

export async function pickPhoto(): Promise<Picked> {
  const result = await One.ImagePicker.launchLibrary({ quality: 0.9 })
  const asset = result.canceled ? undefined : result.assets[0]
  return asset ? { uri: asset.uri, width: asset.width, height: asset.height } : null
}

export async function askCamera() {
  const permission = await One.ImagePicker.requestCameraPermissions()
  return permission.granted
}

/** The web cuts any picture it can draw. */
export function canCut(_uri: string) {
  return true
}

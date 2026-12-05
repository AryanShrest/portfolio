import { existsSync } from "node:fs"
import { join } from "node:path"

export const gharbatoApkPath = "/apk/gharbato.apk"

// A link to a missing file downloads nothing, so the button only becomes a
// download once the real APK is sitting in public/apk/.
const apkIsShipped = existsSync(join(process.cwd(), "public", gharbatoApkPath))

export function apkFor(project: { title: string; download?: string }): string | undefined {
  if (project.download) return project.download
  return project.title === "GharBato" && apkIsShipped ? gharbatoApkPath : undefined
}

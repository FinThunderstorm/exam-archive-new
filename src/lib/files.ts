import { notFound, redirect } from 'next/navigation'
import { FileIdParams } from '@lib/types'

export const fileDownloadUrl = (fileId: number, fileName: string) =>
  `/files/${fileId}/${fileName}`

// SVG is excluded: it can carry scripts and files are served inline from our origin
export const isAllowedMimeType = (type: string) =>
  (type.startsWith('image/') && type !== 'image/svg+xml') ||
  type === 'application/pdf' ||
  type === 'text/plain'

export const verifyFileName = (id: number, name: string, slug: string) => {
  if (slug !== name) {
    redirect(fileDownloadUrl(id, name))
  }
}

export const parseFileId = (params: unknown) => {
  const parsed = FileIdParams.safeParse(params)
  if (!parsed.success) {
    notFound()
  }
  return parsed.data
}

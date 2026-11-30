import { GetObjectCommand } from '@aws-sdk/client-s3'
import { NextResponse } from 'next/server'

import config from '@lib/config'
import { FileIdParams } from '@lib/types'
import { findFileById } from '@services/archive'
import s3 from '@services/s3'
import { validateRights } from '@services/tkoUserService'
import { verifyFileName } from '@lib/files'

export const GET = async (
  _req: Request,
  { params }: RouteContext<'/files/[fileId]/[fileName]'>
) => {
  const isRights = await validateRights('access')

  if (!isRights) {
    return new NextResponse('401 Unauthorized', { status: 401 })
  }

  const { fileName, ...rest } = await params
  const parsedParams = FileIdParams.safeParse(rest)
  if (!parsedParams.success) {
    return new NextResponse('404 File not found', { status: 404 })
  }
  const { fileId } = parsedParams.data
  const file = await findFileById(fileId)
  if (!file) {
    return new NextResponse('404 File not found', { status: 404 })
  }

  verifyFileName(fileId, file.fileName, fileName)

  const stream = await s3.send(
    new GetObjectCommand({
      Bucket: config.AWS_S3_BUCKET_ID,
      Key: file.filePath
    })
  )

  if (!stream?.Body) {
    return new NextResponse('404 File not found', { status: 404 })
  }

  return new NextResponse(stream.Body.transformToWebStream(), {
    headers: { 'Content-Type': file.mimeType }
  })
}

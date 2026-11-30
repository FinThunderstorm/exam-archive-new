import { CopyObjectCommand } from '@aws-sdk/client-s3'
import { type NextRequest, NextResponse } from 'next/server'
import { parseBody } from '@lib/api'
import { create as contentDisposition } from 'content-disposition'
import { transliterate } from 'transliteration'

import { getFileNameById, updateFile } from '@services/archive'
import configs from '@lib/config'
import { FileIdBody, FileName, FileType } from '@lib/types'
import s3 from '@services/s3'
import { validateRights } from '@services/tkoUserService'

const UpdateFileBody = FileIdBody.extend({ type: FileType, name: FileName })

export const POST = async (req: NextRequest) => {
  try {
    const isRights = await validateRights('rename')
    if (!isRights) {
      return NextResponse.json(
        { error: '401 Unauthorized' },
        {
          status: 401
        }
      )
    }

    const parsed = await parseBody(req, UpdateFileBody)
    if ('error' in parsed) {
      return parsed.error
    }
    const { fileId, type, name } = parsed.data

    const oldName = await getFileNameById(fileId)

    if (oldName === null) {
      return NextResponse.json(
        { error: `File not found` },
        {
          status: 404
        }
      )
    }

    const updatedFile = await updateFile(fileId, type, name)
    if (updatedFile === null) {
      console.error(
        new Error(`File updating didn't update any files! File ID: ${fileId}`)
      )
      return NextResponse.json(
        { error: '500 Internal Server Error' },
        {
          status: 500
        }
      )
    }

    // To change the Content Disposition header on S3, we need to make a copy of the
    // object
    const s3key = updatedFile.filePath
    try {
      await s3.send(
        new CopyObjectCommand({
          CopySource: `${configs.AWS_S3_BUCKET_ID}/${s3key}`,
          Bucket: configs.AWS_S3_BUCKET_ID,
          Key: s3key,
          ACL: 'private',
          ContentType: updatedFile.mimeType,
          ContentDisposition: contentDisposition(updatedFile.fileName, {
            type: 'inline',
            fallback: transliterate(updatedFile.fileName)
          }),
          MetadataDirective: 'REPLACE'
        })
      )
    } catch (e) {
      // s3 failed! revert!
      await updateFile(fileId, type, oldName.fileName)
      console.error('S3 rename failed!', e)
      throw e
    }
    return NextResponse.json({ ok: true })
  } catch (e) {
    console.error('Error while renaming file', e)
    return NextResponse.json(
      { error: '500 Internal Server Error' },
      {
        status: 500
      }
    )
  }
}

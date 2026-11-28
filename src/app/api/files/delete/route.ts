import { parseBody } from '@lib/api'
import { FileIdBody } from '@lib/types'

import { findCourseByFileId, deleteFile } from '@services/archive'
import { validateRights } from '@services/tkoUserService'
import { type NextRequest, NextResponse } from 'next/server'

export const POST = async (req: NextRequest) => {
  try {
    const isRights = await validateRights('remove')
    if (!isRights) {
      return NextResponse.json(
        { error: '401 Unauthorized' },
        {
          status: 401
        }
      )
    }

    const parsed = await parseBody(req, FileIdBody)
    if ('error' in parsed) {
      return parsed.error
    }
    const { fileId } = parsed.data

    const course = await findCourseByFileId(fileId)
    if (!course) {
      return NextResponse.json(
        { error: `Exam does not exist.` },
        {
          status: 404
        }
      )
    }

    await deleteFile(fileId)
    // don't delete from S3, purge S3 objects with no references separately via admin panel
    // also, TODO admin panel lol!

    return NextResponse.json({ ok: true })
  } catch (e) {
    console.error('Error while deleting exam', e)
    return NextResponse.json(
      { error: '500 Internal Server Error' },
      {
        status: 500
      }
    )
  }
}

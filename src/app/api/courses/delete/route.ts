import { parseBody } from '@lib/api'
import { CourseIdBody } from '@lib/types'
import {
  deleteCourse,
  CourseNotFoundError,
  CannotDeleteError
} from '@services/archive'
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

    const parsed = await parseBody(req, CourseIdBody)
    if ('error' in parsed) {
      return parsed.error
    }
    const { courseId } = parsed.data
    await deleteCourse(courseId)

    return NextResponse.json({ ok: true })
  } catch (e) {
    if (e instanceof CourseNotFoundError) {
      return NextResponse.json(
        { error: e.message },
        {
          status: 404
        }
      )
    }
    if (e instanceof CannotDeleteError) {
      return NextResponse.json(
        { error: e.message },
        {
          status: 400
        }
      )
    }

    console.error('Error while deleting course', e)
    return NextResponse.json(
      { error: '500 Internal Server Error' },
      {
        status: 500
      }
    )
  }
}

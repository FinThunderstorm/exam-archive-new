import { z } from 'zod'
import { parseBody } from '@lib/api'
import { CourseName } from '@lib/types'
import { findCourseByName, createCourse } from '@services/archive'
import { validateRights } from '@services/tkoUserService'
import { type NextRequest, NextResponse } from 'next/server'

const CreateCourseBody = z.object({ courseName: CourseName })

export const POST = async (req: NextRequest) => {
  try {
    const isRights = await validateRights('upload')
    if (!isRights) {
      return NextResponse.json(
        { error: '401 Unauthorized' },
        {
          status: 401
        }
      )
    }

    const parsed = await parseBody(req, CreateCourseBody)
    if ('error' in parsed) {
      return parsed.error
    }
    const { courseName } = parsed.data
    const existingCourse = await findCourseByName(courseName)

    if (existingCourse) {
      return NextResponse.json(
        { error: `Course ${existingCourse.name} already exists!` },
        {
          status: 400
        }
      )
    }

    const createdCourse = await createCourse(courseName)

    return NextResponse.json(createdCourse)
  } catch (e) {
    console.error('Error while creating course', e)
    return NextResponse.json(
      { error: '500 Internal Server Error' },
      {
        status: 500
      }
    )
  }
}

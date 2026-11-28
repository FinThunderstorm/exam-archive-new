import { parseBody } from '@lib/api'
import { CourseIdBody, CourseName } from '@lib/types'
import {
  getCourseInfo,
  renameCourse,
  findCourseByName
} from '@services/archive'
import { validateRights } from '@services/tkoUserService'
import { type NextRequest, NextResponse } from 'next/server'

const RenameCourseBody = CourseIdBody.extend({ name: CourseName })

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

    const parsed = await parseBody(req, RenameCourseBody)
    if ('error' in parsed) {
      return parsed.error
    }
    const { courseId, name } = parsed.data

    const course = await getCourseInfo(courseId)
    if (!course) {
      return NextResponse.json(
        { error: `course not found` },
        {
          status: 404
        }
      )
    }

    const existingCourse = await findCourseByName(name)

    if (existingCourse) {
      return NextResponse.json(
        { error: `Course ${existingCourse.name} already exists!` },
        {
          status: 400
        }
      )
    }

    await renameCourse(course.id, name)
    return NextResponse.json({ ok: true })
  } catch (e) {
    console.error('Error while renaming course', e)
    return NextResponse.json(
      { error: '500 Internal Server Error' },
      {
        status: 500
      }
    )
  }
}

import { CourseIdParams } from '@lib/types'
import { getCourseInfo } from '@services/archive'
import { validateRights } from '@services/tkoUserService'
import { NextResponse } from 'next/server'

export const GET = async (
  _req: Request,
  { params }: RouteContext<'/api/courses/[courseId]'>
) => {
  try {
    const isRights = await validateRights('access')
    if (!isRights) {
      return NextResponse.json(
        { error: '401 Unauthorized' },
        {
          status: 401
        }
      )
    }

    const parsedParams = CourseIdParams.safeParse(await params)
    if (!parsedParams.success) {
      return NextResponse.json({ error: '404 Not found' }, { status: 404 })
    }
    const { courseId } = parsedParams.data

    const course = await getCourseInfo(courseId)

    if (!course) {
      return NextResponse.json({ error: '404 Not found' }, { status: 404 })
    }

    return NextResponse.json(course)
  } catch (e) {
    console.error('Error while getting courses', e)
    return NextResponse.json(
      { error: '500 Internal Server Error' },
      {
        status: 500
      }
    )
  }
}

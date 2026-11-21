import { notFound } from 'next/navigation'

import { CourseSlugParams } from '@lib/types'
import { getCourseInfo } from '@services/archive'

import UploadFiles from '@components/tools/UploadFiles'
import { validateUserRights } from '@services/tkoUserService'

const Page = async ({ params }: PageProps<'/courses/[slug]/upload'>) => {
  await validateUserRights('upload')

  const parsedParams = CourseSlugParams.safeParse(await params)
  if (!parsedParams.success) {
    notFound()
  }
  const { id } = parsedParams.data

  const course = await getCourseInfo(id)

  if (!course) {
    notFound()
  }

  return (
    <div
      className="content-container flex flex-col gap-8 pb-5"
      data-course-id={course.id}
      data-course-name={course.name}
    >
      <UploadFiles courseId={course.id} />
    </div>
  )
}

export default Page

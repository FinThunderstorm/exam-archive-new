import { notFound } from 'next/navigation'

import { CourseSlugParams } from '@lib/types'
import { getCourseInfo } from '@services/archive'

import Modal from '@components/Modal'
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
    <Modal title={`Upload files to "${course.name}"`}>
      <div
        role="group"
        aria-label={`Upload files to "${course.name}"`}
        className="flex flex-col gap-8"
        data-course-id={course.id}
        data-course-name={course.name}
      >
        <UploadFiles courseId={id} />
      </div>
    </Modal>
  )
}

export default Page

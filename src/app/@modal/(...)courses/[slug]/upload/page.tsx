import { notFound } from 'next/navigation'
import { parseCourseSlug } from '@lib/courses'

import { getCourseInfo } from '@services/archive'

import Modal from '@components/Modal'
import UploadFiles from '@components/tools/UploadFiles'
import { validateUserRights } from '@services/tkoUserService'

export { generateMetadata } from '../../../../courses/(upload)/[slug]/upload/layout'

const Page = async ({ params }: PageProps<'/courses/[slug]/upload'>) => {
  await validateUserRights('upload')

  const { id } = parseCourseSlug(await params)

  const course = await getCourseInfo(id)

  if (!course) {
    notFound()
  }

  return (
    <Modal title={`Upload files to "${course.name}"`}>
      <div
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

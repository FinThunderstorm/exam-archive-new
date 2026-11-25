import { notFound } from 'next/navigation'

import { CourseSlugParams } from '@lib/types'
import { getCourseInfo } from '@services/archive'

import Modal from '@components/Modal'
import RenameCourse from '@components/tools/RenameCourse'
import DeleteCourse from '@components/tools/DeleteCourse'
import { validateUserRights } from '@services/tkoUserService'

const Page = async ({ params }: PageProps<'/courses/[slug]/manage'>) => {
  await validateUserRights('rename', 'remove')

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
    <Modal title={`Manage course "${course.name}"`}>
      <div
        role="group"
        aria-label={`Manage course "${course.name}"`}
        className="flex flex-col gap-8"
        data-course-id={course.id}
        data-course-name={course.name}
      >
        <RenameCourse courseId={course.id} currentName={course.name} />
        <DeleteCourse courseId={course.id} courseName={course.name} />
      </div>
    </Modal>
  )
}

export default Page

import { notFound } from 'next/navigation'

import { CourseSlugParams } from '@lib/types'
import { getSessionUser } from '@services/tkoUserService'
import { getCourseInfo } from '@services/archive'

import FileListHeader from '@components/FileList/FileListHeader'
import NotFound from '@components/FileList/NotFound'
import FileListItem from '@components/FileList/FileListItem'

const Page = async ({ params }: PageProps<'/courses/[slug]'>) => {
  const { rights } = await getSessionUser()
  const parsedParams = CourseSlugParams.safeParse(await params)
  if (!parsedParams.success) {
    notFound()
  }
  const { id: courseId } = parsedParams.data

  const course = await getCourseInfo(courseId)

  if (!course) {
    notFound()
  }

  return (
    <div
      className="flex flex-col gap-8"
      data-course-id={course.id}
      data-course-name={course.name}
    >
      <div className="flex flex-col gap-1 divide-y divide-yellow-500">
        <h3 className="px-2 font-serif text-xl leading-tight font-bold lowercase">
          Exams
        </h3>
        <table aria-label="Exams" className="list-container">
          {course.exams.length > 0 && (
            <FileListHeader showManage={rights.remove || rights.rename} />
          )}
          <tbody className="contents divide-y">
            {course.exams.length === 0 && <NotFound />}
            {course.exams.map(file => (
              <FileListItem
                key={file.id}
                file={file}
                showManage={rights.remove || rights.rename}
              />
            ))}
          </tbody>
        </table>
      </div>
      <div className="flex flex-col gap-1 divide-y divide-yellow-500">
        <h3 className="px-2 font-serif text-xl leading-tight font-bold lowercase">
          Lecture notes
        </h3>
        <table aria-label="Lecture notes" className="list-container">
          {course.notes.length > 0 && (
            <FileListHeader showManage={rights.remove || rights.rename} />
          )}
          <tbody className="contents divide-y">
            {course.notes.length === 0 && <NotFound />}
            {course.notes.map(file => (
              <FileListItem
                key={file.id}
                file={file}
                showManage={rights.remove || rights.rename}
              />
            ))}
          </tbody>
        </table>
      </div>
      <div className="flex flex-col gap-1 divide-y divide-yellow-500">
        <h3 className="px-2 font-serif text-xl leading-tight font-bold lowercase">
          Exercises
        </h3>
        <table aria-label="Exercises" className="list-container">
          {course.exercises.length > 0 && (
            <FileListHeader showManage={rights.remove || rights.rename} />
          )}
          <tbody className="contents divide-y">
            {course.exercises.length === 0 && <NotFound />}
            {course.exercises.map(file => (
              <FileListItem
                key={file.id}
                file={file}
                showManage={rights.remove || rights.rename}
              />
            ))}
          </tbody>
        </table>
      </div>
      <div className="flex flex-col gap-1 divide-y divide-yellow-500">
        <h3 className="px-2 font-serif text-xl leading-tight font-bold lowercase">
          Others
        </h3>
        <table aria-label="Others" className="list-container">
          {course.others.length > 0 && (
            <FileListHeader showManage={rights.remove || rights.rename} />
          )}
          <tbody className="contents divide-y">
            {course.others.length === 0 && <NotFound />}
            {course.others.map(file => (
              <FileListItem
                key={file.id}
                file={file}
                showManage={rights.remove || rights.rename}
              />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default Page

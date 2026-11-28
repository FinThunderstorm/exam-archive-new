import { getCourseListing } from '@services/archive'
import { getSessionUser } from '@services/tkoUserService'

import CourseListItem from '@components/CourseList/CourseListItem'
import CourseListHeader from '@components/CourseList/CourseListHeader'
import NoCoursesFound from '@components/CourseList/NoCoursesFound'

const Page = async () => {
  const { rights } = await getSessionUser()
  const courses = await getCourseListing()

  return (
    <table aria-label="Courses" className="list-container">
      <CourseListHeader showManage={rights.remove || rights.rename} />
      <tbody className="contents divide-y">
        {courses.length === 0 && <NoCoursesFound />}
        {courses.map(course => (
          <CourseListItem
            key={course.id}
            course={course}
            showManage={rights.remove || rights.rename}
          />
        ))}
      </tbody>
    </table>
  )
}

export default Page

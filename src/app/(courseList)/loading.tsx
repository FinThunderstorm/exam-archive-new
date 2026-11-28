import CourseListHeader from '@components/CourseList/CourseListHeader'
import LoadingItem from '@components/CourseList/Loading'

import { getSessionUser } from '@services/tkoUserService'

const Loading = async () => {
  const { rights } = await getSessionUser()
  const showManage = rights.rename || rights.remove

  return (
    <table
      aria-busy="true"
      aria-label="Loading courses..."
      className="list-container pb-5"
    >
      <CourseListHeader showManage={showManage} />
      <tbody className="contents divide-y">
        {[...Array(10).keys()].map(i => (
          <LoadingItem key={i} showManage={showManage} />
        ))}
      </tbody>
    </table>
  )
}

export default Loading

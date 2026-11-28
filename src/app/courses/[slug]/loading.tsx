import { getSessionUser } from '@services/tkoUserService'

import FileListHeader from '@components/FileList/FileListHeader'
import LoadingItem from '@components/FileList/Loading'

const sections = ['Exams', 'Lecture notes', 'Exercises', 'Others']

const Loading = async () => {
  const { rights } = await getSessionUser()
  const showManage = rights.remove || rights.rename

  return (
    <main
      aria-busy="true"
      aria-label="Loading..."
      className="flex flex-col gap-8"
    >
      {sections.map(section => (
        <div
          key={section}
          className="flex flex-col gap-1 divide-y divide-yellow-500"
        >
          <h3 className="px-2 font-serif text-xl leading-tight font-bold lowercase">
            {section}
          </h3>
          <table aria-label={section} className="list-container">
            <FileListHeader showManage={showManage} />
            <tbody className="contents divide-y">
              {[...Array(5).keys()].map(i => (
                <LoadingItem key={i} showManage={showManage} />
              ))}
            </tbody>
          </table>
        </div>
      ))}
    </main>
  )
}

export default Loading

import { getSessionUser } from '@services/tkoUserService'

import FileListHeader from '@components/FileList/FileListHeader'
import LoadingItem from '@components/FileList/Loading'

const Loading = async () => {
  const { rights } = await getSessionUser()

  return (
    <main
      aria-busy="true"
      aria-label="Loading..."
      className="flex flex-col gap-8"
    >
      <div className="flex flex-col gap-1 divide-y divide-yellow-500">
        <h3 className="px-2 font-serif text-xl leading-tight font-bold lowercase">
          Exams
        </h3>
        <div
          role="table"
          aria-label="Exams"
          className="list-container divide-y"
        >
          <FileListHeader showManage={rights.remove || rights.rename} />
          <LoadingItem showManage={rights.remove || rights.rename} />
          <LoadingItem showManage={rights.remove || rights.rename} />
          <LoadingItem showManage={rights.remove || rights.rename} />
          <LoadingItem showManage={rights.remove || rights.rename} />
          <LoadingItem showManage={rights.remove || rights.rename} />
        </div>
      </div>
      <div className="flex flex-col gap-1 divide-y divide-yellow-500">
        <h3 className="px-2 font-serif text-xl leading-tight font-bold lowercase">
          Lecture notes
        </h3>
        <div
          role="table"
          aria-label="Lecture notes"
          className="list-container divide-y"
        >
          <FileListHeader showManage={rights.remove || rights.rename} />
          <LoadingItem showManage={rights.remove || rights.rename} />
          <LoadingItem showManage={rights.remove || rights.rename} />
          <LoadingItem showManage={rights.remove || rights.rename} />
          <LoadingItem showManage={rights.remove || rights.rename} />
          <LoadingItem showManage={rights.remove || rights.rename} />
        </div>
      </div>
      <div className="flex flex-col gap-1 divide-y divide-yellow-500">
        <h3 className="px-2 font-serif text-xl leading-tight font-bold lowercase">
          Exercises
        </h3>
        <div
          role="table"
          aria-label="Exercises"
          className="list-container divide-y"
        >
          <FileListHeader showManage={rights.remove || rights.rename} />
          <LoadingItem showManage={rights.remove || rights.rename} />
          <LoadingItem showManage={rights.remove || rights.rename} />
          <LoadingItem showManage={rights.remove || rights.rename} />
          <LoadingItem showManage={rights.remove || rights.rename} />
          <LoadingItem showManage={rights.remove || rights.rename} />
        </div>
      </div>
      <div className="flex flex-col gap-1 divide-y divide-yellow-500">
        <h3 className="px-2 font-serif text-xl leading-tight font-bold lowercase">
          Others
        </h3>
        <div
          role="table"
          aria-label="Others"
          className="list-container divide-y"
        >
          <FileListHeader showManage={rights.remove || rights.rename} />
          <LoadingItem showManage={rights.remove || rights.rename} />
          <LoadingItem showManage={rights.remove || rights.rename} />
          <LoadingItem showManage={rights.remove || rights.rename} />
          <LoadingItem showManage={rights.remove || rights.rename} />
          <LoadingItem showManage={rights.remove || rights.rename} />
        </div>
      </div>
    </main>
  )
}

export default Loading

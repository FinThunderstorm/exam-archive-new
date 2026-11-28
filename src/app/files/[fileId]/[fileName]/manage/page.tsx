import { notFound } from 'next/navigation'

import { parseFileId } from '@lib/files'
import { getFileNameById } from '@services/archive'

import UpdateFile from '@components/tools/UpdateFile'
import DeleteFile from '@components/tools/DeleteFile'
import { validateUserRights } from '@services/tkoUserService'

const Page = async ({
  params
}: PageProps<'/files/[fileId]/[fileName]/manage'>) => {
  await validateUserRights('rename', 'remove')

  const { fileId } = parseFileId(await params)

  const file = await getFileNameById(fileId)

  if (!file) {
    notFound()
  }

  return (
    <div className="content-container flex flex-col gap-8 pb-5">
      <UpdateFile
        fileId={fileId}
        currentName={file.fileName}
        currentType={file.type}
      />
      <DeleteFile fileId={fileId} fileName={file.fileName} />
    </div>
  )
}

export default Page

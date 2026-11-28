import { notFound } from 'next/navigation'

import { parseFileId } from '@lib/files'
import { getFileNameById } from '@services/archive'

import Modal from '@components/Modal'
import DeleteFile from '@components/tools/DeleteFile'
import UpdateFile from '@components/tools/UpdateFile'
import { validateUserRights } from '@services/tkoUserService'

export { generateMetadata } from '../../../../../files/[fileId]/[fileName]/manage/layout'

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
    <Modal title={`Manage file "${file.fileName}"`}>
      <div className="flex flex-col gap-8">
        <UpdateFile
          fileId={fileId}
          currentType={file.type}
          currentName={file.fileName}
        />
        <DeleteFile fileId={fileId} fileName={file.fileName} />
      </div>
    </Modal>
  )
}

export default Page

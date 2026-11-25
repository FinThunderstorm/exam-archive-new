import { notFound } from 'next/navigation'

import { FileIdParams } from '@lib/types'
import { getFileNameById } from '@services/archive'

import Modal from '@components/Modal'
import DeleteFile from '@components/tools/DeleteFile'
import UpdateFile from '@components/tools/UpdateFile'
import { validateUserRights } from '@services/tkoUserService'

const Page = async ({
  params
}: PageProps<'/files/[fileId]/[fileName]/manage'>) => {
  await validateUserRights('rename', 'remove')

  const parsedParams = FileIdParams.safeParse(await params)
  if (!parsedParams.success) {
    notFound()
  }
  const { fileId } = parsedParams.data

  const file = await getFileNameById(fileId)

  if (!file) {
    notFound()
  }

  return (
    <Modal title={`Manage file "${file.fileName}"`}>
      <div
        role="group"
        aria-label={`Manage file "${file.fileName}"`}
        className="flex flex-col gap-8"
      >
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

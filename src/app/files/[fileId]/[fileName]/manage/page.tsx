import { notFound } from 'next/navigation'

import { FileIdParams } from '@lib/types'
import { getFileNameById } from '@services/archive'

import UpdateFile from '@components/tools/UpdateFile'
import DeleteFile from '@components/tools/DeleteFile'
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

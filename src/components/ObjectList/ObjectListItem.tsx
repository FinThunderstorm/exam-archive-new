import { iconForFile } from '@components/icons/File'
import type { AdminS3Object } from '@lib/types'

const FileListItem = ({ file }: { file: AdminS3Object }) => {
  const { id, mimeType, fileName, filePath } = file

  const Icon = iconForFile(mimeType)

  return (
    <tr className="admin-list-row py-2 hover:bg-slate-100">
      <td className="list-row-icon">
        <Icon ariaHidden={true} alt="" className="mx-2 h-6 w-6" />
      </td>
      <td className="admin-list-row-id">{id}</td>
      <td className="admin-list-row-filename">
        {
          /** In order to have invisible row change possibility */
          fileName.replace(/_/g, '_\u200b')
        }
      </td>
      <td className="admin-list-row-filepath">
        {
          /** In order to have invisible row change possibility */
          filePath.replace(/_/g, '-\u200b')
        }
      </td>
    </tr>
  )
}

export default FileListItem

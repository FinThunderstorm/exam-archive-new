import path from 'node:path'

import Link from 'next/link'
import { PencilSquareIcon } from '@heroicons/react/24/solid'

import { formatDate } from '@lib/dates'
import type { FileListItem as FileListItemType } from '@lib/types'

import { iconForFile } from '@components/icons/File'

const splitExtension = (fileName: string) => {
  const extname = path.extname(fileName)
  // In order to have invisible row change possibility adding zero width space
  const basename = path.basename(fileName, extname).replace(/_/g, '_\u200b')

  return { extname, basename }
}

interface FileListItemProps {
  file: FileListItemType
  showManage: boolean
}

const FileListItem = ({ file, showManage }: FileListItemProps) => {
  const { id, fileName, mimeType, uploadDate, downloadUrl } = file
  const Icon = iconForFile(mimeType)

  const { extname, basename } = splitExtension(fileName)

  return (
    <div
      role="row"
      className="list-row py-2 hover:bg-slate-100"
      data-file-id={id}
      data-file-name={fileName}
    >
      <Icon
        role="cell"
        ariaHidden={true}
        alt=""
        className="list-row-icon mx-2 h-6 w-6 shrink-0"
      />
      <div role="cell" className="list-row-name">
        <Link
          href={downloadUrl}
          title={`Open "${fileName}"`}
          arial-label={`Open "${fileName}"`}
          target="_blank"
          className="hover:underline hover:decoration-cyan-500"
        >
          {basename}
          {extname}
        </Link>
      </div>
      {uploadDate && (
        <time
          role="cell"
          className="list-row-date font-mono text-xs text-gray-600"
          title={`Uploaded on ${formatDate(uploadDate)}`}
          dateTime={uploadDate.toISOString()}
          data-test-id="upload-date-time"
        >
          {formatDate(uploadDate)}
        </time>
      )}
      {showManage && (
        <div role="cell" className="list-row-manage">
          <Link
            aria-label={`Manage "${fileName}"`}
            title={`Manage "${fileName}"`}
            href={`${downloadUrl}/manage`}
            className="mx-2 flex w-10 flex-row bg-gray-800 px-3 py-1 font-serif text-white lowercase ring-inset hover:bg-gray-600 focus:ring-3 focus:ring-gray-400"
          >
            <PencilSquareIcon className="h-4 w-4 self-center" />{' '}
            <span className="sr-only">{`Manage file "${fileName}"`}</span>
          </Link>
        </div>
      )}
    </div>
  )
}

export default FileListItem

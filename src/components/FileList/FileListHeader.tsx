const FileListHeader = ({ showManage }: { showManage: boolean }) => {
  return (
    <thead className="contents">
      <tr className="list-row border-b py-2">
        <th className="list-row-icon">
          <span className="sr-only">Icon</span>
        </th>
        <th className="list-row-name self-end text-left font-serif font-bold lowercase">
          File
        </th>
        <th className="list-row-date font-serif font-bold lowercase">
          Upload date
        </th>
        {showManage && (
          <th className="list-row-manage" aria-label="Manage">
            <span className="sr-only">Manage</span>
          </th>
        )}
      </tr>
    </thead>
  )
}

export default FileListHeader

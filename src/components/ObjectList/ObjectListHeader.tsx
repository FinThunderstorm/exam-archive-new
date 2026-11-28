const FileListHeader = () => {
  return (
    <thead className="contents">
      <tr className="admin-list-row border-b py-2">
        <th className="list-row-icon">
          <span className="sr-only">Icon</span>
        </th>
        <th className="admin-list-row-id self-end text-left font-serif font-bold lowercase">
          ID
        </th>
        <th className="admin-list-row-filename text-left font-serif font-bold lowercase">
          Filename
        </th>
        <th className="admin-list-row-filepath text-left font-serif font-bold lowercase">
          File path / Object key
        </th>
      </tr>
    </thead>
  )
}

export default FileListHeader

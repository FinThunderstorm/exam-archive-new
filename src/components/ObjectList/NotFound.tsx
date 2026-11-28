import { FaceFrownIcon } from '@heroicons/react/24/outline'

const NoFilesFound = () => (
  <tr className="admin-list-row py-2 hover:bg-slate-100">
    <td className="list-row-icon">
      <FaceFrownIcon className="mx-2 h-6 w-6" />
    </td>
    <td className="list-row-empty">No files found.</td>
  </tr>
)

export default NoFilesFound

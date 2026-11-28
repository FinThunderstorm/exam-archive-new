import { FaceFrownIcon } from '@heroicons/react/24/outline'

const NotFound = () => (
  <tr className="list-row py-2 hover:bg-slate-100">
    <td className="list-row-icon">
      <FaceFrownIcon className="mx-2 h-6 w-6" />
    </td>
    <td className="list-row-empty">No rows found.</td>
  </tr>
)

export default NotFound

import { FaceFrownIcon } from '@heroicons/react/24/outline'

const NoCoursesFound = () => (
  <tr className="list-row py-2 hover:bg-slate-100">
    <td className="list-row-icon">
      <FaceFrownIcon className="mx-2 h-6 w-6" />
    </td>
    <td className="list-row-empty">No courses found.</td>
  </tr>
)

export default NoCoursesFound

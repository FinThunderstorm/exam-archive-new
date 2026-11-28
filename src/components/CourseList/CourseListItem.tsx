import Link from 'next/link'
import { FolderIcon, PencilSquareIcon } from '@heroicons/react/24/solid'

import { urlForCourse } from '@lib/courses'
import { formatDate } from '@lib/dates'
import type { CourseListItem as CourseListItemType } from '@lib/types'

interface CourseListItemProps {
  course: CourseListItemType
  showManage: boolean
}

const CourseListItem = ({ course, showManage }: CourseListItemProps) => {
  const { id, name, url, lastModified } = course

  return (
    <tr
      className="list-row py-2 hover:bg-slate-100"
      data-course-id={id}
      data-course-name={name}
    >
      <td className="list-row-icon">
        <FolderIcon className="mx-2 h-6 w-6 fill-cyan-500" />
      </td>
      <td className="list-row-name">
        <Link
          href={url}
          title={`Open course "${name}"`}
          className="hover:underline hover:decoration-cyan-500"
        >
          {name}
        </Link>
      </td>
      {lastModified && (
        <td className="list-row-date font-mono text-xs text-gray-600">
          <time
            title={`Last modified on ${formatDate(lastModified)}`}
            dateTime={lastModified.toISOString()}
            data-test-id="last-modified-time"
          >
            {formatDate(lastModified)}
          </time>
        </td>
      )}
      {showManage && (
        <td className="list-row-manage">
          <Link
            aria-label={`Manage course "${name}"`}
            title={`Manage course "${name}"`}
            href={`${urlForCourse(id, name)}/manage`}
            className="mx-2 flex w-10 flex-row bg-gray-800 px-3 py-1 font-serif text-white lowercase ring-inset hover:bg-gray-600 focus:ring-3 focus:ring-gray-400"
          >
            <PencilSquareIcon className="h-4 w-4 self-center" />{' '}
            <span className="sr-only">{`Manage course "${name}"`}</span>
          </Link>
        </td>
      )}
    </tr>
  )
}

export default CourseListItem

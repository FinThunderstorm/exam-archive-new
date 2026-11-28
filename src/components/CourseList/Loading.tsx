const Loading = ({ showManage }: { showManage: boolean }) => {
  return (
    <tr className="list-row animate-pulse py-2 hover:bg-slate-100">
      <td className="list-row-icon mx-2 h-6 w-6 rounded-lg bg-cyan-500" />
      <td className="list-row-name h-6 w-96 rounded-lg bg-gray-300" />
      <td className="list-row-date h-6 w-24 rounded-lg bg-gray-300" />
      {showManage && (
        <td className="list-row-manage mx-2 h-6 w-10 rounded-lg bg-gray-800" />
      )}
    </tr>
  )
}

export default Loading

const Input = ({
  name,
  title,
  placeholder,
  defaultValue,
  className
}: {
  name: string
  title: string
  placeholder?: string
  defaultValue?: string
  className?: string
}) => {
  return (
    <input
      type="text"
      className={`${className ?? ''} my-2 box-border p-3 shadow-lg ring-3 ring-gray-800 ring-inset focus:ring-gray-400`}
      name={name}
      aria-label={title}
      title={title}
      placeholder={placeholder}
      defaultValue={defaultValue}
      required
      pattern=".*\S.*"
    />
  )
}

export default Input

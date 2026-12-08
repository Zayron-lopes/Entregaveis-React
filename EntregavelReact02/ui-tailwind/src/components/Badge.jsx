const variants = {
  default: 'bg-gray-100 text-gray-800',
  info: 'bg-blue-100 text-blue-800',
  success: 'bg-green-100 text-green-800',
  warning: 'bg-yellow-100 text-yellow-800',
  danger: 'bg-red-100 text-red-800',
}

function Badge({ children, variant = 'default' }) {
  const classeVariante = variants[variant] ?? variants.default

  return (
    <span
      className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ${classeVariante}`}
    >
      {children}
    </span>
  )
}

export default Badge

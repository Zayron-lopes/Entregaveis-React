// As classes são escritas COMPLETAS dentro dos objetos.
// Nunca monte classes por concatenação (ex.: `bg-${cor}-600`), porque o Tailwind
// não consegue enxergar esses nomes no código e não gera o CSS deles.
const variants = {
  primary: 'bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-300',
  secondary: 'bg-gray-200 text-gray-800 hover:bg-gray-300 focus:ring-gray-300',
  danger: 'bg-red-600 text-white hover:bg-red-700 focus:ring-red-300',
}

const sizes = {
  sm: 'px-3 py-1 text-sm',
  md: 'px-4 py-2 text-base',
  lg: 'px-6 py-3 text-lg',
}

function Button({
  children,
  variant = 'primary',
  size = 'md',
  type = 'button',
  disabled = false,
  onClick,
}) {
  const classeVariante = variants[variant] ?? variants.primary
  const classeTamanho = sizes[size] ?? sizes.md
  const classeDisabled = disabled ? 'opacity-50 cursor-not-allowed' : ''

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={`rounded-lg font-medium transition focus:outline-none focus:ring-4 ${classeVariante} ${classeTamanho} ${classeDisabled}`}
    >
      {children}
    </button>
  )
}

export default Button

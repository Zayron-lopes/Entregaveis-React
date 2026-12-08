const variants = {
  success: 'bg-green-100 text-green-800 border-green-400',
  error: 'bg-red-100 text-red-800 border-red-400',
  warning: 'bg-yellow-100 text-yellow-800 border-yellow-400',
}

// Variante inválida cai em "warning" para não quebrar a tela
function Alert({ variant = 'success', titulo, children }) {
  const classeVariante = variants[variant] ?? variants.warning

  return (
    <div role="alert" className={`mb-4 rounded-lg border-l-4 p-4 ${classeVariante}`}>
      {titulo && <p className="font-bold">{titulo}</p>}
      <p>{children}</p>
    </div>
  )
}

export default Alert

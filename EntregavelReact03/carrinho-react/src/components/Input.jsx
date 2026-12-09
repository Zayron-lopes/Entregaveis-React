import { useId } from 'react'

// Se receber a prop "erro", mostra a borda vermelha e a mensagem de erro.
function Input({ label, type = 'text', value, onChange, placeholder, erro }) {
  const id = useId()

  const classeBorda = erro
    ? 'border-red-500 focus:ring-red-200'
    : 'border-gray-300 focus:border-blue-500 focus:ring-blue-200'

  return (
    <div className="mb-4">
      {label && (
        <label htmlFor={id} className="mb-1 block text-sm font-medium text-gray-700">
          {label}
        </label>
      )}
      <input
        id={id}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={`w-full rounded-lg border bg-white px-3 py-2 outline-none focus:ring-4 ${classeBorda}`}
      />
      {erro && <p className="mt-1 text-sm text-red-600">{erro}</p>}
    </div>
  )
}

export default Input

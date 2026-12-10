
export default function Button({
  children,
  onClick,
  type = "button",
  variant = "primary",
  disabled = false,
}) {
  const estilos = {
    primary:
      "bg-blue-600 text-white hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600",

    secondary:
      "bg-gray-200 text-gray-900 hover:bg-gray-300 dark:bg-gray-700 dark:text-white dark:hover:bg-gray-600",
  };

  const estiloSelecionado = estilos[variant] || estilos.primary;

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`
        inline-flex
        items-center
        justify-center
        max-w-full
        px-4 sm:px-5
        py-2.5
        text-sm sm:text-base
        rounded-lg
        font-semibold
        text-center
        break-words
        transition-all duration-200
        hover:-translate-y-0.5
        focus-visible:outline
        focus-visible:outline-2
        focus-visible:outline-blue-500
        disabled:opacity-50
        disabled:cursor-not-allowed
        ${estiloSelecionado}
      `}
    >
      {children}
    </button>
  );
}


export default function Card({
  titulo,
  descricao,
  children,
}) {
  return (
    <article
      className="
        w-full
        min-w-0
        bg-white
        dark:bg-gray-800
        border border-gray-200
        dark:border-gray-700
        rounded-xl
        p-4 sm:p-6
        shadow-sm
        hover:shadow-lg
        hover:-translate-y-1
        transition-all duration-300
        break-words
      "
    >
      <h3 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white mb-3">
        {titulo}
      </h3>

      <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 mb-4">
        {descricao}
      </p>

      <div className="mt-4 flex flex-wrap items-center gap-3">
        {children}
      </div>
    </article>
  );
}

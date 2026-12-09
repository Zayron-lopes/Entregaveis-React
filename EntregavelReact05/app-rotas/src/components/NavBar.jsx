import { useState } from 'react'
import { Link, NavLink, useMatch } from 'react-router-dom'

const links = [
  { to: '/', rotulo: 'Home', end: true }, // "end": só fica ativo em "/" exato
  { to: '/itens', rotulo: 'Listagem', end: false },
]

function NavBar() {
  const [aberto, setAberto] = useState(false) // menu mobile aberto/fechado

  // A página de detalhes faz parte da seção "Listagem": o link continua destacado nela
  const emDetalhes = Boolean(useMatch('/item/:id'))

  function classeLink(ativo) {
    const base = 'block rounded-lg px-3 py-2 text-sm font-medium transition'
    const estado = ativo
      ? 'bg-indigo-900 text-white' // classe de "ativo"
      : 'text-indigo-100 hover:bg-indigo-600 hover:text-white'
    return `${base} ${estado}`
  }

  function renderLinks() {
    return links.map((link) => (
      <li key={link.to}>
        {/* NavLink entrega "isActive" (true quando a URL bate com o link) */}
        <NavLink
          to={link.to}
          end={link.end}
          onClick={() => setAberto(false)}
          className={({ isActive }) =>
            classeLink(isActive || (link.to === '/itens' && emDetalhes))
          }
        >
          {link.rotulo}
        </NavLink>
      </li>
    ))
  }

  return (
    // fixed + top-0: a barra fica presa no topo; z-50 deixa ela acima do conteúdo
    <header className="fixed inset-x-0 top-0 z-50 bg-indigo-700 shadow-md">
      <nav className="mx-auto max-w-5xl px-4" aria-label="Navegação principal">
        <div className="flex h-16 items-center justify-between">
          <Link to="/" className="text-xl font-bold text-white">
            Catálogo de Cursos
          </Link>

          {/* Botão do menu: só aparece em telas pequenas (md:hidden) */}
          <button
            type="button"
            onClick={() => setAberto((a) => !a)}
            aria-label={aberto ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={aberto}
            className="rounded-lg p-2 text-2xl leading-none text-white hover:bg-indigo-600 focus:outline-none focus:ring-4 focus:ring-indigo-300 md:hidden"
          >
            {aberto ? '✕' : '☰'}
          </button>

          {/* Links em linha: só aparecem a partir de md (telas médias e grandes) */}
          <ul className="hidden items-center gap-2 md:flex">{renderLinks()}</ul>
        </div>

        {/* Menu empilhado do celular */}
        {aberto && <ul className="space-y-1 pb-3 md:hidden">{renderLinks()}</ul>}
      </nav>
    </header>
  )
}

export default NavBar

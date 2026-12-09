import { Outlet } from 'react-router-dom'
import NavBar from './NavBar'

// Layout padrão: a NavBar e o rodapé aparecem em todas as páginas.
// O <Outlet /> é o "buraco" onde o React Router coloca a página da rota atual.
function Layout() {
  return (
    <div className="flex min-h-screen flex-col bg-gray-100 text-gray-800">
      <NavBar />

      {/* pt-24: espaço para a NavBar fixa não cobrir o começo do conteúdo */}
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 pb-10 pt-24">
        <Outlet />
      </main>

      <footer className="bg-indigo-700 py-4 text-center text-sm text-white">
        <p>© 2026 - Feito com React, React Router e Tailwind CSS</p>
      </footer>
    </div>
  )
}

export default Layout

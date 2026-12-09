import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Listagem from './pages/Listagem'
import Detalhes from './pages/Detalhes'
import NaoEncontrada from './pages/NaoEncontrada'

function App() {
  return (
    <Routes>
      {/* Rota "pai" sem path: só define o Layout (NavBar + Outlet) para todas as filhas */}
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="itens" element={<Listagem />} />
        {/* PARTE 3: rota dinâmica. ":id" casa com qualquer valor: /item/1, /item/2, ... */}
        <Route path="item/:id" element={<Detalhes />} />
        {/* "*" casa com qualquer URL que não existe */}
        <Route path="*" element={<NaoEncontrada />} />
      </Route>
    </Routes>
  )
}

export default App

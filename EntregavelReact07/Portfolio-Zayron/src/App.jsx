
import { Routes, Route } from "react-router-dom";

import Layout from "./components/Layout.jsx";

import Home from "./pages/Home.jsx";
import Projetos from "./pages/Projetos.jsx";
import FormacaoContato from "./pages/FormacaoContato.jsx";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="projetos" element={<Projetos />} />
        <Route path="formacao" element={<FormacaoContato />} />
      </Route>
    </Routes>
  );
}

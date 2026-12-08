import Header from './components/Header'
import Footer from './components/Footer'
import Card from './components/Card'
import Lista from './components/Lista'

function App() {
  const tecnologias = ['React', 'Vite', 'JavaScript', 'HTML', 'CSS']

  // Fragment (<> </>): garante um único elemento raiz sem criar uma <div> extra no DOM
  return (
    <>
      <Header />
      <main>
        <Card
          titulo="Componentes"
          descricao="Funções que retornam JSX e podem ser reutilizadas."
        />
        <Card
          titulo="Props"
          descricao="Dados que o componente pai envia para o filho."
        />
        <Card
          titulo="Fragments"
          descricao="Permitem retornar vários elementos sem uma div extra."
        />

        <h2>Tecnologias usadas</h2>
        <Lista itens={tecnologias} />
      </main>
      <Footer />
    </>
  )
}

export default App

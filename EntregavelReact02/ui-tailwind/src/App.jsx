import { useState } from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import Card from './components/Card'
import Button from './components/Button'
import Badge from './components/Badge'
import Input from './components/Input'
import Alert from './components/Alert'
import Lista from './components/Lista'

const REGEX_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function Secao({ titulo, children }) {
  return (
    <section className="mb-8">
      <h2 className="mb-3 text-2xl font-bold text-gray-900">{titulo}</h2>
      {children}
    </section>
  )
}

function App() {
  const [nome, setNome] = useState('')
  const [email, setEmail] = useState('')
  const [erros, setErros] = useState({})
  const [resultado, setResultado] = useState(null) // null | 'success' | 'error'

  const tecnologias = ['React', 'Vite', 'Tailwind CSS', 'JavaScript']

  function handleSubmit(evento) {
    evento.preventDefault()

    const novosErros = {}
    if (nome.trim().length < 2) {
      novosErros.nome = 'Informe um nome com pelo menos 2 caracteres.'
    }
    if (!REGEX_EMAIL.test(email)) {
      novosErros.email = 'Informe um e-mail válido.'
    }

    setErros(novosErros)
    setResultado(Object.keys(novosErros).length === 0 ? 'success' : 'error')
  }

  function limpar() {
    setNome('')
    setEmail('')
    setErros({})
    setResultado(null)
  }

  return (
    <div className="flex min-h-screen flex-col bg-gray-100 text-gray-800">
      <Header />

      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-8">
        <Secao titulo="Cards">
          <Card titulo="Componentes" descricao="Peças reutilizáveis que recebem props.">
            <Badge variant="info">React</Badge>
            <Badge variant="success">Reutilizável</Badge>
          </Card>
          <Card titulo="Tailwind" descricao="Classes utilitárias direto no JSX.">
            <Badge variant="warning">Utility-first</Badge>
            <Badge>Padrão</Badge>
          </Card>
        </Secao>

        <Secao titulo="Buttons">
          <div className="flex flex-wrap items-center gap-3">
            <Button variant="primary">Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="danger">Danger</Button>
            <Button size="sm">Pequeno</Button>
            <Button size="lg">Grande</Button>
            <Button disabled>Desabilitado</Button>
          </div>
        </Secao>

        <Secao titulo="Badges">
          <div className="flex flex-wrap gap-2">
            <Badge>default</Badge>
            <Badge variant="info">info</Badge>
            <Badge variant="success">success</Badge>
            <Badge variant="warning">warning</Badge>
            <Badge variant="danger">danger</Badge>
          </div>
        </Secao>

        <Secao titulo="Alerts">
          <Alert variant="success" titulo="Sucesso!">Operação concluída com êxito.</Alert>
          <Alert variant="error" titulo="Erro!">Não foi possível concluir a operação.</Alert>
          <Alert variant="warning" titulo="Atenção!">Revise os dados antes de continuar.</Alert>
        </Secao>

        <Secao titulo="Formulário com Input">
          {resultado === 'success' && (
            <Alert variant="success" titulo="Tudo certo!">Cadastro enviado com sucesso.</Alert>
          )}
          {resultado === 'error' && (
            <Alert variant="error" titulo="Ops!">Corrija os campos destacados.</Alert>
          )}

          <form onSubmit={handleSubmit} className="rounded-lg bg-white p-5 shadow">
            <Input
              label="Nome"
              placeholder="Seu nome"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              erro={erros.nome}
            />
            <Input
              label="E-mail"
              type="email"
              placeholder="voce@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              erro={erros.email}
            />
            <div className="flex gap-3">
              <Button type="submit">Enviar</Button>
              <Button variant="secondary" onClick={limpar}>Limpar</Button>
            </div>
          </form>
        </Secao>

        <Secao titulo="Tecnologias usadas">
          <Lista itens={tecnologias} />
        </Secao>
      </main>

      <Footer />
    </div>
  )
}

export default App

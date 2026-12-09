import { useState } from 'react'
import Button from './Button'
import Input from './Input'
import { formatarPreco } from '../utils/formatar'

const REGEX_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function Checkout({ total, carrinhoVazio, onFinalizar }) {
  const [nome, setNome] = useState('')
  const [email, setEmail] = useState('')
  const [erros, setErros] = useState({})

  function validar() {
    const novosErros = {}
    // Nome vazio -> o Input mostra a borda vermelha e a mensagem
    if (nome.trim() === '') {
      novosErros.nome = 'O nome é obrigatório.'
    }
    if (!REGEX_EMAIL.test(email)) {
      novosErros.email = 'Informe um e-mail válido.'
    }
    return novosErros
  }

  function handleSubmit(evento) {
    evento.preventDefault() // impede o recarregamento da página

    const novosErros = validar()
    setErros(novosErros)
    if (Object.keys(novosErros).length > 0) return

    onFinalizar({ nome: nome.trim(), email })
    setNome('')
    setEmail('')
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="rounded-lg bg-white p-5 shadow">
      <h2 className="mb-3 text-xl font-semibold text-gray-900">Checkout</h2>

      <Input
        label="Nome"
        placeholder="Seu nome completo"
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

      <Button type="submit" variant="success" disabled={carrinhoVazio} fullWidth>
        {carrinhoVazio ? 'Adicione itens ao carrinho' : `Finalizar compra - ${formatarPreco(total)}`}
      </Button>
    </form>
  )
}

export default Checkout

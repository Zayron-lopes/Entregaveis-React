import { useEffect, useState } from 'react'

function formatarTempo(totalSegundos) {
  const horas = Math.floor(totalSegundos / 3600)
  const minutos = Math.floor((totalSegundos % 3600) / 60)
  const segundos = totalSegundos % 60
  return [horas, minutos, segundos].map((n) => String(n).padStart(2, '0')).join(':')
}

function Cronometro() {
  const [segundos, setSegundos] = useState(0)

  useEffect(() => {
    
    const intervalo = setInterval(() => {
      setSegundos((s) => s + 1) 
    }, 1000)

    
    return () => clearInterval(intervalo)
  }, []) 

  return (
    <span className="rounded-full bg-white/20 px-3 py-1 font-mono text-sm font-semibold">
      Tempo na página: {formatarTempo(segundos)}
    </span>
  )
}

export default Cronometro

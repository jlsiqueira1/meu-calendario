import { useEffect, useRef, useState } from 'react'
import { getRegistro, salvarRegistro } from '../lib/storage/registroRepository.js'

const ATRASO_SALVAR_MS = 600

// Carrega o registro do dia e salva sozinho no localStorage 600ms
// depois da última mudança (debounce), sem precisar de botão "salvar".
export function useRegistroDia(dataISO) {
  const [registro, setRegistro] = useState(null)
  const [salvo, setSalvo] = useState(true)
  const timeoutRef = useRef(null)

  useEffect(() => {
    setRegistro(null)
    setSalvo(true)
    getRegistro(dataISO).then(setRegistro)
    return () => clearTimeout(timeoutRef.current)
  }, [dataISO])

  function atualizar(mutador) {
    setRegistro((atual) => {
      const novo = mutador(atual)
      setSalvo(false)
      clearTimeout(timeoutRef.current)
      timeoutRef.current = setTimeout(async () => {
        await salvarRegistro(dataISO, novo)
        setSalvo(true)
      }, ATRASO_SALVAR_MS)
      return novo
    })
  }

  return { registro, atualizar, salvo }
}

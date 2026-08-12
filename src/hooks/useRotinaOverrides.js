import { useEffect, useState } from 'react'
import { getOverrides, saveOverrides } from '../lib/storage/rotinaOverridesRepository.js'

// Carrega os ajustes de rotina salvos (tela de configurações) e expõe
// uma função para salvar novos ajustes. Enquanto carrega, `overrides`
// fica `null` — os componentes tratam esse estado antes de usar a rotina.
export function useRotinaOverrides() {
  const [overrides, setOverridesState] = useState(null)

  useEffect(() => {
    getOverrides().then(setOverridesState)
  }, [])

  async function salvar(novosOverrides) {
    const salvos = await saveOverrides(novosOverrides)
    setOverridesState(salvos)
  }

  return { overrides, salvar }
}

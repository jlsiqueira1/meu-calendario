import { useRegistroDia } from '../../hooks/useRegistroDia.js'
import { somarCampoRefeicoes } from '../../lib/registro.js'
import TotaisDia from './TotaisDia.jsx'
import RefeicoesRegistro from './RefeicoesRegistro.jsx'
import AtividadesRegistro from './AtividadesRegistro.jsx'
import OutrosRegistro from './OutrosRegistro.jsx'

export default function RegistroDia({ dataISO, metaKcal, metaProteina }) {
  const { registro, atualizar, salvo } = useRegistroDia(dataISO)

  if (registro === null) {
    return <p className="text-sm text-slate-400">Carregando registro…</p>
  }

  const kcalTotal = somarCampoRefeicoes(registro.refeicoes, 'kcal')
  const proteinaTotal = somarCampoRefeicoes(registro.refeicoes, 'proteina')

  return (
    <div className="space-y-5">
      <div>
        <TotaisDia kcalTotal={kcalTotal} proteinaTotal={proteinaTotal} metaKcal={metaKcal} metaProteina={metaProteina} />
        <p className="text-xs text-slate-400 text-right mt-1">{salvo ? 'Salvo ✓' : 'Salvando…'}</p>
      </div>

      <section>
        <h3 className="text-sm font-semibold text-slate-500 mb-2">Refeições</h3>
        <RefeicoesRegistro refeicoes={registro.refeicoes} atualizar={atualizar} />
      </section>

      <section>
        <h3 className="text-sm font-semibold text-slate-500 mb-2">Atividades</h3>
        <AtividadesRegistro atividades={registro.atividades} atualizar={atualizar} />
      </section>

      <section>
        <h3 className="text-sm font-semibold text-slate-500 mb-2">Outros registros do dia</h3>
        <OutrosRegistro registro={registro} atualizar={atualizar} />
      </section>
    </div>
  )
}

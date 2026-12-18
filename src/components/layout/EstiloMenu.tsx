'use client'

import { useEffect, useRef, useState } from 'react'
import { Check, Palette } from 'lucide-react'
import { useTheme, type Estilo } from '@/contexts/ThemeContext'
import styles from './EstiloMenu.module.css'

const OPCOES: { id: Estilo; nome: string; descricao: string; amostra: [string, string, string] }[] = [
  { id: 'healthgo', nome: 'HealthGo', descricao: 'Novo, o das landing pages', amostra: ['#0A0E15', '#171E2A', '#62A8DC'] },
  { id: 'claro', nome: 'Clássico claro', descricao: 'O visual anterior', amostra: ['#F8F9FA', '#FFFFFF', '#0D2837'] },
  { id: 'escuro', nome: 'Clássico escuro', descricao: 'O visual anterior, à noite', amostra: ['#0A1E29', '#102C39', '#5CA0D9'] },
]

// Botão de aparência do cabeçalho: abre a lista de estilos para o usuário escolher.
export default function EstiloMenu({ className }: { className?: string }) {
  const { estilo, setEstilo } = useTheme()
  const [aberto, setAberto] = useState(false)
  const caixa = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!aberto) return
    const fora = (e: PointerEvent) => { if (!caixa.current?.contains(e.target as Node)) setAberto(false) }
    const tecla = (e: KeyboardEvent) => { if (e.key === 'Escape') setAberto(false) }
    document.addEventListener('pointerdown', fora)
    document.addEventListener('keydown', tecla)
    return () => {
      document.removeEventListener('pointerdown', fora)
      document.removeEventListener('keydown', tecla)
    }
  }, [aberto])

  return (
    <div className={styles.caixa} ref={caixa}>
      <button
        type="button"
        className={className}
        onClick={() => setAberto(a => !a)}
        title="Aparência"
        aria-label="Escolher aparência"
        aria-haspopup="menu"
        aria-expanded={aberto}
      >
        <Palette size={17} strokeWidth={1.75} />
      </button>

      {aberto && (
        <div className={styles.menu} role="menu">
          <p className={styles.titulo}>Aparência</p>
          {OPCOES.map(o => (
            <button
              key={o.id}
              type="button"
              role="menuitemradio"
              aria-checked={estilo === o.id}
              className={`${styles.item} ${estilo === o.id ? styles.ativo : ''}`}
              onClick={() => { setEstilo(o.id); setAberto(false) }}
            >
              <span className={styles.amostra} style={{ background: o.amostra[0] }}>
                <i style={{ background: o.amostra[1] }} />
                <b style={{ background: o.amostra[2] }} />
              </span>
              <span className={styles.texto}>
                <strong>{o.nome}</strong>
                <small>{o.descricao}</small>
              </span>
              {estilo === o.id && <Check size={15} className={styles.check} />}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

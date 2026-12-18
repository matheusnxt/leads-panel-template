'use client'

import { createContext, useContext, useEffect, useState } from 'react'

// Três estilos visuais. "healthgo" (o das landing pages novas) é o padrão; os dois
// clássicos continuam disponíveis no botão de aparência.
export type Estilo = 'healthgo' | 'claro' | 'escuro'

type ThemeContextType = {
  estilo: Estilo
  setEstilo: (e: Estilo) => void
  theme: 'light' | 'dark'
}

const ThemeContext = createContext<ThemeContextType>({ estilo: 'healthgo', setEstilo: () => {}, theme: 'dark' })

// Chave nova de propósito: a antiga ('app-theme') guardava só claro/escuro e
// impediria o estilo novo de aparecer como principal para quem já usava o painel.
export const CHAVE_ESTILO = 'app-estilo'

function aplicar(estilo: Estilo) {
  const raiz = document.documentElement
  // O estilo HealthGo é uma camada sobre o modo escuro: reaproveita os ajustes
  // que as telas já têm para fundo escuro.
  raiz.setAttribute('data-theme', estilo === 'claro' ? 'light' : 'dark')
  if (estilo === 'healthgo') raiz.setAttribute('data-estilo', 'hg')
  else raiz.removeAttribute('data-estilo')
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [estilo, setEstiloState] = useState<Estilo>('healthgo')

  // Lê o que o script anti-flash já aplicou no <html>
  useEffect(() => {
    const raiz = document.documentElement
    const atual: Estilo = raiz.getAttribute('data-estilo') === 'hg'
      ? 'healthgo'
      : raiz.getAttribute('data-theme') === 'dark' ? 'escuro' : 'claro'
    setEstiloState(atual)
  }, [])

  const setEstilo = (e: Estilo) => {
    setEstiloState(e)
    aplicar(e)
    try { localStorage.setItem(CHAVE_ESTILO, e) } catch { /* ignora */ }
  }

  return (
    <ThemeContext.Provider value={{ estilo, setEstilo, theme: estilo === 'claro' ? 'light' : 'dark' }}>
      {children}
    </ThemeContext.Provider>
  )
}

export const useTheme = () => useContext(ThemeContext)

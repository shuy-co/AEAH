import type { ReactNode } from 'react'

export interface BenefitItem {
  id: string
  title: string
  description: string
  icon: ReactNode
  details: string[]
}

export interface AssociationEvent {
  id: string
  title: string
  description: string
  date: string
  time?: string
  location?: string
  /** Opcional quando `youtubeUrl` é informado: usa a miniatura do vídeo. */
  image?: string
  capacity: number
  registeredCount: number
  category: 'Curso' | 'Palestra' | 'Social' | 'Workshop' | 'Podcast' | 'Notícia'
  price: string
  /** Vazio em notícias: a linha de palestrante não é exibida. */
  speaker?: string
  speakerBio?: string
  registrationLink?: string
  /** Link do episódio/vídeo no YouTube. O card mostra "Assistir no YouTube". */
  youtubeUrl?: string
}

export interface MemberFormData {
  name: string
  email: string
  phone: string
  document: string
  creaNumber: string
  profession: string
  category: 'Profissional' | 'Estudante' | 'Empresa'
  company?: string
  city: string
  interests: string[]
}

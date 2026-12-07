import { useEffect, useState, type FormEvent } from 'react'
import {
  AlertCircle,
  Calendar,
  Check,
  ChevronRight,
  Clock,
  MapPin,
  Play,
  Tag,
  User,
  X,
} from 'lucide-react'
import type { AssociationEvent } from '../types'
import section from './section.module.css'
import styles from './Events.module.css'
import pagecurso from '../assets/PAGE_CURSO.png'
import creaJovem from '../assets/CREA_JOVEM.png'
import mutua49Anos from '../assets/MUTUA_49_ANOS.png'

const STORAGE_KEY = 'aeah_registered_events'

const CATEGORIES = [
  'Todos',
  'Curso',
  'Palestra',
  'Social',
  'Workshop',
  'Podcast',
  'Notícia',
] as const

/** Extrai o ID do vídeo de links youtube.com/watch?v=, youtu.be/, /embed/, /shorts/ e /live/. */
function getYoutubeId(url?: string): string | null {
  if (!url) return null
  const match = url.match(
    /(?:youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([\w-]{11})/,
  )
  return match ? match[1] : null
}

function getEventImage(event: AssociationEvent): string {
  if (event.image) return event.image
  const id = getYoutubeId(event.youtubeUrl)
  return id ? `https://i.ytimg.com/vi/${id}/hqdefault.jpg` : ''
}

/*
 * Episódios de podcast: basta adicionar um item como este ao array EVENTS.
 * A miniatura vem automaticamente do YouTube (o campo `image` é opcional).
 *
 * {
 *   id: 'p1',
 *   title: 'AEAH Podcast #01 – Título do episódio',
 *   description: 'Resumo do episódio...',
 *   date: '15 de Novembro, 2026',
 *   time: '58 min',
 *   location: 'YouTube',
 *   capacity: 0,
 *   registeredCount: 0,
 *   category: 'Podcast',
 *   price: 'Gratuito (Aberto ao Público)',
 *   speaker: 'Nome do convidado - Profissão',
 *   youtubeUrl: 'https://www.youtube.com/watch?v=XXXXXXXXXXX',
 * },
 */
const EVENTS: AssociationEvent[] = [
  {
    id: 'n1',
    title: 'Parabéns, Mútua! 49 anos ao lado de quem constrói o país',
    description:
      'Neste 7 de dezembro, a Mútua – Caixa de Assistência dos Profissionais do Crea completa 49 anos de história. Desde 1977, apoia os profissionais da engenharia, agronomia e geociências em cada fase da carreira. A AEAH parabeniza a Mútua por essa trajetória.',
    date: '07 de Dezembro, 2026',
    image: mutua49Anos,
    capacity: 0,
    registeredCount: 0,
    category: 'Notícia',
    price: '',
  },
  {
    id: 'p3',
    title: 'Engenharia em Ação #03 – Engenharia Civil na Prática',
    description:
      'Como é a carreira de um engenheiro civil fora da sala de aula? Recebemos o Eng. Civil Mateus Lima, inspetor do Crea-SP em Hortolândia e membro da AEAH, para falar sobre trajetória profissional, carreira e o dia a dia da engenharia civil na prática, numa conversa para quem está começando e para quem já atua na área.',
    date: '02 de Dezembro, 2026',
    time: 'Assista quando quiser',
    location: 'YouTube – Podcast Engenharia em Ação',
    capacity: 0,
    registeredCount: 0,
    category: 'Podcast',
    price: 'Gratuito (Aberto ao Público)',
    speaker: 'Eng. Civil Mateus Lima - Inspetor do Crea-SP em Hortolândia',
    youtubeUrl: 'https://www.youtube.com/watch?v=gwHU_y8NA7M',
  },
  {
    id: 'p2',
    title: 'Engenharia em Ação #02 – Engenharia e Políticas Públicas Municipais',
    description:
      'Qual é o papel da engenharia na construção de cidades melhores? Recebemos o engenheiro civil Valdir Zapelon, Gerente Regional do Crea-SP, para falar sobre engenharia e políticas públicas municipais, e sobre como os profissionais podem contribuir com o desenvolvimento de Hortolândia e região.',
    date: '19 de Novembro, 2026',
    time: 'Assista quando quiser',
    location: 'YouTube – Podcast Engenharia em Ação',
    capacity: 0,
    registeredCount: 0,
    category: 'Podcast',
    price: 'Gratuito (Aberto ao Público)',
    speaker: 'Eng. Civil Valdir Zapelon - Gerente Regional do Crea-SP',
    youtubeUrl: 'https://www.youtube.com/watch?v=9MO1KXv13-E',
  },
  {
    id: 'p1',
    title: 'Engenharia em Ação #01 – O Papel da Mútua no Sucesso do Profissional',
    description:
      'Como a Mútua pode impulsionar a carreira de engenheiros, agrônomos, geólogos e técnicos? O presidente da AEAH, Eng. Civil Wagner Lucinda Barbosa, recebe o Eng. Eletricista Renato Archanjo, Diretor-Geral da Mútua-SP, para um balanço dos seis anos da gestão: a análise de benefícios pela internet no lugar dos processos em papel, empréstimos em até 60 meses, crescimento de mais de 114% na base de associados, a nova plataforma Mútua 360 com inteligência artificial, o programa Mútua Júnior e a futura sede na Avenida Paulista.',
    date: '12 de Novembro, 2026',
    time: 'Assista quando quiser',
    location: 'YouTube – Podcast Engenharia em Ação',
    capacity: 0,
    registeredCount: 0,
    category: 'Podcast',
    price: 'Gratuito (Aberto ao Público)',
    speaker: 'Eng. Eletricista Renato Archanjo - Diretor-Geral da Mútua-SP',
    youtubeUrl: 'https://www.youtube.com/watch?v=RGW1jRC1i-g',
  },
  {
    id: 'e2',
    title: 'Inscrições abertas para o XIII Encontro Estadual Crea-SP Jovem',
    description:
      'A Comissão Crea-SP Jovem aproveitou o CDER-SP, realizado em 21/09 na Sede Angélica do Conselho, para anunciar aos representantes das entidades de classe a nova edição do maior encontro de jovens profissionais das Engenharias, Agronomia e Geociências do estado. O 13º ano do evento está marcado para o dia 29 de outubro e as inscrições já podem ser feitas aqui. “É um privilégio contar com as entidades de classe na realização de mais um Encontro Estadual. Afinal, o trabalho que exercemos no Conselho e junto às instituições de ensino para preparar estudantes e jovens profissionais para o mercado de trabalho, aproximando-os do nosso ecossistema, tem participação fundamental das associações”, disse a coordenadora da Comissão do Crea-SP Jovem, Eng. Agr. Marilia Gregolin. ',
    date: '29 de outubro, 2026',
    time: 'dia todo',
    location: 'Sede do Crea-SP - Avenida Angélica, 2364 – Consolação',
    image: creaJovem,
    capacity: 120,
    registeredCount: 84,
    category: 'Workshop',
    price: 'Gratuito (Aberto ao Público)',
    speaker: 'EKesley Luís Moraes - Engenheiro Ambiental',
    registrationLink: 'https://creajovem.com/encontro-crea-jovem/',
  },
  {
    id: 'e1',
    title: 'Curso Presencial e Gratuito com Certificado: Drones na Engenharia: Tecnologia, Inovação e Aplicações',
    description:
      'Participe do Curso Presencial e Gratuito: Drones na Engenharia – Tecnologia, Inovação e Aplicações e descubra como essa tecnologia está transformando o mercado da construção civil...',
    date: '01 de Agosto, 2026',
    time: '08:00 - 12:00',
    location: 'Escritório da AEAH - R. Zacarias Costa Camargo, 718 - Remanso Campineiro, Hortolândia - SP',
    image: pagecurso,
    capacity: 120,
    registeredCount: 84,
    category: 'Workshop',
    price: 'Gratuito (Aberto ao Público)',
    speaker: 'EKesley Luís Moraes - Engenheiro Ambiental',
    registrationLink: 'https://hortolandia.portalsca.com.br/',
  },
]

type RegStatus = 'idle' | 'loading' | 'success'

export default function Events() {
  const [selectedCategory, setSelectedCategory] = useState<string>('Todos')
  const [selectedEvent, setSelectedEvent] = useState<AssociationEvent | null>(null)
  const [regName, setRegName] = useState('')
  const [regEmail, setRegEmail] = useState('')
  const [regCrea, setRegCrea] = useState('')
  const [regStatus, setRegStatus] = useState<RegStatus>('idle')
  const [ticketCode, setTicketCode] = useState('')
  const [registeredEvents, setRegisteredEvents] = useState<string[]>([])

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved) {
      try {
        setRegisteredEvents(JSON.parse(saved))
      } catch {
        setRegisteredEvents([])
      }
    }
  }, [])

  useEffect(() => {
    const syncEventFromHash = () => {
      const hash = window.location.hash
      if (!hash) return

      const matchedEvent = EVENTS.find(
        (event) => `#event-${event.id}` === hash || event.registrationLink === hash,
      )

      if (matchedEvent) {
        setSelectedEvent(matchedEvent)
        setRegStatus('idle')
        setRegName('')
        setRegEmail('')
        setRegCrea('')
      }
    }

    syncEventFromHash()
    window.addEventListener('hashchange', syncEventFromHash)

    return () => window.removeEventListener('hashchange', syncEventFromHash)
  }, [])

  const filteredEvents =
    selectedCategory === 'Todos'
      ? EVENTS
      : EVENTS.filter((event) => event.category === selectedCategory)

  const handleOpenRegister = (event: AssociationEvent) => {
    const registrationLink = event.registrationLink?.trim()

    if (registrationLink) {
      const isExternalLink =
        registrationLink.startsWith('http://') || registrationLink.startsWith('https://')

      if (isExternalLink) {
        window.open(registrationLink, '_blank', 'noopener,noreferrer')
        return
      }

      window.history.pushState(null, '', registrationLink)
      setSelectedEvent(event)
      setRegStatus('idle')
      setRegName('')
      setRegEmail('')
      setRegCrea('')
      return
    }

    setSelectedEvent(event)
    setRegStatus('idle')
    setRegName('')
    setRegEmail('')
    setRegCrea('')
  }

  const handleCloseModal = () => {
    setSelectedEvent(null)

    if (window.location.hash.startsWith('#event-')) {
      window.history.pushState(null, '', window.location.pathname + window.location.search)
    }
  }

  const handleRegisterSubmit = (event: FormEvent) => {
    event.preventDefault()
    if (!regName || !regEmail || !selectedEvent) return

    setRegStatus('loading')

    setTimeout(() => {
      const code = `AEAH-${selectedEvent.id.toUpperCase()}-${Math.floor(
        1000 + Math.random() * 9000,
      )}`
      setTicketCode(code)
      setRegStatus('success')

      const updated = [...registeredEvents, selectedEvent.id]
      setRegisteredEvents(updated)
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
    }, 900)
  }

  return (
    <section id="events" className={section.section}>
      <div className={section.container}>
        <header className={section.header}>
          <span className={section.eyebrow}>Agenda Técnica e Social</span>
          <h2 className={section.title}>
            Nossos Próximos Eventos &amp; Capacitações
          </h2>
          <div className={section.rule} />
          <p className={section.lead}>
            Oferecemos eventos pensados para os nossos associados (cursos de
            reciclagem técnica) e também palestras e mesas-redondas abertas à
            comunidade e estudantes da região metropolitana de Campinas.
          </p>
        </header>

        <div className={styles.filters}>
          {CATEGORIES.map((category) => (
            <button
              type="button"
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`${styles.filter} ${
                selectedCategory === category ? styles.filterActive : ''
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className={styles.grid}>
          {filteredEvents.map((event) => {
            const isRegistered = registeredEvents.includes(event.id)
            const isExclusive = event.price.includes('Exclusivo')
            const isVideo = Boolean(event.youtubeUrl)
            const isNews = event.category === 'Notícia'

            return (
              <article key={event.id} className={styles.card}>
                <div className={styles.media}>
                  <img
                    src={getEventImage(event)}
                    alt={event.title}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                  />
                  <div className={styles.badges}>
                    <span className={styles.badgeCategory}>
                      {event.category}
                    </span>
                    {!isNews && (
                      <span
                        className={
                          isExclusive ? styles.badgeExclusive : styles.badgeOpen
                        }
                      >
                        {isExclusive ? 'Associados' : 'Aberto ao Público'}
                      </span>
                    )}
                  </div>
                </div>

                <div className={styles.body}>
                  <h3 className={styles.cardTitle}>{event.title}</h3>
                  <p className={styles.cardText}>{event.description}</p>

                  <ul className={styles.meta}>
                    <li>
                      <Calendar size={15} />
                      <span>{event.date}</span>
                    </li>
                    {event.time && (
                      <li>
                        <Clock size={15} />
                        <span>{event.time}</span>
                      </li>
                    )}
                    {event.location && (
                      <li>
                        <MapPin size={15} />
                        <span>{event.location}</span>
                      </li>
                    )}
                    {event.speaker && (
                      <li>
                        <User size={15} />
                        <span>
                          {event.category === 'Podcast' ? 'Convidado' : 'Palestrante'}:{' '}
                          <strong>{event.speaker}</strong>
                        </span>
                      </li>
                    )}
                  </ul>
                </div>

                <footer className={styles.footer}>
                  {event.price ? (
                    <div className={styles.price}>
                      <span className={styles.priceLabel}>
                        {isVideo ? 'Acesso' : 'Inscrições / Valor'}
                      </span>
                      <span className={styles.priceValue}>
                        <Tag size={12} />
                        {event.price}
                      </span>
                    </div>
                  ) : (
                    <span />
                  )}

                  {isNews ? (
                    <a
                      href={getEventImage(event)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.register}
                    >
                      <span>Ver arte completa</span>
                      <ChevronRight size={14} />
                    </a>
                  ) : isVideo ? (
                    <a
                      href={event.youtubeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.register}
                    >
                      <Play size={14} />
                      <span>Assistir no YouTube</span>
                    </a>
                  ) : isRegistered ? (
                    <span className={styles.registered}>
                      <Check size={14} />
                      Inscrito!
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => handleOpenRegister(event)}
                      className={styles.register}
                    >
                      <span>Inscrever-se</span>
                      <ChevronRight size={14} />
                    </button>
                  )}
                </footer>
              </article>
            )
          })}
        </div>
      </div>

      {selectedEvent && (
        <div
          className={styles.overlay}
          role="dialog"
          aria-modal="true"
          onClick={handleCloseModal}
        >
          <div
            className={styles.modal}
            onClick={(event) => event.stopPropagation()}
          >
            <header className={styles.modalHeader}>
              <div>
                <span className={styles.modalEyebrow}>Inscrição de Evento</span>
                <h3 className={styles.modalTitle}>{selectedEvent.title}</h3>
              </div>
              <button
                type="button"
                onClick={handleCloseModal}
                className={styles.modalClose}
                aria-label="Fechar"
              >
                <X size={18} />
              </button>
            </header>

            <div className={styles.modalBody}>
              {regStatus === 'idle' && (
                <form onSubmit={handleRegisterSubmit} className={styles.form}>
                  {selectedEvent.price.includes('Exclusivo') && (
                    <div className={styles.notice}>
                      <AlertCircle size={20} />
                      <div>
                        <h4>Este evento é exclusivo para associados</h4>
                        <p>
                          Caso ainda não seja filiado à AEAH, envie sua ficha de
                          adesão pelo botão “Seja Associado” para ter acesso.
                        </p>
                      </div>
                    </div>
                  )}

                  <label className={styles.field}>
                    <span>Nome completo *</span>
                    <input
                      type="text"
                      required
                      value={regName}
                      onChange={(event) => setRegName(event.target.value)}
                      placeholder="Ex: Pedro Henrique Souza"
                    />
                  </label>

                  <label className={styles.field}>
                    <span>E-mail *</span>
                    <input
                      type="email"
                      required
                      value={regEmail}
                      onChange={(event) => setRegEmail(event.target.value)}
                      placeholder="Ex: pedro@email.com"
                    />
                  </label>

                  <label className={styles.field}>
                    <span>Nº registro CREA-SP (opcional)</span>
                    <input
                      type="text"
                      value={regCrea}
                      onChange={(event) => setRegCrea(event.target.value)}
                      placeholder="Ex: 5070000000"
                    />
                  </label>

                  <button type="submit" className={styles.submit}>
                    Confirmar minha inscrição
                  </button>
                </form>
              )}

              {regStatus === 'loading' && (
                <div className={styles.loading}>
                  <span className={styles.spinner} />
                  <p>Processando inscrição institucional...</p>
                </div>
              )}

              {regStatus === 'success' && (
                <div className={styles.success}>
                  <span className={styles.successIcon}>
                    <Check size={28} />
                  </span>

                  <h4>Inscrição confirmada com sucesso!</h4>
                  <p>
                    Seu ingresso eletrônico foi gerado e enviado para{' '}
                    <strong>{regEmail}</strong>. Apresente o código abaixo na
                    recepção.
                  </p>

                  <div className={styles.ticket}>
                    <div className={styles.ticketHead}>
                      <span>AEAH HORTOLÂNDIA</span>
                      <span className={styles.ticketTag}>Voucher</span>
                    </div>

                    <dl className={styles.ticketData}>
                      <div>
                        <dt>Nome</dt>
                        <dd>{regName}</dd>
                      </div>
                      <div>
                        <dt>Evento</dt>
                        <dd>{selectedEvent.title}</dd>
                      </div>
                      <div>
                        <dt>Data</dt>
                        <dd>{selectedEvent.date.split(',')[0]}</dd>
                      </div>
                      <div>
                        <dt>Código do ticket</dt>
                        <dd className={styles.mono}>{ticketCode}</dd>
                      </div>
                    </dl>

                    <div className={styles.barcode}>
                      <div className={styles.bars} />
                      <span className={styles.mono}>{ticketCode}</span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleCloseModal}
                    className={styles.close}
                  >
                    Fechar janela
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

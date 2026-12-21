import { FileText, Landmark } from 'lucide-react'
import section from './section.module.css'
import styles from './Transparency.module.css'

/*
 * Parcerias com órgãos públicos (Lei nº 13.019/2014).
 * Para divulgar uma nova parceria, basta adicionar um item ao array PARTNERSHIPS.
 */

interface Partnership {
  id: string
  partnerName: string
  partnerCnpj: string
  object: string
  signedAt: string
  instrument: string
  validity: string
  amount: string
  accountabilityStatus: string
  team: { role: string; monthlyPay: string }[]
}

const ENTITY = {
  name: 'Associação dos Engenheiros Agrônomos e Geólogos de Hortolândia',
  cnpj: '07.740.537/0001-37',
}

const CREA_SP_OBJECT =
  'O presente Termo de Colaboração tem por objeto estabelecer as condições para a execução de projetos de Entidades de Classe com objetivo social nas áreas da Engenharia, Agronomia, Geologia, Geografia e Meteorologia, devidamente cadastradas neste Conselho, para realização de ações que objetivem auxiliar no exercício e regulamentação profissional, fiscalização, ética, valorização profissional e aperfeiçoamento técnico e cultural, mediante realização de eventos de caráter técnico, orientação, divulgação da legislação profissional, assim como a conscientização dos membros da sociedade civil, dos profissionais e das empresas que atuam nas áreas abrangidas pelo Sistema Confea/Crea, atuando no atendimento ao público, na capacitação e aperfeiçoamento técnico dos profissionais e na comunicação das ações, normativos e atualizações voltadas ao Sistema Confea/Crea, conforme especificações estabelecidas no plano de trabalho.'

const PARTNERSHIPS: Partnership[] = [
  {
    id: 'crea-sp-2026-2027',
    partnerName:
      'Conselho Regional de Engenharia e Agronomia do Estado de São Paulo – CREA-SP',
    partnerCnpj: '60.985.017/0001-77',
    object: CREA_SP_OBJECT,
    signedAt: '24/09/2026',
    instrument: 'Termo de colaboração 114/2026',
    validity: '01/05/2026 a 30/04/2027',
    amount: 'R$ 135.000,00',
    accountabilityStatus: 'Em execução',
    team: [{ role: 'Auxiliar Administrativa', monthlyPay: 'R$ 1.196,24' }],
  },
  {
    id: 'crea-sp-2025-2026',
    partnerName:
      'Conselho Regional de Engenharia e Agronomia do Estado de São Paulo – CREA-SP',
    partnerCnpj: '60.985.017/0001-77',
    object: CREA_SP_OBJECT,
    signedAt: '24/09/2026',
    instrument: 'Termo de colaboração 114/2026',
    validity: '01/05/2025 a 30/04/2026',
    amount: 'R$ 140.000,00',
    accountabilityStatus: 'Em análise',
    team: [{ role: 'Auxiliar Administrativa', monthlyPay: 'R$ 1.196,24' }],
  },
]

export default function Transparency() {
  return (
    <section id="transparency" className={section.sectionAlt}>
      <div className={section.container}>
        <header className={section.header}>
          <span className={section.eyebrow}>Transparência</span>
          <h2 className={section.title}>Parcerias Públicas</h2>
          <div className={section.rule} />
          <p className={section.lead}>
            Em cumprimento à Lei nº 13.019/2014, divulgamos nossas parcerias com
            órgãos públicos.
          </p>
        </header>

        <dl className={styles.entity}>
          <div>
            <dt>Entidade de classe</dt>
            <dd>{ENTITY.name}</dd>
          </div>
          <div>
            <dt>CNPJ</dt>
            <dd>{ENTITY.cnpj}</dd>
          </div>
        </dl>

        <div className={styles.list}>
          {PARTNERSHIPS.map((p) => (
            <article key={p.id} className={styles.card}>
              <div className={styles.cardHeader}>
                <h3 className={styles.partner}>
                  <Landmark size={18} />
                  <span>{p.partnerName}</span>
                </h3>
                <span className={styles.cnpj}>CNPJ: {p.partnerCnpj}</span>
              </div>

              <details className={styles.object}>
                <summary>
                  <FileText size={14} />
                  Descrição do objeto
                </summary>
                <p>{p.object}</p>
              </details>

              <dl className={styles.facts}>
                <div>
                  <dt>Data da assinatura</dt>
                  <dd>{p.signedAt}</dd>
                </div>
                <div>
                  <dt>Instrumento de parceria</dt>
                  <dd>{p.instrument}</dd>
                </div>
                <div>
                  <dt>Vigência</dt>
                  <dd>{p.validity}</dd>
                </div>
                <div>
                  <dt>Valor</dt>
                  <dd>{p.amount}</dd>
                </div>
                <div>
                  <dt>Situação da prestação de contas</dt>
                  <dd>
                    <span className={styles.status}>
                      {p.accountabilityStatus}
                    </span>
                  </dd>
                </div>
              </dl>

              {p.team.length > 0 && (
                <div className={styles.team}>
                  <h4>Remuneração da equipe envolvida no projeto</h4>
                  <table>
                    <thead>
                      <tr>
                        <th scope="col">Cargo/Função</th>
                        <th scope="col">Remuneração mensal</th>
                      </tr>
                    </thead>
                    <tbody>
                      {p.team.map((member) => (
                        <tr key={member.role}>
                          <td>{member.role}</td>
                          <td>{member.monthlyPay}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

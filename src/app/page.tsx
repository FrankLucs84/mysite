import Link from 'next/link'
import { ArrowDownRight, ArrowRight, BarChart3, Briefcase, Github, Linkedin, Workflow } from 'lucide-react'

const projects = [
  {
    number: '01',
    title: 'Portfolio professionale',
    category: 'Project Intelligence',
    description: 'Dashboard per analizzare progetti, tempi, costi e competenze con vista direzionale.',
    tech: ['Metabase', 'SQL', 'Analytics'],
    href: 'https://franklucs84.github.io/reporting-metabase/',
  },
  {
    number: '02',
    title: 'Automazione n8n',
    category: 'Workflow & Integration',
    description: 'Esperimenti di automazione dei processi e integrazione tra strumenti digitali.',
    tech: ['n8n', 'API', 'No-code'],
    href: 'https://github.com/FrankLucs84/automazione',
  },
  {
    number: '03',
    title: 'Intelligenza conversazionale',
    category: 'AI Application',
    description: 'Prototipo di chatbot con focus su interazione, dati e casi d’uso aziendali.',
    tech: ['Python', 'AI', 'LLM'],
    href: 'https://github.com/FrankLucs84/chatbot',
  },
]

export const metadata = {
  title: "Francesco Lucignano – Head of PMO e Business Analyst",
  description: "Progetti e competenze di Francesco Lucignano in ambito PMO, ICT, automazione e analisi di business.",
  alternates: { canonical: "https://franklucs84.github.io/mysite/" },
}

export default function Home() {
  return (
    <div className="overflow-hidden">
      <section className="noise relative bg-primary-900 text-white">
        <div className="absolute -right-32 top-10 h-96 w-96 rounded-full bg-accent/10 blur-3xl" />
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10 lg:py-24">
          <div className="grid items-end gap-12 lg:grid-cols-[1fr_360px]">
            <div>
              <div className="mb-8 flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.22em] text-accent">
                <span className="h-px w-10 bg-accent" />
                Portfolio 2026
              </div>
              <h1 className="text-balance max-w-5xl text-6xl font-bold leading-[0.92] tracking-[-0.055em] sm:text-7xl lg:text-[104px]">
                Progetti complessi.
                <span className="block text-accent">Chiari risultati.</span>
              </h1>
            </div>
            <div className="border-l border-white/20 pl-7 pb-2">
              <p className="text-xl leading-8 text-white/75">
                Sono Francesco Lucignano. Guida progetti, collego strategia e delivery e porto struttura nei processi ICT.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a href="https://franklucs84.github.io/reporting-metabase/" target="_blank" rel="noopener noreferrer" className="btn-primary">
                  Esplora il portfolio <ArrowDownRight className="ml-2 h-5 w-5" />
                </a>
                <a href="https://www.linkedin.com/in/francescolucignano84/" target="_blank" rel="noreferrer" className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/30 hover:border-accent hover:text-accent" aria-label="LinkedIn">
                  <Linkedin className="h-5 w-5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-primary-900/10 bg-accent">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-primary-900/15 px-5 sm:px-8 lg:grid-cols-4 lg:px-10">
          {[
            ['15+', 'anni di esperienza'],
            ['Head of PMO', 'ruolo attuale'],
            ['ICT & ERP', 'ambiti operativi'],
            ['6', 'certificazioni'],
          ].map(([value, label]) => (
            <div key={label} className="py-7 pr-4 sm:px-6">
              <div className="text-2xl font-bold tracking-tight text-primary-900 sm:text-3xl">{value}</div>
              <div className="mt-1 text-xs font-bold uppercase tracking-wider text-primary-900/90">{label}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="editorial-grid bg-[#f7f8f3] py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="mb-12 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-primary-600">Lavori selezionati</p>
              <h2 className="text-4xl font-bold tracking-tight text-primary-900 sm:text-5xl">Dove data e delivery<br />si incontrano.</h2>
            </div>
            <a href="https://github.com/FrankLucs84" target="_blank" rel="noreferrer" className="inline-flex items-center font-bold text-primary-700 hover:text-primary-900">
              GitHub <Github className="ml-2 h-4 w-4" />
            </a>
          </div>

          <div className="grid gap-5 lg:grid-cols-3">
            {projects.map((project) => (
              <a key={project.title} href={project.href} target="_blank" rel="noreferrer" className="project-card group flex min-h-[390px] flex-col justify-between rounded-[28px] border border-primary-900/10 bg-white p-7">
                <div>
                  <div className="mb-10 flex items-center justify-between">
                    <span className="text-sm font-bold text-primary-500">{project.number}</span>
                    <ArrowDownRight className="h-7 w-7 text-primary-900 transition-transform group-hover:translate-x-1 group-hover:translate-y-1" />
                  </div>
                  <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-primary-500">{project.category}</p>
                  <h3 className="text-3xl font-bold leading-tight tracking-tight text-primary-900">{project.title}</h3>
                  <p className="mt-4 leading-7 text-primary-900/65">{project.description}</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tag) => (
                    <span key={tag} className="rounded-full bg-primary-50 px-3 py-1.5 text-xs font-bold text-primary-700">{tag}</span>
                  ))}
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-primary-900 py-20 text-white lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:px-10">
          <div>
            <p className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-accent">Come lavoro</p>
            <h2 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl">Dal problema alla decisione.</h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {[
              { icon: Briefcase, title: 'Governance', text: 'Piani, rischi, stakeholder e accountability.' },
              { icon: BarChart3, title: 'Analisi', text: 'Dati trasformati in insight utili alle decisioni.' },
              { icon: Workflow, title: 'Trasformazione', text: 'Processi, strumenti e persone allineati al valore.' },
            ].map(({ icon: Icon, title, text }) => (
              <div key={title} className="rounded-2xl border border-white/10 bg-white/[0.04] p-6">
                <Icon className="mb-8 h-7 w-7 text-accent" />
                <h3 className="mb-2 font-bold">{title}</h3>
                <p className="text-sm leading-6 text-white/60">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-accent py-16">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-5 sm:px-8 md:flex-row md:items-center lg:px-10">
          <div>
            <p className="mb-2 text-sm font-bold uppercase tracking-[0.18em] text-primary-900/90">Prossimo passo</p>
            <h2 className="text-4xl font-bold tracking-tight text-primary-900">Costruiamo valore insieme.</h2>
          </div>
          <Link href="/contact" className="inline-flex items-center rounded-full bg-primary-900 px-6 py-3.5 font-bold text-white hover:bg-primary-800">
            Parliamone <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </div>
      </section>
    </div>
  )
}

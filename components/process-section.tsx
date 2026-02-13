import { FileText, UserCheck, BadgeCheck, Briefcase } from "lucide-react"

const steps = [
  {
    icon: FileText,
    step: "01",
    title: "Inscription",
    description:
      "Deposez votre candidature en ligne ou en agence. Notre equipe analyse votre profil sous 24h.",
  },
  {
    icon: UserCheck,
    step: "02",
    title: "Entretien",
    description:
      "Un entretien personnalise pour evaluer vos competences et comprendre vos attentes.",
  },
  {
    icon: BadgeCheck,
    step: "03",
    title: "Habilitations",
    description:
      "Nous vous accompagnons dans l'obtention des badges et certifications necessaires.",
  },
  {
    icon: Briefcase,
    step: "04",
    title: "Mission",
    description:
      "Vous demarrez votre mission dans l'un des aeroports partenaires. Bienvenue a bord !",
  },
]

export function ProcessSection() {
  return (
    <section className="bg-secondary py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-16 text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-accent">
            Comment ca marche
          </span>
          <h2 className="font-heading mt-3 text-3xl font-bold text-foreground sm:text-4xl text-balance">
            4 etapes pour decoller
          </h2>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <div key={s.step} className="relative flex flex-col items-center text-center">
              {i < steps.length - 1 && (
                <div className="absolute left-1/2 top-7 hidden h-px w-full bg-border lg:block" />
              )}
              <div className="relative z-10 mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground">
                <s.icon className="h-6 w-6" />
              </div>
              <span className="mb-2 font-heading text-xs font-bold uppercase tracking-widest text-accent">
                Etape {s.step}
              </span>
              <h3 className="font-heading text-lg font-bold text-foreground">
                {s.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {s.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

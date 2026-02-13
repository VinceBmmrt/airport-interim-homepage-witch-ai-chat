import {
  Shield,
  Luggage,
  PlaneTakeoff,
  Users,
  Wrench,
  UtensilsCrossed,
  ArrowRight,
} from "lucide-react"

const categories = [
  {
    icon: Luggage,
    title: "Assistance en Escale",
    description:
      "Enregistrement, embarquement, gestion des correspondances et accueil des passagers.",
    count: "85 postes",
  },
  {
    icon: Shield,
    title: "Surete & Securite",
    description:
      "Controle des passagers, inspection filtrage, surveillance des zones sensibles.",
    count: "62 postes",
  },
  {
    icon: PlaneTakeoff,
    title: "Piste & Handling",
    description:
      "Chargement bagages, tractage avions, guidage au sol, operations de piste.",
    count: "74 postes",
  },
  {
    icon: Users,
    title: "Accueil & Service Client",
    description:
      "Information voyageurs, assistance PMR, service aux salons VIP.",
    count: "45 postes",
  },
  {
    icon: Wrench,
    title: "Maintenance Aeroportuaire",
    description:
      "Entretien des infrastructures, maintenance des equipements, support technique.",
    count: "38 postes",
  },
  {
    icon: UtensilsCrossed,
    title: "Catering & Logistique",
    description:
      "Preparation plateaux-repas, chargement avions, logistique aeroportuaire.",
    count: "52 postes",
  },
]

export function JobCategories() {
  return (
    <section id="metiers" className="bg-background py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-16 text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-accent">
            Nos expertises
          </span>
          <h2 className="font-heading mt-3 text-3xl font-bold text-foreground sm:text-4xl text-balance">
            Les metiers aeroportuaires
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground text-pretty leading-relaxed">
            {
              "Decouvrez l'ensemble des metiers de l'aerien dans lesquels nous intervenons. Notre expertise couvre toute la chaine de valeur aeroportuaire."
            }
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((cat) => (
            <a
              key={cat.title}
              href="#candidats"
              className="group relative flex flex-col rounded-xl border border-border bg-card p-8 transition-all hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5"
            >
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <cat.icon className="h-7 w-7" />
              </div>
              <h3 className="font-heading text-lg font-bold text-card-foreground">
                {cat.title}
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                {cat.description}
              </p>
              <div className="mt-5 flex items-center justify-between">
                <span className="inline-flex items-center rounded-full bg-accent/15 px-3 py-1 text-xs font-semibold text-accent-foreground">
                  {cat.count}
                </span>
                <ArrowRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-primary" />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

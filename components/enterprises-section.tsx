import { Clock, BadgeCheck, Headphones, TrendingUp } from "lucide-react"
import { Button } from "@/components/ui/button"

const features = [
  {
    icon: Clock,
    title: "Reactivite 24/7",
    description:
      "Mise a disposition de personnel qualifie en moins de 4 heures pour repondre aux impreves operationnels.",
  },
  {
    icon: BadgeCheck,
    title: "Personnel Certifie",
    description:
      "Tous nos interimaires disposent des habilitations et badges necessaires pour travailler en zone aeroportuaire.",
  },
  {
    icon: Headphones,
    title: "Interlocuteur Dedie",
    description:
      "Un charge de compte unique pour gerer vos besoins en personnel, disponible et reactif.",
  },
  {
    icon: TrendingUp,
    title: "Flexibilite Totale",
    description:
      "Adaptez vos effectifs en fonction de la saisonnalite et des pics de trafic aerien.",
  },
]

export function EnterprisesSection() {
  return (
    <section id="entreprises" className="bg-primary py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-16 text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-accent">
            Entreprises
          </span>
          <h2 className="font-heading mt-3 text-3xl font-bold text-primary-foreground sm:text-4xl text-balance">
            Un partenaire RH de confiance
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-[hsl(210,20%,75%)] leading-relaxed text-pretty">
            {"Compagnies aeriennes, societes d'assistance, gestionnaires d'aeroports : nous comprenons vos enjeux et vous apportons des solutions sur-mesure."}
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feat) => (
            <div
              key={feat.title}
              className="flex flex-col items-center rounded-xl bg-[hsl(0,0%,100%,0.08)] p-8 text-center backdrop-blur-sm transition-colors hover:bg-[hsl(0,0%,100%,0.12)]"
            >
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-accent text-accent-foreground">
                <feat.icon className="h-7 w-7" />
              </div>
              <h3 className="font-heading text-lg font-bold text-primary-foreground">
                {feat.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[hsl(210,20%,75%)]">
                {feat.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-14 text-center">
          <Button
            size="lg"
            className="bg-accent text-accent-foreground hover:bg-[hsl(38,92%,45%)] font-semibold px-10 text-base"
            asChild
          >
            <a href="#contact">Devenir partenaire</a>
          </Button>
        </div>
      </div>
    </section>
  )
}

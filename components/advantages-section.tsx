import Image from "next/image"
import { CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"

const advantages = [
  "Accompagnement personnalise tout au long de votre mission",
  "Formation aux metiers de la surete aeroportuaire",
  "Acces aux badges aeroportuaires facilite",
  "Remuneration attractive et primes de transport",
  "Evolution vers des postes en CDI chez nos partenaires",
  "Equipe dediee disponible 7j/7",
]

export function AdvantagesSection() {
  return (
    <section id="candidats" className="bg-card py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col items-center gap-16 lg:flex-row">
          <div className="relative w-full lg:w-1/2">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
              <Image
                src="/images/airport-worker.jpg"
                alt="Agent aeroportuaire sur le tarmac"
                fill
                className="object-cover"
                quality={75}
              />
            </div>
            <div className="absolute -bottom-6 -right-4 rounded-xl border border-border bg-card p-5 shadow-xl sm:-right-8">
              <p className="font-heading text-3xl font-bold text-primary">15+</p>
              <p className="text-sm text-muted-foreground">{"Annees d'experience"}</p>
            </div>
          </div>

          <div className="w-full lg:w-1/2">
            <span className="text-sm font-semibold uppercase tracking-widest text-accent">
              Pourquoi nous choisir
            </span>
            <h2 className="font-heading mt-3 text-3xl font-bold text-foreground sm:text-4xl text-balance">
              {"L'interim aeroportuaire, c'est notre specialite"}
            </h2>
            <p className="mt-4 leading-relaxed text-muted-foreground text-pretty">
              {"Depuis plus de 15 ans, nous sommes le partenaire de reference des professionnels de l'aerien. Notre connaissance approfondie du secteur nous permet de vous proposer les meilleures opportunites."}
            </p>

            <ul className="mt-8 flex flex-col gap-4">
              {advantages.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                  <span className="text-sm text-foreground">{item}</span>
                </li>
              ))}
            </ul>

            <Button size="lg" className="mt-10 px-8 font-semibold" asChild>
              <a href="#contact">Postuler maintenant</a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}

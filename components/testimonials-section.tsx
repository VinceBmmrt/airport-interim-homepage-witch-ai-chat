import { Star, Quote } from "lucide-react"

const testimonials = [
  {
    name: "Sarah M.",
    role: "Agent de surete - CDG",
    content:
      "Grace a i-Interim, j'ai pu decrocher une mission longue duree en surete aeroportuaire. L'equipe est tres reactive et m'a accompagnee pour obtenir mon badge.",
    rating: 5,
  },
  {
    name: "Karim B.",
    role: "Chef d'equipe Handling - Orly",
    content:
      "Je travaille avec i-Interim depuis 3 ans. Ils comprennent vraiment les contraintes de notre secteur et trouvent toujours des profils qualifies rapidement.",
    rating: 5,
  },
  {
    name: "Marie L.",
    role: "DRH - Compagnie aerienne",
    content:
      "Un partenaire fiable qui nous fournit du personnel forme et motive. Leur connaissance du milieu aeroportuaire fait toute la difference.",
    rating: 5,
  },
]

export function TestimonialsSection() {
  return (
    <section className="bg-background py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-16 text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-accent">
            Temoignages
          </span>
          <h2 className="font-heading mt-3 text-3xl font-bold text-foreground sm:text-4xl text-balance">
            Ils nous font confiance
          </h2>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="relative flex flex-col rounded-xl border border-border bg-card p-8"
            >
              <Quote className="absolute right-6 top-6 h-8 w-8 text-primary/10" />
              <div className="mb-4 flex gap-1">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star
                    key={i}
                    className="h-4 w-4 fill-accent text-accent"
                  />
                ))}
              </div>
              <p className="flex-1 text-sm leading-relaxed text-muted-foreground">
                {`"${t.content}"`}
              </p>
              <div className="mt-6 border-t border-border pt-4">
                <p className="font-heading font-bold text-card-foreground">{t.name}</p>
                <p className="text-xs text-muted-foreground">{t.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function CtaSection() {
  return (
    <section id="contact" className="bg-card py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="relative overflow-hidden rounded-2xl bg-primary p-12 sm:p-16 lg:p-20">
          <div className="absolute -right-20 -top-20 h-60 w-60 rounded-full bg-accent/10" />
          <div className="absolute -bottom-10 -left-10 h-40 w-40 rounded-full bg-[hsl(0,0%,100%,0.05)]" />

          <div className="relative z-10 mx-auto max-w-2xl text-center">
            <h2 className="font-heading text-3xl font-bold text-primary-foreground sm:text-4xl text-balance">
              {"Pret a rejoindre l'aventure aeroportuaire ?"}
            </h2>
            <p className="mt-4 text-[hsl(210,20%,75%)] leading-relaxed text-pretty">
              {"Que vous soyez candidat ou entreprise, notre equipe est a votre ecoute pour vous accompagner dans vos projets."}
            </p>

            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button
                size="lg"
                className="bg-accent text-accent-foreground hover:bg-[hsl(38,92%,45%)] font-semibold text-base px-8"
                asChild
              >
                <a href="mailto:contact@i-interim.com">
                  Nous contacter
                  <ArrowRight className="ml-2 h-5 w-5" />
                </a>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-[hsl(0,0%,100%,0.3)] bg-[hsl(0,0%,100%,0.08)] text-primary-foreground hover:bg-[hsl(0,0%,100%,0.15)] hover:text-primary-foreground font-semibold text-base px-8"
                asChild
              >
                <a href="tel:+33100000000">01 00 00 00 00</a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

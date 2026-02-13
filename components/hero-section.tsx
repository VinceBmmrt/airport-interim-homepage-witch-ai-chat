import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ArrowRight, Search } from "lucide-react"

export function HeroSection() {
  return (
    <section id="accueil" className="relative min-h-[90vh] flex items-center overflow-hidden">
      <Image
        src="/images/hero-airport.jpg"
        alt="Terminal aeroportuaire moderne"
        fill
        className="object-cover"
        priority
        quality={75}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[hsl(213,80%,14%)/0.92] via-[hsl(213,80%,20%)/0.75] to-[hsl(213,80%,28%)/0.4]" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-32">
        <div className="max-w-2xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[hsl(0,0%,100%,0.2)] bg-[hsl(0,0%,100%,0.1)] px-4 py-1.5 backdrop-blur-sm">
            <span className="h-2 w-2 rounded-full bg-accent animate-pulse" />
            <span className="text-sm font-medium text-[hsl(0,0%,100%,0.9)]">
              Plus de 500 missions disponibles
            </span>
          </div>

          <h1 className="font-heading text-4xl font-bold leading-tight text-[hsl(0,0%,100%)] sm:text-5xl lg:text-6xl text-balance">
            Votre carriere
            <br />
            <span className="text-accent">decolle ici.</span>
          </h1>

          <p className="mt-6 max-w-lg text-lg leading-relaxed text-[hsl(210,20%,85%)] text-pretty">
            {"Specialiste du recrutement aeroportuaire, nous connectons les talents aux meilleures opportunites dans l'univers du transport aerien."}
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Button
              size="lg"
              className="bg-accent text-accent-foreground hover:bg-[hsl(38,92%,45%)] font-semibold text-base px-8"
              asChild
            >
              <a href="#metiers">
                <Search className="mr-2 h-5 w-5" />
                Trouver une mission
              </a>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-[hsl(0,0%,100%,0.3)] bg-[hsl(0,0%,100%,0.08)] text-[hsl(0,0%,100%)] hover:bg-[hsl(0,0%,100%,0.15)] hover:text-[hsl(0,0%,100%)] font-semibold text-base px-8"
              asChild
            >
              <a href="#entreprises">
                Recruter des talents
                <ArrowRight className="ml-2 h-5 w-5" />
              </a>
            </Button>
          </div>

          <div className="mt-14 flex items-center gap-8 border-t border-[hsl(0,0%,100%,0.15)] pt-8">
            {[
              { value: "2 500+", label: "Interimaires actifs" },
              { value: "150+", label: "Entreprises partenaires" },
              { value: "98%", label: "Taux de satisfaction" },
            ].map((stat) => (
              <div key={stat.label} className="text-center sm:text-left">
                <p className="font-heading text-2xl font-bold text-[hsl(0,0%,100%)] sm:text-3xl">
                  {stat.value}
                </p>
                <p className="text-xs text-[hsl(210,20%,75%)] sm:text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

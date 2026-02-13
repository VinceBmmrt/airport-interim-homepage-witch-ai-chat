import { Plane, MapPin, Phone, Mail } from "lucide-react"

const footerLinks = {
  Candidats: [
    "Nos offres",
    "Deposer mon CV",
    "Metiers aeroportuaires",
    "Formation & Habilitations",
  ],
  Entreprises: [
    "Nos solutions",
    "Devenir partenaire",
    "Interim & CDD",
    "Gestion de flux",
  ],
  "i-Interim": [
    "A propos",
    "Notre equipe",
    "Nos engagements",
    "Mentions legales",
  ],
}

export function Footer() {
  return (
    <footer id="apropos" className="bg-foreground py-16">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col gap-12 lg:flex-row lg:gap-20">
          <div className="max-w-sm">
            <div className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
                <Plane className="h-5 w-5 text-primary-foreground" />
              </div>
              <div className="flex flex-col">
                <span className="font-heading text-lg font-bold leading-tight text-background">
                  i-Interim
                </span>
                <span className="text-[10px] font-medium uppercase tracking-widest text-[hsl(210,20%,60%)]">
                  Aeroportuaire
                </span>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-[hsl(210,20%,60%)]">
              {"Votre partenaire de confiance pour le recrutement et l'interim dans le secteur aeroportuaire depuis plus de 15 ans."}
            </p>
            <div className="mt-6 flex flex-col gap-3">
              <div className="flex items-center gap-2 text-sm text-[hsl(210,20%,60%)]">
                <MapPin className="h-4 w-4 shrink-0" />
                <span>{"Roissy-en-France, 95700"}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-[hsl(210,20%,60%)]">
                <Phone className="h-4 w-4 shrink-0" />
                <span>01 00 00 00 00</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-[hsl(210,20%,60%)]">
                <Mail className="h-4 w-4 shrink-0" />
                <span>contact@i-interim.com</span>
              </div>
            </div>
          </div>

          <div className="grid flex-1 grid-cols-2 gap-8 sm:grid-cols-3">
            {Object.entries(footerLinks).map(([heading, links]) => (
              <div key={heading}>
                <h4 className="font-heading text-sm font-bold text-background">
                  {heading}
                </h4>
                <ul className="mt-4 flex flex-col gap-3">
                  {links.map((link) => (
                    <li key={link}>
                      <a
                        href="#"
                        className="text-sm text-[hsl(210,20%,60%)] transition-colors hover:text-background"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 border-t border-[hsl(0,0%,100%,0.1)] pt-8 text-center">
          <p className="text-xs text-[hsl(210,20%,55%)]">
            {"© 2026 i-Interim Aeroportuaire. Tous droits reserves."}
          </p>
        </div>
      </div>
    </footer>
  )
}

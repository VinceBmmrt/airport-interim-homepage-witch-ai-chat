export function TrustBar() {
  const airports = [
    "Paris-CDG",
    "Paris-Orly",
    "Lyon Saint-Exupery",
    "Nice Cote d'Azur",
    "Marseille Provence",
    "Toulouse Blagnac",
    "Bordeaux Merignac",
    "Nantes Atlantique",
  ]

  return (
    <section className="border-b border-border bg-card py-8">
      <div className="mx-auto max-w-7xl px-6">
        <p className="mb-6 text-center text-xs font-semibold uppercase tracking-widest text-muted-foreground">
          Presents dans les principaux aeroports francais
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
          {airports.map((airport) => (
            <span
              key={airport}
              className="whitespace-nowrap text-sm font-medium text-muted-foreground/70 transition-colors hover:text-foreground"
            >
              {airport}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}

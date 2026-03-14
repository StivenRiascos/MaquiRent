import { Search, MessageSquare, CheckCircle, Star } from 'lucide-react'

const steps = [
  {
    icon: Search,
    title: 'Busca',
    description: 'Encuentra la maquinaria que necesitas filtrando por ubicacion, tipo y disponibilidad.',
  },
  {
    icon: MessageSquare,
    title: 'Solicita',
    description: 'Envia una solicitud de alquiler al propietario con las fechas que necesitas.',
  },
  {
    icon: CheckCircle,
    title: 'Confirma',
    description: 'El propietario revisa tu solicitud y confirma la disponibilidad del equipo.',
  },
  {
    icon: Star,
    title: 'Trabaja',
    description: 'Recibe la maquinaria y completa tu proyecto. Al final, califica el servicio.',
  },
]

export function HowItWorks() {
  return (
    <section id="como-funciona" className="py-12 md:py-16 scroll-mt-20">
      <div className="container px-4">
        {/* Header */}
        <div className="mb-10 text-center">
          <h2 className="text-2xl font-bold text-foreground md:text-3xl">
            Como funciona MaquiRent
          </h2>
          <p className="mt-2 text-muted-foreground">
            Alquilar maquinaria nunca fue tan facil
          </p>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connection Line - Desktop */}
          <div className="absolute top-10 left-0 right-0 hidden h-0.5 bg-border lg:block" />

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => {
              const Icon = step.icon
              return (
                <div key={step.title} className="relative text-center">
                  {/* Step Number & Icon */}
                  <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg">
                    <Icon className="h-9 w-9" />
                  </div>

                  {/* Step Number Badge */}
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-2 flex h-7 w-7 items-center justify-center rounded-full bg-secondary text-secondary-foreground text-sm font-bold">
                    {index + 1}
                  </div>

                  {/* Content */}
                  <h3 className="mb-2 text-lg font-semibold text-foreground">
                    {step.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {step.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

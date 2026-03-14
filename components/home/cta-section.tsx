import Link from 'next/link'
import { ArrowRight, Shield, Clock, MapPin } from 'lucide-react'
import { Button } from '@/components/ui/button'

const features = [
  {
    icon: Shield,
    title: 'Seguro y confiable',
    description: 'Propietarios verificados y maquinaria en buen estado',
  },
  {
    icon: Clock,
    title: 'Respuesta rapida',
    description: 'Confirmacion de disponibilidad en menos de 24 horas',
  },
  {
    icon: MapPin,
    title: 'Cobertura local',
    description: 'Maquinaria disponible en todo el Putumayo',
  },
]

export function CTASection() {
  return (
    <section className="bg-secondary py-12 md:py-16">
      <div className="container px-4">
        <div className="mx-auto max-w-4xl">
          {/* Main CTA */}
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-balance text-2xl font-bold text-secondary-foreground md:text-4xl">
              Tienes maquinaria?{' '}
              <span className="text-primary">Ponla a trabajar</span>
            </h2>
            <p className="mb-6 text-pretty text-secondary-foreground/80">
              Registrate como propietario y empieza a generar ingresos alquilando 
              tu maquinaria a contratistas verificados en tu zona.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
              <Button size="lg" asChild>
                <Link href="/registro?tipo=propietario">
                  Registrar mi maquinaria
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild className="bg-background">
                <Link href="/como-funciona">
                  Conocer mas
                </Link>
              </Button>
            </div>
          </div>

          {/* Features */}
          <div className="grid gap-6 md:grid-cols-3">
            {features.map((feature) => {
              const Icon = feature.icon
              return (
                <div 
                  key={feature.title} 
                  className="rounded-xl bg-background p-6 text-center shadow-sm"
                >
                  <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mb-2 font-semibold text-foreground">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {feature.description}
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

import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { MachineryCard } from '@/components/machinery/machinery-card'
import { mockMachinery } from '@/lib/mock-data'

export function FeaturedMachinery() {
  // Get available machinery only
  const availableMachinery = mockMachinery
    .filter((m) => m.status === 'disponible')
    .slice(0, 4)

  return (
    <section className="py-12 md:py-16">
      <div className="container px-4">
        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-foreground md:text-3xl">
              Maquinaria disponible
            </h2>
            <p className="mt-1 text-muted-foreground">
              Encuentra la maquinaria que necesitas para tu proyecto
            </p>
          </div>
          <Button variant="ghost" asChild className="hidden md:flex">
            <Link href="/catalogo">
              Ver todo
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>

        {/* Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {availableMachinery.map((machinery) => (
            <MachineryCard key={machinery.id} machinery={machinery} />
          ))}
        </div>

        {/* Mobile CTA */}
        <div className="mt-6 text-center md:hidden">
          <Button asChild>
            <Link href="/catalogo">
              Ver todo el catalogo
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}

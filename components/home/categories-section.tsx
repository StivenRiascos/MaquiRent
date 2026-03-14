import Link from 'next/link'
import { 
  Truck, 
  Construction, 
  Container,
  Hammer,
  Cog,
  ArrowRight 
} from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'

const categories = [
  {
    name: 'Excavadoras',
    description: 'Para movimiento de tierras',
    icon: Construction,
    href: '/catalogo?categoria=excavadora',
    count: 12,
  },
  {
    name: 'Retroexcavadoras',
    description: 'Versatiles y eficientes',
    icon: Hammer,
    href: '/catalogo?categoria=retroexcavadora',
    count: 8,
  },
  {
    name: 'Bulldozers',
    description: 'Nivelacion de terrenos',
    icon: Truck,
    href: '/catalogo?categoria=bulldozer',
    count: 5,
  },
  {
    name: 'Cargadores',
    description: 'Carga de materiales',
    icon: Container,
    href: '/catalogo?categoria=cargador',
    count: 10,
  },
  {
    name: 'Rodillos',
    description: 'Compactacion de suelos',
    icon: Cog,
    href: '/catalogo?categoria=rodillo',
    count: 6,
  },
  {
    name: 'Volquetas',
    description: 'Transporte de materiales',
    icon: Truck,
    href: '/catalogo?categoria=volqueta',
    count: 15,
  },
]

export function CategoriesSection() {
  return (
    <section className="bg-muted py-12 md:py-16">
      <div className="container px-4">
        {/* Header */}
        <div className="mb-8 text-center">
          <h2 className="text-2xl font-bold text-foreground md:text-3xl">
            Categorias de maquinaria
          </h2>
          <p className="mt-2 text-muted-foreground">
            Explora nuestra variedad de equipos disponibles
          </p>
        </div>

        {/* Grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => {
            const Icon = category.icon
            return (
              <Link key={category.name} href={category.href}>
                <Card className="group h-full transition-all hover:shadow-md hover:border-primary/50">
                  <CardContent className="flex items-center gap-4 p-4">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                      <Icon className="h-7 w-7" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-foreground">
                        {category.name}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {category.description}
                      </p>
                      <p className="mt-1 text-xs text-primary font-medium">
                        {category.count} disponibles
                      </p>
                    </div>
                    <ArrowRight className="h-5 w-5 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-primary" />
                  </CardContent>
                </Card>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}

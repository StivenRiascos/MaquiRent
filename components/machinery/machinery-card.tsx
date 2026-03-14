import Link from 'next/link'
import { MapPin, Star, Calendar } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import type { Machinery } from '@/lib/types'
import { formatPrice, getStatusColor } from '@/lib/mock-data'

interface MachineryCardProps {
  machinery: Machinery
}

export function MachineryCard({ machinery }: MachineryCardProps) {
  const statusLabels: Record<string, string> = {
    disponible: 'Disponible',
    alquilada: 'Alquilada',
    mantenimiento: 'Mantenimiento',
  }

  return (
    <Link href={`/maquinaria/${machinery.id}`}>
      <Card className="group overflow-hidden transition-all hover:shadow-lg hover:border-primary/50">
        {/* Image */}
        <div className="relative aspect-[4/3] overflow-hidden bg-muted">
          <div className="absolute inset-0 flex items-center justify-center bg-secondary/10">
            <div className="text-center">
              <div className="text-4xl font-bold text-primary/30">
                {machinery.brand.charAt(0)}
              </div>
              <p className="text-xs text-muted-foreground">{machinery.category}</p>
            </div>
          </div>
          {/* Status Badge */}
          <Badge 
            className={`absolute top-3 right-3 ${getStatusColor(machinery.status)}`}
          >
            {statusLabels[machinery.status]}
          </Badge>
        </div>

        <CardContent className="p-4">
          {/* Title & Brand */}
          <h3 className="font-semibold text-foreground line-clamp-1 group-hover:text-primary transition-colors">
            {machinery.title}
          </h3>
          <p className="text-sm text-muted-foreground">
            {machinery.brand} {machinery.model} - {machinery.year}
          </p>

          {/* Location */}
          <div className="mt-2 flex items-center gap-1 text-sm text-muted-foreground">
            <MapPin className="h-4 w-4" />
            <span>{machinery.location.municipality}</span>
          </div>

          {/* Rating */}
          <div className="mt-2 flex items-center gap-1">
            <Star className="h-4 w-4 fill-primary text-primary" />
            <span className="text-sm font-medium">{machinery.rating}</span>
            <span className="text-sm text-muted-foreground">
              ({machinery.reviewCount} resenas)
            </span>
          </div>

          {/* Price */}
          <div className="mt-3 flex items-baseline justify-between border-t border-border pt-3">
            <div>
              <span className="text-lg font-bold text-primary">
                {formatPrice(machinery.pricePerDay)}
              </span>
              <span className="text-sm text-muted-foreground"> /dia</span>
            </div>
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <Calendar className="h-3 w-3" />
              <span>Reservar</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}

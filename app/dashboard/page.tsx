'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { 
  Plus, 
  Truck, 
  FileText, 
  TrendingUp,
  Clock,
  CheckCircle,
  XCircle,
  ChevronRight,
  Settings,
  Bell
} from 'lucide-react'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { BottomNav } from '@/components/layout/bottom-nav'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { useAuth } from '@/lib/auth-context'
import { mockMachinery, mockRentalRequests, formatPrice, getStatusColor } from '@/lib/mock-data'

export default function DashboardPage() {
  const router = useRouter()
  const { user } = useAuth()

  useEffect(() => {
    if (!user) {
      router.push('/login')
    }
  }, [user, router])

  if (!user) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
      </div>
    )
  }

  const isPropietario = user.role === 'propietario'

  // Mock stats
  const stats = isPropietario
    ? [
        { label: 'Maquinaria publicada', value: '6', icon: Truck, color: 'text-primary' },
        { label: 'Solicitudes pendientes', value: '3', icon: Clock, color: 'text-yellow-500' },
        { label: 'Alquileres activos', value: '2', icon: CheckCircle, color: 'text-green-500' },
        { label: 'Ingresos del mes', value: formatPrice(4500000), icon: TrendingUp, color: 'text-primary' },
      ]
    : [
        { label: 'Solicitudes enviadas', value: '5', icon: FileText, color: 'text-primary' },
        { label: 'Pendientes', value: '2', icon: Clock, color: 'text-yellow-500' },
        { label: 'Aprobadas', value: '2', icon: CheckCircle, color: 'text-green-500' },
        { label: 'Rechazadas', value: '1', icon: XCircle, color: 'text-destructive' },
      ]

  const statusLabels: Record<string, string> = {
    pendiente: 'Pendiente',
    aprobada: 'Aprobada',
    rechazada: 'Rechazada',
    activa: 'Activa',
    completada: 'Completada',
    cancelada: 'Cancelada',
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1 pb-20 md:pb-0">
        <div className="container px-4 py-6">
          {/* Welcome Header */}
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-foreground md:text-3xl">
                Hola, {user.name.split(' ')[0]}
              </h1>
              <p className="text-muted-foreground">
                {isPropietario ? 'Panel de propietario' : 'Panel de contratista'}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="icon">
                <Bell className="h-5 w-5" />
              </Button>
              <Button variant="outline" size="icon" asChild>
                <Link href="/perfil">
                  <Settings className="h-5 w-5" />
                </Link>
              </Button>
            </div>
          </div>

          {/* Quick Action */}
          {isPropietario && (
            <Card className="mb-6 bg-primary text-primary-foreground">
              <CardContent className="flex items-center justify-between p-6">
                <div>
                  <h2 className="text-lg font-semibold">Publica tu maquinaria</h2>
                  <p className="text-primary-foreground/80">
                    Empieza a generar ingresos con tu equipo
                  </p>
                </div>
                <Button variant="secondary" asChild>
                  <Link href="/publicar">
                    <Plus className="mr-2 h-5 w-5" />
                    Publicar
                  </Link>
                </Button>
              </CardContent>
            </Card>
          )}

          {/* Stats */}
          <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat) => {
              const Icon = stat.icon
              return (
                <Card key={stat.label}>
                  <CardContent className="flex items-center gap-4 p-4">
                    <div className={`flex h-12 w-12 items-center justify-center rounded-lg bg-muted ${stat.color}`}>
                      <Icon className="h-6 w-6" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                      <p className="text-sm text-muted-foreground">{stat.label}</p>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            {/* My Machinery (for owners) */}
            {isPropietario && (
              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle>Mi maquinaria</CardTitle>
                  <Button variant="ghost" size="sm" asChild>
                    <Link href="/mis-maquinas">
                      Ver todo
                      <ChevronRight className="ml-1 h-4 w-4" />
                    </Link>
                  </Button>
                </CardHeader>
                <CardContent className="space-y-4">
                  {mockMachinery.slice(0, 3).map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center gap-4 rounded-lg border border-border p-3"
                    >
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-muted">
                        <span className="font-bold text-primary/50">
                          {item.brand.charAt(0)}
                        </span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-foreground truncate">
                          {item.title}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {formatPrice(item.pricePerDay)}/dia
                        </p>
                      </div>
                      <Badge className={getStatusColor(item.status)}>
                        {item.status === 'disponible' ? 'Disponible' : 
                         item.status === 'alquilada' ? 'Alquilada' : 'Manten.'}
                      </Badge>
                    </div>
                  ))}
                </CardContent>
              </Card>
            )}

            {/* Rental Requests */}
            <Card className={isPropietario ? '' : 'lg:col-span-2'}>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>
                  {isPropietario ? 'Solicitudes recibidas' : 'Mis solicitudes'}
                </CardTitle>
                <Button variant="ghost" size="sm" asChild>
                  <Link href="/solicitudes">
                    Ver todo
                    <ChevronRight className="ml-1 h-4 w-4" />
                  </Link>
                </Button>
              </CardHeader>
              <CardContent className="space-y-4">
                {mockRentalRequests.length > 0 ? (
                  mockRentalRequests.map((request) => (
                    <div
                      key={request.id}
                      className="flex items-center gap-4 rounded-lg border border-border p-3"
                    >
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-muted">
                        <FileText className="h-6 w-6 text-muted-foreground" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-foreground truncate">
                          {request.machineryTitle}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {isPropietario ? `De: ${request.contractorName}` : formatPrice(request.totalPrice)}
                        </p>
                      </div>
                      <Badge className={getStatusColor(request.status)}>
                        {statusLabels[request.status]}
                      </Badge>
                    </div>
                  ))
                ) : (
                  <div className="py-8 text-center text-muted-foreground">
                    No hay solicitudes aun
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      <Footer />
      <BottomNav />
    </div>
  )
}

'use client'

import { useState } from 'react'
import { use } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { 
  ArrowLeft, 
  MapPin, 
  Star, 
  Calendar,
  Phone,
  MessageCircle,
  Share2,
  Heart,
  ChevronRight,
  Fuel,
  Weight,
  Gauge,
  Box
} from 'lucide-react'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { BottomNav } from '@/components/layout/bottom-nav'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { mockMachinery, formatPrice, getStatusColor } from '@/lib/mock-data'
import { useAuth } from '@/lib/auth-context'

interface PageProps {
  params: Promise<{ id: string }>
}

export default function MachineryDetailPage({ params }: PageProps) {
  const { id } = use(params)
  const router = useRouter()
  const { user } = useAuth()
  const [isRentalDialogOpen, setIsRentalDialogOpen] = useState(false)
  const [isFavorite, setIsFavorite] = useState(false)
  const [rentalForm, setRentalForm] = useState({
    startDate: '',
    endDate: '',
    message: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const machinery = mockMachinery.find((m) => m.id === id)

  if (!machinery) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center">
        <h1 className="text-2xl font-bold">Maquinaria no encontrada</h1>
        <Button asChild className="mt-4">
          <Link href="/catalogo">Volver al catalogo</Link>
        </Button>
      </div>
    )
  }

  const statusLabels: Record<string, string> = {
    disponible: 'Disponible',
    alquilada: 'Alquilada',
    mantenimiento: 'En mantenimiento',
  }

  const handleRentalSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!user) {
      router.push('/login')
      return
    }

    setIsSubmitting(true)
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500))
    setIsSubmitting(false)
    setIsRentalDialogOpen(false)
    // Show success message
    alert('Solicitud enviada exitosamente. El propietario te contactara pronto.')
  }

  const specs = [
    { icon: Gauge, label: 'Potencia', value: machinery.specifications.power },
    { icon: Weight, label: 'Peso', value: machinery.specifications.weight },
    { icon: Box, label: 'Capacidad', value: machinery.specifications.capacity },
    { icon: Fuel, label: 'Combustible', value: machinery.specifications.fuelType },
  ].filter((spec) => spec.value)

  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1 pb-24 md:pb-0">
        {/* Back Button - Mobile */}
        <div className="sticky top-16 z-30 border-b border-border bg-background md:hidden">
          <div className="container flex items-center justify-between px-4 py-3">
            <Button variant="ghost" size="sm" onClick={() => router.back()}>
              <ArrowLeft className="mr-2 h-4 w-4" />
              Volver
            </Button>
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsFavorite(!isFavorite)}
              >
                <Heart
                  className={`h-5 w-5 ${isFavorite ? 'fill-destructive text-destructive' : ''}`}
                />
              </Button>
              <Button variant="ghost" size="icon">
                <Share2 className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>

        <div className="container px-4 py-6">
          <div className="grid gap-8 lg:grid-cols-3">
            {/* Main Content */}
            <div className="lg:col-span-2">
              {/* Breadcrumb - Desktop */}
              <nav className="mb-4 hidden items-center gap-2 text-sm text-muted-foreground md:flex">
                <Link href="/" className="hover:text-foreground">
                  Inicio
                </Link>
                <ChevronRight className="h-4 w-4" />
                <Link href="/catalogo" className="hover:text-foreground">
                  Catalogo
                </Link>
                <ChevronRight className="h-4 w-4" />
                <span className="text-foreground">{machinery.title}</span>
              </nav>

              {/* Image Gallery */}
              <div className="relative aspect-video overflow-hidden rounded-xl bg-muted">
                <div className="absolute inset-0 flex items-center justify-center bg-secondary/10">
                  <div className="text-center">
                    <div className="text-6xl font-bold text-primary/30">
                      {machinery.brand.charAt(0)}
                    </div>
                    <p className="mt-2 text-muted-foreground">{machinery.brand} {machinery.model}</p>
                  </div>
                </div>
                {/* Status Badge */}
                <Badge
                  className={`absolute top-4 right-4 ${getStatusColor(machinery.status)}`}
                >
                  {statusLabels[machinery.status]}
                </Badge>
              </div>

              {/* Title & Basic Info */}
              <div className="mt-6">
                <div className="flex items-start justify-between">
                  <div>
                    <h1 className="text-2xl font-bold text-foreground md:text-3xl">
                      {machinery.title}
                    </h1>
                    <p className="mt-1 text-muted-foreground">
                      {machinery.brand} {machinery.model} - {machinery.year}
                    </p>
                  </div>
                  {/* Desktop Actions */}
                  <div className="hidden items-center gap-2 md:flex">
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => setIsFavorite(!isFavorite)}
                    >
                      <Heart
                        className={`h-5 w-5 ${isFavorite ? 'fill-destructive text-destructive' : ''}`}
                      />
                    </Button>
                    <Button variant="outline" size="icon">
                      <Share2 className="h-5 w-5" />
                    </Button>
                  </div>
                </div>

                {/* Location & Rating */}
                <div className="mt-4 flex flex-wrap items-center gap-4">
                  <div className="flex items-center gap-1 text-muted-foreground">
                    <MapPin className="h-4 w-4" />
                    <span>{machinery.location.address}, {machinery.location.municipality}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 fill-primary text-primary" />
                    <span className="font-medium">{machinery.rating}</span>
                    <span className="text-muted-foreground">
                      ({machinery.reviewCount} resenas)
                    </span>
                  </div>
                </div>
              </div>

              {/* Description */}
              <Card className="mt-6">
                <CardHeader>
                  <CardTitle>Descripcion</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{machinery.description}</p>
                </CardContent>
              </Card>

              {/* Specifications */}
              <Card className="mt-6">
                <CardHeader>
                  <CardTitle>Especificaciones</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-4 sm:grid-cols-2">
                    {specs.map((spec) => {
                      const Icon = spec.icon
                      return (
                        <div
                          key={spec.label}
                          className="flex items-center gap-3 rounded-lg bg-muted p-4"
                        >
                          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                            <Icon className="h-5 w-5" />
                          </div>
                          <div>
                            <p className="text-sm text-muted-foreground">{spec.label}</p>
                            <p className="font-semibold text-foreground">{spec.value}</p>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </CardContent>
              </Card>

              {/* Owner Info */}
              <Card className="mt-6">
                <CardHeader>
                  <CardTitle>Propietario</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                        <span className="text-lg font-bold">
                          {machinery.ownerName.charAt(0)}
                        </span>
                      </div>
                      <div>
                        <p className="font-semibold text-foreground">
                          {machinery.ownerName}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          Propietario verificado
                        </p>
                      </div>
                    </div>
                    <Button variant="outline" size="sm">
                      <MessageCircle className="mr-2 h-4 w-4" />
                      Contactar
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar - Pricing & Actions */}
            <div className="lg:col-span-1">
              <Card className="sticky top-24">
                <CardHeader>
                  <CardTitle>Precios de alquiler</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Price Options */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between rounded-lg border border-primary bg-primary/5 p-4">
                      <div>
                        <p className="text-sm text-muted-foreground">Por dia</p>
                        <p className="text-xl font-bold text-primary">
                          {formatPrice(machinery.pricePerDay)}
                        </p>
                      </div>
                      <Badge>Popular</Badge>
                    </div>
                    {machinery.pricePerWeek && (
                      <div className="flex items-center justify-between rounded-lg border border-border p-4">
                        <div>
                          <p className="text-sm text-muted-foreground">Por semana</p>
                          <p className="text-lg font-bold text-foreground">
                            {formatPrice(machinery.pricePerWeek)}
                          </p>
                        </div>
                        <span className="text-xs text-green-600">Ahorra 15%</span>
                      </div>
                    )}
                    {machinery.pricePerMonth && (
                      <div className="flex items-center justify-between rounded-lg border border-border p-4">
                        <div>
                          <p className="text-sm text-muted-foreground">Por mes</p>
                          <p className="text-lg font-bold text-foreground">
                            {formatPrice(machinery.pricePerMonth)}
                          </p>
                        </div>
                        <span className="text-xs text-green-600">Ahorra 30%</span>
                      </div>
                    )}
                  </div>

                  {/* Action Buttons */}
                  {machinery.status === 'disponible' ? (
                    <Dialog open={isRentalDialogOpen} onOpenChange={setIsRentalDialogOpen}>
                      <DialogTrigger asChild>
                        <Button className="w-full" size="lg">
                          <Calendar className="mr-2 h-5 w-5" />
                          Solicitar alquiler
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="sm:max-w-md">
                        <DialogHeader>
                          <DialogTitle>Solicitar alquiler</DialogTitle>
                          <DialogDescription>
                            Completa los datos para enviar tu solicitud de alquiler
                          </DialogDescription>
                        </DialogHeader>
                        <form onSubmit={handleRentalSubmit} className="space-y-4">
                          <div className="grid gap-4 sm:grid-cols-2">
                            <div className="space-y-2">
                              <Label htmlFor="startDate">Fecha inicio</Label>
                              <Input
                                id="startDate"
                                type="date"
                                value={rentalForm.startDate}
                                onChange={(e) =>
                                  setRentalForm({ ...rentalForm, startDate: e.target.value })
                                }
                                required
                              />
                            </div>
                            <div className="space-y-2">
                              <Label htmlFor="endDate">Fecha fin</Label>
                              <Input
                                id="endDate"
                                type="date"
                                value={rentalForm.endDate}
                                onChange={(e) =>
                                  setRentalForm({ ...rentalForm, endDate: e.target.value })
                                }
                                required
                              />
                            </div>
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="message">Mensaje (opcional)</Label>
                            <Textarea
                              id="message"
                              placeholder="Describe brevemente tu proyecto o necesidades..."
                              value={rentalForm.message}
                              onChange={(e) =>
                                setRentalForm({ ...rentalForm, message: e.target.value })
                              }
                              rows={3}
                            />
                          </div>
                          <Button type="submit" className="w-full" disabled={isSubmitting}>
                            {isSubmitting ? 'Enviando...' : 'Enviar solicitud'}
                          </Button>
                        </form>
                      </DialogContent>
                    </Dialog>
                  ) : (
                    <Button className="w-full" size="lg" disabled>
                      No disponible
                    </Button>
                  )}

                  <Button variant="outline" className="w-full" size="lg">
                    <Phone className="mr-2 h-5 w-5" />
                    Llamar al propietario
                  </Button>

                  {/* Info */}
                  <p className="text-center text-xs text-muted-foreground">
                    El propietario respondera a tu solicitud en menos de 24 horas
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>

      <Footer />
      <BottomNav />
    </div>
  )
}

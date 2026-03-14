'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  Edit, 
  LogOut,
  ChevronRight,
  Truck,
  FileText,
  Settings,
  HelpCircle,
  Shield
} from 'lucide-react'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { BottomNav } from '@/components/layout/bottom-nav'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog'
import { useAuth } from '@/lib/auth-context'

export default function ProfilePage() {
  const router = useRouter()
  const { user, logout } = useAuth()
  const [isLoggingOut, setIsLoggingOut] = useState(false)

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

  const handleLogout = async () => {
    setIsLoggingOut(true)
    await new Promise((resolve) => setTimeout(resolve, 500))
    logout()
    router.push('/')
  }

  const menuItems = [
    {
      title: 'Cuenta',
      items: [
        { icon: User, label: 'Editar perfil', href: '/perfil/editar' },
        { icon: Shield, label: 'Seguridad', href: '/perfil/seguridad' },
      ],
    },
    {
      title: 'Actividad',
      items: user.role === 'propietario'
        ? [
            { icon: Truck, label: 'Mi maquinaria', href: '/mis-maquinas' },
            { icon: FileText, label: 'Solicitudes recibidas', href: '/solicitudes' },
          ]
        : [
            { icon: FileText, label: 'Mis solicitudes', href: '/solicitudes' },
          ],
    },
    {
      title: 'Soporte',
      items: [
        { icon: HelpCircle, label: 'Centro de ayuda', href: '/ayuda' },
        { icon: Settings, label: 'Configuracion', href: '/configuracion' },
      ],
    },
  ]

  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1 pb-20 md:pb-0">
        <div className="container px-4 py-6">
          {/* Profile Header */}
          <Card className="mb-6">
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                {/* Avatar */}
                <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                  <span className="text-2xl font-bold">
                    {user.name.charAt(0).toUpperCase()}
                  </span>
                </div>

                {/* Info */}
                <div className="flex-1">
                  <div className="flex items-start justify-between">
                    <div>
                      <h1 className="text-xl font-bold text-foreground">
                        {user.name}
                      </h1>
                      <Badge variant="secondary" className="mt-1">
                        {user.role === 'propietario' ? 'Propietario' : 'Contratista'}
                      </Badge>
                    </div>
                    <Button variant="outline" size="sm" asChild>
                      <Link href="/perfil/editar">
                        <Edit className="mr-2 h-4 w-4" />
                        Editar
                      </Link>
                    </Button>
                  </div>

                  <div className="mt-4 space-y-2">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Mail className="h-4 w-4" />
                      <span>{user.email}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Phone className="h-4 w-4" />
                      <span>{user.phone}</span>
                    </div>
                    {user.location && (
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <MapPin className="h-4 w-4" />
                        <span>{user.location}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Menu Sections */}
          <div className="space-y-6">
            {menuItems.map((section) => (
              <Card key={section.title}>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">
                    {section.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-1 p-2">
                  {section.items.map((item) => {
                    const Icon = item.icon
                    return (
                      <Link
                        key={item.label}
                        href={item.href}
                        className="flex items-center justify-between rounded-lg p-3 transition-colors hover:bg-muted"
                      >
                        <div className="flex items-center gap-3">
                          <Icon className="h-5 w-5 text-muted-foreground" />
                          <span className="font-medium text-foreground">
                            {item.label}
                          </span>
                        </div>
                        <ChevronRight className="h-5 w-5 text-muted-foreground" />
                      </Link>
                    )
                  })}
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Logout */}
          <div className="mt-6">
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button variant="outline" className="w-full text-destructive hover:text-destructive">
                  <LogOut className="mr-2 h-5 w-5" />
                  Cerrar sesion
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Cerrar sesion</AlertDialogTitle>
                  <AlertDialogDescription>
                    Estas seguro de que quieres cerrar sesion? Tendras que volver a ingresar para acceder a tu cuenta.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancelar</AlertDialogCancel>
                  <AlertDialogAction
                    onClick={handleLogout}
                    className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                    disabled={isLoggingOut}
                  >
                    {isLoggingOut ? 'Cerrando...' : 'Cerrar sesion'}
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>

          {/* Version */}
          <p className="mt-6 text-center text-xs text-muted-foreground">
            MaquiRent v1.0.0
          </p>
        </div>
      </main>

      <Footer />
      <BottomNav />
    </div>
  )
}

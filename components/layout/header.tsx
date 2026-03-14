'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Menu, X, User, LogIn } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  // Mock auth state - will be replaced with real auth
  const isLoggedIn = false

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between px-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
            <span className="text-lg font-bold text-primary-foreground">M</span>
          </div>
          <span className="text-xl font-bold text-foreground">
            Maqui<span className="text-primary">Rent</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-6 md:flex">
          <Link 
            href="/catalogo" 
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Catalogo
          </Link>
          <Link 
            href="/mapa" 
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Mapa
          </Link>
          <Link 
            href="/#como-funciona" 
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Como funciona
          </Link>
        </nav>

        {/* Desktop Auth Buttons */}
        <div className="hidden items-center gap-3 md:flex">
          {isLoggedIn ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="icon" className="rounded-full">
                  <User className="h-5 w-5" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem asChild>
                  <Link href="/dashboard">Mi Panel</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/perfil">Mi Perfil</Link>
                </DropdownMenuItem>
                <DropdownMenuItem className="text-destructive">
                  Cerrar sesion
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <>
              <Button variant="ghost" asChild>
                <Link href="/login">
                  <LogIn className="mr-2 h-4 w-4" />
                  Ingresar
                </Link>
              </Button>
              <Button asChild>
                <Link href="/registro">Registrarse</Link>
              </Button>
            </>
          )}
        </div>

        {/* Mobile Menu Button */}
        <Button
          variant="ghost"
          size="icon"
          className="md:hidden"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </Button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="border-t border-border bg-background md:hidden">
          <nav className="container flex flex-col gap-2 px-4 py-4">
            <Link 
              href="/catalogo" 
              className="rounded-lg px-4 py-3 text-sm font-medium text-foreground hover:bg-muted"
              onClick={() => setIsMenuOpen(false)}
            >
              Catalogo
            </Link>
            <Link 
              href="/mapa" 
              className="rounded-lg px-4 py-3 text-sm font-medium text-foreground hover:bg-muted"
              onClick={() => setIsMenuOpen(false)}
            >
              Mapa
            </Link>
            <Link 
              href="/#como-funciona" 
              className="rounded-lg px-4 py-3 text-sm font-medium text-foreground hover:bg-muted"
              onClick={() => setIsMenuOpen(false)}
            >
              Como funciona
            </Link>
            <div className="mt-2 flex flex-col gap-2 border-t border-border pt-4">
              <Button variant="outline" asChild className="justify-start">
                <Link href="/login">
                  <LogIn className="mr-2 h-4 w-4" />
                  Ingresar
                </Link>
              </Button>
              <Button asChild>
                <Link href="/registro">Registrarse</Link>
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}

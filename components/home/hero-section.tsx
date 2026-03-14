'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Search, MapPin, ChevronDown } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { PUTUMAYO_MUNICIPALITIES, MACHINERY_CATEGORIES } from '@/lib/types'

export function HeroSection() {
  const router = useRouter()
  const [selectedMunicipality, setSelectedMunicipality] = useState<string>('')
  const [selectedCategory, setSelectedCategory] = useState<string>('')

  const handleSearch = () => {
    const params = new URLSearchParams()
    if (selectedMunicipality) params.set('municipio', selectedMunicipality)
    if (selectedCategory) params.set('categoria', selectedCategory)
    router.push(`/catalogo?${params.toString()}`)
  }

  return (
    <section className="relative overflow-hidden bg-secondary py-16 md:py-24">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      <div className="container relative px-4">
        <div className="mx-auto max-w-3xl text-center">
          {/* Badge */}
          <div className="mb-6 inline-flex items-center rounded-full bg-primary/20 px-4 py-2">
            <span className="text-sm font-medium text-primary-foreground">
              Plataforma #1 en Putumayo
            </span>
          </div>

          {/* Title */}
          <h1 className="mb-4 text-balance text-4xl font-bold tracking-tight text-secondary-foreground md:text-5xl lg:text-6xl">
            Alquila maquinaria pesada{' '}
            <span className="text-primary">cerca de ti</span>
          </h1>

          {/* Subtitle */}
          <p className="mb-8 text-pretty text-lg text-secondary-foreground/80 md:text-xl">
            Conectamos propietarios de maquinaria con contratistas en el Putumayo. 
            Excavadoras, retroexcavadoras, bulldozers y mas.
          </p>

          {/* Search Box */}
          <div className="mx-auto max-w-2xl rounded-2xl bg-background p-4 shadow-xl md:p-6">
            <div className="flex flex-col gap-3 md:flex-row md:gap-4">
              {/* Municipality Dropdown */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button 
                    variant="outline" 
                    className="w-full justify-between md:w-[200px]"
                  >
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-muted-foreground" />
                      <span className={selectedMunicipality ? 'text-foreground' : 'text-muted-foreground'}>
                        {selectedMunicipality || 'Ubicacion'}
                      </span>
                    </div>
                    <ChevronDown className="h-4 w-4 text-muted-foreground" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-[200px]">
                  <DropdownMenuItem onClick={() => setSelectedMunicipality('')}>
                    Todos los municipios
                  </DropdownMenuItem>
                  {PUTUMAYO_MUNICIPALITIES.map((municipality) => (
                    <DropdownMenuItem 
                      key={municipality}
                      onClick={() => setSelectedMunicipality(municipality)}
                    >
                      {municipality}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>

              {/* Category Dropdown */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button 
                    variant="outline" 
                    className="w-full justify-between md:w-[200px]"
                  >
                    <span className={selectedCategory ? 'text-foreground' : 'text-muted-foreground'}>
                      {selectedCategory || 'Tipo de maquina'}
                    </span>
                    <ChevronDown className="h-4 w-4 text-muted-foreground" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-[200px]">
                  <DropdownMenuItem onClick={() => setSelectedCategory('')}>
                    Todas las categorias
                  </DropdownMenuItem>
                  {MACHINERY_CATEGORIES.map((category) => (
                    <DropdownMenuItem 
                      key={category.value}
                      onClick={() => setSelectedCategory(category.label)}
                    >
                      {category.label}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>

              {/* Search Button */}
              <Button 
                className="w-full md:flex-1" 
                size="lg"
                onClick={handleSearch}
              >
                <Search className="mr-2 h-5 w-5" />
                Buscar maquinaria
              </Button>
            </div>
          </div>

          {/* Stats */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-8 md:gap-16">
            <div className="text-center">
              <div className="text-3xl font-bold text-primary">50+</div>
              <div className="text-sm text-secondary-foreground/70">Maquinas disponibles</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary">13</div>
              <div className="text-sm text-secondary-foreground/70">Municipios</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary">100+</div>
              <div className="text-sm text-secondary-foreground/70">Alquileres exitosos</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

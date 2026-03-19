'use client';

import { useState, useMemo, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { Search, SlidersHorizontal, X, MapPin } from 'lucide-react';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { BottomNav } from '@/components/layout/bottom-nav';
import { MachineryCard } from '@/components/machinery/machinery-card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { mockMachinery } from '@/lib/mock-data';
import { PUTUMAYO_MUNICIPALITIES, MACHINERY_CATEGORIES } from '@/lib/types';

// 1. Tu componente interno con toda la lógica
function CatalogContent() {
  const searchParams = useSearchParams();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(
    searchParams.get('categoria') || '',
  );
  const [selectedMunicipality, setSelectedMunicipality] = useState(
    searchParams.get('municipio') || '',
  );
  const [selectedStatus, setSelectedStatus] = useState('disponible');
  const [sortBy, setSortBy] = useState('recent');
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  // Filter machinery
  const filteredMachinery = useMemo(() => {
    let result = [...mockMachinery];

    // Search query
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (m) =>
          m.title.toLowerCase().includes(query) ||
          m.brand.toLowerCase().includes(query) ||
          m.model.toLowerCase().includes(query) ||
          m.description.toLowerCase().includes(query),
      );
    }

    // Category filter
    if (selectedCategory) {
      const categoryValue = MACHINERY_CATEGORIES.find(
        (c) => c.label.toLowerCase() === selectedCategory.toLowerCase(),
      )?.value;
      if (categoryValue) {
        result = result.filter((m) => m.category === categoryValue);
      }
    }

    // Municipality filter
    if (selectedMunicipality) {
      result = result.filter(
        (m) => m.location.municipality === selectedMunicipality,
      );
    }

    // Status filter
    if (selectedStatus && selectedStatus !== 'all') {
      result = result.filter((m) => m.status === selectedStatus);
    }

    // Sorting
    switch (sortBy) {
      case 'price-low':
        result.sort((a, b) => a.pricePerDay - b.pricePerDay);
        break;
      case 'price-high':
        result.sort((a, b) => b.pricePerDay - a.pricePerDay);
        break;
      case 'rating':
        result.sort((a, b) => b.rating - a.rating);
        break;
      default:
        result.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
    }

    return result;
  }, [
    searchQuery,
    selectedCategory,
    selectedMunicipality,
    selectedStatus,
    sortBy,
  ]);

  const activeFiltersCount = [
    selectedCategory,
    selectedMunicipality,
    selectedStatus !== 'disponible' ? selectedStatus : '',
  ].filter(Boolean).length;

  const clearFilters = () => {
    setSelectedCategory('');
    setSelectedMunicipality('');
    setSelectedStatus('disponible');
    setSearchQuery('');
  };

  const FilterContent = () => (
    <div className="space-y-6">
      {/* Category */}
      <div className="space-y-2">
        <label className="text-sm font-medium text-foreground">Categoria</label>
        <Select value={selectedCategory} onValueChange={setSelectedCategory}>
          <SelectTrigger>
            <SelectValue placeholder="Todas las categorias" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todas las categorias</SelectItem>
            {MACHINERY_CATEGORIES.map((category) => (
              <SelectItem key={category.value} value={category.label}>
                {category.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Municipality */}
      <div className="space-y-2">
        <label className="text-sm font-medium text-foreground">Ubicacion</label>
        <Select
          value={selectedMunicipality}
          onValueChange={setSelectedMunicipality}
        >
          <SelectTrigger>
            <SelectValue placeholder="Todos los municipios" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todos los municipios</SelectItem>
            {PUTUMAYO_MUNICIPALITIES.map((municipality) => (
              <SelectItem key={municipality} value={municipality}>
                {municipality}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Status */}
      <div className="space-y-2">
        <label className="text-sm font-medium text-foreground">Estado</label>
        <Select value={selectedStatus} onValueChange={setSelectedStatus}>
          <SelectTrigger>
            <SelectValue placeholder="Seleccionar estado" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todos</SelectItem>
            <SelectItem value="disponible">Disponible</SelectItem>
            <SelectItem value="alquilada">Alquilada</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Clear Filters */}
      {activeFiltersCount > 0 && (
        <Button variant="outline" className="w-full" onClick={clearFilters}>
          Limpiar filtros
        </Button>
      )}
    </div>
  );

  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1 pb-20 md:pb-0">
        {/* Search Header */}
        <div className="border-b border-border bg-background sticky top-16 z-40">
          <div className="container px-4 py-4">
            <div className="flex items-center gap-3">
              {/* Search Input */}
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Buscar maquinaria..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9"
                />
              </div>

              {/* Filter Button - Mobile */}
              <Sheet open={isFilterOpen} onOpenChange={setIsFilterOpen}>
                <SheetTrigger asChild>
                  <Button
                    variant="outline"
                    size="icon"
                    className="relative md:hidden"
                  >
                    <SlidersHorizontal className="h-4 w-4" />
                    {activeFiltersCount > 0 && (
                      <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-xs text-primary-foreground">
                        {activeFiltersCount}
                      </span>
                    )}
                  </Button>
                </SheetTrigger>
                <SheetContent side="right" className="w-80">
                  <SheetHeader>
                    <SheetTitle>Filtros</SheetTitle>
                  </SheetHeader>
                  <div className="mt-6">
                    <FilterContent />
                  </div>
                </SheetContent>
              </Sheet>

              {/* Sort - Desktop */}
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="hidden w-[180px] md:flex">
                  <SelectValue placeholder="Ordenar por" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="recent">Mas recientes</SelectItem>
                  <SelectItem value="price-low">Menor precio</SelectItem>
                  <SelectItem value="price-high">Mayor precio</SelectItem>
                  <SelectItem value="rating">Mejor valorados</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Active Filters */}
            {(selectedCategory || selectedMunicipality) && (
              <div className="mt-3 flex flex-wrap gap-2">
                {selectedCategory && selectedCategory !== 'all' && (
                  <Badge variant="secondary" className="gap-1">
                    {selectedCategory}
                    <button onClick={() => setSelectedCategory('')}>
                      <X className="h-3 w-3" />
                    </button>
                  </Badge>
                )}
                {selectedMunicipality && selectedMunicipality !== 'all' && (
                  <Badge variant="secondary" className="gap-1">
                    <MapPin className="h-3 w-3" />
                    {selectedMunicipality}
                    <button onClick={() => setSelectedMunicipality('')}>
                      <X className="h-3 w-3" />
                    </button>
                  </Badge>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Content */}
        <div className="container px-4 py-6">
          <div className="flex gap-8">
            {/* Sidebar Filters - Desktop */}
            <aside className="hidden w-64 shrink-0 md:block">
              <div className="sticky top-36">
                <h2 className="mb-4 text-lg font-semibold text-foreground">
                  Filtros
                </h2>
                <FilterContent />
              </div>
            </aside>

            {/* Results */}
            <div className="flex-1">
              {/* Results Count */}
              <div className="mb-4 flex items-center justify-between">
                <p className="text-sm text-muted-foreground">
                  {filteredMachinery.length} resultados encontrados
                </p>
                {/* Sort - Mobile */}
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="w-[150px] md:hidden">
                    <SelectValue placeholder="Ordenar" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="recent">Mas recientes</SelectItem>
                    <SelectItem value="price-low">Menor precio</SelectItem>
                    <SelectItem value="price-high">Mayor precio</SelectItem>
                    <SelectItem value="rating">Mejor valorados</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Grid */}
              {filteredMachinery.length > 0 ? (
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {filteredMachinery.map((machinery) => (
                    <MachineryCard key={machinery.id} machinery={machinery} />
                  ))}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center py-16 text-center">
                  <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-muted">
                    <Search className="h-8 w-8 text-muted-foreground" />
                  </div>
                  <h3 className="mb-2 text-lg font-semibold text-foreground">
                    No se encontraron resultados
                  </h3>
                  <p className="mb-4 text-muted-foreground">
                    Intenta ajustar los filtros o buscar algo diferente
                  </p>
                  <Button variant="outline" onClick={clearFilters}>
                    Limpiar filtros
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
      <BottomNav />
    </div>
  );
}

// 2. ¡LA MAGIA ESTÁ AQUÍ! Exportación por defecto con Suspense
export default function CatalogoPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center">
          Cargando catálogo...
        </div>
      }
    >
      <CatalogContent />
    </Suspense>
  );
}

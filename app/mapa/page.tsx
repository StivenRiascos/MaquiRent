'use client';

import { useState } from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { List, Map as MapIcon, MapPin, Star } from 'lucide-react';
import { Header } from '@/components/layout/header';
import { BottomNav } from '@/components/layout/bottom-nav';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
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
} from '@/components/ui/sheet';
import { mockMachinery, formatPrice, getStatusColor } from '@/lib/mock-data';
import { MACHINERY_CATEGORIES } from '@/lib/types';
import type { Machinery } from '@/lib/types';

// Dynamically import the map component to avoid SSR issues
const MapComponent = dynamic(() => import('@/components/map/leaflet-map'), {
  ssr: false,
  loading: () => (
    <div className="flex h-full items-center justify-center bg-muted">
      <div className="text-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent mx-auto" />
        <p className="mt-2 text-sm text-muted-foreground">Cargando mapa...</p>
      </div>
    </div>
  ),
});

export default function MapPage() {
  const [viewMode, setViewMode] = useState<'map' | 'list'>('map');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedMachinery, setSelectedMachinery] = useState<Machinery | null>(
    null,
  );
  const [isSheetOpen, setIsSheetOpen] = useState(false);

  // Filter available machinery
  const machinery = mockMachinery.filter((m) => {
    if (m.status !== 'disponible') return false;
    if (selectedCategory && selectedCategory !== 'all') {
      const categoryValue = MACHINERY_CATEGORIES.find(
        (c) => c.label === selectedCategory,
      )?.value;
      if (categoryValue && m.category !== categoryValue) return false;
    }
    return true;
  });

  const handleMarkerClick = (item: Machinery) => {
    setSelectedMachinery(item);
    setIsSheetOpen(true);
  };

  const statusLabels: Record<string, string> = {
    disponible: 'Disponible',
    alquilada: 'Alquilada',
    mantenimiento: 'Mantenimiento',
  };

  return (
    <div className="flex h-screen flex-col">
      <Header />

      {/* Controls Bar */}
      <div className="border-b border-border bg-background z-30">
        <div className="container flex items-center justify-between gap-4 px-4 py-3">
          {/* Category Filter */}
          <Select value={selectedCategory} onValueChange={setSelectedCategory}>
            <SelectTrigger className="w-[180px]">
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

          {/* View Toggle */}
          <div className="flex items-center rounded-lg border border-border p-1">
            <Button
              variant={viewMode === 'map' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setViewMode('map')}
              className="gap-2"
            >
              <MapIcon className="h-4 w-4" />
              <span className="hidden sm:inline">Mapa</span>
            </Button>
            <Button
              variant={viewMode === 'list' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setViewMode('list')}
              className="gap-2"
            >
              <List className="h-4 w-4" />
              <span className="hidden sm:inline">Lista</span>
            </Button>
          </div>
        </div>
      </div>

      {/* Content */}
      <main className="flex-1 overflow-hidden pb-16 md:pb-0">
        {viewMode === 'map' ? (
          <div className="relative h-full">
            <MapComponent
              machinery={machinery}
              onMarkerClick={handleMarkerClick}
            />

            {/* Results Count */}
            <div className="absolute top-4 left-4 z-[1000]">
              <Badge variant="secondary" className="bg-background shadow-md">
                {machinery.length} maquinas disponibles
              </Badge>
            </div>
          </div>
        ) : (
          <div className="h-full overflow-auto p-4">
            <div className="container">
              <p className="mb-4 text-sm text-muted-foreground">
                {machinery.length} resultados encontrados
              </p>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {machinery.map((item) => (
                  <Link key={item.id} href={`/maquinaria/${item.id}`}>
                    <Card className="overflow-hidden transition-all hover:shadow-lg hover:border-primary/50">
                      <div className="relative aspect-video bg-muted">
                        <div className="absolute inset-0 flex items-center justify-center bg-secondary/10">
                          <div className="text-center">
                            <div className="text-3xl font-bold text-primary/30">
                              {item.brand.charAt(0)}
                            </div>
                          </div>
                        </div>
                        <Badge
                          className={`absolute top-2 right-2 ${getStatusColor(item.status)}`}
                        >
                          {statusLabels[item.status]}
                        </Badge>
                      </div>
                      <CardContent className="p-4">
                        <h3 className="font-semibold text-foreground line-clamp-1">
                          {item.title}
                        </h3>
                        <div className="mt-2 flex items-center gap-1 text-sm text-muted-foreground">
                          <MapPin className="h-4 w-4" />
                          <span>{item.location.municipality}</span>
                        </div>
                        <div className="mt-2 flex items-center gap-1">
                          <Star className="h-4 w-4 fill-primary text-primary" />
                          <span className="text-sm font-medium">
                            {item.rating}
                          </span>
                        </div>
                        <div className="mt-3 border-t border-border pt-3">
                          <span className="text-lg font-bold text-primary">
                            {formatPrice(item.pricePerDay)}
                          </span>
                          <span className="text-sm text-muted-foreground">
                            {' '}
                            /dia
                          </span>
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Selected Machinery Sheet */}
      <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
        <SheetContent
          side="bottom"
          className="h-auto max-h-[70vh] rounded-t-xl"
        >
          {selectedMachinery && (
            <>
              <SheetHeader className="text-left">
                <SheetTitle>{selectedMachinery.title}</SheetTitle>
              </SheetHeader>
              <div className="mt-4 space-y-4">
                <div className="flex items-center gap-4">
                  <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-lg bg-muted">
                    <span className="text-2xl font-bold text-primary/50">
                      {selectedMachinery.brand.charAt(0)}
                    </span>
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-muted-foreground">
                      {selectedMachinery.brand} {selectedMachinery.model} -{' '}
                      {selectedMachinery.year}
                    </p>
                    <div className="mt-1 flex items-center gap-1 text-sm text-muted-foreground">
                      <MapPin className="h-4 w-4" />
                      <span>{selectedMachinery.location.municipality}</span>
                    </div>
                    <div className="mt-1 flex items-center gap-1">
                      <Star className="h-4 w-4 fill-primary text-primary" />
                      <span className="text-sm font-medium">
                        {selectedMachinery.rating}
                      </span>
                      <span className="text-sm text-muted-foreground">
                        ({selectedMachinery.reviewCount} resenas)
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-between border-t border-border pt-4">
                  <div>
                    <span className="text-2xl font-bold text-primary">
                      {formatPrice(selectedMachinery.pricePerDay)}
                    </span>
                    <span className="text-muted-foreground"> /dia</span>
                  </div>
                  <Button asChild>
                    <Link href={`/maquinaria/${selectedMachinery.id}`}>
                      Ver detalles
                    </Link>
                  </Button>
                </div>
              </div>
            </>
          )}
        </SheetContent>
      </Sheet>

      <BottomNav />
    </div>
  );
}

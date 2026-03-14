# MaquiRent - Documentacion Tecnica

## 1. Descripcion General

**MaquiRent** es una Progressive Web Application (PWA) diseñada para facilitar el alquiler de maquinaria pesada en el departamento del Putumayo, Colombia. La plataforma conecta propietarios de maquinaria con contratistas que necesitan equipos para sus proyectos de construccion, agricultura e infraestructura.

### 1.1 Problema que Resuelve

- Dificultad para encontrar maquinaria pesada disponible en zonas rurales
- Falta de transparencia en precios y disponibilidad
- Comunicacion ineficiente entre propietarios y contratistas
- Ausencia de una plataforma centralizada para el sector en la region

### 1.2 Solucion Propuesta

Una aplicacion movil-first que permite:
- Publicar maquinaria disponible para alquiler
- Buscar equipos por categoria, ubicacion y disponibilidad
- Visualizar maquinaria en un mapa interactivo
- Solicitar alquileres directamente desde la plataforma

---

## 2. Arquitectura Tecnica

### 2.1 Stack Tecnologico

| Tecnologia | Proposito |
|------------|-----------|
| **Next.js 16** | Framework React con App Router |
| **React 19** | Biblioteca de interfaces de usuario |
| **TypeScript** | Tipado estatico para JavaScript |
| **Tailwind CSS v4** | Framework de estilos utility-first |
| **shadcn/ui** | Componentes de UI accesibles |
| **Leaflet** | Mapas interactivos |

### 2.2 Estructura de Carpetas

```
/app                          # Rutas de la aplicacion (App Router)
  /layout.tsx                 # Layout principal con providers
  /page.tsx                   # Pagina de inicio
  /login/page.tsx             # Inicio de sesion
  /registro/page.tsx          # Registro de usuarios
  /catalogo/page.tsx          # Listado de maquinaria
  /maquinaria/[id]/page.tsx   # Detalle de maquinaria (ruta dinamica)
  /mapa/page.tsx              # Mapa interactivo
  /dashboard/page.tsx         # Panel de control del usuario
  /perfil/page.tsx            # Configuracion de perfil
  /publicar/page.tsx          # Formulario para publicar maquinaria

/components                   # Componentes reutilizables
  /home/                      # Componentes de la pagina principal
    - hero-section.tsx        # Banner principal
    - featured-machinery.tsx  # Maquinaria destacada
    - categories-section.tsx  # Categorias de equipos
    - how-it-works.tsx        # Seccion explicativa
    - cta-section.tsx         # Llamada a la accion
  /layout/                    # Componentes de estructura
    - header.tsx              # Navegacion superior
    - footer.tsx              # Pie de pagina
    - bottom-nav.tsx          # Navegacion inferior (movil)
  /machinery/                 # Componentes de maquinaria
    - machinery-card.tsx      # Tarjeta de maquinaria
  /map/                       # Componentes de mapa
    - leaflet-map.tsx         # Mapa con Leaflet
  /ui/                        # Componentes base (shadcn)

/lib                          # Utilidades y configuracion
  - types.ts                  # Definiciones de tipos TypeScript
  - mock-data.ts              # Datos de prueba
  - auth-context.tsx          # Contexto de autenticacion
  - utils.ts                  # Funciones utilitarias

/public                       # Archivos estaticos
  - manifest.json             # Configuracion PWA
```

### 2.3 Patron de Diseño

La aplicacion sigue el patron de **componentes atomicos**:

1. **Atomos**: Botones, inputs, badges (shadcn/ui)
2. **Moleculas**: Cards de maquinaria, formularios
3. **Organismos**: Secciones completas (Hero, Catalogo)
4. **Templates**: Layouts de pagina
5. **Paginas**: Rutas completas

---

## 3. Funcionalidades Implementadas

### 3.1 Pagina de Inicio (Landing Page)

**Archivo**: `/app/page.tsx`

Componentes incluidos:
- **Hero Section**: Banner principal con buscador rapido
- **Featured Machinery**: Carrusel de maquinaria destacada
- **Categories Section**: Grid de categorias de equipos
- **How It Works**: Explicacion del proceso en 4 pasos
- **CTA Section**: Llamada a la accion para registro

### 3.2 Sistema de Autenticacion

**Archivos**: `/lib/auth-context.tsx`, `/app/login/`, `/app/registro/`

Caracteristicas:
- Contexto React para estado global de autenticacion
- Formulario de login con validacion
- Registro con seleccion de rol (propietario/contratista)
- Persistencia de sesion (simulada para MVP)
- Proteccion de rutas para usuarios no autenticados

**Roles de Usuario**:
| Rol | Descripcion | Permisos |
|-----|-------------|----------|
| **Propietario** | Dueño de maquinaria | Publicar equipos, gestionar solicitudes |
| **Contratista** | Busca alquilar | Buscar, solicitar alquileres |

### 3.3 Catalogo de Maquinaria

**Archivo**: `/app/catalogo/page.tsx`

Funcionalidades:
- Listado de toda la maquinaria disponible
- Filtros por categoria (excavadora, retroexcavadora, etc.)
- Filtros por ubicacion (municipios del Putumayo)
- Filtros por estado (disponible, en uso, mantenimiento)
- Ordenamiento por precio, fecha, relevancia
- Vista en grid responsiva

### 3.4 Detalle de Maquinaria

**Archivo**: `/app/maquinaria/[id]/page.tsx`

Informacion mostrada:
- Galeria de imagenes
- Especificaciones tecnicas completas
- Informacion del propietario
- Precio por hora/dia/semana
- Ubicacion con mapa
- Formulario de solicitud de alquiler
- Sistema de calificaciones

### 3.5 Mapa Interactivo

**Archivos**: `/app/mapa/page.tsx`, `/components/map/leaflet-map.tsx`

Caracteristicas:
- Mapa centrado en Putumayo, Colombia
- Marcadores para cada maquinaria
- Popups con informacion basica
- Filtros por categoria
- Geolocalizacion del usuario
- Integracion con Leaflet y OpenStreetMap

### 3.6 Dashboard de Usuario

**Archivo**: `/app/dashboard/page.tsx`

Para Propietarios:
- Resumen de maquinaria publicada
- Solicitudes recibidas
- Estadisticas de visualizaciones
- Ganancias estimadas

Para Contratistas:
- Historial de alquileres
- Solicitudes pendientes
- Maquinaria favorita

### 3.7 Publicar Maquinaria

**Archivo**: `/app/publicar/page.tsx`

Formulario completo con:
- Datos basicos (nombre, categoria, marca, modelo)
- Especificaciones tecnicas
- Carga de imagenes
- Configuracion de precios
- Ubicacion con selector de municipio
- Disponibilidad y condiciones

---

## 4. Modelo de Datos

### 4.1 Usuario (User)

```typescript
interface User {
  id: string
  email: string
  name: string
  phone: string
  role: 'owner' | 'contractor'
  avatar?: string
  location?: string
  rating?: number
  totalRentals?: number
  createdAt: Date
}
```

### 4.2 Maquinaria (Machinery)

```typescript
interface Machinery {
  id: string
  name: string
  category: MachineryCategory
  brand: string
  model: string
  year: number
  description: string
  images: string[]
  specifications: {
    power: string
    weight: string
    capacity: string
    fuelType: string
    operatingHours: number
  }
  pricing: {
    hourly: number
    daily: number
    weekly: number
    monthly?: number
  }
  location: {
    municipality: string
    department: string
    coordinates: { lat: number; lng: number }
  }
  availability: 'available' | 'rented' | 'maintenance'
  ownerId: string
  owner: User
  rating: number
  totalRentals: number
  createdAt: Date
}
```

### 4.3 Solicitud de Alquiler (RentalRequest)

```typescript
interface RentalRequest {
  id: string
  machineryId: string
  contractorId: string
  ownerId: string
  startDate: Date
  endDate: Date
  totalPrice: number
  status: 'pending' | 'approved' | 'rejected' | 'completed' | 'cancelled'
  message?: string
  createdAt: Date
}
```

### 4.4 Categorias de Maquinaria

```typescript
type MachineryCategory = 
  | 'excavator'      // Excavadora
  | 'backhoe'        // Retroexcavadora
  | 'bulldozer'      // Bulldozer
  | 'loader'         // Cargador
  | 'crane'          // Grua
  | 'roller'         // Rodillo compactador
  | 'truck'          // Volqueta
  | 'forklift'       // Montacargas
  | 'generator'      // Generador
  | 'other'          // Otros
```

---

## 5. Diseño y UX

### 5.1 Paleta de Colores

| Color | Uso | Valor |
|-------|-----|-------|
| **Amarillo Construccion** | Color primario, CTAs | `oklch(0.85 0.18 85)` |
| **Gris Oscuro** | Textos, fondos secundarios | `oklch(0.25 0.02 45)` |
| **Naranja Seguridad** | Acentos, alertas | `oklch(0.70 0.18 55)` |
| **Crema Claro** | Fondos principales | `oklch(0.98 0.01 85)` |

### 5.2 Tipografia

- **Encabezados**: Space Grotesk (moderna, industrial)
- **Cuerpo**: Inter (legible, profesional)

### 5.3 Principios de Diseño

1. **Mobile-First**: Diseñado primero para dispositivos moviles
2. **Accesibilidad**: Contraste adecuado, etiquetas ARIA
3. **Consistencia**: Componentes reutilizables
4. **Feedback Visual**: Estados de carga, confirmaciones

---

## 6. PWA (Progressive Web App)

### 6.1 Configuracion

**Archivo**: `/public/manifest.json`

```json
{
  "name": "MaquiRent",
  "short_name": "MaquiRent",
  "description": "Alquiler de maquinaria pesada en Putumayo",
  "start_url": "/",
  "display": "standalone",
  "theme_color": "#d4a017",
  "background_color": "#1a1a1a"
}
```

### 6.2 Caracteristicas PWA

- Instalable en dispositivos moviles
- Funciona offline (cache basico)
- Icono en pantalla de inicio
- Pantalla de splash personalizada

---

## 7. Proximos Pasos (Roadmap)

### Fase 2: Backend y Base de Datos

- [ ] Integracion con Supabase o Neon
- [ ] Autenticacion real con hash de contraseñas
- [ ] API REST para operaciones CRUD
- [ ] Almacenamiento de imagenes

### Fase 3: Funcionalidades Avanzadas

- [ ] Sistema de pagos (Stripe/PayU)
- [ ] Notificaciones push
- [ ] Chat en tiempo real
- [ ] Sistema de reseñas verificadas

### Fase 4: Optimizacion

- [ ] SEO avanzado
- [ ] Analytics y metricas
- [ ] Optimizacion de rendimiento
- [ ] Tests automatizados

---

## 8. Instalacion y Desarrollo

### 8.1 Requisitos

- Node.js 18+
- pnpm (gestor de paquetes)

### 8.2 Comandos

```bash
# Instalar dependencias
pnpm install

# Iniciar servidor de desarrollo
pnpm dev

# Construir para produccion
pnpm build

# Iniciar servidor de produccion
pnpm start
```

### 8.3 Variables de Entorno

```env
# Base de datos (futuro)
DATABASE_URL=

# Autenticacion (futuro)
NEXTAUTH_SECRET=
NEXTAUTH_URL=

# Mapas
NEXT_PUBLIC_MAPBOX_TOKEN=
```

---

## 9. Creditos y Licencia

**Desarrollado para**: Proyecto MaquiRent - Putumayo, Colombia

**Tecnologias utilizadas**:
- Next.js por Vercel
- React por Meta
- Tailwind CSS
- shadcn/ui
- Leaflet/OpenStreetMap

**Licencia**: Propietaria - Todos los derechos reservados

---

*Documento generado el 2026*

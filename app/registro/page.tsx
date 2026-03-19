'use client';

import { useState, Suspense } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { Eye, EyeOff, UserPlus, ArrowLeft, Truck, HardHat } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useAuth } from '@/lib/auth-context';
import { PUTUMAYO_MUNICIPALITIES, type UserRole } from '@/lib/types';

// 1. Movemos toda la lógica del formulario a este componente interno
function RegisterFormContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { register, isLoading } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    role: (searchParams.get('tipo') as UserRole) || ('' as UserRole),
    location: '',
  });

  const handleRoleSelect = (role: UserRole) => {
    setFormData({ ...formData, role });
    setStep(2);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Validation
    if (
      !formData.name ||
      !formData.email ||
      !formData.phone ||
      !formData.password
    ) {
      setError('Por favor completa todos los campos obligatorios');
      return;
    }

    if (formData.password.length < 6) {
      setError('La contrasena debe tener al menos 6 caracteres');
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError('Las contrasenas no coinciden');
      return;
    }

    const success = await register({
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      password: formData.password,
      role: formData.role,
      location: formData.location,
    });

    if (success) {
      router.push('/dashboard');
    } else {
      setError('Error al crear la cuenta. Intenta de nuevo.');
    }
  };

  return (
    <>
      {/* Header */}
      <header className="border-b border-border bg-background">
        <div className="container flex h-14 items-center px-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => (step === 1 ? router.push('/') : setStep(1))}
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            {step === 1 ? 'Volver' : 'Cambiar tipo'}
          </Button>
        </div>
      </header>

      {/* Content */}
      <main className="flex flex-1 items-center justify-center p-4">
        <Card className="w-full max-w-md">
          <CardHeader className="text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-primary">
              <span className="text-2xl font-bold text-primary-foreground">
                M
              </span>
            </div>
            <CardTitle className="text-2xl">Crear cuenta</CardTitle>
            <CardDescription>
              {step === 1
                ? 'Selecciona tu tipo de cuenta'
                : `Registro como ${formData.role === 'propietario' ? 'Propietario' : 'Contratista'}`}
            </CardDescription>
          </CardHeader>

          <CardContent>
            {/* Step 1: Role Selection */}
            {step === 1 && (
              <div className="space-y-4">
                <button
                  onClick={() => handleRoleSelect('propietario')}
                  className="flex w-full items-center gap-4 rounded-xl border-2 border-border p-4 text-left transition-all hover:border-primary hover:bg-primary/5"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Truck className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">
                      Soy Propietario
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      Tengo maquinaria y quiero alquilarla
                    </p>
                  </div>
                </button>

                <button
                  onClick={() => handleRoleSelect('contratista')}
                  className="flex w-full items-center gap-4 rounded-xl border-2 border-border p-4 text-left transition-all hover:border-primary hover:bg-primary/5"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-accent/20 text-accent">
                    <HardHat className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">
                      Soy Contratista
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      Busco maquinaria para mis proyectos
                    </p>
                  </div>
                </button>

                <p className="text-center text-sm text-muted-foreground">
                  Ya tienes cuenta?{' '}
                  <Link
                    href="/login"
                    className="font-medium text-primary hover:underline"
                  >
                    Ingresa aqui
                  </Link>
                </p>
              </div>
            )}

            {/* Step 2: Registration Form */}
            {step === 2 && (
              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Error Message */}
                {error && (
                  <div className="rounded-lg bg-destructive/10 p-3 text-sm text-destructive">
                    {error}
                  </div>
                )}

                {/* Name */}
                <div className="space-y-2">
                  <Label htmlFor="name">Nombre completo *</Label>
                  <Input
                    id="name"
                    placeholder="Tu nombre"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    disabled={isLoading}
                  />
                </div>

                {/* Email */}
                <div className="space-y-2">
                  <Label htmlFor="email">Correo electronico *</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="tu@email.com"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    disabled={isLoading}
                  />
                </div>

                {/* Phone */}
                <div className="space-y-2">
                  <Label htmlFor="phone">Telefono *</Label>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="+57 312 456 7890"
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({ ...formData, phone: e.target.value })
                    }
                    disabled={isLoading}
                  />
                </div>

                {/* Location */}
                <div className="space-y-2">
                  <Label htmlFor="location">Ubicacion</Label>
                  <Select
                    value={formData.location}
                    onValueChange={(value) =>
                      setFormData({ ...formData, location: value })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Selecciona tu municipio" />
                    </SelectTrigger>
                    <SelectContent>
                      {PUTUMAYO_MUNICIPALITIES.map((municipality) => (
                        <SelectItem key={municipality} value={municipality}>
                          {municipality}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Password */}
                <div className="space-y-2">
                  <Label htmlFor="password">Contrasena *</Label>
                  <div className="relative">
                    <Input
                      id="password"
                      type={showPassword ? 'text' : 'password'}
                      placeholder="Minimo 6 caracteres"
                      value={formData.password}
                      onChange={(e) =>
                        setFormData({ ...formData, password: e.target.value })
                      }
                      disabled={isLoading}
                      className="pr-10"
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="absolute right-0 top-0 h-full px-3 hover:bg-transparent"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4 text-muted-foreground" />
                      ) : (
                        <Eye className="h-4 w-4 text-muted-foreground" />
                      )}
                    </Button>
                  </div>
                </div>

                {/* Confirm Password */}
                <div className="space-y-2">
                  <Label htmlFor="confirmPassword">
                    Confirmar contrasena *
                  </Label>
                  <Input
                    id="confirmPassword"
                    type="password"
                    placeholder="Repite tu contrasena"
                    value={formData.confirmPassword}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        confirmPassword: e.target.value,
                      })
                    }
                    disabled={isLoading}
                  />
                </div>

                {/* Submit */}
                <Button
                  type="submit"
                  className="w-full"
                  size="lg"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <span className="flex items-center gap-2">
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-primary-foreground border-t-transparent" />
                      Creando cuenta...
                    </span>
                  ) : (
                    <>
                      <UserPlus className="mr-2 h-5 w-5" />
                      Crear cuenta
                    </>
                  )}
                </Button>

                {/* Terms */}
                <p className="text-center text-xs text-muted-foreground">
                  Al crear una cuenta, aceptas nuestros{' '}
                  <Link
                    href="/terminos"
                    className="text-primary hover:underline"
                  >
                    Terminos y Condiciones
                  </Link>{' '}
                  y{' '}
                  <Link
                    href="/privacidad"
                    className="text-primary hover:underline"
                  >
                    Politica de Privacidad
                  </Link>
                </p>
              </form>
            )}
          </CardContent>
        </Card>
      </main>
    </>
  );
}

// 2. Este es el componente principal que se exporta y envuelve todo en Suspense
export default function RegisterPage() {
  return (
    <div className="flex min-h-screen flex-col bg-muted">
      <Suspense
        fallback={
          <div className="flex min-h-screen items-center justify-center">
            <div className="text-center">
              <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent mx-auto" />
              <p className="mt-4 text-muted-foreground">Cargando...</p>
            </div>
          </div>
        }
      >
        <RegisterFormContent />
      </Suspense>
    </div>
  );
}

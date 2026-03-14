import Link from 'next/link'
import { Phone, Mail, MapPin } from 'lucide-react'

export function Footer() {
  return (
    <footer className="border-t border-border bg-background pb-24 md:pb-8">
      <div className="container px-4 py-10">
        <div className="grid gap-8 md:grid-cols-4">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
                <span className="text-lg font-bold text-primary-foreground">M</span>
              </div>
              <span className="text-xl font-bold text-foreground">
                Maqui<span className="text-primary">Rent</span>
              </span>
            </Link>
            <p className="mt-4 text-sm text-muted-foreground">
              Plataforma de alquiler de maquinaria pesada que conecta 
              propietarios y contratistas en el Putumayo colombiano.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="mb-4 font-semibold text-foreground">Plataforma</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/catalogo" className="text-muted-foreground hover:text-primary">
                  Catalogo
                </Link>
              </li>
              <li>
                <Link href="/mapa" className="text-muted-foreground hover:text-primary">
                  Mapa
                </Link>
              </li>
              <li>
                <Link href="/como-funciona" className="text-muted-foreground hover:text-primary">
                  Como funciona
                </Link>
              </li>
              <li>
                <Link href="/publicar" className="text-muted-foreground hover:text-primary">
                  Publicar maquinaria
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="mb-4 font-semibold text-foreground">Legal</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/terminos" className="text-muted-foreground hover:text-primary">
                  Terminos y condiciones
                </Link>
              </li>
              <li>
                <Link href="/privacidad" className="text-muted-foreground hover:text-primary">
                  Politica de privacidad
                </Link>
              </li>
              <li>
                <Link href="/ayuda" className="text-muted-foreground hover:text-primary">
                  Centro de ayuda
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="mb-4 font-semibold text-foreground">Contacto</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2 text-muted-foreground">
                <Phone className="h-4 w-4" />
                <span>+57 312 456 7890</span>
              </li>
              <li className="flex items-center gap-2 text-muted-foreground">
                <Mail className="h-4 w-4" />
                <span>contacto@maquirent.co</span>
              </li>
              <li className="flex items-start gap-2 text-muted-foreground">
                <MapPin className="h-4 w-4 mt-0.5" />
                <span>Mocoa, Putumayo, Colombia</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-10 border-t border-border pt-6 text-center text-sm text-muted-foreground">
          <p>2024 MaquiRent. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  )
}

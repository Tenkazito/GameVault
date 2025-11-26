import { Mail, Phone, MapPin, Facebook, Instagram, Twitter } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-zinc-950 text-white border-t-4 border-red-600">
      <div className="container mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">

          {/* Columna 1 – Logo + descripción */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <img src="/LogoGV.PNG" alt="GameVault Logo" className="h-10"/>
              <h2 className="text-3xl font-black tracking-tighter">GAMEVAULT</h2>
            </div>
            <p className="text-gray-400 leading-relaxed max-w-xs">
              La tienda líder en videojuegos físicos y coleccionables en Colombia.
              Desde 2025 preservando la magia del cartucho y el disco.
            </p>
          </div>

          {/* Columna 2 – Enlaces rápidos */}
          <div>
            <h3 className="text-lg font-semibold mb-5 text-red-500">Navegación</h3>
            <ul className="space-y-3 text-gray-400">
              <li><a href="/" className="hover:text-white transition">Inicio</a></li>
              <li><a href="/catalog" className="hover:text-white transition">Catálogo</a></li>
              <li><a href="/about" className="hover:text-white transition">Sobre nosotros</a></li>
              <li><a href="/contact" className="hover:text-white transition">Contacto</a></li>
            </ul>
          </div>

          {/* Columna 3 – Contacto */}
          <div>
            <h3 className="text-lg font-semibold mb-5 text-red-500">Contáctanos</h3>
            <ul className="space-y-4 text-gray-400">
              <li className="flex items-center gap-3">
                <MapPin className="w-5 h-5" />
                <span>Cra 43A #1A Sur-150<br />Medellín, Antioquia</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5" />
                <span>+57 604 123 4567</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5" />
                <span>hola@gamevault.co</span>
              </li>
            </ul>
          </div>

          {/* Columna 4 – Redes + Newsletter */}
          <div>
            <h3 className="text-lg font-semibold mb-5 text-red-500">Síguenos</h3>
            <div className="flex gap-4 mb-6">
              <a href="#" className="bg-zinc-800 p-3 rounded-full hover:bg-red-600 transition">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="bg-zinc-800 p-3 rounded-full hover:bg-red-600 transition">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="bg-zinc-800 p-3 rounded-full hover:bg-red-600 transition">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
            <p className="text-sm text-gray-500">
              © 2025 GameVault Colombia S.A.S.<br />
              Todos los derechos reservados.
            </p>
          </div>
        </div>

        {/* Línea final sutil */}
        <div className="mt-12 pt-8 border-t border-zinc-800 text-center text-xs text-gray-500">
          <p>
            Desarrollado con pasión por coleccionistas, para coleccionistas.
          </p>
        </div>
      </div>
    </footer>
  );
}
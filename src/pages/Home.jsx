import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  ShoppingCart, 
  Truck, 
  ShieldCheck, 
  Clock,
} from "lucide-react";

export default function Home() {
  return (
    <>
      {/* HERO SECTION */}
      <section className="relative min-h-screen flex items-center justify-center bg-linear-to-br from-black via-zinc-900 to-black text-white overflow-hidden">
        <div className="absolute inset-0 bg-grid-white/5 bg-grid"></div>
        <div className="relative z-10 text-center px-6 max-w-7xl mx-auto">
          <h1 className="text-7xl md:text-9xl font-black tracking-tighter mb-6 bg-clip-text text-transparent bg-linear-to-r from-white to-red-600">
            GAMEVAULT
          </h1>
          <p className="text-2xl md:text-4xl font-light max-w-4xl mx-auto leading-relaxed mb-10">
            La tienda líder en videojuegos físicos y coleccionables en Colombia
          </p>
          <p className="text-xl md:text-2xl text-gray-300 mb-12">
            Cartuchos originales • Ediciones de colección • Consolas retro • Todo lo que un verdadero gamer merece
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center mb-16">
            <Button size="lg" className="text-xl px-12 py-8 bg-red-600 hover:bg-red-700">
              <a href="/catalog">Explorar Catálogo</a>
            </Button>
            <Button size="lg" variant="outline" className="text-xl px-12 py-8 border-white text-black hover:bg-white hover:text-black">
              Ver Ofertas del Mes
            </Button>
          </div>

          <div className="relative max-w-6xl mx-auto">
            <img 
              src="../../public/GAMES.PNG" 
              alt="Colección épica de videojuegos físicos" 
              className="rounded-3xl shadow-2xl border-8 border-red-600 w-full object-cover"
            />
            <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 bg-red-600 text-white px-8 py-3 rounded-full text-lg font-bold shadow-2xl">
              +15.000 títulos disponibles
            </div>
          </div>
          <br/>
          <br/>
          <br/>
        </div>
      </section>

      {/* SERVICIOS / FEATURES */}
      <section className="py-24 bg-zinc-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4">¿Por qué elegir GameVault?</h2>
            <p className="text-xl text-gray-600">Servicios pensados para verdaderos coleccionistas</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="text-center hover:shadow-xl transition border-2">
              <CardHeader>
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <ShoppingCart className="w-9 h-9 text-red-600" />
                </div>
                <CardTitle>Compra Directa</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  Juegos nuevos y usados en perfecto estado. Garantía de autenticidad en cada título.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-xl transition border-2">
              <CardHeader>
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Clock className="w-9 h-9 text-red-600" />
                </div>
                <CardTitle>Alquiler Premium</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  Juega los últimos lanzamientos sin comprarlos. Desde $15.000 por semana.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-xl transition border-2">
              <CardHeader>
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Truck className="w-9 h-9 text-red-600" />
                </div>
                <CardTitle>Envíos a Todo Colombia</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  Envío gratis en compras superiores a $300.000. Entrega en 24-48h en Medellín.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-xl transition border-2">
              <CardHeader>
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <ShieldCheck className="w-9 h-9 text-red-600" />
                </div>
                <CardTitle>Garantía Total</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  30 días de devolución. Si no te convence, te devolvemos tu dinero sin preguntas.
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* MEDIOS DE PAGO */}
      <section className="py-20 bg-black text-white">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-12">Medios de Pago Aceptados</h2>
          <div className="flex flex-wrap justify-center items-center gap-10 text-2xl">
            <Badge variant="secondary" className="text-lg px-8 py-4">Efectivo</Badge>
            <Badge variant="secondary" className="text-lg px-8 py-4">Tarjeta Débito</Badge>
            <Badge variant="secondary" className="text-lg px-8 py-4">Tarjeta Crédito</Badge>
            <Badge variant="secondary" className="text-lg px-8 py-4">Nequi</Badge>
            <Badge variant="secondary" className="text-lg px-8 py-4">Daviplata</Badge>
            <Badge variant="secondary" className="text-lg px-8 py-4">PSE</Badge>
            <Badge variant="secondary" className="text-lg px-8 py-4">PayPal</Badge>
          </div>
        </div>
      </section>

      {/* CALL TO ACTION FINAL */}
      <section className="py-24 bg-linear-to-r from-red-600 to-red-800 text-white">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-5xl font-black mb-6">¿Listo para vivir la experiencia GameVault?</h2>
          <p className="text-2xl mb-10 max-w-3xl mx-auto">
            Únete a miles de coleccionistas que ya confían en nosotros para preservar la verdadera esencia del gaming.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Button size="lg" variant="secondary" className="text-xl px-12 py-8">
              <a href="/catalog">Ir al Catálogo</a>
            </Button>
            <Button size="lg" variant="outline" className="text-xl px-12 py-8 border-white text-black hover:bg-white hover:text-red-600">
              Conocer Tienda Física
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const juegos = [
  { titulo: "The Legend of Zelda: Breath of the Wild", precio: "280.000", plataforma: "Switch" },
  { titulo: "Super Mario Odyssey", precio: "240.000", plataforma: "Switch" },
  { titulo: "God of War Ragnarök", precio: "220.000", plataforma: "PS5" },
  { titulo: "Elden Ring", precio: "260.000", plataforma: "PS5" },
  { titulo: "Hollow Knight", precio: "120.000", plataforma: "Switch" },
  { titulo: "Persona 5 Royal", precio: "250.000", plataforma: "PS4" },
];

export default function Catalog() {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-6">
        <h1 className="text-6xl font-bold text-center mb-4">Catálogo</h1>
        <p className="text-xl text-center text-gray-600 mb-12">Juegos físicos disponibles</p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {juegos.map((juego, i) => (
            <Card key={i} className="overflow-hidden hover:shadow-2xl transition">
              <CardHeader className="p-0">
                <div className="bg-gray-200 border-2 border-dashed rounded-t-xl w-full h-64" />
              </CardHeader>
              <CardContent className="pt-4">
                <h3 className="font-bold text-lg">{juego.titulo}</h3>
                <p className="text-sm text-gray-600">{juego.plataforma}</p>
              </CardContent>
              <CardFooter className="flex justify-between items-center">
                <span className="text-2xl font-bold text-red-600">${juego.precio}</span>
                <Button className="bg-red-600 hover:bg-red-700">Reservar</Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
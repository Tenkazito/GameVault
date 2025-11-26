import { Button } from "@/components/ui/button";

export default function Navbar() {
  return (
    <header className="bg-black text-white sticky top-0 z-50 border-b-4 border-red-600">
      <div className="container mx-auto px-6 py-5 flex justify-between items-center">
        <img src="/LogoGV.PNG" alt="GameVault Logo" className="h-10"/>
        <nav className="flex items-center gap-8">
          <a href="/" className="hover:text-red-500 transition">Inicio</a>
          <a href="/catalog" className="hover:text-red-500 transition">Catálogo</a>
          <Button asChild className="bg-red-600 hover:bg-red-700">
            <a href="/login">Login</a>
          </Button>
        </nav>
      </div>
    </header>
  );
}
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function Login() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-10">
        <h1 className="text-5xl font-bold text-center mb-10">LOGIN</h1>
        <form className="space-y-8">
          <div>
            <Label htmlFor="user">Usuario</Label>
            <Input id="user" placeholder="tu_usuario" className="mt-2" />
          </div>
          <div>
            <Label htmlFor="pass">Contraseña</Label>
            <Input id="pass" type="password" placeholder="••••••••" className="mt-2" />
          </div>
          <Button className="w-full text-xl py-7 bg-red-600 hover:bg-red-700">
            Iniciar Sesión
          </Button>
        </form>
        <div className="text-center mt-6 space-y-2 text-sm">
          <a href="#" className="text-blue-600 hover:underline">¿Olvidaste tu contraseña?</a>
          <p>
            <a href="#" className="text-blue-600 font-medium hover:underline">Crear cuenta</a>
          </p>
        </div>
      </div>
    </div>
  );
}
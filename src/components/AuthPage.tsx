import { useState } from 'react';
import { Dumbbell, Mail, Lock, User as UserIcon } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { User } from '../types';

interface AuthPageProps {
  mode: 'login' | 'register';
  onAuth: (user: User) => void;
  onToggleMode: () => void;
  onBack: () => void;
}

export default function AuthPage({ mode, onAuth, onToggleMode, onBack }: AuthPageProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (mode === 'register' && name.length < 2) {
      setError('El nombre debe tener al menos 2 caracteres');
      return;
    }

    if (!email.includes('@')) {
      setError('Por favor ingresá un email válido');
      return;
    }

    if (password.length < 8) {
      setError('La contraseña debe tener al menos 8 caracteres');
      return;
    }

    // Mock authentication - en producción esto sería una llamada al backend
    const user: User = {
      id: Date.now().toString(),
      name: mode === 'register' ? name : email.split('@')[0],
      email,
    };

    onAuth(user);
  };

  return (
    <div className="min-h-screen bg-[#F2F4F7] flex items-center justify-center px-4">
      <div className="bg-white rounded-2xl shadow-lg p-8 w-full max-w-md">
        {/* Logo */}
        <div className="flex items-center justify-center gap-2 mb-8">
          <Dumbbell className="w-10 h-10 text-[#57A0D3]" />
          <h2 className="text-[#57A0D3]">GymTracker</h2>
        </div>

        <h3 className="text-center mb-8">
          {mode === 'login' ? 'Bienvenido de nuevo' : 'Creá tu cuenta'}
        </h3>

        <form onSubmit={handleSubmit} className="space-y-6">
          {mode === 'register' && (
            <div className="space-y-2">
              <Label htmlFor="name">Nombre</Label>
              <div className="relative">
                <UserIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <Input
                  id="name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="pl-10 rounded-xl border-gray-300"
                  placeholder="Tu nombre"
                  required
                />
              </div>
            </div>
          )}

          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="pl-10 rounded-xl border-gray-300"
                placeholder="tu@email.com"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="password">Contraseña</Label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="pl-10 rounded-xl border-gray-300"
                placeholder="Mínimo 8 caracteres"
                required
              />
            </div>
          </div>

          {error && (
            <div className="bg-[#E26B6B]/10 border border-[#E26B6B] text-[#E26B6B] rounded-xl px-4 py-3">
              {error}
            </div>
          )}

          <Button
            type="submit"
            className="w-full bg-[#57A0D3] hover:bg-[#4186b8] text-white py-6 rounded-xl"
          >
            {mode === 'login' ? 'Iniciar Sesión' : 'Crear Cuenta'}
          </Button>
        </form>

        <div className="mt-6 text-center">
          <button
            onClick={onToggleMode}
            className="text-[#57A0D3] hover:underline"
          >
            {mode === 'login' 
              ? '¿No tenés cuenta? Registrate' 
              : '¿Ya tenés cuenta? Iniciá sesión'}
          </button>
        </div>

        <div className="mt-4 text-center">
          <button
            onClick={onBack}
            className="text-gray-500 hover:text-gray-700"
          >
            ← Volver
          </button>
        </div>
      </div>
    </div>
  );
}

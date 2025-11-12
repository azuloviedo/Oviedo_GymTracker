import { Dumbbell, TrendingUp, Target, Trophy } from 'lucide-react';
import { Button } from './ui/button';

interface LandingPageProps {
  onNavigate: (page: 'login' | 'register') => void;
}

export default function LandingPage({ onNavigate }: LandingPageProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#57A0D3] to-[#4186b8]">
      <div className="container mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-6">
            <Dumbbell className="w-12 h-12 text-white" />
            <h1 className="text-white">GymTracker</h1>
          </div>
          <p className="text-white/90 text-xl max-w-2xl mx-auto">
            Registrá tus entrenamientos, visualizá tu progreso y alcanzá tus objetivos
          </p>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-20">
          <Button 
            onClick={() => onNavigate('login')}
            className="bg-white text-[#57A0D3] hover:bg-white/90 px-8 py-6 text-lg rounded-xl"
          >
            Iniciar Sesión
          </Button>
          <Button 
            onClick={() => onNavigate('register')}
            className="bg-[#70C28A] hover:bg-[#5da876] text-white px-8 py-6 text-lg rounded-xl"
          >
            Registrarse
          </Button>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 text-center">
            <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Target className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-white mb-3">Registrá tus entrenamientos</h3>
            <p className="text-white/80">
              Cargá series, repeticiones y peso de forma rápida y sencilla
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 text-center">
            <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <TrendingUp className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-white mb-3">Visualizá tu progreso</h3>
            <p className="text-white/80">
              Gráficos claros que muestran tu evolución semana a semana
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 text-center">
            <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Trophy className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-white mb-3">Superá tus récords</h3>
            <p className="text-white/80">
              Seguí tus récords personales y mantené la motivación alta
            </p>
          </div>
        </div>

        {/* Motivational Quote */}
        <div className="text-center mt-20">
          <p className="text-white text-2xl italic">
            "El único entrenamiento malo es el que no hiciste"
          </p>
        </div>
      </div>
    </div>
  );
}

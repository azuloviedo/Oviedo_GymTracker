import { Plus, TrendingUp, Calendar, Award } from 'lucide-react';
import { Button } from './ui/button';
import { User, Workout } from '../types';
import { motion } from 'motion/react';

interface DashboardProps {
  user: User;
  workouts: Workout[];
  onNavigate: (page: string) => void;
}

export default function Dashboard({ user, workouts, onNavigate }: DashboardProps) {
  const thisWeekWorkouts = workouts.filter(w => {
    const workoutDate = new Date(w.date);
    const today = new Date();
    const weekAgo = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000);
    return workoutDate >= weekAgo && workoutDate <= today;
  }).length;

  const totalVolume = workouts.reduce((sum, w) => sum + w.totalVolume, 0);
  
  const recentWorkouts = [...workouts]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 3);

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="mb-2">¡Hola, {user.name}! 👋</h2>
        <p className="text-gray-600">
          Listo para entrenar hoy? Registrá tu sesión y seguí progresando
        </p>
      </motion.div>

      {/* CTA Button */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        <Button
          onClick={() => onNavigate('load-workout')}
          className="w-full sm:w-auto bg-[#57A0D3] hover:bg-[#4186b8] text-white px-8 py-6 text-lg rounded-xl flex items-center gap-3"
        >
          <Plus className="w-6 h-6" />
          Cargar Entrenamiento
        </Button>
      </motion.div>

      {/* Stats Cards */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="grid sm:grid-cols-3 gap-4"
      >
        <div className="bg-gradient-to-br from-[#57A0D3] to-[#4186b8] rounded-2xl p-6 text-white">
          <div className="flex items-center gap-3 mb-2">
            <Calendar className="w-5 h-5" />
            <p>Esta Semana</p>
          </div>
          <p className="text-3xl">{thisWeekWorkouts}</p>
          <p className="text-sm text-white/80">entrenamientos</p>
        </div>

        <div className="bg-gradient-to-br from-[#70C28A] to-[#5da876] rounded-2xl p-6 text-white">
          <div className="flex items-center gap-3 mb-2">
            <TrendingUp className="w-5 h-5" />
            <p>Total</p>
          </div>
          <p className="text-3xl">{workouts.length}</p>
          <p className="text-sm text-white/80">entrenamientos</p>
        </div>

        <div className="bg-gradient-to-br from-[#FFC857] to-[#e6b34f] rounded-2xl p-6 text-white">
          <div className="flex items-center gap-3 mb-2">
            <Award className="w-5 h-5" />
            <p>Volumen Total</p>
          </div>
          <p className="text-3xl">{totalVolume.toFixed(0)}</p>
          <p className="text-sm text-white/80">kg levantados</p>
        </div>
      </motion.div>

      {/* Recent Workouts */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="bg-white rounded-2xl p-6 border border-gray-200"
      >
        <div className="flex items-center justify-between mb-6">
          <h3>Entrenamientos Recientes</h3>
          <Button
            onClick={() => onNavigate('history')}
            variant="ghost"
            className="text-[#57A0D3] hover:text-[#4186b8]"
          >
            Ver todos →
          </Button>
        </div>

        {recentWorkouts.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500 mb-4">Todavía no registraste ningún entrenamiento</p>
            <Button
              onClick={() => onNavigate('load-workout')}
              className="bg-[#57A0D3] hover:bg-[#4186b8] text-white"
            >
              Comenzar ahora
            </Button>
          </div>
        ) : (
          <div className="space-y-3">
            {recentWorkouts.map((workout) => (
              <div
                key={workout.id}
                className="flex items-center justify-between p-4 bg-[#F2F4F7] rounded-xl hover:bg-gray-200 transition-colors cursor-pointer"
                onClick={() => onNavigate('history')}
              >
                <div>
                  <p className="mb-1">
                    {new Date(workout.date).toLocaleDateString('es-AR', {
                      weekday: 'long',
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </p>
                  <p className="text-sm text-gray-600">
                    {workout.exercises.length} ejercicio{workout.exercises.length !== 1 ? 's' : ''}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-[#57A0D3]">{workout.totalVolume.toFixed(0)} kg</p>
                  <p className="text-xs text-gray-500">volumen</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </motion.div>

      {/* Motivational Section */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="bg-gradient-to-r from-[#57A0D3] to-[#70C28A] rounded-2xl p-8 text-center text-white"
      >
        <p className="text-2xl mb-2">💪</p>
        <p className="text-xl">
          "La disciplina es hacer lo que tenés que hacer, incluso cuando no querés hacerlo"
        </p>
      </motion.div>
    </div>
  );
}

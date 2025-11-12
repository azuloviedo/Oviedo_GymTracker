import { useMemo } from 'react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { Trophy, Calendar, TrendingUp, Award } from 'lucide-react';
import { WorkoutWithDetails, Exercise } from '../types';
import { motion } from 'motion/react';

interface StatisticsProps {
  workouts: WorkoutWithDetails[];
  exercises: Exercise[];
}

export default function Statistics({ workouts, exercises }: StatisticsProps) {
  // Calculate weekly volume
  const weeklyData = useMemo(() => {
    const weeks: { [key: string]: number } = {};
    
    workouts.forEach(workout => {
      const date = new Date(workout.date);
      const weekStart = new Date(date);
      weekStart.setDate(date.getDate() - date.getDay());
      const weekKey = weekStart.toISOString().split('T')[0];
      
      weeks[weekKey] = (weeks[weekKey] || 0) + workout.totalVolume;
    });

    return Object.entries(weeks)
      .map(([date, volume]) => ({
        week: new Date(date).toLocaleDateString('es-AR', { month: 'short', day: 'numeric' }),
        volume: parseFloat(volume.toFixed(0)),
      }))
      .sort((a, b) => new Date(a.week).getTime() - new Date(b.week).getTime())
      .slice(-8); // Last 8 weeks
  }, [workouts]);

  // Calculate exercise progression (top 5 exercises)
  const exerciseProgressionData = useMemo(() => {
    const exerciseData: { [key: string]: { name: string; maxWeight: number; count: number } } = {};

    workouts.forEach(workout => {
      workout.exercises.forEach(ex => {
        const maxWeight = Math.max(...ex.sets.map(s => s.weight));
        
        if (!exerciseData[ex.exercise.id]) {
          exerciseData[ex.exercise.id] = {
            name: ex.exercise.name,
            maxWeight: maxWeight,
            count: 1,
          };
        } else {
          exerciseData[ex.exercise.id].maxWeight = Math.max(
            exerciseData[ex.exercise.id].maxWeight,
            maxWeight
          );
          exerciseData[ex.exercise.id].count++;
        }
      });
    });

    return Object.values(exerciseData)
      .sort((a, b) => b.count - a.count)
      .slice(0, 5)
      .map(ex => ({
        name: ex.name.length > 15 ? ex.name.substring(0, 15) + '...' : ex.name,
        peso: ex.maxWeight,
      }));
  }, [workouts]);

  // Calculate KPIs
  const kpis = useMemo(() => {
    const today = new Date();
    const weekAgo = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000);
    
    const thisWeekWorkouts = workouts.filter(w => 
      new Date(w.date) >= weekAgo && new Date(w.date) <= today
    );

    const totalVolume = workouts.reduce((sum, w) => sum + w.totalVolume, 0);
    
    // Personal records by exercise
    const personalRecords: { [key: string]: { name: string; weight: number } } = {};
    workouts.forEach(workout => {
      workout.exercises.forEach(ex => {
        const maxWeight = Math.max(...ex.sets.map(s => s.weight));
        if (!personalRecords[ex.exercise.id] || maxWeight > personalRecords[ex.exercise.id].weight) {
          personalRecords[ex.exercise.id] = {
            name: ex.exercise.name,
            weight: maxWeight,
          };
        }
      });
    });

    const topRecord = Object.values(personalRecords).sort((a, b) => b.weight - a.weight)[0];

    return {
      thisWeekWorkouts: thisWeekWorkouts.length,
      totalWorkouts: workouts.length,
      totalVolume: totalVolume.toFixed(0),
      topRecord: topRecord,
    };
  }, [workouts]);

  if (workouts.length === 0) {
    return (
      <div className="space-y-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h2 className="mb-2">Estadísticas</h2>
          <p className="text-gray-600">Visualizá tu progreso y rendimiento</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center py-20 bg-[#F2F4F7] rounded-2xl"
        >
          <TrendingUp className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-gray-600 mb-2">Sin datos todavía</h3>
          <p className="text-gray-500">
            Registrá algunos entrenamientos para ver tus estadísticas
          </p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h2 className="mb-2">Estadísticas</h2>
        <p className="text-gray-600">Visualizá tu progreso y rendimiento</p>
      </motion.div>

      {/* KPI Cards */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-gradient-to-br from-[#57A0D3] to-[#4186b8] rounded-2xl p-6 text-white"
        >
          <div className="flex items-center gap-3 mb-2">
            <Calendar className="w-5 h-5" />
            <p>Esta Semana</p>
          </div>
          <p className="text-3xl mb-1">{kpis.thisWeekWorkouts}</p>
          <p className="text-sm text-white/80">entrenamientos</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="bg-gradient-to-br from-[#70C28A] to-[#5da876] rounded-2xl p-6 text-white"
        >
          <div className="flex items-center gap-3 mb-2">
            <TrendingUp className="w-5 h-5" />
            <p>Total</p>
          </div>
          <p className="text-3xl mb-1">{kpis.totalWorkouts}</p>
          <p className="text-sm text-white/80">entrenamientos</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-gradient-to-br from-[#FFC857] to-[#e6b34f] rounded-2xl p-6 text-white"
        >
          <div className="flex items-center gap-3 mb-2">
            <Award className="w-5 h-5" />
            <p>Volumen Total</p>
          </div>
          <p className="text-3xl mb-1">{kpis.totalVolume}</p>
          <p className="text-sm text-white/80">kg levantados</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="bg-gradient-to-br from-[#E26B6B] to-[#d15555] rounded-2xl p-6 text-white"
        >
          <div className="flex items-center gap-3 mb-2">
            <Trophy className="w-5 h-5" />
            <p>Récord Personal</p>
          </div>
          {kpis.topRecord ? (
            <>
              <p className="text-3xl mb-1">{kpis.topRecord.weight} kg</p>
              <p className="text-sm text-white/80 truncate">{kpis.topRecord.name}</p>
            </>
          ) : (
            <p className="text-sm text-white/80">Sin récords</p>
          )}
        </motion.div>
      </div>

      {/* Weekly Volume Chart */}
      {weeklyData.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-2xl p-6 border border-gray-200"
        >
          <h3 className="mb-6">Volumen Semanal</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={weeklyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F2F4F7" />
              <XAxis 
                dataKey="week" 
                stroke="#9CA3AF"
                style={{ fontSize: '12px' }}
              />
              <YAxis 
                stroke="#9CA3AF"
                style={{ fontSize: '12px' }}
              />
              <Tooltip 
                contentStyle={{
                  backgroundColor: 'white',
                  border: '1px solid #E5E7EB',
                  borderRadius: '0.75rem',
                  padding: '12px',
                }}
                labelStyle={{ color: '#374151', marginBottom: '4px' }}
              />
              <Line 
                type="monotone" 
                dataKey="volume" 
                stroke="#57A0D3" 
                strokeWidth={3}
                dot={{ fill: '#57A0D3', r: 5 }}
                activeDot={{ r: 7 }}
                name="Volumen (kg)"
              />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>
      )}

      {/* Exercise Max Weight Chart */}
      {exerciseProgressionData.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="bg-white rounded-2xl p-6 border border-gray-200"
        >
          <h3 className="mb-6">Récords por Ejercicio (Top 5)</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={exerciseProgressionData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F2F4F7" />
              <XAxis 
                dataKey="name" 
                stroke="#9CA3AF"
                style={{ fontSize: '12px' }}
              />
              <YAxis 
                stroke="#9CA3AF"
                style={{ fontSize: '12px' }}
              />
              <Tooltip 
                contentStyle={{
                  backgroundColor: 'white',
                  border: '1px solid #E5E7EB',
                  borderRadius: '0.75rem',
                  padding: '12px',
                }}
                labelStyle={{ color: '#374151', marginBottom: '4px' }}
              />
              <Bar 
                dataKey="peso" 
                fill="#70C28A" 
                radius={[8, 8, 0, 0]}
                name="Peso máximo (kg)"
              />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>
      )}

      {/* Motivational Message */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-gradient-to-r from-[#57A0D3] to-[#70C28A] rounded-2xl p-8 text-center text-white"
      >
        <Trophy className="w-12 h-12 mx-auto mb-4" />
        <p className="text-xl">
          {kpis.totalWorkouts >= 10 
            ? '¡Increíble progreso! Seguí así 🔥' 
            : '¡Buen comienzo! Cada entrenamiento cuenta 💪'}
        </p>
      </motion.div>
    </div>
  );
}

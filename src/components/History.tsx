import { useState } from 'react';
import { Edit, Trash2, Calendar, TrendingUp, ChevronDown, ChevronUp } from 'lucide-react';
import { Button } from './ui/button';
import { WorkoutWithDetails, Workout } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { toast } from 'sonner@2.0.3';

interface HistoryProps {
  workouts: WorkoutWithDetails[];
  onEdit: (workout: Workout) => void;
  onDelete: (workoutId: string) => void;
}

export default function History({ workouts, onEdit, onDelete }: HistoryProps) {
  const [expandedWorkout, setExpandedWorkout] = useState<string | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

  const sortedWorkouts = [...workouts].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  const handleDelete = (workoutId: string) => {
    onDelete(workoutId);
    setDeleteConfirm(null);
    toast.success('Entrenamiento eliminado');
  };

  const toggleExpand = (workoutId: string) => {
    setExpandedWorkout(expandedWorkout === workoutId ? null : workoutId);
  };

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h2 className="mb-2">Historial de Entrenamientos</h2>
        <p className="text-gray-600">
          Revisá, editá o eliminá tus entrenamientos anteriores
        </p>
      </motion.div>

      {sortedWorkouts.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center py-20 bg-[#F2F4F7] rounded-2xl"
        >
          <Calendar className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-gray-600 mb-2">No hay entrenamientos registrados</h3>
          <p className="text-gray-500">Comenzá a registrar tus entrenamientos para verlos aquí</p>
        </motion.div>
      ) : (
        <div className="space-y-4">
          {sortedWorkouts.map((workout, index) => {
            const isExpanded = expandedWorkout === workout.id;
            const isDeleting = deleteConfirm === workout.id;

            return (
              <motion.div
                key={workout.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="bg-white border border-gray-200 rounded-2xl overflow-hidden"
              >
                {/* Workout Header */}
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <h4 className="mb-1">
                        {new Date(workout.date).toLocaleDateString('es-AR', {
                          weekday: 'long',
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric',
                        })}
                      </h4>
                      <div className="flex items-center gap-4 text-sm text-gray-600">
                        <span className="flex items-center gap-1">
                          <TrendingUp className="w-4 h-4" />
                          {workout.exercises.length} ejercicio{workout.exercises.length !== 1 ? 's' : ''}
                        </span>
                        <span className="text-[#57A0D3]">
                          {workout.totalVolume.toFixed(0)} kg
                        </span>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Button
                        onClick={() => {
                          const simpleWorkout: Workout = {
                            id: workout.id,
                            userId: workout.userId,
                            date: workout.date,
                            totalVolume: workout.totalVolume,
                            exercises: workout.exercises.map(ex => ({
                              exerciseId: ex.exercise.id,
                              sets: ex.sets
                            }))
                          };
                          onEdit(simpleWorkout);
                        }}
                        size="sm"
                        variant="outline"
                        className="rounded-lg text-[#57A0D3] border-[#57A0D3] hover:bg-[#57A0D3] hover:text-white"
                      >
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button
                        onClick={() => setDeleteConfirm(workout.id)}
                        size="sm"
                        variant="outline"
                        className="rounded-lg text-[#E26B6B] border-[#E26B6B] hover:bg-[#E26B6B] hover:text-white"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>

                  {/* Delete Confirmation */}
                  <AnimatePresence>
                    {isDeleting && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="bg-red-50 border border-[#E26B6B] rounded-xl p-4 mb-4"
                      >
                        <p className="text-[#E26B6B] mb-3">
                          ¿Estás seguro que querés eliminar este entrenamiento?
                        </p>
                        <div className="flex gap-2">
                          <Button
                            onClick={() => handleDelete(workout.id)}
                            size="sm"
                            className="bg-[#E26B6B] hover:bg-red-600 text-white rounded-lg"
                          >
                            Sí, eliminar
                          </Button>
                          <Button
                            onClick={() => setDeleteConfirm(null)}
                            size="sm"
                            variant="outline"
                            className="rounded-lg"
                          >
                            Cancelar
                          </Button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Toggle Details Button */}
                  <button
                    onClick={() => toggleExpand(workout.id)}
                    className="flex items-center gap-2 text-[#57A0D3] hover:text-[#4186b8] transition-colors"
                  >
                    {isExpanded ? (
                      <>
                        <ChevronUp className="w-4 h-4" />
                        Ocultar detalles
                      </>
                    ) : (
                      <>
                        <ChevronDown className="w-4 h-4" />
                        Ver detalles
                      </>
                    )}
                  </button>
                </div>

                {/* Workout Details */}
                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="border-t border-gray-200 bg-[#F2F4F7]"
                    >
                      <div className="p-6 space-y-4">
                        {workout.exercises.map((ex, exIndex) => (
                          <div key={exIndex} className="bg-white rounded-xl p-4">
                            <h4 className="mb-3 text-[#57A0D3]">{ex.exercise.name}</h4>
                            <div className="space-y-2">
                              {ex.sets.map((set, setIndex) => (
                                <div
                                  key={set.id}
                                  className="flex items-center gap-4 text-sm"
                                >
                                  <span className="w-16 text-gray-600">Serie {setIndex + 1}</span>
                                  <span className="flex-1">
                                    {set.reps} reps × {set.weight} kg
                                  </span>
                                  <span className="text-gray-500">
                                    = {(set.reps * set.weight).toFixed(1)} kg
                                  </span>
                                </div>
                              ))}
                            </div>
                            <div className="mt-3 pt-3 border-t border-gray-200">
                              <p className="text-sm text-gray-600">
                                Volumen total:{' '}
                                <span className="text-[#57A0D3]">
                                  {ex.sets
                                    .reduce((sum, set) => sum + set.reps * set.weight, 0)
                                    .toFixed(1)}{' '}
                                  kg
                                </span>
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
}

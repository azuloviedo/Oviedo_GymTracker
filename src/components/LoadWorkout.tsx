import { useState } from 'react';
import { Plus, Trash2, Save, X } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import AddExerciseModal from './AddExerciseModal';
import { Exercise, Workout, WorkoutExercise, Set } from '../types';
import { motion } from 'motion/react';
import { toast } from 'sonner@2.0.3';
import { MOTIVATIONAL_MESSAGES } from '../lib/mock-data';

interface LoadWorkoutProps {
  exercises: Exercise[];
  onSave: (workout: Workout) => void;
  onCancel: () => void;
  onAddExercise: (exercise: Exercise) => void;
  userId: string;
  editingWorkout?: Workout;
}

interface WorkoutFormExercise {
  exerciseId: string;
  sets: Set[];
}

export default function LoadWorkout({ 
  exercises, 
  onSave, 
  onCancel, 
  onAddExercise, 
  userId,
  editingWorkout 
}: LoadWorkoutProps) {
  const [date, setDate] = useState(
    editingWorkout?.date || new Date().toISOString().split('T')[0]
  );
  const [workoutExercises, setWorkoutExercises] = useState<WorkoutFormExercise[]>(
    editingWorkout?.exercises || []
  );
  const [showAddExerciseModal, setShowAddExerciseModal] = useState(false);

  const addExercise = () => {
    setWorkoutExercises([
      ...workoutExercises,
      {
        exerciseId: '',
        sets: [{ id: Date.now().toString(), reps: 0, weight: 0 }],
      },
    ]);
  };

  const removeExercise = (index: number) => {
    setWorkoutExercises(workoutExercises.filter((_, i) => i !== index));
  };

  const updateExercise = (index: number, exerciseId: string) => {
    const updated = [...workoutExercises];
    updated[index].exerciseId = exerciseId;
    setWorkoutExercises(updated);
  };

  const addSet = (exerciseIndex: number) => {
    const updated = [...workoutExercises];
    updated[exerciseIndex].sets.push({
      id: Date.now().toString(),
      reps: 0,
      weight: 0,
    });
    setWorkoutExercises(updated);
  };

  const removeSet = (exerciseIndex: number, setIndex: number) => {
    const updated = [...workoutExercises];
    updated[exerciseIndex].sets = updated[exerciseIndex].sets.filter((_, i) => i !== setIndex);
    setWorkoutExercises(updated);
  };

  const updateSet = (
    exerciseIndex: number,
    setIndex: number,
    field: 'reps' | 'weight',
    value: number
  ) => {
    const updated = [...workoutExercises];
    updated[exerciseIndex].sets[setIndex][field] = value;
    setWorkoutExercises(updated);
  };

  const calculateTotalVolume = (): number => {
    return workoutExercises.reduce((total, exercise) => {
      return (
        total +
        exercise.sets.reduce((setTotal, set) => setTotal + set.reps * set.weight, 0)
      );
    }, 0);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (workoutExercises.length === 0) {
      toast.error('Agregá al menos un ejercicio');
      return;
    }

    if (workoutExercises.some((ex) => !ex.exerciseId)) {
      toast.error('Seleccioná un ejercicio para todas las entradas');
      return;
    }

    const workout: Workout = {
      id: editingWorkout?.id || Date.now().toString(),
      userId,
      date,
      exercises: workoutExercises,
      totalVolume: calculateTotalVolume(),
    };

    onSave(workout);
    
    const randomMessage = MOTIVATIONAL_MESSAGES[Math.floor(Math.random() * MOTIVATIONAL_MESSAGES.length)];
    toast.success(randomMessage);
  };

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="flex items-center justify-between mb-6">
          <h2>{editingWorkout ? 'Editar Entrenamiento' : 'Cargar Entrenamiento'}</h2>
          <Button
            onClick={onCancel}
            variant="ghost"
            className="text-gray-500 hover:text-gray-700"
          >
            <X className="w-5 h-5" />
          </Button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Date */}
          <div className="space-y-2">
            <Label htmlFor="workout-date">Fecha del Entrenamiento</Label>
            <Input
              id="workout-date"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="rounded-xl"
              required
            />
          </div>

          {/* Exercises */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <Label>Ejercicios</Label>
              <div className="flex gap-2">
                <Button
                  type="button"
                  onClick={() => setShowAddExerciseModal(true)}
                  variant="outline"
                  className="rounded-xl text-[#57A0D3] border-[#57A0D3]"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Nuevo Ejercicio
                </Button>
                <Button
                  type="button"
                  onClick={addExercise}
                  className="bg-[#57A0D3] hover:bg-[#4186b8] text-white rounded-xl"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Agregar Ejercicio
                </Button>
              </div>
            </div>

            {workoutExercises.length === 0 ? (
              <div className="text-center py-12 bg-[#F2F4F7] rounded-2xl">
                <p className="text-gray-500 mb-4">No hay ejercicios agregados</p>
                <Button
                  type="button"
                  onClick={addExercise}
                  className="bg-[#57A0D3] hover:bg-[#4186b8] text-white"
                >
                  Agregar tu primer ejercicio
                </Button>
              </div>
            ) : (
              <div className="space-y-6">
                {workoutExercises.map((exercise, exerciseIndex) => (
                  <motion.div
                    key={exerciseIndex}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="bg-[#F2F4F7] rounded-2xl p-6 space-y-4"
                  >
                    <div className="flex items-start gap-4">
                      <div className="flex-1">
                        <Select
                          value={exercise.exerciseId}
                          onValueChange={(value) => updateExercise(exerciseIndex, value)}
                          required
                        >
                          <SelectTrigger className="rounded-xl bg-white">
                            <SelectValue placeholder="Seleccioná un ejercicio" />
                          </SelectTrigger>
                          <SelectContent>
                            {exercises.map((ex) => (
                              <SelectItem key={ex.id} value={ex.id}>
                                {ex.name} - {ex.muscleGroup}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <Button
                        type="button"
                        onClick={() => removeExercise(exerciseIndex)}
                        variant="ghost"
                        className="text-[#E26B6B] hover:bg-red-50"
                      >
                        <Trash2 className="w-5 h-5" />
                      </Button>
                    </div>

                    {/* Sets */}
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <Label className="text-sm">Series</Label>
                        <Button
                          type="button"
                          onClick={() => addSet(exerciseIndex)}
                          size="sm"
                          variant="outline"
                          className="rounded-lg"
                        >
                          <Plus className="w-4 h-4 mr-1" />
                          Agregar Serie
                        </Button>
                      </div>

                      {exercise.sets.map((set, setIndex) => (
                        <div key={set.id} className="flex items-center gap-3">
                          <div className="w-12 h-10 bg-white rounded-lg flex items-center justify-center">
                            <span className="text-sm text-gray-600">{setIndex + 1}</span>
                          </div>
                          <div className="flex-1">
                            <Input
                              type="number"
                              min="0"
                              value={set.reps || ''}
                              onChange={(e) =>
                                updateSet(
                                  exerciseIndex,
                                  setIndex,
                                  'reps',
                                  parseInt(e.target.value) || 0
                                )
                              }
                              placeholder="Reps"
                              className="rounded-lg bg-white"
                              required
                            />
                          </div>
                          <div className="flex-1">
                            <Input
                              type="number"
                              min="0"
                              step="0.5"
                              value={set.weight || ''}
                              onChange={(e) =>
                                updateSet(
                                  exerciseIndex,
                                  setIndex,
                                  'weight',
                                  parseFloat(e.target.value) || 0
                                )
                              }
                              placeholder="Peso (kg)"
                              className="rounded-lg bg-white"
                              required
                            />
                          </div>
                          <Button
                            type="button"
                            onClick={() => removeSet(exerciseIndex, setIndex)}
                            variant="ghost"
                            size="sm"
                            className="text-gray-400 hover:text-[#E26B6B]"
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>

          {/* Volume Summary */}
          {workoutExercises.length > 0 && (
            <div className="bg-gradient-to-r from-[#57A0D3] to-[#70C28A] rounded-2xl p-6 text-white">
              <p className="text-sm text-white/80 mb-1">Volumen Total</p>
              <p className="text-3xl">{calculateTotalVolume().toFixed(1)} kg</p>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex gap-4">
            <Button
              type="button"
              onClick={onCancel}
              variant="outline"
              className="flex-1 rounded-xl"
            >
              Cancelar
            </Button>
            <Button
              type="submit"
              className="flex-1 bg-[#70C28A] hover:bg-[#5da876] text-white rounded-xl"
            >
              <Save className="w-5 h-5 mr-2" />
              {editingWorkout ? 'Guardar Cambios' : 'Guardar Entrenamiento'}
            </Button>
          </div>
        </form>
      </motion.div>

      {showAddExerciseModal && (
        <AddExerciseModal
          onClose={() => setShowAddExerciseModal(false)}
          onAdd={onAddExercise}
        />
      )}
    </div>
  );
}

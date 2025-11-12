import { Exercise } from '../types';

export const MOCK_EXERCISES: Exercise[] = [
  { id: '1', name: 'Press de Banca', description: 'Ejercicio de pecho con barra', muscleGroup: 'Pecho' },
  { id: '2', name: 'Sentadilla', description: 'Ejercicio compuesto de piernas', muscleGroup: 'Piernas' },
  { id: '3', name: 'Peso Muerto', description: 'Ejercicio compuesto de espalda y piernas', muscleGroup: 'Espalda' },
  { id: '4', name: 'Press Militar', description: 'Ejercicio de hombros con barra', muscleGroup: 'Hombros' },
  { id: '5', name: 'Dominadas', description: 'Ejercicio de espalda con peso corporal', muscleGroup: 'Espalda' },
  { id: '6', name: 'Curl de Bíceps', description: 'Ejercicio de bíceps con barra o mancuernas', muscleGroup: 'Brazos' },
  { id: '7', name: 'Extensión de Tríceps', description: 'Ejercicio de tríceps', muscleGroup: 'Brazos' },
  { id: '8', name: 'Remo con Barra', description: 'Ejercicio de espalda', muscleGroup: 'Espalda' },
  { id: '9', name: 'Prensa de Piernas', description: 'Ejercicio de piernas en máquina', muscleGroup: 'Piernas' },
  { id: '10', name: 'Elevaciones Laterales', description: 'Ejercicio de hombros', muscleGroup: 'Hombros' },
];

export const MUSCLE_GROUPS = [
  'Pecho',
  'Espalda',
  'Piernas',
  'Hombros',
  'Brazos',
  'Core',
  'Cardio'
];

export const MOTIVATIONAL_MESSAGES = [
  '¡Entrenamiento guardado con éxito! 💪',
  '¡Excelente trabajo! Sigue así 🔥',
  '¡Un paso más cerca de tus objetivos! ⚡',
  '¡Progreso registrado! Keep pushing 💯',
  '¡Bien hecho! Tu esfuerzo vale la pena 🎯'
];

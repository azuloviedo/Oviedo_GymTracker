import { User, Workout, Exercise } from '../types';
import { MOCK_EXERCISES } from './mock-data';

const STORAGE_KEYS = {
  USER: 'gymtracker_user',
  WORKOUTS: 'gymtracker_workouts',
  EXERCISES: 'gymtracker_exercises',
};

// User management
export const saveUser = (user: User) => {
  localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
};

export const getUser = (): User | null => {
  const data = localStorage.getItem(STORAGE_KEYS.USER);
  return data ? JSON.parse(data) : null;
};

export const clearUser = () => {
  localStorage.removeItem(STORAGE_KEYS.USER);
};

// Workouts management
export const saveWorkout = (workout: Workout) => {
  const workouts = getWorkouts();
  workouts.push(workout);
  localStorage.setItem(STORAGE_KEYS.WORKOUTS, JSON.stringify(workouts));
};

export const getWorkouts = (): Workout[] => {
  const data = localStorage.getItem(STORAGE_KEYS.WORKOUTS);
  return data ? JSON.parse(data) : [];
};

export const updateWorkout = (workoutId: string, updatedWorkout: Workout) => {
  const workouts = getWorkouts();
  const index = workouts.findIndex(w => w.id === workoutId);
  if (index !== -1) {
    workouts[index] = updatedWorkout;
    localStorage.setItem(STORAGE_KEYS.WORKOUTS, JSON.stringify(workouts));
  }
};

export const deleteWorkout = (workoutId: string) => {
  const workouts = getWorkouts();
  const filtered = workouts.filter(w => w.id !== workoutId);
  localStorage.setItem(STORAGE_KEYS.WORKOUTS, JSON.stringify(filtered));
};

// Exercises management
export const initializeExercises = () => {
  const existing = localStorage.getItem(STORAGE_KEYS.EXERCISES);
  if (!existing) {
    localStorage.setItem(STORAGE_KEYS.EXERCISES, JSON.stringify(MOCK_EXERCISES));
  }
};

export const getExercises = (): Exercise[] => {
  const data = localStorage.getItem(STORAGE_KEYS.EXERCISES);
  return data ? JSON.parse(data) : MOCK_EXERCISES;
};

export const addExercise = (exercise: Exercise) => {
  const exercises = getExercises();
  exercises.push(exercise);
  localStorage.setItem(STORAGE_KEYS.EXERCISES, JSON.stringify(exercises));
};

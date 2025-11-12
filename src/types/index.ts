export interface User {
  id: string;
  name: string;
  email: string;
}

export interface Exercise {
  id: string;
  name: string;
  description?: string;
  muscleGroup: string;
}

export interface Set {
  id: string;
  reps: number;
  weight: number;
}

export interface WorkoutExercise {
  exerciseId: string;
  sets: Set[];
}

export interface Workout {
  id: string;
  userId: string;
  date: string;
  exercises: WorkoutExercise[];
  totalVolume: number;
}

export interface WorkoutWithDetails extends Omit<Workout, 'exercises'> {
  exercises: {
    exercise: Exercise;
    sets: Set[];
  }[];
}

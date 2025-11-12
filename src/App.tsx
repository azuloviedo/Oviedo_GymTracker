import { useEffect, useState } from 'react';
import { Toaster } from './components/ui/sonner';
import LandingPage from './components/LandingPage';
import AuthPage from './components/AuthPage';
import Navbar from './components/Navbar';
import Dashboard from './components/Dashboard';
import LoadWorkout from './components/LoadWorkout';
import History from './components/History';
import Statistics from './components/Statistics';
import { User, Workout, Exercise, WorkoutWithDetails } from './types';
import {
  saveUser,
  getUser,
  clearUser,
  saveWorkout,
  getWorkouts,
  updateWorkout,
  deleteWorkout,
  initializeExercises,
  getExercises,
  addExercise,
} from './lib/storage';

type Page = 'landing' | 'login' | 'register' | 'dashboard' | 'load-workout' | 'history' | 'statistics';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('landing');
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [user, setUser] = useState<User | null>(null);
  const [workouts, setWorkouts] = useState<Workout[]>([]);
  const [exercises, setExercises] = useState<Exercise[]>([]);
  const [editingWorkout, setEditingWorkout] = useState<Workout | undefined>(undefined);

  // Initialize app
  useEffect(() => {
    initializeExercises();
    const savedUser = getUser();
    if (savedUser) {
      setUser(savedUser);
      setCurrentPage('dashboard');
      loadWorkouts();
    }
    setExercises(getExercises());
  }, []);

  const loadWorkouts = () => {
    setWorkouts(getWorkouts());
  };

  // Auth handlers
  const handleAuth = (newUser: User) => {
    saveUser(newUser);
    setUser(newUser);
    setCurrentPage('dashboard');
    loadWorkouts();
  };

  const handleLogout = () => {
    clearUser();
    setUser(null);
    setWorkouts([]);
    setCurrentPage('landing');
  };

  // Navigation handlers
  const handleNavigate = (page: string) => {
    if (page === 'login' || page === 'register') {
      setAuthMode(page);
      setCurrentPage(page);
    } else {
      setEditingWorkout(undefined);
      setCurrentPage(page as Page);
    }
  };

  // Workout handlers
  const handleSaveWorkout = (workout: Workout) => {
    if (editingWorkout) {
      updateWorkout(workout.id, workout);
    } else {
      saveWorkout(workout);
    }
    loadWorkouts();
    setEditingWorkout(undefined);
    setCurrentPage('dashboard');
  };

  const handleEditWorkout = (workout: Workout) => {
    setEditingWorkout(workout);
    setCurrentPage('load-workout');
  };

  const handleDeleteWorkout = (workoutId: string) => {
    deleteWorkout(workoutId);
    loadWorkouts();
  };

  const handleCancelWorkout = () => {
    setEditingWorkout(undefined);
    setCurrentPage('dashboard');
  };

  // Exercise handlers
  const handleAddExercise = (exercise: Exercise) => {
    addExercise(exercise);
    setExercises(getExercises());
  };

  // Get workouts with full exercise details
  const getWorkoutsWithDetails = (): WorkoutWithDetails[] => {
    return workouts.map(workout => ({
      ...workout,
      exercises: workout.exercises.map(we => {
        const exercise = exercises.find(e => e.id === we.exerciseId);
        return {
          exercise: exercise || { id: we.exerciseId, name: 'Desconocido', muscleGroup: 'N/A' },
          sets: we.sets,
        };
      }),
    }));
  };

  const workoutsWithDetails = getWorkoutsWithDetails();

  // Render current page
  const renderPage = () => {
    switch (currentPage) {
      case 'landing':
        return <LandingPage onNavigate={handleNavigate} />;

      case 'login':
      case 'register':
        return (
          <AuthPage
            mode={authMode}
            onAuth={handleAuth}
            onToggleMode={() => setAuthMode(authMode === 'login' ? 'register' : 'login')}
            onBack={() => setCurrentPage('landing')}
          />
        );

      case 'dashboard':
        return user ? (
          <Dashboard
            user={user}
            workouts={workouts}
            onNavigate={handleNavigate}
          />
        ) : null;

      case 'load-workout':
        return user ? (
          <LoadWorkout
            exercises={exercises}
            onSave={handleSaveWorkout}
            onCancel={handleCancelWorkout}
            onAddExercise={handleAddExercise}
            userId={user.id}
            editingWorkout={editingWorkout}
          />
        ) : null;

      case 'history':
        return (
          <History
            workouts={workoutsWithDetails}
            onEdit={handleEditWorkout}
            onDelete={handleDeleteWorkout}
          />
        );

      case 'statistics':
        return (
          <Statistics
            workouts={workoutsWithDetails}
            exercises={exercises}
          />
        );

      default:
        return null;
    }
  };

  const isAuthenticated = user !== null;
  const showNavbar = isAuthenticated && currentPage !== 'landing' && currentPage !== 'login' && currentPage !== 'register';

  return (
    <div className="min-h-screen bg-white">
      {showNavbar && user && (
        <Navbar
          user={user}
          currentPage={currentPage}
          onNavigate={handleNavigate}
          onLogout={handleLogout}
        />
      )}

      <main className={`${showNavbar ? 'lg:pl-64' : ''} ${showNavbar ? 'pb-20 lg:pb-0' : ''}`}>
        <div className={`${showNavbar ? 'container mx-auto px-4 py-8' : ''}`}>
          {renderPage()}
        </div>
      </main>

      <Toaster 
        position="top-center"
        toastOptions={{
          style: {
            background: 'white',
            border: '1px solid #E5E7EB',
            borderRadius: '1rem',
            padding: '16px',
          },
        }}
      />
    </div>
  );
}

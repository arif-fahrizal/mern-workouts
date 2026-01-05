import { mutate } from 'swr';
import { workoutService } from '../utils/api/workoutService';

export const useWorkoutMutation = () => {
  const createWorkout = async workout => {
    const newWorkout = await workoutService.create(workout);

    // Update cache optimistically
    mutate('/api/workouts', workouts => [...workouts, newWorkout], false);

    // Revalidate (fetch fresh data)
    mutate('/api/workouts');

    return newWorkout;
  };

  const updateWorkout = async (id, workoutData) => {
    const updatedWorkout = await workoutService.update(id, workoutData);

    // Update cache optimistically
    mutate(`/api/workouts/${id}`, (workouts = []) => workouts.map(w => (w._id === id ? updatedWorkout : w)));

    return updatedWorkout;
  };

  const deleteWorkout = async id => {
    await workoutService.delete(id);

    // Update cache optimistically
    mutate('/api/workouts', (workouts = []) => workouts.filter(w => w._id !== id), false);

    // Revalidate (fetch fresh data)
    mutate('/api/workouts');
  };

  return { createWorkout, updateWorkout, deleteWorkout };
};

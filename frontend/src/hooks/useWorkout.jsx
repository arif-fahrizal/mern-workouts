import useSWR from 'swr';
import { authFetcher } from '../utils/api/fetcher';

export const useWorkout = id => {
  const { data, isLoading, error, mutate } = useSWR(`/api/workouts/${id}`, authFetcher);

  return { workout: data, isLoading, error, refresh: mutate };
};

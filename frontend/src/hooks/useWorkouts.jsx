import useSWR from 'swr';
import { authFetcher } from '../utils/api/fetcher';

export const useWorkouts = () => {
  const { data, isLoading, error, mutate } = useSWR('/api/workouts', authFetcher, {
    revalidateOnFocus: false,
    revalidateOnReconnect: true,
  });

  return { data: data.data, isLoading, error, refresh: mutate };
};

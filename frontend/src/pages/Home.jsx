import useSWR from 'swr';
import axios from 'axios';
import { useEffect } from 'react';
import { useWorkoutsContext } from '../hooks/useWorkoutsContext';
import { useAuthContext } from '../hooks/useAuthContext';

// components
import WorkoutDetails from '../components/WorkoutDetails';
import WorkoutForm from '../components/WorkoutForm';
import { useWorkouts } from '../hooks/useWorkouts';

export default function HomePage() {
  const { workouts, dispatch } = useWorkoutsContext();

  const { data, isLoading, error, refresh } = useWorkouts();

  console.log(data);

  useEffect(() => {
    if (data?.workouts) {
      dispatch({ type: 'SET_WORKOUTS', payload: data.workouts });
    }
  }, [data, dispatch]);

  return (
    <div className="home">
      <div className="workouts">
        {isLoading && <div>Loading...</div>}
        {workouts?.map(workout => (
          <WorkoutDetails key={workout._id} workout={workout} />
        ))}
      </div>
      <WorkoutForm />
    </div>
  );
}

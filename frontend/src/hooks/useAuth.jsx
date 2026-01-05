import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { useAuthContext } from './useAuthContext';
import { useWorkoutsContext } from './useWorkoutsContext';

export const useAuth = () => {
  const URL = `/api/user`;

  const navigate = useNavigate();

  const { dispatch } = useAuthContext();
  const { dispatch: dispatchWorkouts } = useWorkoutsContext();

  const SignIn = async (email, password) => {
    const { data } = await axios.post(`${URL}/signin`, { email, password });

    // save the user to local storage
    localStorage.setItem('user', JSON.stringify(data));

    // update the auth context
    dispatch({ type: 'LOGIN', payload: data });

    navigate('/');
  };

  const SignUp = async (email, password) => {
    const { data } = await axios.post(`${URL}/signup`, { email, password });

    // save the user to local storage
    localStorage.setItem('user', JSON.stringify(data));

    // update the auth context
    dispatch({ type: 'LOGIN', payload: data });

    navigate('/');
  };

  const SignOut = () => {
    // remove user from storage
    localStorage.removeItem('user');

    // dispatch logout action
    dispatch({ type: 'LOGOUT' });
    dispatchWorkouts({ type: 'SET_WORKOUTS', payload: null });

    navigate('/login');
  };

  return { SignIn, SignUp, SignOut };
};

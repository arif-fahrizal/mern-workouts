import { useAuthContext } from './useAuthContext';
import useSWR from 'swr';
import axios from 'axios';

export const useSignup = ({ email, password }) => {
  const { dispatch } = useAuthContext();

  const { data, isLoading, error, mutate } = useSWR('/api/user', url => {
    const response = axios.post(url, { email, password }).then(res => res.data);

    if (!response.ok) throw new Error(response.error);

    if (response.ok) {
      // save the user to local storage
      localStorage.setItem('user', JSON.stringify(response));

      // update the auth context
      dispatch({ type: 'LOGIN', payload: response });
    }
  });

  // const [error, setError] = useState(null);
  // const [isLoading, setIsLoading] = useState(null);

  // const signup = async (email, password) => {
  //   setIsLoading(true);
  //   setError(null);

  //   const response = await fetch('/api/user/signup', {
  //     method: 'POST',
  //     headers: { 'Content-Type': 'application/json' },
  //     body: JSON.stringify({ email, password }),
  //   });
  //   const json = await response.json();

  //   if (!response.ok) {
  //     setIsLoading(false);
  //     setError(json.error);
  //   }
  //   if (response.ok) {
  //     // save the user to local storage
  //     localStorage.setItem('user', JSON.stringify(json));

  //     // update the auth context
  //     dispatch({ type: 'LOGIN', payload: json });

  //     // update loading state
  //     setIsLoading(false);
  //   }
  // };

  return { data, isLoading, error, mutate };
};

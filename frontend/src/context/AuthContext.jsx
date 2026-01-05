import { createContext, useReducer, useEffect } from 'react';

export const AuthContext = createContext();

export const authReducer = (state, action) => {
  const AUTH_ACTION = {
    LOGIN: { user: action.payload },
    LOGOUT: { user: null },
  };

  return AUTH_ACTION[action.type] || state;
};

export const AuthContextProvider = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, { user: null });

  useEffect(() => {
    const response = JSON.parse(localStorage.getItem('user'));

    if (response?.data) dispatch({ type: 'LOGIN', payload: response?.data });
  }, []);

  return <AuthContext.Provider value={{ ...state, dispatch }}>{children}</AuthContext.Provider>;
};

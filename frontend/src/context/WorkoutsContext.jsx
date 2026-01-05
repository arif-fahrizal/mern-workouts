import { createContext, useReducer } from 'react';

export const WorkoutsContext = createContext();

export const workoutsReducer = (state, action) => {
  const WORKOUTS_ACTION = {
    SET_WORKOUTS: { workouts: action.payload },
    CREATE_WORKOUT: { workouts: [action.payload, ...state.workouts] },
    DELETE_WORKOUT: { workouts: state.workouts.filter(w => w._id !== action.payload._id) },
  };

  return WORKOUTS_ACTION[action.type] || state;
};

export const WorkoutsContextProvider = ({ children }) => {
  const [state, dispatch] = useReducer(workoutsReducer, { workouts: [] });

  return <WorkoutsContext.Provider value={{ ...state, dispatch }}>{children}</WorkoutsContext.Provider>;
};

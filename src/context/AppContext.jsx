import React, { createContext, useReducer, useEffect } from 'react';

export const AppContext = createContext();

const initialState = {
  currentUser: null,
  playerPool: [],
  sessions: [],
  currentSession: null,
  courts: [],
  waitingList: [],
  setHistory: [],
};

const appReducer = (state, action) => {
  switch (action.type) {
    case 'SET_CURRENT_USER':
      return { ...state, currentUser: action.payload };

    case 'SET_PLAYER_POOL':
      return { ...state, playerPool: action.payload };

    case 'SET_SESSIONS':
      return { ...state, sessions: action.payload };

    case 'SET_CURRENT_SESSION':
      return { ...state, currentSession: action.payload };

    case 'SET_COURTS':
      return { ...state, courts: action.payload };

    case 'SET_WAITING_LIST':
      return { ...state, waitingList: action.payload };

    case 'ADD_SET_HISTORY':
      return { ...state, setHistory: [...state.setHistory, action.payload] };

    case 'UPDATE_SESSION_SIGNUPS':
      return {
        ...state,
        sessions: state.sessions.map(session =>
          session.id === action.payload.sessionId
            ? { ...session, signedUpPlayers: action.payload.players }
            : session
        ),
      };

    case 'LOAD_STATE':
      return action.payload;

    default:
      return state;
  }
};

export const AppProvider = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialState);

  // Load from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('volleyballAppState');
    if (saved) {
      try {
        dispatch({ type: 'LOAD_STATE', payload: JSON.parse(saved) });
      } catch (e) {
        console.error('Failed to load state:', e);
      }
    }
  }, []);

  // Save to localStorage whenever state changes
  useEffect(() => {
    localStorage.setItem('volleyballAppState', JSON.stringify(state));
  }, [state]);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
};

import React, { createContext, useReducer, useContext } from 'react';

const CounterContext = createContext();

function counterReducer(state, action) {
  switch (action.type) {
    case 'increment': return { count: state.count + 1 };
    case 'decrement': return { count: state.count - 1 };
    case 'reset': return { count: 0 };
    default: return state;
  }
}

export function CounterProvider({ children }) {
  const [state, dispatch] = useReducer(counterReducer, { count: 0 });
  return (
    <CounterContext.Provider value={{ state, dispatch }}>
      {children}
    </CounterContext.Provider>
  );
}

export function useCounterContext() {
  const ctx = useContext(CounterContext);
  if (!ctx) throw new Error('useCounterContext must be used within CounterProvider');
  return ctx;
}

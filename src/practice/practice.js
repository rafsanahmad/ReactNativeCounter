//import React, {createContext, useState} from "react";
import React, { createContext, useEffect, useReducer } from 'react';

//Create context
export const ThemeContext = createContext();

//Define initial state
const initialState = {
    isDark: false,
};

//Define a reducer function
function themeReducer(state, action) {
    switch (action.type) {
        case 'TOGGLE_THEME':
            return { ...state, isDark: !state.isDark };

        case 'SET_THEME':
            return { ...state, isDark: action.payload };

        case 'RESET_THEME':
            return initialState;

        default:
            return state;
    }
}

export const ThemeProvider = ({ children }) => {
    const [state, dispatch] = useReducer(themeReducer, initialState);

    useEffect(() => {
        console.log('Theme changed:', state.isDark ? 'dark' : 'light');
    }, [state.isDark]);

    const actions = {
        toggle: () => dispatch({ type: 'TOGGLE_THEME' }),
        set: (value) => dispatch({ type: 'SET_THEME', payload: value }),
        reset: () => dispatch({ type: 'RESET_THEME' }),
    };


    return (
        <ThemeContext.Provider value={{ state, dispatch, ...actions }}>
            {children}
        </ThemeContext.Provider>
    );
}

// export const ThemeProvider = ({children}) => {
//     const [isDark, setIsDark] = useState(false);

//     const toggleTheme = () => setIsDark(prev => !prev);

//     return (
//         <ThemeContext.Provider value={{ isDark, toggleTheme}}>
//             {children}
//         </ThemeContext.Provider>
//     )
// }



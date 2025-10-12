# Counter Demo (Expo)

This single Expo project contains **two demo implementations** of a counter app so you can compare approaches side-by-side:

1. **Context API + React hooks** (useState, useReducer, useContext) — `ContextDemo` screen
2. **Redux Toolkit** (useSelector, useDispatch) — `ReduxDemo` screen

## How to run

1. Install deps:
```bash
npm install
# or
yarn
```

2. Start Expo:
```bash
npm start
# or
yarn start
```

Open on your device/emulator via Expo Go or web.

## Files of interest
- `App.js` — app root with simple screen switcher
- `src/context/CounterContext.js` — Context + useReducer provider
- `src/screens/ContextDemo.js` — Context demo screen (includes useState + useReducer usage)
- `src/redux/store.js` — Redux Toolkit store and slice
- `src/screens/ReduxDemo.js` — Redux demo screen (useSelector + useDispatch)


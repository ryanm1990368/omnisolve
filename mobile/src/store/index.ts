import { configureStore } from '@reduxjs/toolkit';
import { setupListeners } from '@reduxjs/toolkit/query';
import {
  persistStore,
  persistReducer,
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
} from 'redux-persist';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Reducers
import authReducer from './slices/authSlice';
import userReducer from './slices/userSlice';
import exercisesReducer from './slices/exercisesSlice';
import lifestyleReducer from './slices/lifestyleSlice';
import analyticsReducer from './slices/analyticsSlice';
import gamificationReducer from './slices/gamificationSlice';
import uiReducer from './slices/uiSlice';

// API
import { api } from './api/baseApi';

// Persist config
const persistConfig = {
  key: 'root',
  version: 1,
  storage: AsyncStorage,
  whitelist: ['auth', 'user'], // Only persist these reducers
  blacklist: ['ui'], // Don't persist UI state
};

const rootReducer = {
  auth: persistReducer(persistConfig, authReducer),
  user: userReducer,
  exercises: exercisesReducer,
  lifestyle: lifestyleReducer,
  analytics: analyticsReducer,
  gamification: gamificationReducer,
  ui: uiReducer,
  [api.reducerPath]: api.reducer,
};

export const store = configureStore({
  reducer: rootReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }).concat(api.middleware),
  devTools: __DEV__,
});

export const persistor = persistStore(store);

// Setup listeners for refetchOnFocus/refetchOnReconnect
setupListeners(store.dispatch);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

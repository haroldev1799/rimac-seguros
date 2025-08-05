import { configureStore } from '@reduxjs/toolkit';
import { rootReducer }  from './rootReducer';

export const store = configureStore({
  reducer  : rootReducer,
  devTools : import.meta.env.MODE !== 'production',
  // middleware: (getDefault) => getDefault().concat(myApi.middleware) // opcional
});

// Helpers de tipo para TypeScript
export type AppDispatch = typeof store.dispatch;
export type RootState  = ReturnType<typeof store.getState>;

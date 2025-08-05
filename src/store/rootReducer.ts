import { combineReducers } from '@reduxjs/toolkit';

// Importa los reducers de cada módulo
import quoteReducer  from '@modules/quotes/store/QuotesSlice';
import plansReducer  from '@modules/plans/store/PlansSlice';

// Agrega aquí los que vayas creando
export const rootReducer = combineReducers({
  quote : quoteReducer,
  plans : plansReducer,
  // otherFeature: otherFeatureReducer
});

export type RootState = ReturnType<typeof rootReducer>;
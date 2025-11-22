import { configureStore } from '@reduxjs/toolkit';
import userReducer from './slices/userSlice';
import calculationsReducer from './slices/calculationsSlice';
import recommendationsReducer from './slices/recommendationsSlice';

export const store = configureStore({
  reducer: {
    user: userReducer,
    calculations: calculationsReducer,
    recommendations: recommendationsReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        // Ignore these action types
        ignoredActions: ['user/setUserProfile', 'calculations/setAllCalculations'],
        // Ignore these field paths in all actions
        ignoredActionPaths: ['payload.createdAt', 'payload.updatedAt', 'payload.generatedAt'],
        // Ignore these paths in the state
        ignoredPaths: ['user.profile.createdAt', 'user.profile.updatedAt', 'recommendations.recommendationSet.generatedAt'],
      },
    }),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

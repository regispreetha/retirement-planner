import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { UserProfile, UserState } from '../../types';

const initialState: UserState = {
  profile: null,
  currentStep: 'welcome',
  completedModules: [],
  onboardingComplete: false,
  progressPercentage: 0,
};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setUserProfile: (state, action: PayloadAction<UserProfile>) => {
      state.profile = action.payload;
      state.profile.updatedAt = new Date();
    },
    updatePersonalInfo: (state, action: PayloadAction<Partial<UserProfile['personal']>>) => {
      if (state.profile) {
        state.profile.personal = { ...state.profile.personal, ...action.payload };
        state.profile.updatedAt = new Date();
      }
    },
    updateGoals: (state, action: PayloadAction<Partial<UserProfile['goals']>>) => {
      if (state.profile) {
        state.profile.goals = { ...state.profile.goals, ...action.payload };
        state.profile.updatedAt = new Date();
      }
    },
    updateCurrentCoverage: (state, action: PayloadAction<Partial<UserProfile['currentCoverage']>>) => {
      if (state.profile) {
        state.profile.currentCoverage = { ...state.profile.currentCoverage, ...action.payload };
        state.profile.updatedAt = new Date();
      }
    },
    setCurrentStep: (state, action: PayloadAction<string>) => {
      state.currentStep = action.payload;
    },
    addCompletedModule: (state, action: PayloadAction<string>) => {
      if (!state.completedModules.includes(action.payload)) {
        state.completedModules.push(action.payload);
      }
      state.progressPercentage = calculateProgress(state.completedModules);
    },
    setOnboardingComplete: (state, action: PayloadAction<boolean>) => {
      state.onboardingComplete = action.payload;
    },
    resetUserState: () => initialState,
  },
});

const calculateProgress = (completedModules: string[]): number => {
  const totalModules = 5; // onboarding, life insurance, annuities, wills, trusts
  return Math.round((completedModules.length / totalModules) * 100);
};

export const {
  setUserProfile,
  updatePersonalInfo,
  updateGoals,
  updateCurrentCoverage,
  setCurrentStep,
  addCompletedModule,
  setOnboardingComplete,
  resetUserState,
} = userSlice.actions;

export default userSlice.reducer;

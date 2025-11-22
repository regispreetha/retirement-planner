import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { Recommendation, RecommendationSet } from '../../types';

interface RecommendationsState {
  recommendationSet: RecommendationSet | null;
  isGenerating: boolean;
}

const initialState: RecommendationsState = {
  recommendationSet: null,
  isGenerating: false,
};

const recommendationsSlice = createSlice({
  name: 'recommendations',
  initialState,
  reducers: {
    setRecommendations: (state, action: PayloadAction<RecommendationSet>) => {
      state.recommendationSet = action.payload;
    },
    addRecommendation: (state, action: PayloadAction<Recommendation>) => {
      if (state.recommendationSet) {
        state.recommendationSet.recommendations.push(action.payload);
      } else {
        state.recommendationSet = {
          generatedAt: new Date(),
          recommendations: [action.payload],
          summary: '',
          overallPriority: 'medium',
          estimatedImplementationTime: 'To be determined',
        };
      }
    },
    removeRecommendation: (state, action: PayloadAction<string>) => {
      if (state.recommendationSet) {
        state.recommendationSet.recommendations = state.recommendationSet.recommendations.filter(
          (rec) => rec.id !== action.payload
        );
      }
    },
    setGenerating: (state, action: PayloadAction<boolean>) => {
      state.isGenerating = action.payload;
    },
    resetRecommendations: () => initialState,
  },
});

export const {
  setRecommendations,
  addRecommendation,
  removeRecommendation,
  setGenerating,
  resetRecommendations,
} = recommendationsSlice.actions;

export default recommendationsSlice.reducer;

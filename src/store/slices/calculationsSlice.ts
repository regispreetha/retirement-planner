import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { CalculationResults } from '../../types';

interface CalculationsState {
  results: CalculationResults;
  isCalculating: boolean;
  lastCalculated: Date | null;
}

const initialState: CalculationsState = {
  results: {},
  isCalculating: false,
  lastCalculated: null,
};

const calculationsSlice = createSlice({
  name: 'calculations',
  initialState,
  reducers: {
    setLifeInsuranceCalculation: (state, action: PayloadAction<CalculationResults['lifeInsurance']>) => {
      state.results.lifeInsurance = action.payload;
      state.lastCalculated = new Date();
    },
    setAnnuityCalculation: (state, action: PayloadAction<CalculationResults['annuity']>) => {
      state.results.annuity = action.payload;
      state.lastCalculated = new Date();
    },
    setRetirementCalculation: (state, action: PayloadAction<CalculationResults['retirement']>) => {
      state.results.retirement = action.payload;
      state.lastCalculated = new Date();
    },
    setEstateTaxCalculation: (state, action: PayloadAction<CalculationResults['estateTax']>) => {
      state.results.estateTax = action.payload;
      state.lastCalculated = new Date();
    },
    setAllCalculations: (state, action: PayloadAction<CalculationResults>) => {
      state.results = action.payload;
      state.lastCalculated = new Date();
    },
    setCalculating: (state, action: PayloadAction<boolean>) => {
      state.isCalculating = action.payload;
    },
    resetCalculations: () => initialState,
  },
});

export const {
  setLifeInsuranceCalculation,
  setAnnuityCalculation,
  setRetirementCalculation,
  setEstateTaxCalculation,
  setAllCalculations,
  setCalculating,
  resetCalculations,
} = calculationsSlice.actions;

export default calculationsSlice.reducer;

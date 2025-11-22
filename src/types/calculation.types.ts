export interface DebtInfo {
  mortgage: number;
  creditCards: number;
  studentLoans: number;
  autoLoans: number;
  other: number;
}

export interface LifeInsuranceCalculation {
  incomeReplacement: number;
  debtCoverage: number;
  educationFunding: number;
  finalExpenses: number;
  totalNeeded: number;
  currentCoverage: number;
  gap: number;
  recommended: {
    type: string;
    amount: number;
    estimatedPremium: number;
    term?: number;
  };
}

export interface AnnuityProjection {
  principal: number;
  age: number;
  gender: 'male' | 'female';
  type: 'fixed' | 'variable' | 'indexed' | 'immediate' | 'deferred';
  projectedMonthlyIncome: {
    conservative: number;
    moderate: number;
    aggressive: number;
  };
  guaranteedIncome: number;
  inflationAdjusted: boolean;
  lifetimeIncome: boolean;
  taxImplications: {
    taxDeferred: boolean;
    qualifiedVsNonQualified: string;
    estimatedTaxRate: number;
  };
}

export interface RetirementCalculation {
  currentAge: number;
  retirementAge: number;
  yearsToRetirement: number;
  currentSavings: number;
  monthlyContribution: number;
  employerMatch: number;
  projectedBalance: {
    conservative: number; // 4% return
    moderate: number; // 7% return
    aggressive: number; // 10% return
  };
  incomeNeeded: number;
  monthlyIncomeProjected: number;
  gap: number;
}

export interface EstateTaxCalculation {
  totalEstate: number;
  federalExemption: number;
  stateExemption: number;
  taxableEstate: number;
  estimatedFederalTax: number;
  estimatedStateTax: number;
  totalTax: number;
  strategies: string[];
}

export interface CalculationResults {
  lifeInsurance?: LifeInsuranceCalculation;
  annuity?: AnnuityProjection;
  retirement?: RetirementCalculation;
  estateTax?: EstateTaxCalculation;
}

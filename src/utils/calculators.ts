import type {
  LifeInsuranceCalculation,
  AnnuityProjection,
  RetirementCalculation,
  EstateTaxCalculation,
  DebtInfo,
  USState,
} from '../types';
import { getStateCompliance } from '../data/stateCompliance';

/**
 * Calculate life insurance needs based on income replacement method
 */
export const calculateLifeInsuranceNeeds = (
  income: number,
  debt: DebtInfo,
  dependents: number,
  yearsOfSupport: number = 10,
  currentCoverage: number = 0
): LifeInsuranceCalculation => {
  // Income replacement (typically 10x annual income)
  const incomeReplacement = income * yearsOfSupport;

  // Total debt coverage
  const debtCoverage =
    debt.mortgage +
    debt.creditCards +
    debt.studentLoans +
    debt.autoLoans +
    debt.other;

  // Education funding ($50,000 per dependent for college)
  const educationFunding = dependents * 50000;

  // Final expenses (funeral, estate settlement)
  const finalExpenses = 15000;

  // Total need
  const totalNeeded =
    incomeReplacement + debtCoverage + educationFunding + finalExpenses;

  // Coverage gap
  const gap = Math.max(0, totalNeeded - currentCoverage);

  // Recommended coverage and estimated premium
  const recommended = recommendLifeInsurance(income, gap, 0); // Age will be passed separately

  return {
    incomeReplacement,
    debtCoverage,
    educationFunding,
    finalExpenses,
    totalNeeded,
    currentCoverage,
    gap,
    recommended,
  };
};

/**
 * Recommend life insurance type and amount based on age and needs
 */
const recommendLifeInsurance = (
  _income: number,
  gap: number,
  age: number
): {
  type: string;
  amount: number;
  estimatedPremium: number;
  term?: number;
} => {
  // For younger individuals (under 40), recommend term life
  if (age < 40) {
    return {
      type: 'Term Life (20-30 year)',
      amount: gap,
      estimatedPremium: estimateTermPremium(gap, age, 30),
      term: 30,
    };
  }

  // For middle-aged (40-55), consider combination of term and permanent
  if (age < 55) {
    return {
      type: 'Universal Life or Term Life',
      amount: gap,
      estimatedPremium: estimateUniversalPremium(gap, age),
    };
  }

  // For older individuals (55+), permanent life insurance for estate planning
  return {
    type: 'Whole Life or Universal Life',
    amount: gap,
    estimatedPremium: estimateWholePremium(gap, age),
  };
};

/**
 * Estimate term life insurance premium (simplified)
 */
const estimateTermPremium = (coverage: number, age: number, _term: number): number => {
  // Rough estimate: $1-2 per $1000 of coverage per year for healthy individuals
  const baseRate = age < 30 ? 1.0 : age < 40 ? 1.5 : 2.0;
  const monthlyPremium = (coverage / 1000) * baseRate;
  return Math.round(monthlyPremium * 100) / 100;
};

/**
 * Estimate universal life insurance premium (simplified)
 */
const estimateUniversalPremium = (coverage: number, age: number): number => {
  // Universal life is more expensive but builds cash value
  const baseRate = age < 40 ? 3.0 : age < 55 ? 4.5 : 6.0;
  const monthlyPremium = (coverage / 1000) * baseRate;
  return Math.round(monthlyPremium * 100) / 100;
};

/**
 * Estimate whole life insurance premium (simplified)
 */
const estimateWholePremium = (coverage: number, age: number): number => {
  // Whole life is the most expensive but guaranteed
  const baseRate = age < 40 ? 5.0 : age < 55 ? 7.5 : 10.0;
  const monthlyPremium = (coverage / 1000) * baseRate;
  return Math.round(monthlyPremium * 100) / 100;
};

/**
 * Project annuity income based on various factors
 */
export const calculateAnnuityIncome = (
  principal: number,
  age: number,
  gender: 'male' | 'female',
  type: 'fixed' | 'variable' | 'indexed' | 'immediate' | 'deferred'
): AnnuityProjection => {
  // Life expectancy adjustment (women live longer on average)
  // Life expectancy for reference: const _lifeExpectancyYears = gender === 'female' ? 85 - age : 82 - age;

  // Payout rates vary by type and age
  const payoutRate = getAnnuityPayoutRate(type, age);

  // Calculate monthly income for different scenarios
  const guaranteedIncome = (principal * payoutRate) / 12;

  const projectedMonthlyIncome = {
    conservative: guaranteedIncome,
    moderate: guaranteedIncome * 1.2, // 20% higher with moderate market performance
    aggressive: guaranteedIncome * 1.4, // 40% higher with aggressive allocation
  };

  return {
    principal,
    age,
    gender,
    type,
    projectedMonthlyIncome,
    guaranteedIncome,
    inflationAdjusted: type === 'variable' || type === 'indexed',
    lifetimeIncome: true,
    taxImplications: {
      taxDeferred: true,
      qualifiedVsNonQualified:
        'Qualified annuities use pre-tax dollars; non-qualified use after-tax',
      estimatedTaxRate: 22, // Typical marginal rate for retirees
    },
  };
};

/**
 * Get annuity payout rate based on type and age
 */
const getAnnuityPayoutRate = (
  type: 'fixed' | 'variable' | 'indexed' | 'immediate' | 'deferred',
  age: number
): number => {
  // Base rates (annual) - higher for older ages
  let baseRate = 0.04; // 4% base

  if (age >= 65) baseRate = 0.05;
  if (age >= 70) baseRate = 0.06;
  if (age >= 75) baseRate = 0.07;
  if (age >= 80) baseRate = 0.08;

  // Adjust for type
  switch (type) {
    case 'immediate':
      return baseRate * 1.1; // Immediate annuities pay more
    case 'fixed':
      return baseRate;
    case 'indexed':
      return baseRate * 0.95; // Slightly lower guaranteed rate
    case 'variable':
      return baseRate * 0.9; // Lower guaranteed rate but growth potential
    case 'deferred':
      return baseRate * 0.85; // Lower current payout, higher future value
    default:
      return baseRate;
  }
};

/**
 * Calculate retirement projections
 */
export const calculateRetirementProjection = (
  currentAge: number,
  retirementAge: number,
  currentSavings: number,
  monthlyContribution: number,
  employerMatch: number,
  _desiredIncomeReplacement: number = 0.8
): RetirementCalculation => {
  const yearsToRetirement = retirementAge - currentAge;
  const totalMonthlyContribution = monthlyContribution + employerMatch;

  // Calculate future value for different return scenarios
  const conservativeBalance = calculateFutureValue(
    currentSavings,
    totalMonthlyContribution,
    0.04,
    yearsToRetirement
  );
  const moderateBalance = calculateFutureValue(
    currentSavings,
    totalMonthlyContribution,
    0.07,
    yearsToRetirement
  );
  const aggressiveBalance = calculateFutureValue(
    currentSavings,
    totalMonthlyContribution,
    0.10,
    yearsToRetirement
  );

  // Using 4% withdrawal rule for monthly income
  const monthlyIncomeProjected = (moderateBalance * 0.04) / 12;

  return {
    currentAge,
    retirementAge,
    yearsToRetirement,
    currentSavings,
    monthlyContribution,
    employerMatch,
    projectedBalance: {
      conservative: Math.round(conservativeBalance),
      moderate: Math.round(moderateBalance),
      aggressive: Math.round(aggressiveBalance),
    },
    incomeNeeded: 0, // Will be calculated based on current income
    monthlyIncomeProjected: Math.round(monthlyIncomeProjected),
    gap: 0, // Will be calculated after income needed is determined
  };
};

/**
 * Calculate future value with regular contributions
 */
const calculateFutureValue = (
  presentValue: number,
  monthlyContribution: number,
  annualRate: number,
  years: number
): number => {
  const monthlyRate = annualRate / 12;
  const months = years * 12;

  // Future value of present amount
  const fvPresent = presentValue * Math.pow(1 + monthlyRate, months);

  // Future value of annuity (monthly contributions)
  const fvAnnuity =
    monthlyContribution *
    ((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate);

  return fvPresent + fvAnnuity;
};

/**
 * Calculate estate tax liability
 */
export const calculateEstateTax = (
  totalEstate: number,
  state: USState
): EstateTaxCalculation => {
  // Federal exemption (2024)
  const federalExemption = 13610000;

  // Get state-specific information
  const stateCompliance = getStateCompliance(state);
  const stateExemption = stateCompliance.taxStructure.estateTaxExemption || 0;

  // Calculate federal estate tax
  const federalTaxableEstate = Math.max(0, totalEstate - federalExemption);
  const estimatedFederalTax = federalTaxableEstate * 0.4; // 40% top federal rate

  // Calculate state estate tax
  let estimatedStateTax = 0;
  if (stateCompliance.taxStructure.hasEstateTax && stateExemption) {
    const stateTaxableEstate = Math.max(0, totalEstate - stateExemption);
    const stateRate =
      (stateCompliance.taxStructure.estateTaxRate || 16) / 100;
    estimatedStateTax = stateTaxableEstate * stateRate;
  }

  const totalTax = estimatedFederalTax + estimatedStateTax;

  // Tax reduction strategies
  const strategies: string[] = [];
  if (totalTax > 0) {
    strategies.push(
      'Establish an irrevocable life insurance trust (ILIT)',
      'Utilize annual gift tax exclusion ($18,000 per person in 2024)',
      'Consider charitable remainder trusts',
      'Implement spousal lifetime access trust (SLAT)',
      'Use generation-skipping transfer strategies'
    );
  }

  return {
    totalEstate,
    federalExemption,
    stateExemption,
    taxableEstate: federalTaxableEstate,
    estimatedFederalTax: Math.round(estimatedFederalTax),
    estimatedStateTax: Math.round(estimatedStateTax),
    totalTax: Math.round(totalTax),
    strategies,
  };
};

/**
 * Calculate compound interest
 */
export const calculateCompoundInterest = (
  principal: number,
  rate: number,
  years: number,
  compoundsPerYear: number = 12
): number => {
  return (
    principal * Math.pow(1 + rate / compoundsPerYear, compoundsPerYear * years)
  );
};

/**
 * Format currency
 */
export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
};

/**
 * Format percentage
 */
export const formatPercentage = (value: number, decimals: number = 1): string => {
  return `${value.toFixed(decimals)}%`;
};

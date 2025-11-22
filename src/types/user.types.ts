export type MaritalStatus = 'single' | 'married' | 'divorced' | 'widowed';
export type RiskTolerance = 'conservative' | 'moderate' | 'aggressive';
export type USState =
  | 'AL' | 'AK' | 'AZ' | 'AR' | 'CA' | 'CO' | 'CT' | 'DE' | 'FL' | 'GA'
  | 'HI' | 'ID' | 'IL' | 'IN' | 'IA' | 'KS' | 'KY' | 'LA' | 'ME' | 'MD'
  | 'MA' | 'MI' | 'MN' | 'MS' | 'MO' | 'MT' | 'NE' | 'NV' | 'NH' | 'NJ'
  | 'NM' | 'NY' | 'NC' | 'ND' | 'OH' | 'OK' | 'OR' | 'PA' | 'RI' | 'SC'
  | 'SD' | 'TN' | 'TX' | 'UT' | 'VT' | 'VA' | 'WA' | 'WV' | 'WI' | 'WY' | 'DC';

export interface PersonalInfo {
  age: number;
  maritalStatus: MaritalStatus;
  dependents: number;
  state: USState;
  income: number;
  netWorth: number;
  riskTolerance: RiskTolerance;
}

export interface Goals {
  retirementAge: number;
  incomeReplacement: number;
  legacyPlanning: boolean;
  charitableGiving: boolean;
  businessSuccession: boolean;
}

export interface LifeInsuranceInfo {
  hasCoverage: boolean;
  coverageAmount?: number;
  type?: 'term' | 'whole' | 'universal' | 'variable' | 'indexed';
  premium?: number;
}

export interface AnnuityInfo {
  hasAnnuity: boolean;
  type?: 'fixed' | 'variable' | 'indexed' | 'immediate' | 'deferred';
  value?: number;
  monthlyIncome?: number;
}

export interface Retirement401k {
  has401k: boolean;
  balance?: number;
  contribution?: number;
  employerMatch?: number;
}

export interface EstatePlanningInfo {
  hasWill: boolean;
  hasTrust: boolean;
  willLastUpdated?: Date;
  trustType?: 'revocable' | 'irrevocable' | 'living' | 'testamentary';
  executor?: string;
  trustee?: string;
}

export interface CurrentCoverage {
  lifeInsurance: LifeInsuranceInfo;
  annuities: AnnuityInfo;
  retirement401k: Retirement401k;
  estatePlanning: EstatePlanningInfo;
}

export interface UserProfile {
  id?: string;
  personal: PersonalInfo;
  goals: Goals;
  currentCoverage: CurrentCoverage;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface UserState {
  profile: UserProfile | null;
  currentStep: string;
  completedModules: string[];
  onboardingComplete: boolean;
  progressPercentage: number;
}

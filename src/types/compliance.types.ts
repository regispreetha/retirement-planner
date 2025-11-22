import type { USState } from './user.types';

export type ProbateComplexity = 'simplified' | 'moderate' | 'complex';
export type PropertyRightsSystem = 'community' | 'commonLaw';

export interface StateCompliance {
  state: USState;
  probateLaws: {
    complexity: ProbateComplexity;
    threshold: number; // Dollar amount threshold for simplified probate
    averageTimeMonths: number;
    averageCostPercent: number;
  };
  taxStructure: {
    hasEstateTax: boolean;
    estateTaxExemption?: number;
    estateTaxRate?: number;
    hasInheritanceTax: boolean;
    inheritanceTaxRate?: number;
  };
  propertyRights: {
    system: PropertyRightsSystem;
    description: string;
  };
  willRequirements: {
    witnessesRequired: number;
    notarizationRequired: boolean;
    holographicValid: boolean; // Handwritten wills
    electronicValid: boolean;
  };
  trustAdvantages: {
    trustFriendly: boolean;
    advantages: string[];
    considerations: string[];
  };
}

export interface ComplianceWarning {
  type: 'info' | 'warning' | 'critical';
  title: string;
  message: string;
  affectedModules: string[];
  stateSpecific: boolean;
}

export interface LegalDisclaimer {
  type: 'general' | 'insurance' | 'tax' | 'legal' | 'investment';
  title: string;
  content: string;
  required: boolean;
}

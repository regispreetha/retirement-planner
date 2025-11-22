import type { StateCompliance, USState } from '../types';

export const stateComplianceData: Record<USState, StateCompliance> = {
  AL: {
    state: 'AL',
    probateLaws: {
      complexity: 'moderate',
      threshold: 25000,
      averageTimeMonths: 8,
      averageCostPercent: 4,
    },
    taxStructure: {
      hasEstateTax: false,
      hasInheritanceTax: false,
    },
    propertyRights: {
      system: 'commonLaw',
      description: 'Common law state with traditional property rights',
    },
    willRequirements: {
      witnessesRequired: 2,
      notarizationRequired: false,
      holographicValid: false,
      electronicValid: false,
    },
    trustAdvantages: {
      trustFriendly: false,
      advantages: ['Probate avoidance', 'Privacy protection'],
      considerations: ['Standard trust regulations apply'],
    },
  },
  AK: {
    state: 'AK',
    probateLaws: {
      complexity: 'simplified',
      threshold: 50000,
      averageTimeMonths: 6,
      averageCostPercent: 3,
    },
    taxStructure: {
      hasEstateTax: false,
      hasInheritanceTax: false,
    },
    propertyRights: {
      system: 'commonLaw',
      description: 'Common law state with opt-in community property',
    },
    willRequirements: {
      witnessesRequired: 2,
      notarizationRequired: false,
      holographicValid: false,
      electronicValid: false,
    },
    trustAdvantages: {
      trustFriendly: true,
      advantages: ['Strong asset protection', 'Dynasty trust options', 'No state income tax'],
      considerations: ['Favorable for long-term wealth preservation'],
    },
  },
  AZ: {
    state: 'AZ',
    probateLaws: {
      complexity: 'simplified',
      threshold: 75000,
      averageTimeMonths: 6,
      averageCostPercent: 3,
    },
    taxStructure: {
      hasEstateTax: false,
      hasInheritanceTax: false,
    },
    propertyRights: {
      system: 'community',
      description: 'Community property state',
    },
    willRequirements: {
      witnessesRequired: 2,
      notarizationRequired: false,
      holographicValid: true,
      electronicValid: false,
    },
    trustAdvantages: {
      trustFriendly: false,
      advantages: ['Probate avoidance', 'Community property considerations'],
      considerations: ['Community property affects estate planning'],
    },
  },
  AR: {
    state: 'AR',
    probateLaws: {
      complexity: 'moderate',
      threshold: 100000,
      averageTimeMonths: 7,
      averageCostPercent: 4,
    },
    taxStructure: {
      hasEstateTax: false,
      hasInheritanceTax: false,
    },
    propertyRights: {
      system: 'commonLaw',
      description: 'Common law state',
    },
    willRequirements: {
      witnessesRequired: 2,
      notarizationRequired: false,
      holographicValid: true,
      electronicValid: false,
    },
    trustAdvantages: {
      trustFriendly: false,
      advantages: ['Probate avoidance', 'Privacy protection'],
      considerations: ['Standard trust regulations'],
    },
  },
  CA: {
    state: 'CA',
    probateLaws: {
      complexity: 'complex',
      threshold: 184500,
      averageTimeMonths: 18,
      averageCostPercent: 5,
    },
    taxStructure: {
      hasEstateTax: false,
      hasInheritanceTax: false,
    },
    propertyRights: {
      system: 'community',
      description: 'Community property state',
    },
    willRequirements: {
      witnessesRequired: 2,
      notarizationRequired: false,
      holographicValid: true,
      electronicValid: false,
    },
    trustAdvantages: {
      trustFriendly: false,
      advantages: ['Probate avoidance critical due to complex probate', 'Privacy protection'],
      considerations: ['High probate costs make trusts very beneficial', 'Community property planning important'],
    },
  },
  CO: {
    state: 'CO',
    probateLaws: {
      complexity: 'simplified',
      threshold: 74000,
      averageTimeMonths: 6,
      averageCostPercent: 3,
    },
    taxStructure: {
      hasEstateTax: false,
      hasInheritanceTax: false,
    },
    propertyRights: {
      system: 'commonLaw',
      description: 'Common law state',
    },
    willRequirements: {
      witnessesRequired: 2,
      notarizationRequired: false,
      holographicValid: true,
      electronicValid: false,
    },
    trustAdvantages: {
      trustFriendly: false,
      advantages: ['Probate avoidance', 'Simplified probate available'],
      considerations: ['Standard trust regulations'],
    },
  },
  CT: {
    state: 'CT',
    probateLaws: {
      complexity: 'moderate',
      threshold: 40000,
      averageTimeMonths: 9,
      averageCostPercent: 4,
    },
    taxStructure: {
      hasEstateTax: true,
      estateTaxExemption: 12920000,
      estateTaxRate: 12,
      hasInheritanceTax: false,
    },
    propertyRights: {
      system: 'commonLaw',
      description: 'Common law state',
    },
    willRequirements: {
      witnessesRequired: 2,
      notarizationRequired: false,
      holographicValid: false,
      electronicValid: false,
    },
    trustAdvantages: {
      trustFriendly: false,
      advantages: ['Estate tax planning', 'Probate avoidance'],
      considerations: ['State estate tax requires planning for larger estates'],
    },
  },
  DE: {
    state: 'DE',
    probateLaws: {
      complexity: 'moderate',
      threshold: 30000,
      averageTimeMonths: 8,
      averageCostPercent: 4,
    },
    taxStructure: {
      hasEstateTax: false,
      hasInheritanceTax: false,
    },
    propertyRights: {
      system: 'commonLaw',
      description: 'Common law state',
    },
    willRequirements: {
      witnessesRequired: 2,
      notarizationRequired: false,
      holographicValid: false,
      electronicValid: false,
    },
    trustAdvantages: {
      trustFriendly: true,
      advantages: ['Strong asset protection laws', 'Dynasty trust options', 'Privacy protection'],
      considerations: ['Favorable jurisdiction for trusts'],
    },
  },
  FL: {
    state: 'FL',
    probateLaws: {
      complexity: 'simplified',
      threshold: 75000,
      averageTimeMonths: 6,
      averageCostPercent: 3,
    },
    taxStructure: {
      hasEstateTax: false,
      hasInheritanceTax: false,
    },
    propertyRights: {
      system: 'commonLaw',
      description: 'Common law state with strong homestead protection',
    },
    willRequirements: {
      witnessesRequired: 2,
      notarizationRequired: false,
      holographicValid: false,
      electronicValid: false,
    },
    trustAdvantages: {
      trustFriendly: true,
      advantages: ['No state income tax', 'Strong asset protection', 'Homestead exemption', 'Popular retirement destination'],
      considerations: ['Excellent for retirement and estate planning'],
    },
  },
  GA: {
    state: 'GA',
    probateLaws: {
      complexity: 'moderate',
      threshold: 10000,
      averageTimeMonths: 8,
      averageCostPercent: 4,
    },
    taxStructure: {
      hasEstateTax: false,
      hasInheritanceTax: false,
    },
    propertyRights: {
      system: 'commonLaw',
      description: 'Common law state',
    },
    willRequirements: {
      witnessesRequired: 2,
      notarizationRequired: false,
      holographicValid: false,
      electronicValid: false,
    },
    trustAdvantages: {
      trustFriendly: false,
      advantages: ['Probate avoidance', 'Privacy protection'],
      considerations: ['Low probate threshold makes trusts beneficial'],
    },
  },
  HI: {
    state: 'HI',
    probateLaws: {
      complexity: 'moderate',
      threshold: 100000,
      averageTimeMonths: 9,
      averageCostPercent: 4,
    },
    taxStructure: {
      hasEstateTax: true,
      estateTaxExemption: 5490000,
      estateTaxRate: 20,
      hasInheritanceTax: false,
    },
    propertyRights: {
      system: 'commonLaw',
      description: 'Common law state',
    },
    willRequirements: {
      witnessesRequired: 2,
      notarizationRequired: false,
      holographicValid: false,
      electronicValid: false,
    },
    trustAdvantages: {
      trustFriendly: false,
      advantages: ['Estate tax planning critical', 'Probate avoidance'],
      considerations: ['State estate tax requires careful planning'],
    },
  },
  ID: {
    state: 'ID',
    probateLaws: {
      complexity: 'simplified',
      threshold: 100000,
      averageTimeMonths: 6,
      averageCostPercent: 3,
    },
    taxStructure: {
      hasEstateTax: false,
      hasInheritanceTax: false,
    },
    propertyRights: {
      system: 'community',
      description: 'Community property state',
    },
    willRequirements: {
      witnessesRequired: 2,
      notarizationRequired: false,
      holographicValid: true,
      electronicValid: false,
    },
    trustAdvantages: {
      trustFriendly: false,
      advantages: ['Probate avoidance', 'Community property planning'],
      considerations: ['Community property affects estate distribution'],
    },
  },
  IL: {
    state: 'IL',
    probateLaws: {
      complexity: 'complex',
      threshold: 100000,
      averageTimeMonths: 12,
      averageCostPercent: 5,
    },
    taxStructure: {
      hasEstateTax: true,
      estateTaxExemption: 4000000,
      estateTaxRate: 16,
      hasInheritanceTax: false,
    },
    propertyRights: {
      system: 'commonLaw',
      description: 'Common law state',
    },
    willRequirements: {
      witnessesRequired: 2,
      notarizationRequired: false,
      holographicValid: false,
      electronicValid: false,
    },
    trustAdvantages: {
      trustFriendly: false,
      advantages: ['Estate tax planning essential', 'Probate avoidance valuable'],
      considerations: ['Complex probate and state estate tax make trusts important'],
    },
  },
  IN: {
    state: 'IN',
    probateLaws: {
      complexity: 'moderate',
      threshold: 50000,
      averageTimeMonths: 8,
      averageCostPercent: 4,
    },
    taxStructure: {
      hasEstateTax: false,
      hasInheritanceTax: false,
    },
    propertyRights: {
      system: 'commonLaw',
      description: 'Common law state',
    },
    willRequirements: {
      witnessesRequired: 2,
      notarizationRequired: false,
      holographicValid: false,
      electronicValid: false,
    },
    trustAdvantages: {
      trustFriendly: false,
      advantages: ['Probate avoidance', 'Privacy protection'],
      considerations: ['Standard trust regulations'],
    },
  },
  IA: {
    state: 'IA',
    probateLaws: {
      complexity: 'moderate',
      threshold: 50000,
      averageTimeMonths: 7,
      averageCostPercent: 4,
    },
    taxStructure: {
      hasEstateTax: false,
      hasInheritanceTax: true,
      inheritanceTaxRate: 15,
    },
    propertyRights: {
      system: 'commonLaw',
      description: 'Common law state',
    },
    willRequirements: {
      witnessesRequired: 2,
      notarizationRequired: false,
      holographicValid: false,
      electronicValid: false,
    },
    trustAdvantages: {
      trustFriendly: false,
      advantages: ['Inheritance tax planning', 'Probate avoidance'],
      considerations: ['Inheritance tax applies to certain beneficiaries'],
    },
  },
  KS: {
    state: 'KS',
    probateLaws: {
      complexity: 'simplified',
      threshold: 40000,
      averageTimeMonths: 6,
      averageCostPercent: 3,
    },
    taxStructure: {
      hasEstateTax: false,
      hasInheritanceTax: false,
    },
    propertyRights: {
      system: 'commonLaw',
      description: 'Common law state',
    },
    willRequirements: {
      witnessesRequired: 2,
      notarizationRequired: false,
      holographicValid: true,
      electronicValid: false,
    },
    trustAdvantages: {
      trustFriendly: false,
      advantages: ['Probate avoidance', 'Privacy protection'],
      considerations: ['Standard trust regulations'],
    },
  },
  KY: {
    state: 'KY',
    probateLaws: {
      complexity: 'moderate',
      threshold: 30000,
      averageTimeMonths: 8,
      averageCostPercent: 4,
    },
    taxStructure: {
      hasEstateTax: false,
      hasInheritanceTax: true,
      inheritanceTaxRate: 16,
    },
    propertyRights: {
      system: 'commonLaw',
      description: 'Common law state',
    },
    willRequirements: {
      witnessesRequired: 2,
      notarizationRequired: false,
      holographicValid: true,
      electronicValid: false,
    },
    trustAdvantages: {
      trustFriendly: false,
      advantages: ['Inheritance tax planning critical', 'Probate avoidance'],
      considerations: ['Inheritance tax applies to many beneficiaries'],
    },
  },
  LA: {
    state: 'LA',
    probateLaws: {
      complexity: 'moderate',
      threshold: 125000,
      averageTimeMonths: 9,
      averageCostPercent: 4,
    },
    taxStructure: {
      hasEstateTax: false,
      hasInheritanceTax: false,
    },
    propertyRights: {
      system: 'community',
      description: 'Community property state (unique civil law system)',
    },
    willRequirements: {
      witnessesRequired: 2,
      notarizationRequired: true,
      holographicValid: true,
      electronicValid: false,
    },
    trustAdvantages: {
      trustFriendly: false,
      advantages: ['Probate avoidance', 'Civil law considerations'],
      considerations: ['Unique civil law system requires specialized planning'],
    },
  },
  ME: {
    state: 'ME',
    probateLaws: {
      complexity: 'moderate',
      threshold: 20000,
      averageTimeMonths: 8,
      averageCostPercent: 4,
    },
    taxStructure: {
      hasEstateTax: true,
      estateTaxExemption: 6410000,
      estateTaxRate: 12,
      hasInheritanceTax: false,
    },
    propertyRights: {
      system: 'commonLaw',
      description: 'Common law state',
    },
    willRequirements: {
      witnessesRequired: 2,
      notarizationRequired: false,
      holographicValid: true,
      electronicValid: false,
    },
    trustAdvantages: {
      trustFriendly: false,
      advantages: ['Estate tax planning', 'Probate avoidance'],
      considerations: ['State estate tax requires planning'],
    },
  },
  MD: {
    state: 'MD',
    probateLaws: {
      complexity: 'moderate',
      threshold: 50000,
      averageTimeMonths: 9,
      averageCostPercent: 4,
    },
    taxStructure: {
      hasEstateTax: true,
      estateTaxExemption: 5000000,
      estateTaxRate: 16,
      hasInheritanceTax: true,
      inheritanceTaxRate: 10,
    },
    propertyRights: {
      system: 'commonLaw',
      description: 'Common law state',
    },
    willRequirements: {
      witnessesRequired: 2,
      notarizationRequired: false,
      holographicValid: true,
      electronicValid: false,
    },
    trustAdvantages: {
      trustFriendly: false,
      advantages: ['Estate and inheritance tax planning critical', 'Probate avoidance'],
      considerations: ['Both estate and inheritance taxes require careful planning'],
    },
  },
  MA: {
    state: 'MA',
    probateLaws: {
      complexity: 'moderate',
      threshold: 25000,
      averageTimeMonths: 9,
      averageCostPercent: 4,
    },
    taxStructure: {
      hasEstateTax: true,
      estateTaxExemption: 2000000,
      estateTaxRate: 16,
      hasInheritanceTax: false,
    },
    propertyRights: {
      system: 'commonLaw',
      description: 'Common law state',
    },
    willRequirements: {
      witnessesRequired: 2,
      notarizationRequired: false,
      holographicValid: false,
      electronicValid: false,
    },
    trustAdvantages: {
      trustFriendly: false,
      advantages: ['Estate tax planning essential', 'Probate avoidance'],
      considerations: ['Low estate tax exemption makes planning critical'],
    },
  },
  MI: {
    state: 'MI',
    probateLaws: {
      complexity: 'moderate',
      threshold: 25000,
      averageTimeMonths: 8,
      averageCostPercent: 4,
    },
    taxStructure: {
      hasEstateTax: false,
      hasInheritanceTax: false,
    },
    propertyRights: {
      system: 'commonLaw',
      description: 'Common law state',
    },
    willRequirements: {
      witnessesRequired: 2,
      notarizationRequired: false,
      holographicValid: true,
      electronicValid: false,
    },
    trustAdvantages: {
      trustFriendly: false,
      advantages: ['Probate avoidance', 'Privacy protection'],
      considerations: ['Standard trust regulations'],
    },
  },
  MN: {
    state: 'MN',
    probateLaws: {
      complexity: 'moderate',
      threshold: 75000,
      averageTimeMonths: 8,
      averageCostPercent: 4,
    },
    taxStructure: {
      hasEstateTax: true,
      estateTaxExemption: 3000000,
      estateTaxRate: 16,
      hasInheritanceTax: false,
    },
    propertyRights: {
      system: 'commonLaw',
      description: 'Common law state',
    },
    willRequirements: {
      witnessesRequired: 2,
      notarizationRequired: false,
      holographicValid: false,
      electronicValid: false,
    },
    trustAdvantages: {
      trustFriendly: false,
      advantages: ['Estate tax planning important', 'Probate avoidance'],
      considerations: ['State estate tax requires planning for moderate estates'],
    },
  },
  MS: {
    state: 'MS',
    probateLaws: {
      complexity: 'moderate',
      threshold: 50000,
      averageTimeMonths: 8,
      averageCostPercent: 4,
    },
    taxStructure: {
      hasEstateTax: false,
      hasInheritanceTax: false,
    },
    propertyRights: {
      system: 'commonLaw',
      description: 'Common law state',
    },
    willRequirements: {
      witnessesRequired: 2,
      notarizationRequired: false,
      holographicValid: true,
      electronicValid: false,
    },
    trustAdvantages: {
      trustFriendly: false,
      advantages: ['Probate avoidance', 'Privacy protection'],
      considerations: ['Standard trust regulations'],
    },
  },
  MO: {
    state: 'MO',
    probateLaws: {
      complexity: 'moderate',
      threshold: 40000,
      averageTimeMonths: 8,
      averageCostPercent: 4,
    },
    taxStructure: {
      hasEstateTax: false,
      hasInheritanceTax: false,
    },
    propertyRights: {
      system: 'commonLaw',
      description: 'Common law state',
    },
    willRequirements: {
      witnessesRequired: 2,
      notarizationRequired: false,
      holographicValid: true,
      electronicValid: false,
    },
    trustAdvantages: {
      trustFriendly: false,
      advantages: ['Probate avoidance', 'Privacy protection'],
      considerations: ['Standard trust regulations'],
    },
  },
  MT: {
    state: 'MT',
    probateLaws: {
      complexity: 'simplified',
      threshold: 50000,
      averageTimeMonths: 6,
      averageCostPercent: 3,
    },
    taxStructure: {
      hasEstateTax: false,
      hasInheritanceTax: false,
    },
    propertyRights: {
      system: 'commonLaw',
      description: 'Common law state',
    },
    willRequirements: {
      witnessesRequired: 2,
      notarizationRequired: false,
      holographicValid: true,
      electronicValid: false,
    },
    trustAdvantages: {
      trustFriendly: false,
      advantages: ['Probate avoidance', 'Privacy protection'],
      considerations: ['Standard trust regulations'],
    },
  },
  NE: {
    state: 'NE',
    probateLaws: {
      complexity: 'moderate',
      threshold: 50000,
      averageTimeMonths: 8,
      averageCostPercent: 4,
    },
    taxStructure: {
      hasEstateTax: false,
      hasInheritanceTax: true,
      inheritanceTaxRate: 18,
    },
    propertyRights: {
      system: 'commonLaw',
      description: 'Common law state',
    },
    willRequirements: {
      witnessesRequired: 2,
      notarizationRequired: false,
      holographicValid: true,
      electronicValid: false,
    },
    trustAdvantages: {
      trustFriendly: false,
      advantages: ['Inheritance tax planning', 'Probate avoidance'],
      considerations: ['Inheritance tax can be significant for non-spouse beneficiaries'],
    },
  },
  NV: {
    state: 'NV',
    probateLaws: {
      complexity: 'simplified',
      threshold: 300000,
      averageTimeMonths: 6,
      averageCostPercent: 3,
    },
    taxStructure: {
      hasEstateTax: false,
      hasInheritanceTax: false,
    },
    propertyRights: {
      system: 'community',
      description: 'Community property state',
    },
    willRequirements: {
      witnessesRequired: 2,
      notarizationRequired: false,
      holographicValid: true,
      electronicValid: true,
    },
    trustAdvantages: {
      trustFriendly: true,
      advantages: ['No state income tax', 'Excellent asset protection', 'Dynasty trust options', 'Privacy laws', 'Top-tier trust jurisdiction'],
      considerations: ['One of the best states for trusts and asset protection'],
    },
  },
  NH: {
    state: 'NH',
    probateLaws: {
      complexity: 'moderate',
      threshold: 10000,
      averageTimeMonths: 8,
      averageCostPercent: 4,
    },
    taxStructure: {
      hasEstateTax: false,
      hasInheritanceTax: false,
    },
    propertyRights: {
      system: 'commonLaw',
      description: 'Common law state',
    },
    willRequirements: {
      witnessesRequired: 2,
      notarizationRequired: false,
      holographicValid: false,
      electronicValid: false,
    },
    trustAdvantages: {
      trustFriendly: true,
      advantages: ['No income tax', 'Strong privacy laws', 'Dynasty trust options'],
      considerations: ['Favorable trust jurisdiction'],
    },
  },
  NJ: {
    state: 'NJ',
    probateLaws: {
      complexity: 'moderate',
      threshold: 50000,
      averageTimeMonths: 9,
      averageCostPercent: 4,
    },
    taxStructure: {
      hasEstateTax: false,
      hasInheritanceTax: true,
      inheritanceTaxRate: 16,
    },
    propertyRights: {
      system: 'commonLaw',
      description: 'Common law state',
    },
    willRequirements: {
      witnessesRequired: 2,
      notarizationRequired: false,
      holographicValid: false,
      electronicValid: false,
    },
    trustAdvantages: {
      trustFriendly: false,
      advantages: ['Inheritance tax planning critical', 'Probate avoidance'],
      considerations: ['Inheritance tax applies to many beneficiaries'],
    },
  },
  NM: {
    state: 'NM',
    probateLaws: {
      complexity: 'simplified',
      threshold: 50000,
      averageTimeMonths: 6,
      averageCostPercent: 3,
    },
    taxStructure: {
      hasEstateTax: false,
      hasInheritanceTax: false,
    },
    propertyRights: {
      system: 'community',
      description: 'Community property state',
    },
    willRequirements: {
      witnessesRequired: 2,
      notarizationRequired: false,
      holographicValid: true,
      electronicValid: false,
    },
    trustAdvantages: {
      trustFriendly: false,
      advantages: ['Probate avoidance', 'Community property planning'],
      considerations: ['Community property affects estate distribution'],
    },
  },
  NY: {
    state: 'NY',
    probateLaws: {
      complexity: 'complex',
      threshold: 50000,
      averageTimeMonths: 15,
      averageCostPercent: 5,
    },
    taxStructure: {
      hasEstateTax: true,
      estateTaxExemption: 6940000,
      estateTaxRate: 16,
      hasInheritanceTax: false,
    },
    propertyRights: {
      system: 'commonLaw',
      description: 'Common law state',
    },
    willRequirements: {
      witnessesRequired: 2,
      notarizationRequired: false,
      holographicValid: false,
      electronicValid: false,
    },
    trustAdvantages: {
      trustFriendly: false,
      advantages: ['Estate tax planning essential', 'Probate avoidance critical', 'Complex probate system'],
      considerations: ['High costs and complexity make trusts very important'],
    },
  },
  NC: {
    state: 'NC',
    probateLaws: {
      complexity: 'simplified',
      threshold: 20000,
      averageTimeMonths: 6,
      averageCostPercent: 3,
    },
    taxStructure: {
      hasEstateTax: false,
      hasInheritanceTax: false,
    },
    propertyRights: {
      system: 'commonLaw',
      description: 'Common law state',
    },
    willRequirements: {
      witnessesRequired: 2,
      notarizationRequired: false,
      holographicValid: true,
      electronicValid: false,
    },
    trustAdvantages: {
      trustFriendly: false,
      advantages: ['Probate avoidance', 'Privacy protection'],
      considerations: ['Low threshold makes trusts beneficial for smaller estates'],
    },
  },
  ND: {
    state: 'ND',
    probateLaws: {
      complexity: 'simplified',
      threshold: 50000,
      averageTimeMonths: 6,
      averageCostPercent: 3,
    },
    taxStructure: {
      hasEstateTax: false,
      hasInheritanceTax: false,
    },
    propertyRights: {
      system: 'commonLaw',
      description: 'Common law state',
    },
    willRequirements: {
      witnessesRequired: 2,
      notarizationRequired: false,
      holographicValid: false,
      electronicValid: false,
    },
    trustAdvantages: {
      trustFriendly: false,
      advantages: ['Probate avoidance', 'Privacy protection'],
      considerations: ['Standard trust regulations'],
    },
  },
  OH: {
    state: 'OH',
    probateLaws: {
      complexity: 'moderate',
      threshold: 100000,
      averageTimeMonths: 8,
      averageCostPercent: 4,
    },
    taxStructure: {
      hasEstateTax: false,
      hasInheritanceTax: false,
    },
    propertyRights: {
      system: 'commonLaw',
      description: 'Common law state',
    },
    willRequirements: {
      witnessesRequired: 2,
      notarizationRequired: false,
      holographicValid: true,
      electronicValid: false,
    },
    trustAdvantages: {
      trustFriendly: false,
      advantages: ['Probate avoidance', 'Privacy protection'],
      considerations: ['Standard trust regulations'],
    },
  },
  OK: {
    state: 'OK',
    probateLaws: {
      complexity: 'simplified',
      threshold: 200000,
      averageTimeMonths: 6,
      averageCostPercent: 3,
    },
    taxStructure: {
      hasEstateTax: false,
      hasInheritanceTax: false,
    },
    propertyRights: {
      system: 'commonLaw',
      description: 'Common law state',
    },
    willRequirements: {
      witnessesRequired: 2,
      notarizationRequired: false,
      holographicValid: true,
      electronicValid: false,
    },
    trustAdvantages: {
      trustFriendly: false,
      advantages: ['Probate avoidance', 'High threshold for simplified probate'],
      considerations: ['Standard trust regulations'],
    },
  },
  OR: {
    state: 'OR',
    probateLaws: {
      complexity: 'moderate',
      threshold: 275000,
      averageTimeMonths: 8,
      averageCostPercent: 4,
    },
    taxStructure: {
      hasEstateTax: true,
      estateTaxExemption: 1000000,
      estateTaxRate: 16,
      hasInheritanceTax: false,
    },
    propertyRights: {
      system: 'commonLaw',
      description: 'Common law state',
    },
    willRequirements: {
      witnessesRequired: 2,
      notarizationRequired: false,
      holographicValid: true,
      electronicValid: false,
    },
    trustAdvantages: {
      trustFriendly: false,
      advantages: ['Estate tax planning essential', 'Probate avoidance'],
      considerations: ['Low estate tax exemption requires planning'],
    },
  },
  PA: {
    state: 'PA',
    probateLaws: {
      complexity: 'complex',
      threshold: 50000,
      averageTimeMonths: 12,
      averageCostPercent: 5,
    },
    taxStructure: {
      hasEstateTax: false,
      hasInheritanceTax: true,
      inheritanceTaxRate: 15,
    },
    propertyRights: {
      system: 'commonLaw',
      description: 'Common law state',
    },
    willRequirements: {
      witnessesRequired: 2,
      notarizationRequired: false,
      holographicValid: true,
      electronicValid: false,
    },
    trustAdvantages: {
      trustFriendly: false,
      advantages: ['Inheritance tax planning critical', 'Probate avoidance important'],
      considerations: ['Complex probate and inheritance tax make trusts valuable'],
    },
  },
  RI: {
    state: 'RI',
    probateLaws: {
      complexity: 'moderate',
      threshold: 15000,
      averageTimeMonths: 9,
      averageCostPercent: 4,
    },
    taxStructure: {
      hasEstateTax: true,
      estateTaxExemption: 1733264,
      estateTaxRate: 16,
      hasInheritanceTax: false,
    },
    propertyRights: {
      system: 'commonLaw',
      description: 'Common law state',
    },
    willRequirements: {
      witnessesRequired: 2,
      notarizationRequired: false,
      holographicValid: false,
      electronicValid: false,
    },
    trustAdvantages: {
      trustFriendly: false,
      advantages: ['Estate tax planning critical', 'Probate avoidance'],
      considerations: ['Very low estate tax exemption requires planning'],
    },
  },
  SC: {
    state: 'SC',
    probateLaws: {
      complexity: 'moderate',
      threshold: 25000,
      averageTimeMonths: 8,
      averageCostPercent: 4,
    },
    taxStructure: {
      hasEstateTax: false,
      hasInheritanceTax: false,
    },
    propertyRights: {
      system: 'commonLaw',
      description: 'Common law state',
    },
    willRequirements: {
      witnessesRequired: 2,
      notarizationRequired: false,
      holographicValid: false,
      electronicValid: false,
    },
    trustAdvantages: {
      trustFriendly: false,
      advantages: ['Probate avoidance', 'Privacy protection'],
      considerations: ['Standard trust regulations'],
    },
  },
  SD: {
    state: 'SD',
    probateLaws: {
      complexity: 'simplified',
      threshold: 50000,
      averageTimeMonths: 6,
      averageCostPercent: 3,
    },
    taxStructure: {
      hasEstateTax: false,
      hasInheritanceTax: false,
    },
    propertyRights: {
      system: 'commonLaw',
      description: 'Common law state',
    },
    willRequirements: {
      witnessesRequired: 2,
      notarizationRequired: false,
      holographicValid: true,
      electronicValid: false,
    },
    trustAdvantages: {
      trustFriendly: true,
      advantages: ['No state income tax', 'Premier asset protection', 'Dynasty trust leader', 'Strongest privacy laws', 'Top-tier trust jurisdiction'],
      considerations: ['One of the best states for trusts in the nation'],
    },
  },
  TN: {
    state: 'TN',
    probateLaws: {
      complexity: 'simplified',
      threshold: 50000,
      averageTimeMonths: 6,
      averageCostPercent: 3,
    },
    taxStructure: {
      hasEstateTax: false,
      hasInheritanceTax: false,
    },
    propertyRights: {
      system: 'commonLaw',
      description: 'Common law state',
    },
    willRequirements: {
      witnessesRequired: 2,
      notarizationRequired: false,
      holographicValid: true,
      electronicValid: false,
    },
    trustAdvantages: {
      trustFriendly: true,
      advantages: ['No state income tax', 'Growing trust jurisdiction', 'Good asset protection'],
      considerations: ['Increasingly popular for trusts'],
    },
  },
  TX: {
    state: 'TX',
    probateLaws: {
      complexity: 'moderate',
      threshold: 75000,
      averageTimeMonths: 8,
      averageCostPercent: 4,
    },
    taxStructure: {
      hasEstateTax: false,
      hasInheritanceTax: false,
    },
    propertyRights: {
      system: 'community',
      description: 'Community property state',
    },
    willRequirements: {
      witnessesRequired: 2,
      notarizationRequired: false,
      holographicValid: true,
      electronicValid: false,
    },
    trustAdvantages: {
      trustFriendly: true,
      advantages: ['No state income tax', 'Strong asset protection', 'Community property benefits', 'Popular for business owners'],
      considerations: ['Excellent for retirement and estate planning'],
    },
  },
  UT: {
    state: 'UT',
    probateLaws: {
      complexity: 'simplified',
      threshold: 100000,
      averageTimeMonths: 6,
      averageCostPercent: 3,
    },
    taxStructure: {
      hasEstateTax: false,
      hasInheritanceTax: false,
    },
    propertyRights: {
      system: 'commonLaw',
      description: 'Common law state',
    },
    willRequirements: {
      witnessesRequired: 2,
      notarizationRequired: false,
      holographicValid: true,
      electronicValid: false,
    },
    trustAdvantages: {
      trustFriendly: false,
      advantages: ['Probate avoidance', 'Privacy protection'],
      considerations: ['Standard trust regulations'],
    },
  },
  VT: {
    state: 'VT',
    probateLaws: {
      complexity: 'moderate',
      threshold: 45000,
      averageTimeMonths: 8,
      averageCostPercent: 4,
    },
    taxStructure: {
      hasEstateTax: true,
      estateTaxExemption: 5000000,
      estateTaxRate: 16,
      hasInheritanceTax: false,
    },
    propertyRights: {
      system: 'commonLaw',
      description: 'Common law state',
    },
    willRequirements: {
      witnessesRequired: 2,
      notarizationRequired: false,
      holographicValid: true,
      electronicValid: false,
    },
    trustAdvantages: {
      trustFriendly: false,
      advantages: ['Estate tax planning', 'Probate avoidance'],
      considerations: ['State estate tax requires planning'],
    },
  },
  VA: {
    state: 'VA',
    probateLaws: {
      complexity: 'moderate',
      threshold: 50000,
      averageTimeMonths: 8,
      averageCostPercent: 4,
    },
    taxStructure: {
      hasEstateTax: false,
      hasInheritanceTax: false,
    },
    propertyRights: {
      system: 'commonLaw',
      description: 'Common law state',
    },
    willRequirements: {
      witnessesRequired: 2,
      notarizationRequired: false,
      holographicValid: true,
      electronicValid: false,
    },
    trustAdvantages: {
      trustFriendly: false,
      advantages: ['Probate avoidance', 'Privacy protection'],
      considerations: ['Standard trust regulations'],
    },
  },
  WA: {
    state: 'WA',
    probateLaws: {
      complexity: 'moderate',
      threshold: 100000,
      averageTimeMonths: 8,
      averageCostPercent: 4,
    },
    taxStructure: {
      hasEstateTax: true,
      estateTaxExemption: 2193000,
      estateTaxRate: 20,
      hasInheritanceTax: false,
    },
    propertyRights: {
      system: 'community',
      description: 'Community property state',
    },
    willRequirements: {
      witnessesRequired: 2,
      notarizationRequired: false,
      holographicValid: false,
      electronicValid: false,
    },
    trustAdvantages: {
      trustFriendly: true,
      advantages: ['Estate tax planning essential', 'Community property planning', 'No income tax'],
      considerations: ['State estate tax and community property require careful planning'],
    },
  },
  WV: {
    state: 'WV',
    probateLaws: {
      complexity: 'moderate',
      threshold: 100000,
      averageTimeMonths: 8,
      averageCostPercent: 4,
    },
    taxStructure: {
      hasEstateTax: false,
      hasInheritanceTax: false,
    },
    propertyRights: {
      system: 'commonLaw',
      description: 'Common law state',
    },
    willRequirements: {
      witnessesRequired: 2,
      notarizationRequired: false,
      holographicValid: true,
      electronicValid: false,
    },
    trustAdvantages: {
      trustFriendly: false,
      advantages: ['Probate avoidance', 'Privacy protection'],
      considerations: ['Standard trust regulations'],
    },
  },
  WI: {
    state: 'WI',
    probateLaws: {
      complexity: 'moderate',
      threshold: 50000,
      averageTimeMonths: 8,
      averageCostPercent: 4,
    },
    taxStructure: {
      hasEstateTax: false,
      hasInheritanceTax: false,
    },
    propertyRights: {
      system: 'community',
      description: 'Marital property state (similar to community property)',
    },
    willRequirements: {
      witnessesRequired: 2,
      notarizationRequired: false,
      holographicValid: true,
      electronicValid: false,
    },
    trustAdvantages: {
      trustFriendly: false,
      advantages: ['Probate avoidance', 'Marital property planning'],
      considerations: ['Unique marital property system requires specialized planning'],
    },
  },
  WY: {
    state: 'WY',
    probateLaws: {
      complexity: 'simplified',
      threshold: 200000,
      averageTimeMonths: 6,
      averageCostPercent: 3,
    },
    taxStructure: {
      hasEstateTax: false,
      hasInheritanceTax: false,
    },
    propertyRights: {
      system: 'commonLaw',
      description: 'Common law state',
    },
    willRequirements: {
      witnessesRequired: 2,
      notarizationRequired: false,
      holographicValid: true,
      electronicValid: false,
    },
    trustAdvantages: {
      trustFriendly: true,
      advantages: ['No state income tax', 'Excellent asset protection', 'Dynasty trust options', 'Privacy protection'],
      considerations: ['Excellent trust jurisdiction'],
    },
  },
  DC: {
    state: 'DC',
    probateLaws: {
      complexity: 'moderate',
      threshold: 40000,
      averageTimeMonths: 9,
      averageCostPercent: 4,
    },
    taxStructure: {
      hasEstateTax: true,
      estateTaxExemption: 4528800,
      estateTaxRate: 16,
      hasInheritanceTax: false,
    },
    propertyRights: {
      system: 'commonLaw',
      description: 'Common law jurisdiction',
    },
    willRequirements: {
      witnessesRequired: 2,
      notarizationRequired: false,
      holographicValid: false,
      electronicValid: false,
    },
    trustAdvantages: {
      trustFriendly: false,
      advantages: ['Estate tax planning', 'Probate avoidance'],
      considerations: ['District estate tax requires planning'],
    },
  },
};

export const getStateCompliance = (state: USState): StateCompliance => {
  return stateComplianceData[state];
};

export const getTrustFriendlyStates = (): USState[] => {
  return Object.entries(stateComplianceData)
    .filter(([_, data]) => data.trustAdvantages.trustFriendly)
    .map(([state]) => state as USState);
};

export const getEstateTaxStates = (): USState[] => {
  return Object.entries(stateComplianceData)
    .filter(([_, data]) => data.taxStructure.hasEstateTax)
    .map(([state]) => state as USState);
};

export const getInheritanceTaxStates = (): USState[] => {
  return Object.entries(stateComplianceData)
    .filter(([_, data]) => data.taxStructure.hasInheritanceTax)
    .map(([state]) => state as USState);
};

export const getCommunityPropertyStates = (): USState[] => {
  return Object.entries(stateComplianceData)
    .filter(([_, data]) => data.propertyRights.system === 'community')
    .map(([state]) => state as USState);
};

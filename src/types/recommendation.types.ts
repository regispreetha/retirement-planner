export type Priority = 'high' | 'medium' | 'low';
export type RecommendationCategory = 'lifeInsurance' | 'annuity' | 'will' | 'trust' | 'retirement' | 'tax';

export interface Recommendation {
  id: string;
  category: RecommendationCategory;
  title: string;
  description: string;
  priority: Priority;
  reasons: string[];
  benefits: string[];
  considerations: string[];
  estimatedCost?: {
    oneTime?: number;
    annual?: number;
    description: string;
  };
  nextSteps: string[];
  ageAppropriate: boolean;
  stateSpecific: boolean;
}

export interface RecommendationSet {
  userId?: string;
  generatedAt: Date;
  recommendations: Recommendation[];
  summary: string;
  overallPriority: Priority;
  estimatedImplementationTime: string;
}

export interface FlowchartNode {
  id: string;
  type: 'start' | 'decision' | 'action' | 'info' | 'end';
  label: string;
  description?: string;
  module?: RecommendationCategory;
  ageRange?: {
    min: number;
    max: number;
  };
  stateSpecific?: boolean;
  position: {
    x: number;
    y: number;
  };
}

export interface FlowchartEdge {
  id: string;
  source: string;
  target: string;
  label?: string;
  condition?: string;
}

export interface FlowchartData {
  nodes: FlowchartNode[];
  edges: FlowchartEdge[];
}

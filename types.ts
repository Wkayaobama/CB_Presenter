export enum SlideType {
  TITLE = 'TITLE',
  CONTENT = 'CONTENT',
  COMPARISON = 'COMPARISON',
  ROI = 'ROI',
  CONCLUSION = 'CONCLUSION'
}

export interface SlideData {
  id: number;
  type: SlideType;
  title: string;
  subtitle?: string;
  bullets: string[];
  highlight?: {
    label: string;
    value: string;
    description: string;
  };
  chartData?: any[]; // For recharts
  infographicId?: string; // To link to specific JSON infographic data
}

export interface InfographicComparison {
  Infographic_Title: string;
  Custom_Synchronization: Record<string, string>;
  API_Led_Platform_MuleSoft: Record<string, string>;
}

export interface Fallacy {
  Fallacy_Pattern: string;
  Impact: string;
  Custom_Fix: string;
  Platform_Value_Driver: string;
}

export interface InfographicROI {
  Infographic_Title: string;
  Foundational_Flaw: Fallacy[];
}

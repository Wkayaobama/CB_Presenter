import { SlideData, SlideType, InfographicComparison, InfographicROI } from './types';

// Infographic 1 Data
export const INFOGRAPHIC_STRATEGY: InfographicComparison = {
  "Infographic_Title": "Integration Strategy Comparison",
  "Custom_Synchronization": {
    "Architecture Model": "Point-to-Point ETL / Custom Bridge Tables",
    "Data Structure": "Schema-on-Write (Enforced by ETL)",
    "Reusability": "Low; Requires copy-paste-modify (Fallacy #7)",
    "Timeline": "Fast (10 days MVP), but 22 days to reuse",
    "Challenge": "Compounding Technical Debt (2,160 hours/year cost)",
    "Maintenance": "High; Brittle hardcoded logic (Fallacy #2)"
  },
  "API_Led_Platform_MuleSoft": {
    "Architecture Model": "API-Led Connectivity (System, Process, Experience)",
    "Data Structure": "Supports Schema-on-Read (via Data Lake)",
    "Reusability": "High; 64% increase in developer productivity",
    "Timeline": "8-12 weeks for core integration MVP",
    "Key Advantage": "Financial ROI of 426% over three years",
    "Maintenance": "Low; 70% reduction in ongoing management cost"
  }
};

// Infographic 2 Data
export const INFOGRAPHIC_ROI: InfographicROI = {
  "Infographic_Title": "Solving Foundational Fallacies: Debt Mitigation",
  "Foundational_Flaw": [
    {
      "Fallacy_Pattern": "Views Are Enough (Ephemeral State)",
      "Impact": "No audit trail; Cannot detect data drift",
      "Custom_Fix": "Persistent Bridge Tables (7.5 days investment)",
      "Platform_Value_Driver": "Resilience: Built-in error recovery and compliance-ready audit trail"
    },
    {
      "Fallacy_Pattern": "Hardcoded Property Mappings",
      "Impact": "Non-developers cannot update config; Client 2 requires code changes",
      "Custom_Fix": "Declarative YAML/JSON Configuration (2 days investment)",
      "Platform_Value_Driver": "Efficiency: Low-code tools allow business users to manage config"
    },
    {
      "Fallacy_Pattern": "Full Reconciliation Runs Are Fast Enough",
      "Impact": "Cannot scale to 1M+ records; 2-minute run for 10 records",
      "Custom_Fix": "Incremental Reconciliation Logic (1.5 days investment)",
      "Platform_Value_Driver": "Scalability: Supports 1M+ record datasets and real-time processing"
    },
    {
      "Fallacy_Pattern": "Worry About Reusability Later",
      "Impact": "Client 2 deployment takes 21 days rework",
      "Custom_Fix": "Abstract Base Classes + Packaging (5 days investment)",
      "Platform_Value_Driver": "Velocity Multiplier: 60% acceleration in IT delivery"
    }
  ]
};

// Chart Data for Visualization
export const COST_DATA = [
  { name: 'Manual Workarounds', hours: 2160, label: 'Hours/Year' },
  { name: 'Efficient Ops', hours: 0, label: 'Hours/Year' } // Comparative baseline
];

export const ROI_DATA = [
  { name: 'Productivity', value: 64, fill: '#8884d8' },
  { name: 'Launch Speed', value: 78, fill: '#82ca9d' },
  { name: 'ROI (3yr)', value: 426, fill: '#ffc658' },
];

export const TIME_DATA = [
  { name: 'MuleSoft (Platform)', value: 70, label: 'Days', color: '#051C2C' },
  { name: 'Custom Build', value: 32, label: 'Days', color: '#D63C41' },
  { name: 'Stacksync (Agile)', value: 1, label: '<1 Day', color: '#22C55E' },
];

export const SLIDES: SlideData[] = [
  {
    id: 1,
    type: SlideType.TITLE,
    title: "The Strategic Imperative",
    subtitle: "Modernizing Data Infrastructure for Growth",
    bullets: [
      "Moving Beyond Custom Solutions to an Integrated Data Architecture.",
      "Crisis: Current custom integration shortcuts create a Technical Debt Multiplier.",
      "Goal: Build a scalable, trustworthy foundation to support advanced AI, ML, and continuous growth."
    ],
    highlight: {
      label: "Annual Cost of Status Quo",
      value: "2,160 Hours",
      description: "Wasted in manual workarounds annually"
    }
  },
  {
    id: 2,
    type: SlideType.CONTENT,
    title: "The High Cost of Custom Solutions",
    subtitle: "Why Our Shortcuts are Failing",
    bullets: [
      "Initial velocity achieved via shortcuts (Silver layer views in 10 days).",
      "Incurred 7 critical design fallacies multiplying technical debt.",
      "Fallacy #1: No Audit Trail - No persistent state or error recovery.",
      "Fallacy #5: No Scaling - Reconciliation fails at enterprise scale (1M+ records).",
      "Fallacy #7: No Reuse - Client 2 requires 21 days rework instead of 3 days."
    ],
    chartData: COST_DATA
  },
  {
    id: 3,
    type: SlideType.COMPARISON,
    title: "Strategy Comparison",
    subtitle: "Custom Synchronization vs. API-Led Platform",
    bullets: [],
    infographicId: "STRATEGY"
  },
  {
    id: 4,
    type: SlideType.CONTENT,
    title: "The Target Architecture",
    subtitle: "Data Lake & API-Led Connectivity",
    bullets: [
      "Foundation (Data Lake): Centralized repository for structured & unstructured data.",
      "Cost Efficiency: Cloud-native storage offers up to 69% lower costs.",
      "The Engine (MuleSoft): Methodical, reusable way to connect data to the Lake.",
      "Schema-on-Read: Ingest raw, structure at analysis. Essential for AI/ML."
    ]
  },
  {
    id: 5,
    type: SlideType.CONTENT,
    title: "MuleSoft: The Velocity Multiplier",
    subtitle: "Accelerating Projects via Reusable Assets",
    bullets: [
      "Decoupling: API layers act as an abstraction barrier. System replacement doesn't break analytics.",
      "Productivity: 64% average increase in productivity.",
      "Time to Market: 78% faster launch of new projects.",
      "Employee Impact: Employees gain back 1.5 hours daily."
    ]
  },
  {
    id: 6,
    type: SlideType.ROI,
    title: "Quantifying Financial ROI",
    subtitle: "Measurable Returns and Efficiency",
    bullets: [
      "Total Financial Impact: 426% ROI over three years.",
      "Operational Savings: 70% reduction in API management costs.",
      "Error Reduction: Automated integration reduces error rates significantly.",
      "Funding: Operational savings offset upfront platform investment."
    ],
    chartData: ROI_DATA
  },
  {
    id: 7,
    type: SlideType.COMPARISON,
    title: "Debt Mitigation & Value Drivers",
    subtitle: "Solving Foundational Fallacies",
    bullets: [],
    infographicId: "ROI_TABLE"
  },
  {
    id: 8,
    type: SlideType.CONTENT,
    title: "Alternative: Database-Centric Sync",
    subtitle: "Real-Time Two-Way Sync (Stacksync)",
    bullets: [
       "Concept: Treat SaaS apps (Salesforce, NetSuite) as database tables, bypassing complex APIs.",
       "Benefit: Eliminates the 'dirty plumbing' of manual integration maintenance.",
       "Velocity: Production-ready bidirectional sync in minutes, not months.",
       "Scale: Updates millions of records via SQL queries, avoiding API pagination limits."
    ],
    chartData: TIME_DATA
  },
  {
    id: 9,
    type: SlideType.CONTENT,
    title: "Operational Analytics Architecture",
    subtitle: "From Passive Reporting to Active Triggers",
    bullets: [
      "Pipeline Layer: Sub-second latency for immediate data propagation.",
      "Analytics Layer: Transforms raw data into actionable insights directly in the DB.",
      "Automation: SQL changes trigger workflows (e.g., Email Alert when Deal LTV > $10k).",
      "Result: Closes the loop between insight and action without custom infrastructure."
    ]
  },
  {
    id: 10,
    type: SlideType.CONTENT,
    title: "Our Methodology: Declarative Configuration",
    subtitle: "A Strategic Framework for Consistency",
    bullets: [
      "Our proprietary methodology designed to systematically solve Fallacy #2 (Hardcoded Logic).",
      "Externalizes complex logic into simple JSON/YAML, decoupling configuration from code.",
      "Empowers business users to select sources and templates without engineering bottlenecks.",
      "Ensures the architecture remains agile and client-agnostic, applicable to both MuleSoft and Stacksync paths."
    ]
  },
  {
    id: 11,
    type: SlideType.CONCLUSION,
    title: "Conclusion: The Strategic Choice",
    subtitle: "Platform Control vs. Agile Velocity",
    bullets: [
      "The Goal: Eliminate the 2,160 hours/year technical debt of custom solutions.",
      "Option A (Platform): Choose MuleSoft for comprehensive enterprise governance and long-term ROI.",
      "Option B (Agile): Choose Stacksync for immediate implementation (minutes) and database-centric simplicity.",
      "The Anchor: Our Declarative Configuration methodology ensures success in either path."
    ],
    highlight: {
      label: "Decision Factor",
      value: "Speed vs. Control",
      description: "Balance immediate deployment with long-term governance."
    }
  }
];
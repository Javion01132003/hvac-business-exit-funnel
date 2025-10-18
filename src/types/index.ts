// Types for the calculator and application
export interface CalculatorData {
  revenue: number;
  ebitda: number;
  yearsInBusiness: number;
  employees: number;
  recurringRevenue: number;
  customerRetention: number;
  ownerHours: number;
}

export interface CalculatorResults {
  conservative: number;
  average: number;
  premium: number;
  modifiers: number;
  modifierBreakdown: {
    retention: number;
    recurring: number;
    owner: number;
    maturity: number;
    employees: number;
  };
}

export interface LegacyScore {
  total: number;
  employees: number;
  companyName: number;
  involvement: number;
  values: number;
}

export interface FormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  companyName?: string;
  annualRevenue?: string;
  burnoutLevel?: number;
  biggestFear?: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  author: string;
  date: string;
  readTime: string;
  image: string;
  slug: string;
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  company: string;
  revenue: string;
  employees: string;
  soldFor: string;
  daysToClose: string;
  quote: string;
  image: string;
  storyLink: string;
}

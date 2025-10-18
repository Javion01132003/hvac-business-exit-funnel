// Calculator logic and utilities
import { CalculatorData, CalculatorResults, LegacyScore } from '../types';

export const calculateBusinessValue = (data: CalculatorData): CalculatorResults => {
  const { ebitda, yearsInBusiness, employees, recurringRevenue, customerRetention, ownerHours } = data;
  
  // Base EBITDA multiple calculation
  const baseMultiple = 3.2; // Starting point for HVAC businesses
  
  // Calculate modifier values
  const retentionModifier = Math.max(0, (customerRetention - 70) / 10) * 0.1; // Up to 0.3x for 100% retention
  const recurringModifier = Math.max(0, (recurringRevenue - 20) / 20) * 0.15; // Up to 0.6x for 100% recurring
  const ownerModifier = Math.max(0, (60 - ownerHours) / 20) * 0.1; // Up to 0.3x for 0 owner hours
  const maturityModifier = Math.min(0.2, yearsInBusiness / 100); // Up to 0.2x for 20+ years
  const employeesModifier = Math.min(0.15, employees / 100); // Up to 0.15x for 15+ employees
  
  const totalModifier = retentionModifier + recurringModifier + ownerModifier + maturityModifier + employeesModifier;
  
  // Calculate final multiple
  const finalMultiple = baseMultiple + totalModifier;
  
  // Calculate valuations
  const conservative = ebitda * (finalMultiple - 0.5);
  const average = ebitda * finalMultiple;
  const premium = ebitda * (finalMultiple + 0.5);
  
  const modifiers = ebitda * totalModifier;
  
  return {
    conservative: Math.round(conservative),
    average: Math.round(average),
    premium: Math.round(premium),
    modifiers: Math.round(modifiers),
    modifierBreakdown: {
      retention: Math.round(ebitda * retentionModifier),
      recurring: Math.round(ebitda * recurringModifier),
      owner: Math.round(ebitda * ownerModifier),
      maturity: Math.round(ebitda * maturityModifier),
      employees: Math.round(ebitda * employeesModifier),
    }
  };
};

export const calculateLegacyScore = (scores: {
  employees: number;
  companyName: number;
  involvement: number;
  values: number;
}): LegacyScore => {
  const total = (scores.employees + scores.companyName + scores.involvement + scores.values) / 4;
  
  return {
    total: Math.round(total * 10) / 10,
    employees: scores.employees,
    companyName: scores.companyName,
    involvement: scores.involvement,
    values: scores.values,
  };
};

export const getLegacyCategory = (score: number): string => {
  if (score >= 8) return "Legacy-Focused Owner";
  if (score >= 6) return "Balanced Owner";
  if (score >= 4) return "Value-Focused Owner";
  return "Price-Focused Owner";
};

export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
};

export const formatNumber = (num: number): string => {
  return new Intl.NumberFormat('en-US').format(num);
};

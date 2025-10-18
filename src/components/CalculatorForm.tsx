import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { CalculatorData } from '../types';
import { calculateBusinessValue, formatCurrency } from '../utils/calculator';

const schema = z.object({
  revenue: z.number().min(100000, 'Revenue must be at least $100,000'),
  ebitda: z.number().min(50000, 'EBITDA must be at least $50,000'),
  yearsInBusiness: z.number().min(1, 'Must be at least 1 year'),
  employees: z.number().min(1, 'Must have at least 1 employee'),
  recurringRevenue: z.number().min(0).max(100),
  customerRetention: z.number().min(0).max(100),
  ownerHours: z.number().min(0).max(80),
});

const CalculatorForm = ({ onGetFullReport }: { onGetFullReport: () => void }) => {
  const [results, setResults] = useState<any>(null);
  const [isCalculating, setIsCalculating] = useState(false);
  
  const { register, watch, formState: { errors } } = useForm<CalculatorData>({
    resolver: zodResolver(schema),
    defaultValues: {
      revenue: 2000000,
      ebitda: 400000,
      yearsInBusiness: 15,
      employees: 8,
      recurringRevenue: 30,
      customerRetention: 80,
      ownerHours: 40,
    }
  });

  const watchedValues = watch();

  useEffect(() => {
    if (watchedValues.revenue && watchedValues.ebitda) {
      setIsCalculating(true);
      setTimeout(() => {
        const calculatedResults = calculateBusinessValue(watchedValues as CalculatorData);
        setResults(calculatedResults);
        setIsCalculating(false);
      }, 500);
    }
  }, [watchedValues.revenue, watchedValues.ebitda, watchedValues.yearsInBusiness, watchedValues.employees, watchedValues.recurringRevenue, watchedValues.customerRetention, watchedValues.ownerHours]);

  const handleGetFullReport = () => {
    // Save results to localStorage for the modal
    localStorage.setItem('calculatorResults', JSON.stringify({
      data: watchedValues,
      results: results
    }));
    onGetFullReport();
  };

  return (
    <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Left Side - Form */}
        <div>
          <h3 className="text-2xl font-bold text-navy mb-8">Tell Us About Your Business</h3>
          
          <div className="space-y-6">
            {/* Annual Revenue */}
            <div>
              <label className="block text-lg font-semibold text-gray-700 mb-3">
                Annual Revenue
              </label>
              <input
                type="number"
                {...register('revenue', { valueAsNumber: true })}
                className="input-field"
                placeholder="2,000,000"
              />
              {errors.revenue && (
                <p className="text-red-500 text-sm mt-1">{errors.revenue.message}</p>
              )}
            </div>

            {/* EBITDA */}
            <div>
              <label className="block text-lg font-semibold text-gray-700 mb-3">
                Annual EBITDA (Profit)
              </label>
              <input
                type="number"
                {...register('ebitda', { valueAsNumber: true })}
                className="input-field"
                placeholder="400,000"
              />
              {errors.ebitda && (
                <p className="text-red-500 text-sm mt-1">{errors.ebitda.message}</p>
              )}
            </div>

            {/* Years in Business */}
            <div>
              <label className="block text-lg font-semibold text-gray-700 mb-3">
                Years in Business
              </label>
              <input
                type="number"
                {...register('yearsInBusiness', { valueAsNumber: true })}
                className="input-field"
                placeholder="15"
              />
              {errors.yearsInBusiness && (
                <p className="text-red-500 text-sm mt-1">{errors.yearsInBusiness.message}</p>
              )}
            </div>

            {/* Number of Employees */}
            <div>
              <label className="block text-lg font-semibold text-gray-700 mb-3">
                Number of Employees
              </label>
              <input
                type="number"
                {...register('employees', { valueAsNumber: true })}
                className="input-field"
                placeholder="8"
              />
              {errors.employees && (
                <p className="text-red-500 text-sm mt-1">{errors.employees.message}</p>
              )}
            </div>

            {/* Recurring Revenue Percentage */}
            <div>
              <label className="block text-lg font-semibold text-gray-700 mb-3">
                Recurring Revenue Percentage
              </label>
              <div className="relative">
                <input
                  type="range"
                  min="0"
                  max="100"
                  {...register('recurringRevenue', { valueAsNumber: true })}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider-track"
                />
                <div className="flex justify-between text-sm text-gray-500 mt-2">
                  <span>0%</span>
                  <span className="font-semibold text-orange">{watchedValues.recurringRevenue || 0}%</span>
                  <span>100%</span>
                </div>
              </div>
            </div>

            {/* Customer Retention */}
            <div>
              <label className="block text-lg font-semibold text-gray-700 mb-3">
                Customer Retention Rate
              </label>
              <div className="relative">
                <input
                  type="range"
                  min="0"
                  max="100"
                  {...register('customerRetention', { valueAsNumber: true })}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider-track"
                />
                <div className="flex justify-between text-sm text-gray-500 mt-2">
                  <span>0%</span>
                  <span className="font-semibold text-orange">{watchedValues.customerRetention || 0}%</span>
                  <span>100%</span>
                </div>
              </div>
            </div>

            {/* Owner Hours Per Week */}
            <div>
              <label className="block text-lg font-semibold text-gray-700 mb-3">
                Owner Hours Per Week
              </label>
              <div className="relative">
                <input
                  type="range"
                  min="0"
                  max="80"
                  {...register('ownerHours', { valueAsNumber: true })}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider-track"
                />
                <div className="flex justify-between text-sm text-gray-500 mt-2">
                  <span>0 hrs</span>
                  <span className="font-semibold text-orange">{watchedValues.ownerHours || 0} hrs</span>
                  <span>80 hrs</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side - Results */}
        <div className="bg-gray-50 rounded-xl p-8">
          <h3 className="text-2xl font-bold text-navy mb-8">Your Estimated Value</h3>
          
          {isCalculating ? (
            <div className="flex items-center justify-center h-64">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange"></div>
            </div>
          ) : results ? (
            <div className="space-y-6">
              {/* Conservative Estimate */}
              <div className="bg-white rounded-lg p-6 border-l-4 border-gray-300">
                <div className="text-sm text-gray-600 mb-2">Conservative Estimate</div>
                <div className="text-3xl font-bold text-gray-700">
                  {formatCurrency(results.conservative)}
                </div>
                <div className="text-sm text-gray-500 mt-1">
                  If you need to sell quickly
                </div>
              </div>

              {/* Average Estimate */}
              <div className="bg-white rounded-lg p-6 border-l-4 border-orange">
                <div className="text-sm text-gray-600 mb-2">Most Likely Value</div>
                <div className="text-4xl font-bold text-orange">
                  {formatCurrency(results.average)}
                </div>
                <div className="text-sm text-gray-500 mt-1">
                  With proper preparation
                </div>
              </div>

              {/* Premium Estimate */}
              <div className="bg-white rounded-lg p-6 border-l-4 border-green-500">
                <div className="text-sm text-gray-600 mb-2">Premium Value</div>
                <div className="text-3xl font-bold text-green-600">
                  {formatCurrency(results.premium)}
                </div>
                <div className="text-sm text-gray-500 mt-1">
                  With the right buyer
                </div>
              </div>

              {/* Value Add */}
              <div className="bg-orange/10 rounded-lg p-6">
                <div className="text-sm text-orange font-semibold mb-2">Value Add Potential</div>
                <div className="text-2xl font-bold text-orange">
                  +{formatCurrency(results.modifiers)}
                </div>
                <div className="text-sm text-gray-600 mt-1">
                  Additional value from optimization
                </div>
              </div>

              {/* CTA Button */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleGetFullReport}
                className="w-full btn-primary text-lg py-4"
              >
                Get My Full Valuation Report →
              </motion.button>

              <p className="text-sm text-gray-500 text-center">
                Includes detailed breakdown, buyer types, and next steps
              </p>
            </div>
          ) : (
            <div className="text-center text-gray-500 py-16">
              <p>Fill out the form to see your estimated value</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CalculatorForm;

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, TrendingUp, Users, Clock } from 'lucide-react';
import { CalculatorData, LegacyScore } from '../types';
import { calculateLegacyScore, getLegacyCategory, formatCurrency } from '../utils/calculator';

const CalculatorResults = () => {
  const navigate = useNavigate();
  const [calculatorData, setCalculatorData] = useState<CalculatorData | null>(null);
  const [results, setResults] = useState<any>(null);
  const [legacyScores, setLegacyScores] = useState({
    employees: 5,
    companyName: 5,
    involvement: 5,
    values: 5,
  });
  const [legacyResult, setLegacyResult] = useState<LegacyScore | null>(null);
  const [showLegacyQuiz, setShowLegacyQuiz] = useState(false);

  useEffect(() => {
    const savedData = localStorage.getItem('calculatorResults');
    if (savedData) {
      const parsed = JSON.parse(savedData);
      setCalculatorData(parsed.data);
      setResults(parsed.results);
    } else {
      // Redirect to calculator if no data
      navigate('/');
    }
  }, [navigate]);

  const handleLegacyScoreChange = (category: keyof typeof legacyScores, value: number) => {
    const newScores = { ...legacyScores, [category]: value };
    setLegacyScores(newScores);
    
    const calculatedLegacy = calculateLegacyScore(newScores);
    setLegacyResult(calculatedLegacy);
  };

  const handleCalculateLegacyScore = () => {
    setShowLegacyQuiz(true);
  };

  if (!calculatorData || !results) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange mx-auto mb-4"></div>
          <p className="text-gray-600">Loading your results...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <button
            onClick={() => navigate('/')}
            className="flex items-center text-gray-600 hover:text-navy transition-colors"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back to Calculator
          </button>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Results Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl shadow-xl p-8 mb-12"
        >
          <div className="text-center mb-8">
            <h1 className="text-4xl md:text-5xl font-bold text-navy mb-4">
              Your HVAC Business Valuation
            </h1>
            <p className="text-xl text-gray-600">
              Based on current market data and your business metrics
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-3xl font-bold text-gray-600 mb-2">Conservative</div>
              <div className="text-4xl font-bold text-gray-700 mb-2">
                {formatCurrency(results.conservative)}
              </div>
              <div className="text-sm text-gray-500">Quick sale scenario</div>
            </div>
            
            <div className="text-center bg-orange/10 rounded-xl p-6">
              <div className="text-3xl font-bold text-orange mb-2">Most Likely</div>
              <div className="text-5xl font-bold text-orange mb-2">
                {formatCurrency(results.average)}
              </div>
              <div className="text-sm text-gray-600">With proper preparation</div>
            </div>
            
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600 mb-2">Premium</div>
              <div className="text-4xl font-bold text-green-600 mb-2">
                {formatCurrency(results.premium)}
              </div>
              <div className="text-sm text-gray-500">With the right buyer</div>
            </div>
          </div>
        </motion.div>

        {/* Value Breakdown */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-2xl shadow-xl p-8 mb-12"
        >
          <h2 className="text-3xl font-bold text-navy mb-8 text-center">
            What's Driving Your Value
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-blue-50 rounded-lg p-6">
              <div className="flex items-center mb-4">
                <TrendingUp className="w-8 h-8 text-blue-600 mr-3" />
                <h3 className="text-xl font-bold text-navy">Customer Retention</h3>
              </div>
              <div className="text-2xl font-bold text-blue-600 mb-2">
                {formatCurrency(results.modifierBreakdown.retention)}
              </div>
              <p className="text-gray-600 text-sm">
                {calculatorData.customerRetention}% retention rate adds significant value
              </p>
            </div>

            <div className="bg-green-50 rounded-lg p-6">
              <div className="flex items-center mb-4">
                <Users className="w-8 h-8 text-green-600 mr-3" />
                <h3 className="text-xl font-bold text-navy">Team Size</h3>
              </div>
              <div className="text-2xl font-bold text-green-600 mb-2">
                {formatCurrency(results.modifierBreakdown.employees)}
              </div>
              <p className="text-gray-600 text-sm">
                {calculatorData.employees} employees shows scalability
              </p>
            </div>

            <div className="bg-orange-50 rounded-lg p-6">
              <div className="flex items-center mb-4">
                <Clock className="w-8 h-8 text-orange mr-3" />
                <h3 className="text-xl font-bold text-navy">Business Maturity</h3>
              </div>
              <div className="text-2xl font-bold text-orange mb-2">
                {formatCurrency(results.modifierBreakdown.maturity)}
              </div>
              <p className="text-gray-600 text-sm">
                {calculatorData.yearsInBusiness} years of proven operations
              </p>
            </div>
          </div>
        </motion.div>

        {/* Legacy Score Quiz */}
        {!showLegacyQuiz ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white rounded-2xl shadow-xl p-8 mb-12"
          >
            <div className="text-center">
              <h2 className="text-4xl font-bold text-navy mb-4">
                Beyond The Money: Your Legacy Score
              </h2>
              <p className="text-xl text-gray-600 mb-8">
                What matters most to you about your exit?
              </p>
              <p className="text-lg text-gray-500 mb-8 max-w-2xl mx-auto">
                The highest price isn't always the best exit. Understanding what you value helps us find the right buyer for YOU.
              </p>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleCalculateLegacyScore}
                className="btn-primary text-lg px-8 py-4"
              >
                Take Legacy Score Quiz →
              </motion.button>
            </div>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white rounded-2xl shadow-xl p-8 mb-12"
          >
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-navy mb-4">
                Interactive Quiz
              </h2>
              <p className="text-lg text-gray-600">
                Rate each factor on a scale of 1-10
              </p>
            </div>

            <div className="space-y-8">
              {/* Question 1 */}
              <div className="bg-gray-50 rounded-xl p-8">
                <h3 className="text-xl font-bold text-navy mb-6">
                  How important is keeping your employees after the sale?
                </h3>
                <div className="relative">
                  <input
                    type="range"
                    min="1"
                    max="10"
                    value={legacyScores.employees}
                    onChange={(e) => handleLegacyScoreChange('employees', parseInt(e.target.value))}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider-track"
                  />
                  <div className="flex justify-between text-sm text-gray-500 mt-2">
                    <span>1 - Not Important</span>
                    <span className="font-semibold text-orange text-lg">{legacyScores.employees}</span>
                    <span>10 - Critical</span>
                  </div>
                </div>
              </div>

              {/* Question 2 */}
              <div className="bg-gray-50 rounded-xl p-8">
                <h3 className="text-xl font-bold text-navy mb-6">
                  How important is preserving your company name and reputation?
                </h3>
                <div className="relative">
                  <input
                    type="range"
                    min="1"
                    max="10"
                    value={legacyScores.companyName}
                    onChange={(e) => handleLegacyScoreChange('companyName', parseInt(e.target.value))}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider-track"
                  />
                  <div className="flex justify-between text-sm text-gray-500 mt-2">
                    <span>1 - Not Important</span>
                    <span className="font-semibold text-orange text-lg">{legacyScores.companyName}</span>
                    <span>10 - Critical</span>
                  </div>
                </div>
              </div>

              {/* Question 3 */}
              <div className="bg-gray-50 rounded-xl p-8">
                <h3 className="text-xl font-bold text-navy mb-6">
                  How important is staying involved after the sale?
                </h3>
                <div className="relative">
                  <input
                    type="range"
                    min="1"
                    max="10"
                    value={legacyScores.involvement}
                    onChange={(e) => handleLegacyScoreChange('involvement', parseInt(e.target.value))}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider-track"
                  />
                  <div className="flex justify-between text-sm text-gray-500 mt-2">
                    <span>1 - Not Important</span>
                    <span className="font-semibold text-orange text-lg">{legacyScores.involvement}</span>
                    <span>10 - Critical</span>
                  </div>
                </div>
              </div>

              {/* Question 4 */}
              <div className="bg-gray-50 rounded-xl p-8">
                <h3 className="text-xl font-bold text-navy mb-6">
                  How important is the buyer's values matching yours?
                </h3>
                <div className="relative">
                  <input
                    type="range"
                    min="1"
                    max="10"
                    value={legacyScores.values}
                    onChange={(e) => handleLegacyScoreChange('values', parseInt(e.target.value))}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider-track"
                  />
                  <div className="flex justify-between text-sm text-gray-500 mt-2">
                    <span>1 - Not Important</span>
                    <span className="font-semibold text-orange text-lg">{legacyScores.values}</span>
                    <span>10 - Critical</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Legacy Score Result */}
            {legacyResult && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-12 bg-orange/10 rounded-2xl p-8 border-3 border-orange"
              >
                <div className="text-center">
                  <div className="w-32 h-32 bg-gradient-to-br from-orange to-red-500 rounded-full flex items-center justify-center mx-auto mb-6">
                    <span className="text-white text-4xl font-bold">
                      {legacyResult.total}/10
                    </span>
                  </div>
                  
                  <h3 className="text-2xl font-bold text-orange mb-4">
                    {getLegacyCategory(legacyResult.total)}
                  </h3>
                  
                  <div className="max-w-3xl mx-auto text-left space-y-4">
                    <p className="text-lg text-gray-700">
                      You care deeply about what happens after you sell. You're not just chasing the highest number—you want a buyer who will protect your people and preserve what you've built.
                    </p>
                    
                    <p className="text-lg text-gray-700">
                      <strong>Good news:</strong> Legacy Buyers exist, and they often pay premium multiples because they value culture and retention. Your focus on legacy actually makes you MORE valuable, not less.
                    </p>
                    
                    <div className="bg-white rounded-lg p-6">
                      <h4 className="font-bold text-navy mb-3">What this means for your exit:</h4>
                      <ul className="space-y-2 text-gray-700">
                        <li>• You need a buyer with a proven track record of retention</li>
                        <li>• Cultural fit matters as much as the number</li>
                        <li>• You'll want involvement in transition planning</li>
                        <li>• Your employees' futures will be part of negotiations</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </motion.div>
        )}

        {/* Next Steps */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-navy text-white rounded-2xl p-8 text-center"
        >
          <h2 className="text-3xl font-bold mb-4">Ready To Make This Real?</h2>
          <p className="text-xl text-gray-300 mb-8">
            You've got the numbers. You know what's possible. Now let's talk about making it happen.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate('/book-call')}
              className="btn-primary text-lg px-8 py-4"
            >
              Book Free Call →
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate('/')}
              className="btn-outline text-lg px-8 py-4"
            >
              Back to Calculator
            </motion.button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default CalculatorResults;

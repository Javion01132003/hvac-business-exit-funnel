import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Calculator, TrendingUp, Users, Shield, Clock } from 'lucide-react';
import CalculatorForm from '../components/CalculatorForm';
import LeadCaptureModal from '../components/LeadCaptureModal';
import Footer from '../components/Footer';

const LandingPage = () => {
  const [showModal, setShowModal] = useState(false);
  const [calculatorData, setCalculatorData] = useState(null);

  useEffect(() => {
    // Check if user came from results page
    const savedData = localStorage.getItem('calculatorResults');
    if (savedData) {
      setCalculatorData(JSON.parse(savedData));
    }
  }, []);

  const handleGetFullReport = () => {
    setShowModal(true);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-navy via-navy to-blue-900 text-white overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-32 h-32 bg-orange rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-20 w-48 h-48 bg-blue-400 rounded-full blur-3xl"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
          <div className="text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 text-shadow">
                Your HVAC Business Is Worth
                <span className="block gradient-text">More Than You Think</span>
              </h1>
              
              <p className="text-xl md:text-2xl lg:text-3xl text-gray-200 mb-8 max-w-4xl mx-auto leading-relaxed">
                Most HVAC owners sell for <span className="text-orange font-bold">$500K+ less</span> than they could get. 
                Find out your real value in 5 minutes.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="btn-primary text-lg px-8 py-4 text-xl"
                  onClick={() => document.getElementById('calculator')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  Calculate My Value →
                </motion.button>
                
                <div className="flex items-center text-gray-300">
                  <Clock className="w-5 h-5 mr-2" />
                  <span className="text-lg">Takes 5 minutes</span>
                </div>
              </div>
            </motion.div>
            
            {/* Trust Indicators */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto"
            >
              <div className="text-center">
                <div className="text-3xl font-bold text-orange mb-2">30+</div>
                <div className="text-gray-300">Successful Exits</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-orange mb-2">$150M+</div>
                <div className="text-gray-300">In Transactions</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-orange mb-2">94%</div>
                <div className="text-gray-300">Success Rate</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Calculator Section */}
      <section id="calculator" className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-navy mb-6">
              Free HVAC Business Valuation Calculator
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Get your personalized valuation in minutes. No email required to see results.
            </p>
          </div>
          
          <CalculatorForm onGetFullReport={handleGetFullReport} />
        </div>
      </section>

      {/* Why Most Owners Undervalue Section */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-navy mb-6">
              Why Most HVAC Owners Leave Money On The Table
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              The biggest mistake isn't timing—it's not knowing what your business is really worth.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center"
            >
              <div className="w-16 h-16 bg-orange/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="w-8 h-8 text-orange" />
              </div>
              <h3 className="text-xl font-bold text-navy mb-3">Outdated Multiples</h3>
              <p className="text-gray-600">
                Using 3x EBITDA when your business could be worth 4-6x with the right buyer.
              </p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-center"
            >
              <div className="w-16 h-16 bg-orange/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-orange" />
              </div>
              <h3 className="text-xl font-bold text-navy mb-3">Wrong Buyer Type</h3>
              <p className="text-gray-600">
                PE firms pay less but Legacy Buyers pay premium prices for good teams.
              </p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-center"
            >
              <div className="w-16 h-16 bg-orange/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-orange" />
              </div>
              <h3 className="text-xl font-bold text-navy mb-3">Poor Preparation</h3>
              <p className="text-gray-600">
                Not optimizing financials and operations before going to market.
              </p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-center"
            >
              <div className="w-16 h-16 bg-orange/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Calculator className="w-8 h-8 text-orange" />
              </div>
              <h3 className="text-xl font-bold text-navy mb-3">No Market Data</h3>
              <p className="text-gray-600">
                Guessing at valuations instead of using real market data and comparables.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-navy text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready To Find Out What You're Really Worth?
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Join 500+ HVAC owners who discovered their business was worth more than they thought.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="btn-primary text-lg px-8 py-4 text-xl"
            onClick={() => document.getElementById('calculator')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Calculate My Value Now →
          </motion.button>
        </div>
      </section>

      <Footer />
      
      <LeadCaptureModal 
        isOpen={showModal} 
        onClose={() => setShowModal(false)}
        calculatorData={calculatorData}
      />
    </div>
  );
};

export default LandingPage;

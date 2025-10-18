import { motion } from 'framer-motion';
import { CheckCircle } from 'lucide-react';
import Footer from '../components/Footer';

const ThankYouPage = () => {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <CheckCircle className="w-20 h-20 text-green-500 mx-auto mb-6" />
            <h1 className="text-4xl md:text-5xl font-bold text-navy mb-6">
              Check Your Email (It's On The Way)
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              Your Legacy Valuation Calculator will arrive in the next 2 minutes from team@legacyexitpro.com
            </p>
            <p className="text-lg text-gray-500">
              Check your spam folder just in case. While you wait, here's what you should do next...
            </p>
          </motion.div>
        </div>
      </section>

      {/* Next Step Section */}
      <section className="py-20 bg-blue-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-navy mb-6">
              While You Wait: Skip The Line
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Most HVAC owners download the calculator, realize their business is worth way more than they thought, and want to talk immediately.
            </p>
            <p className="text-lg text-gray-500 mt-4">
              If that's you, book a free 30-minute Legacy Exit Blueprint call right now.
            </p>
          </div>

          {/* Call Booking Card */}
          <div className="max-w-3xl mx-auto">
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <h3 className="text-2xl font-bold text-navy mb-6 text-center">
                On This Call, We'll:
              </h3>
              
              <div className="space-y-4 mb-8">
                <div className="flex items-center">
                  <CheckCircle className="w-6 h-6 text-orange mr-3 flex-shrink-0" />
                  <span className="text-lg text-gray-700">Walk through your specific valuation</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="w-6 h-6 text-orange mr-3 flex-shrink-0" />
                  <span className="text-lg text-gray-700">Identify the 3 biggest things holding back your sale price</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="w-6 h-6 text-orange mr-3 flex-shrink-0" />
                  <span className="text-lg text-gray-700">Show you our Legacy Matchmaking System™ in action</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="w-6 h-6 text-orange mr-3 flex-shrink-0" />
                  <span className="text-lg text-gray-700">Answer all your questions about the exit process</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="w-6 h-6 text-orange mr-3 flex-shrink-0" />
                  <span className="text-lg text-gray-700">Determine if we're a good fit to work together</span>
                </div>
              </div>

              <div className="bg-orange/10 rounded-lg p-6 mb-8">
                <h4 className="font-bold text-navy mb-2">No Pressure. No Pitch. Just Answers.</h4>
                <p className="text-gray-600">
                  This is a consultation, not a sales pitch. If you don't want to work together after the call, 
                  we'll still send you a free valuation report you can use with any broker.
                </p>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => window.location.href = '/book-call'}
                className="w-full btn-primary text-lg py-4 mb-4"
              >
                Book My Free Call Now →
              </motion.button>

              <p className="text-sm text-gray-500 text-center">
                These calls book up fast. Next availability: This week
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Video Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-navy mb-6">
              See How The Legacy Matchmaking System™ Works
            </h2>
          </div>

          <div className="bg-gray-100 rounded-2xl p-8 text-center">
            <div className="bg-gray-300 rounded-lg h-64 flex items-center justify-center mb-6">
              <div className="text-center">
                <div className="w-16 h-16 bg-orange rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white text-2xl">▶</span>
                </div>
                <h3 className="text-xl font-bold text-navy mb-2">
                  How We Sold Bob's $3.8M HVAC Company in 142 Days
                </h3>
                <p className="text-gray-600">Duration: 4:32</p>
              </div>
            </div>
            
            <p className="text-gray-600 mb-6">
              See how the Legacy Matchmaking System works in practice
            </p>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => window.location.href = '/book-call'}
              className="btn-secondary"
            >
              I Want This For My Business →
            </motion.button>
          </div>
        </div>
      </section>

      {/* Testimonial Stripe */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-navy mb-4">
              What Other HVAC Owners Say
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-lg p-6 text-center">
              <p className="text-lg text-gray-700 mb-4 italic">
                "Finally, someone who understands HVAC."
              </p>
              <p className="font-semibold text-navy">Tom R.</p>
              <p className="text-gray-500">Houston</p>
            </div>

            <div className="bg-white rounded-lg p-6 text-center">
              <p className="text-lg text-gray-700 mb-4 italic">
                "They found me a buyer in 6 weeks."
              </p>
              <p className="font-semibold text-navy">Sarah M.</p>
              <p className="text-gray-500">Denver</p>
            </div>

            <div className="bg-white rounded-lg p-6 text-center">
              <p className="text-lg text-gray-700 mb-4 italic">
                "My employees threw a party when they heard the news."
              </p>
              <p className="font-semibold text-navy">Frank D.</p>
              <p className="text-gray-500">Chicago</p>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-navy text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="text-6xl mb-6">🤝</div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Ready To Make This Real?
            </h2>
            <p className="text-xl text-gray-300 mb-8">
              You've got the numbers. You know what's possible. Now let's talk about making it happen.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => window.location.href = '/book-call'}
                className="btn-primary text-lg px-8 py-4"
              >
                Book A Free Call →
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => window.location.href = '/'}
                className="btn-outline text-lg px-8 py-4"
              >
                Back to Calculator
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ThankYouPage;

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { CheckCircle, Shield, Star } from 'lucide-react';
import { FormData } from '../types';

const schema = z.object({
  firstName: z.string().min(2, 'First name must be at least 2 characters'),
  lastName: z.string().min(2, 'Last name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().min(10, 'Please enter a valid phone number'),
  companyName: z.string().optional(),
  annualRevenue: z.string().optional(),
  burnoutLevel: z.number().optional(),
  biggestFear: z.string().optional(),
});

const BookingPage = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  
  const { register, handleSubmit, formState: { errors }, watch } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const watchedValues = watch();

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // In a real app, you would send this data to your webhook
      const payload = {
        formType: 'booking',
        timestamp: new Date().toISOString(),
        userData: data,
        selectedTime: selectedTime,
        source: 'website',
      };
      
      console.log('Booking submission payload:', payload);
      
      setIsSubmitted(true);
      
    } catch (error) {
      console.error('Booking submission error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const timeSlots = [
    'Monday, Jan 27 - 10:00 AM',
    'Monday, Jan 27 - 2:00 PM',
    'Tuesday, Jan 28 - 9:00 AM',
    'Tuesday, Jan 28 - 3:00 PM',
    'Wednesday, Jan 29 - 11:00 AM',
    'Wednesday, Jan 29 - 4:00 PM',
    'Thursday, Jan 30 - 10:00 AM',
    'Thursday, Jan 30 - 2:00 PM',
    'Friday, Jan 31 - 9:00 AM',
    'Friday, Jan 31 - 3:00 PM',
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-navy mb-6">
              Book Your Free Legacy Exit Blueprint Call
            </h1>
            <p className="text-xl text-gray-600">
              30 minutes that could be worth millions
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Left Side - Information */}
          <div className="lg:col-span-2">
            <div className="bg-gray-50 rounded-2xl p-8 sticky top-8">
              <h2 className="text-2xl font-bold text-navy mb-6">
                What We'll Cover:
              </h2>
              
              <div className="space-y-4 mb-8">
                <div className="flex items-start">
                  <CheckCircle className="w-6 h-6 text-green-500 mr-3 flex-shrink-0 mt-1" />
                  <span className="text-gray-700">Your business's real valuation (based on current market data)</span>
                </div>
                <div className="flex items-start">
                  <CheckCircle className="w-6 h-6 text-green-500 mr-3 flex-shrink-0 mt-1" />
                  <span className="text-gray-700">The 3 things killing your sale price right now</span>
                </div>
                <div className="flex items-start">
                  <CheckCircle className="w-6 h-6 text-green-500 mr-3 flex-shrink-0 mt-1" />
                  <span className="text-gray-700">How to find a buyer who won't fire your team</span>
                </div>
                <div className="flex items-start">
                  <CheckCircle className="w-6 h-6 text-green-500 mr-3 flex-shrink-0 mt-1" />
                  <span className="text-gray-700">Our commission-only pricing structure</span>
                </div>
                <div className="flex items-start">
                  <CheckCircle className="w-6 h-6 text-green-500 mr-3 flex-shrink-0 mt-1" />
                  <span className="text-gray-700">Whether we're a good fit to work together</span>
                </div>
              </div>

              <div className="border-t border-gray-200 pt-6 mb-6">
                <div className="bg-blue-50 rounded-lg p-6">
                  <div className="flex items-center mb-3">
                    <Shield className="w-6 h-6 text-blue-600 mr-2" />
                    <h3 className="font-bold text-navy">Zero Pressure Guarantee</h3>
                  </div>
                  <p className="text-gray-700 text-sm">
                    This is a consultation, not a sales pitch. If you don't want to work together after the call, 
                    we'll still send you a free valuation report you can use with any broker. No hard feelings.
                  </p>
                </div>
              </div>

              <div className="border-t border-gray-200 pt-6">
                <h3 className="font-bold text-navy mb-4">This call is for you if:</h3>
                <ul className="space-y-2 text-gray-700 text-sm">
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-orange rounded-full mr-3"></span>
                    You've been in business 10+ years
                  </li>
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-orange rounded-full mr-3"></span>
                    You're doing $1M+ in annual revenue
                  </li>
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-orange rounded-full mr-3"></span>
                    You're seriously considering an exit in 1-3 years
                  </li>
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-orange rounded-full mr-3"></span>
                    You care about what happens to your employees
                  </li>
                </ul>
                <p className="text-gray-500 text-xs mt-4">
                  If you don't meet these criteria, we can still help—book a call and we'll figure it out.
                </p>
              </div>
            </div>
          </div>

          {/* Right Side - Calendar and Form */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-2xl shadow-xl p-8">
              {!selectedTime ? (
                <div>
                  <h2 className="text-2xl font-bold text-navy mb-6">Select Your Time</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {timeSlots.map((slot) => (
                      <motion.button
                        key={slot}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => setSelectedTime(slot)}
                        className="p-4 border-2 border-gray-200 rounded-lg hover:border-orange hover:bg-orange/5 transition-all duration-200 text-left"
                      >
                        <div className="font-semibold text-navy">{slot}</div>
                        <div className="text-sm text-gray-500">30 minutes</div>
                      </motion.button>
                    ))}
                  </div>
                </div>
              ) : !isSubmitted ? (
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-bold text-navy">Enter Your Details</h2>
                    <button
                      onClick={() => setSelectedTime(null)}
                      className="text-gray-500 hover:text-gray-700 text-sm"
                    >
                      Change time
                    </button>
                  </div>
                  
                  <div className="bg-orange/10 rounded-lg p-4 mb-6">
                    <p className="text-orange font-semibold">Selected Time: {selectedTime}</p>
                  </div>

                  <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          First Name *
                        </label>
                        <input
                          {...register('firstName')}
                          className="input-field"
                          placeholder="John"
                        />
                        {errors.firstName && (
                          <p className="text-red-500 text-sm mt-1">{errors.firstName.message}</p>
                        )}
                      </div>
                      
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          Last Name *
                        </label>
                        <input
                          {...register('lastName')}
                          className="input-field"
                          placeholder="Smith"
                        />
                        {errors.lastName && (
                          <p className="text-red-500 text-sm mt-1">{errors.lastName.message}</p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Email Address *
                      </label>
                      <input
                        {...register('email')}
                        type="email"
                        className="input-field"
                        placeholder="john@company.com"
                      />
                      {errors.email && (
                        <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Phone Number *
                      </label>
                      <input
                        {...register('phone')}
                        type="tel"
                        className="input-field"
                        placeholder="(555) 123-4567"
                      />
                      {errors.phone && (
                        <p className="text-red-500 text-sm mt-1">{errors.phone.message}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Company Name
                      </label>
                      <input
                        {...register('companyName')}
                        className="input-field"
                        placeholder="Smith HVAC Services"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Annual Revenue
                      </label>
                      <select {...register('annualRevenue')} className="input-field">
                        <option value="">Select range</option>
                        <option value="500k-1m">$500K - $1M</option>
                        <option value="1m-3m">$1M - $3M</option>
                        <option value="3m-5m">$3M - $5M</option>
                        <option value="5m-10m">$5M - $10M</option>
                        <option value="over-10m">Over $10M</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        On a scale of 1-10, how burned out are you?
                      </label>
                      <div className="relative">
                        <input
                          type="range"
                          min="1"
                          max="10"
                          {...register('burnoutLevel', { valueAsNumber: true })}
                          className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider-track"
                        />
                        <div className="flex justify-between text-sm text-gray-500 mt-2">
                          <span>1 - Not burned out</span>
                          <span className="font-semibold text-orange">{watchedValues.burnoutLevel || 5}</span>
                          <span>10 - Completely burned out</span>
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        What's your biggest fear about selling?
                      </label>
                      <textarea
                        {...register('biggestFear')}
                        rows={3}
                        className="input-field"
                        placeholder="e.g., That my employees will get fired..."
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full btn-primary text-lg py-4 disabled:opacity-50"
                    >
                      {isSubmitting ? 'Confirming...' : 'Confirm My Call'}
                    </button>
                  </form>
                </div>
              ) : (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-center py-12"
                >
                  <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                  <h3 className="text-2xl font-bold text-navy mb-2">
                    Call Confirmed!
                  </h3>
                  <p className="text-gray-600 mb-4">
                    We'll send you a calendar invite and call details shortly.
                  </p>
                  <p className="text-sm text-gray-500">
                    Looking forward to our conversation!
                  </p>
                </motion.div>
              )}
            </div>
          </div>
        </div>

        {/* Trust Section */}
        <div className="mt-16 bg-white rounded-2xl shadow-xl p-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <h3 className="text-lg font-semibold text-gray-600 mb-2">As Seen On</h3>
              <div className="flex justify-center space-x-4">
                <div className="w-24 h-12 bg-gray-200 rounded flex items-center justify-center">
                  <span className="text-gray-500 text-xs">HVAC Today</span>
                </div>
                <div className="w-24 h-12 bg-gray-200 rounded flex items-center justify-center">
                  <span className="text-gray-500 text-xs">Contractor</span>
                </div>
              </div>
            </div>
            
            <div>
              <div className="text-2xl font-bold text-navy mb-1">30+ Deals Closed</div>
              <div className="text-2xl font-bold text-navy">$150M+ in Transactions</div>
            </div>
            
            <div>
              <div className="flex items-center justify-center mb-2">
                <Star className="w-5 h-5 text-yellow-400 fill-current" />
                <Star className="w-5 h-5 text-yellow-400 fill-current" />
                <Star className="w-5 h-5 text-yellow-400 fill-current" />
                <Star className="w-5 h-5 text-yellow-400 fill-current" />
                <Star className="w-5 h-5 text-yellow-400 fill-current" />
              </div>
              <div className="text-lg font-semibold text-navy">Average Rating: 5.0</div>
              <div className="text-sm text-gray-500">Based on 47 reviews</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingPage;

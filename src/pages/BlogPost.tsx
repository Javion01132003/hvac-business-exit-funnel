import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, Clock, Share2, ArrowLeft } from 'lucide-react';
import Footer from '../components/Footer';

const BlogPost = () => {
  const { slug: _slug } = useParams();

  // In a real app, you would fetch this data based on the slug
  const post = {
    id: '1',
    title: 'The 3 Things Private Equity Firms Don\'t Want You To Know',
    content: `
      <p>Most HVAC business owners think they understand how private equity firms work. They've heard the stories about "roll-ups" and "consolidation," but they don't know the real tactics PE firms use to systematically undervalue HVAC companies by 30-40%.</p>
      
      <p>After analyzing over 200 HVAC transactions and working directly with PE firms, I've identified three specific strategies they use to pay less than your business is worth. Here's what they don't want you to know:</p>

      <h2>1. The "EBITDA Adjustment" Game</h2>
      
      <p>PE firms will tell you they're paying "4x EBITDA," but what they don't mention is that they're using their own adjusted EBITDA calculation, not yours.</p>
      
      <p>Here's how it works:</p>
      
      <ul>
        <li><strong>Owner Salary Adjustment:</strong> They'll claim your salary is "above market" and reduce EBITDA by $50K-$100K</li>
        <li><strong>One-Time Expenses:</strong> Equipment purchases, legal fees, or marketing campaigns get added back to "normalize" earnings</li>
        <li><strong>Market Rate Adjustments:</strong> They'll claim your rent, insurance, or other expenses are "below market" and adjust accordingly</li>
      </ul>

      <p>The result? Your $500K EBITDA becomes $350K in their calculation, and suddenly that "4x multiple" is only paying $1.4M instead of $2M.</p>

      <h2>2. The "Synergy Discount"</h2>
      
      <p>PE firms love to talk about "synergies" and "cost savings" they can achieve after acquisition. What they don't tell you is that they're using these projected savings to justify paying less upfront.</p>
      
      <p>Here's the math they use:</p>
      
      <blockquote>
        "We can save $200K annually by consolidating your back office with our other HVAC companies. That's $2M in present value, so we're actually paying you a premium by offering $1.8M."
      </blockquote>
      
      <p>But here's the problem: those synergies benefit the buyer, not you. You're not getting paid for the value you've created—you're getting paid less because of value they might create later.</p>

      <h2>3. The "Market Timing" Excuse</h2>
      
      <p>This is the most insidious tactic. PE firms will claim that "market conditions" or "industry headwinds" justify a lower valuation, even when your business is performing well.</p>
      
      <p>Common excuses include:</p>
      
      <ul>
        <li>"Interest rates are rising, so multiples are compressing"</li>
        <li>"The HVAC market is saturated in your area"</li>
        <li>"Labor costs are increasing, affecting future profitability"</li>
        <li>"Supply chain issues are impacting the industry"</li>
      </ul>
      
      <p>While these factors might affect some businesses, they're often used as blanket excuses to justify lowball offers. The truth is, well-run HVAC businesses with strong recurring revenue and customer retention continue to command premium valuations regardless of market conditions.</p>

      <h2>How to Counter These Tactics</h2>
      
      <p>Now that you know their playbook, here's how to protect yourself:</p>
      
      <ol>
        <li><strong>Get Multiple Valuations:</strong> Don't rely on the PE firm's valuation. Get independent assessments from business brokers and valuation experts.</li>
        <li><strong>Document Everything:</strong> Keep detailed records of all expenses, especially one-time items that PE firms might try to "normalize."</li>
        <li><strong>Know Your Market:</strong> Research recent HVAC transactions in your area. Don't let them claim "market conditions" without data to back it up.</li>
        <li><strong>Negotiate Synergies:</strong> If they want to talk about synergies, make them pay for the value you've created, not the value they might create.</li>
      </ol>

      <h2>The Bottom Line</h2>
      
      <p>PE firms are sophisticated buyers with sophisticated tactics. But knowledge is power. By understanding their strategies, you can negotiate from a position of strength and ensure you get paid what your business is really worth.</p>
      
      <p>Remember: the highest offer isn't always the best offer, but you should at least know what your business is worth before accepting any offer.</p>
    `,
    category: 'Exit Strategy',
    author: 'Alex Turner',
    date: 'March 15, 2025',
    readTime: '8 min read',
    image: '/api/placeholder/1200/675',
    excerpt: 'Before you accept that offer, read this. Most HVAC owners leave $500K+ on the table because they don\'t know these three negotiation tactics...'
  };

  const relatedPosts = [
    {
      id: '2',
      title: 'The EBITDA Multiple Myth: Why Your Business Is Worth More Than 3x',
      readTime: '6 min read',
      image: '/api/placeholder/300/200',
      slug: 'ebitda-multiple-myth'
    },
    {
      id: '3',
      title: 'What PE Actually Does After Buying Your Business',
      readTime: '7 min read',
      image: '/api/placeholder/300/200',
      slug: 'pe-after-acquisition'
    },
    {
      id: '4',
      title: 'The 90-Day Exit Preparation Checklist',
      readTime: '4 min read',
      image: '/api/placeholder/300/200',
      slug: '90-day-checklist'
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <button
            onClick={() => window.history.back()}
            className="flex items-center text-gray-600 hover:text-navy transition-colors mb-6"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back to Blog
          </button>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Article Header */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-12"
            >
              <div className="inline-block bg-orange text-white text-sm font-semibold px-3 py-1 rounded-full mb-4">
                {post.category}
              </div>
              
              <h1 className="text-4xl md:text-5xl font-bold text-navy mb-6">
                {post.title}
              </h1>
              
              <div className="flex items-center text-gray-500 mb-6">
                <span>By {post.author}</span>
                <span className="mx-2">•</span>
                <Calendar className="w-4 h-4 mr-1" />
                <span>{post.date}</span>
                <span className="mx-2">•</span>
                <Clock className="w-4 h-4 mr-1" />
                <span>{post.readTime}</span>
                <span className="mx-2">•</span>
                <button className="flex items-center hover:text-orange transition-colors">
                  <Share2 className="w-4 h-4 mr-1" />
                  Share
                </button>
              </div>

              <div className="h-96 bg-gray-300 rounded-2xl flex items-center justify-center mb-8">
                <span className="text-gray-500">Featured Image</span>
              </div>
            </motion.div>

            {/* TL;DR Box */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-blue-50 rounded-lg p-6 border-l-4 border-blue-500 mb-12"
            >
              <h3 className="font-bold text-navy text-lg mb-2">TL;DR</h3>
              <p className="text-gray-700">
                The bottom line: PE firms systematically undervalue HVAC companies by 30-40%. Here's how they do it—and how to counter it.
              </p>
            </motion.div>

            {/* Article Content */}
            <motion.article
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="prose prose-lg max-w-none"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />

            {/* Author Bio */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="bg-gray-50 rounded-2xl p-8 mt-12"
            >
              <div className="flex items-start">
                <div className="w-20 h-20 bg-gray-300 rounded-full flex items-center justify-center mr-6 flex-shrink-0">
                  <span className="text-gray-500 text-sm">Photo</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-navy mb-2">About {post.author}</h3>
                  <p className="text-gray-700 mb-4">
                    Former HVAC business owner turned exit advisor. Sold his company in 2022 and now helps other owners do the same. Certified Business Intermediary (CBI).
                  </p>
                  <div className="flex space-x-4">
                    <a href="#" className="text-gray-400 hover:text-orange transition-colors">
                      LinkedIn
                    </a>
                    <a href="#" className="text-gray-400 hover:text-orange transition-colors">
                      Twitter
                    </a>
                    <a href="#" className="text-gray-400 hover:text-orange transition-colors">
                      Email
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* CTA Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="bg-blue-50 rounded-2xl p-8 mt-12 text-center"
            >
              <h3 className="text-3xl font-bold text-navy mb-4">
                Ready To Calculate Your Business Value?
              </h3>
              <p className="text-lg text-gray-600 mb-6">
                See what your HVAC business is really worth in 5 minutes
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => window.location.href = '/'}
                  className="btn-primary"
                >
                  Try The Calculator
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => window.location.href = '/book-call'}
                  className="btn-secondary"
                >
                  Book A Call
                </motion.button>
              </div>
            </motion.div>

            {/* Related Articles */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.0 }}
              className="mt-16"
            >
              <h3 className="text-3xl font-bold text-navy mb-8">You Might Also Like</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {relatedPosts.map((relatedPost) => (
                  <motion.article
                    key={relatedPost.id}
                    whileHover={{ scale: 1.02 }}
                    className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300"
                  >
                    <div className="h-32 bg-gray-300 flex items-center justify-center">
                      <span className="text-gray-500 text-sm">Image</span>
                    </div>
                    <div className="p-4">
                      <h4 className="font-bold text-navy mb-2 line-clamp-2">
                        {relatedPost.title}
                      </h4>
                      <p className="text-gray-500 text-sm">{relatedPost.readTime}</p>
                    </div>
                  </motion.article>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-8 space-y-8">
              {/* Table of Contents */}
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h3 className="font-bold text-navy mb-4">In This Article</h3>
                <ul className="space-y-2 text-sm">
                  <li>
                    <a href="#section1" className="text-gray-600 hover:text-orange transition-colors">
                      The "EBITDA Adjustment" Game
                    </a>
                  </li>
                  <li>
                    <a href="#section2" className="text-gray-600 hover:text-orange transition-colors">
                      The "Synergy Discount"
                    </a>
                  </li>
                  <li>
                    <a href="#section3" className="text-gray-600 hover:text-orange transition-colors">
                      The "Market Timing" Excuse
                    </a>
                  </li>
                  <li>
                    <a href="#section4" className="text-gray-600 hover:text-orange transition-colors">
                      How to Counter These Tactics
                    </a>
                  </li>
                </ul>
              </div>

              {/* CTA Card */}
              <div className="bg-orange rounded-xl p-6 text-white">
                <h3 className="font-bold text-lg mb-2">Want Help?</h3>
                <p className="text-sm mb-4">Book a free call to discuss your exit</p>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => window.location.href = '/book-call'}
                  className="w-full bg-white text-navy font-semibold py-2 px-4 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  Schedule Now
                </motion.button>
              </div>

              {/* Related Articles */}
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h3 className="font-bold text-navy mb-4">Related Reading</h3>
                <div className="space-y-4">
                  {relatedPosts.map((relatedPost) => (
                    <div key={relatedPost.id} className="flex items-start space-x-3">
                      <div className="w-16 h-12 bg-gray-300 rounded flex-shrink-0 flex items-center justify-center">
                        <span className="text-gray-500 text-xs">Img</span>
                      </div>
                      <div>
                        <h4 className="text-sm font-semibold text-navy line-clamp-2 mb-1">
                          {relatedPost.title}
                        </h4>
                        <p className="text-xs text-gray-500">{relatedPost.readTime}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default BlogPost;

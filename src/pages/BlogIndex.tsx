import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Calendar, Clock, ArrowRight } from 'lucide-react';
import Footer from '../components/Footer';

const BlogIndex = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All Articles');

  const categories = [
    'All Articles',
    'Exit Strategy',
    'Valuation',
    'Case Studies',
    'PE & Buyers',
    'Team & Culture',
    'Owner Stories'
  ];

  const featuredPost = {
    id: '1',
    title: 'The 3 Things Private Equity Firms Don\'t Want You To Know',
    excerpt: 'Before you accept that offer, read this. Most HVAC owners leave $500K+ on the table because they don\'t know these three negotiation tactics...',
    category: 'Exit Strategy',
    author: 'Alex Turner',
    date: 'March 15, 2025',
    readTime: '8 min read',
    image: '/api/placeholder/1200/675',
    slug: 'pe-firms-secrets'
  };

  const blogPosts = [
    {
      id: '2',
      title: 'How Bob Sold His HVAC Company for $4.2M (And Kept All His Employees)',
      excerpt: 'Most brokers told Bob his 15-person HVAC company was worth $2.8M. Here\'s how we got him $4.2M...',
      category: 'Case Studies',
      author: 'Alex Turner',
      date: 'Jan 20, 2025',
      readTime: '5 min read',
      image: '/api/placeholder/400/225',
      slug: 'bob-case-study'
    },
    {
      id: '3',
      title: 'The EBITDA Multiple Myth: Why Your Business Is Worth More Than 3x',
      excerpt: 'Stop using outdated multiples. Here\'s what really determines your HVAC business value...',
      category: 'Valuation',
      author: 'Sarah Johnson',
      date: 'Jan 18, 2025',
      readTime: '6 min read',
      image: '/api/placeholder/400/225',
      slug: 'ebitda-multiple-myth'
    },
    {
      id: '4',
      title: 'What PE Actually Does After Buying Your Business',
      excerpt: 'The truth about what happens to your employees and culture after a PE acquisition...',
      category: 'PE & Buyers',
      author: 'Mike Chen',
      date: 'Jan 15, 2025',
      readTime: '7 min read',
      image: '/api/placeholder/400/225',
      slug: 'pe-after-acquisition'
    },
    {
      id: '5',
      title: 'The 90-Day Exit Preparation Checklist',
      excerpt: 'Everything you need to do before going to market to maximize your sale price...',
      category: 'Exit Strategy',
      author: 'Alex Turner',
      date: 'Jan 12, 2025',
      readTime: '4 min read',
      image: '/api/placeholder/400/225',
      slug: '90-day-checklist'
    },
    {
      id: '6',
      title: 'From $2.8M Offer to $5.1M Close: Mike\'s Story',
      excerpt: 'How one HVAC owner turned down multiple lowball offers and found the right buyer...',
      category: 'Case Studies',
      author: 'Sarah Johnson',
      date: 'Jan 10, 2025',
      readTime: '6 min read',
      image: '/api/placeholder/400/225',
      slug: 'mike-case-study'
    },
    {
      id: '7',
      title: '7 Factors That Increase Sale Price By $500K+',
      excerpt: 'Simple changes you can make today to dramatically increase your business value...',
      category: 'Valuation',
      author: 'Mike Chen',
      date: 'Jan 8, 2025',
      readTime: '5 min read',
      image: '/api/placeholder/400/225',
      slug: 'increase-sale-price'
    }
  ];

  const filteredPosts = blogPosts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All Articles' || post.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-6xl font-bold text-navy mb-6">
              The Exit Playbook
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              Straight talk about selling your HVAC business, protecting your legacy, and retiring on your terms.
            </p>
            
            <div className="max-w-md mx-auto relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search articles..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border-2 border-gray-200 rounded-lg focus:border-orange focus:outline-none transition-colors duration-200"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Featured Post */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-shadow duration-300"
          >
            <div className="md:flex">
              <div className="md:w-1/2">
                <div className="h-64 md:h-full bg-gray-300 flex items-center justify-center">
                  <span className="text-gray-500">Featured Image</span>
                </div>
              </div>
              <div className="md:w-1/2 p-8">
                <div className="inline-block bg-orange text-white text-sm font-semibold px-3 py-1 rounded-full mb-4">
                  {featuredPost.category}
                </div>
                <h2 className="text-3xl font-bold text-navy mb-4">
                  {featuredPost.title}
                </h2>
                <p className="text-lg text-gray-600 mb-6">
                  {featuredPost.excerpt}
                </p>
                <div className="flex items-center text-gray-500 text-sm mb-6">
                  <span>By {featuredPost.author}</span>
                  <span className="mx-2">•</span>
                  <Calendar className="w-4 h-4 mr-1" />
                  <span>{featuredPost.date}</span>
                  <span className="mx-2">•</span>
                  <Clock className="w-4 h-4 mr-1" />
                  <span>{featuredPost.readTime}</span>
                </div>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => window.location.href = `/blog/${featuredPost.slug}`}
                  className="btn-primary"
                >
                  Read Article →
                </motion.button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-3 rounded-lg font-semibold transition-all duration-200 ${
                  selectedCategory === category
                    ? 'text-navy border-b-3 border-orange bg-orange/5'
                    : 'text-gray-600 hover:text-orange'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Article Grid */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.map((post, index) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                <div className="h-48 bg-gray-300 flex items-center justify-center">
                  <span className="text-gray-500">Article Image</span>
                </div>
                <div className="p-6">
                  <div className="inline-block bg-blue-100 text-blue-800 text-xs font-semibold px-2 py-1 rounded-full mb-3">
                    {post.category}
                  </div>
                  <h3 className="text-xl font-bold text-navy mb-3 line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center text-gray-500 text-xs mb-4">
                    <span>{post.readTime}</span>
                    <span className="mx-1">•</span>
                    <span>{post.date}</span>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => window.location.href = `/blog/${post.slug}`}
                    className="text-orange font-semibold text-sm hover:text-orange/80 transition-colors flex items-center"
                  >
                    Read More <ArrowRight className="w-4 h-4 ml-1" />
                  </motion.button>
                </div>
              </motion.article>
            ))}
          </div>

          {filteredPosts.length === 0 && (
            <div className="text-center py-16">
              <p className="text-gray-500 text-lg">No articles found matching your criteria.</p>
            </div>
          )}
        </div>
      </section>

      {/* Pagination */}
      <section className="py-8 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-center">
            <div className="flex space-x-2">
              <button className="px-3 py-2 text-gray-500 hover:text-navy transition-colors">
                Previous
              </button>
              <button className="px-3 py-2 bg-orange text-white rounded-lg">
                1
              </button>
              <button className="px-3 py-2 text-gray-500 hover:text-navy transition-colors">
                2
              </button>
              <button className="px-3 py-2 text-gray-500 hover:text-navy transition-colors">
                3
              </button>
              <button className="px-3 py-2 text-gray-500 hover:text-navy transition-colors">
                4
              </button>
              <button className="px-3 py-2 text-gray-500 hover:text-navy transition-colors">
                Next
              </button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default BlogIndex;

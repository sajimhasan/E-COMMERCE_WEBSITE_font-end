import React from 'react'
import { motion } from 'framer-motion'
import { FiArrowRight } from 'react-icons/fi'
import { Link } from 'react-router-dom'

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-50 via-white to-primary-50">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary-500/10 via-transparent to-transparent" />
      </div>

      {/* Floating Elements */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute bg-gradient-to-r from-primary-500/20 to-pink-500/20 rounded-full"
            style={{
              width: Math.random() * 100 + 50,
              height: Math.random() * 100 + 50,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              x: [0, Math.random() * 20 - 10, 0],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-primary-500 to-pink-500 text-white px-4 py-2 rounded-full text-sm font-semibold mb-6">
              <span>✨</span>
              <span>NEW COLLECTION 2024</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              <span className="bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
                Elevate Your
              </span>
              <br />
              <span className="bg-gradient-to-r from-primary-600 to-pink-600 bg-clip-text text-transparent">
                Style Game
              </span>
            </h1>

            <p className="text-xl text-gray-600 mb-8 max-w-lg">
              Discover premium fashion that blends comfort with sophistication. 
              Curated collections for the modern individual.
            </p>

            <div className="flex flex-wrap gap-4">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link
                  to="/products"
                  className="group inline-flex items-center bg-gradient-to-r from-gray-900 to-gray-700 text-white px-8 py-4 rounded-full font-semibold shadow-xl hover:shadow-2xl transition-all duration-300"
                >
                  Shop Collection
                  <FiArrowRight className="ml-2 group-hover:translate-x-2 transition-transform" />
                </Link>
              </motion.div>
              
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link
                  to="/products?category=new"
                  className="inline-flex items-center border-2 border-gray-900 text-gray-900 px-8 py-4 rounded-full font-semibold hover:bg-gray-900 hover:text-white transition-all duration-300"
                >
                  View New Arrivals
                </Link>
              </motion.div>
            </div>

            {/* Stats */}
            <div className="flex space-x-8 mt-12">
              <div>
                <div className="text-3xl font-bold bg-gradient-to-r from-primary-600 to-pink-600 bg-clip-text text-transparent">
                  10K+
                </div>
                <div className="text-gray-500">Happy Customers</div>
              </div>
              <div>
                <div className="text-3xl font-bold bg-gradient-to-r from-primary-600 to-pink-600 bg-clip-text text-transparent">
                  500+
                </div>
                <div className="text-gray-500">Premium Products</div>
              </div>
              <div>
                <div className="text-3xl font-bold bg-gradient-to-r from-primary-600 to-pink-600 bg-clip-text text-transparent">
                  24/7
                </div>
                <div className="text-gray-500">Support</div>
              </div>
            </div>
          </motion.div>

          {/* Hero Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-primary-500 to-pink-500 rounded-3xl blur-2xl opacity-20 animate-pulse" />
              
              {/* Main Image */}
              <div className="relative bg-white rounded-3xl shadow-2xl overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1200&h=800&fit=crop&crop=center"
                  alt="Fashion Model"
                  className="w-full h-[600px] object-cover"
                />
                
                {/* Floating Card 1 */}
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="absolute -left-8 top-1/4 bg-white p-4 rounded-2xl shadow-xl"
                >
                  <div className="w-24 h-32 bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg mb-2" />
                  <div className="text-sm font-semibold">Casual Wear</div>
                  <div className="text-xs text-gray-500">From $49</div>
                </motion.div>

                {/* Floating Card 2 */}
                <motion.div
                  animate={{ y: [0, 10, 0] }}
                  transition={{ duration: 3, repeat: Infinity, delay: 1 }}
                  className="absolute -right-8 bottom-1/4 bg-white p-4 rounded-2xl shadow-xl"
                >
                  <div className="w-24 h-32 bg-gradient-to-br from-pink-50 to-pink-100 rounded-lg mb-2" />
                  <div className="text-sm font-semibold">Evening Wear</div>
                  <div className="text-xs text-gray-500">From $99</div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <div className="text-gray-400 text-sm">Scroll to explore</div>
        <div className="w-6 h-10 border-2 border-gray-300 rounded-full mx-auto mt-2">
          <div className="w-1 h-3 bg-gray-400 rounded-full mx-auto mt-2" />
        </div>
      </motion.div>
    </section>
  )
}

export default Hero
import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiGrid, FiList, FiFilter, FiX } from 'react-icons/fi'
import ProductCard from './ProductCard'

const ProductGrid = ({ products }) => {
  const [viewMode, setViewMode] = useState('grid')
  const [showFilters, setShowFilters] = useState(false)
  const [selectedFilters, setSelectedFilters] = useState({
    category: 'all',
    price: 'all',
    size: 'all',
    color: 'all'
  })

  const filters = [
    {
      title: 'Category',
      options: ['All', 'T-Shirts', 'Shirts', 'Pants', 'Jackets', 'Dresses', 'Shoes']
    },
    {
      title: 'Price',
      options: ['All', 'Under $50', '$50 - $100', '$100 - $200', 'Over $200']
    },
    {
      title: 'Size',
      options: ['All', 'XS', 'S', 'M', 'L', 'XL', 'XXL']
    },
    {
      title: 'Color',
      options: ['All', 'Black', 'White', 'Blue', 'Red', 'Green', 'Gray']
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Filter Bar */}
      <div className="sticky top-20 z-40 bg-white/95 backdrop-blur-md shadow-sm">
        <div className="container mx-auto px-6 py-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center space-x-2 bg-gray-100 hover:bg-gray-200 px-4 py-2 rounded-lg font-medium"
              >
                <FiFilter />
                <span>Filters</span>
              </button>
              
              {/* Active Filters */}
              <div className="flex flex-wrap gap-2">
                {Object.entries(selectedFilters).map(([key, value]) => {
                  if (value !== 'all') {
                    return (
                      <div
                        key={key}
                        className="flex items-center space-x-1 bg-primary-100 text-primary-700 px-3 py-1 rounded-full text-sm"
                      >
                        <span className="capitalize">{key}: {value}</span>
                        <button
                          onClick={() => setSelectedFilters(prev => ({ ...prev, [key]: 'all' }))}
                          className="hover:text-primary-900"
                        >
                          <FiX />
                        </button>
                      </div>
                    )
                  }
                  return null
                })}
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <span className="text-gray-600">
                {products.length} products
              </span>
              
              <div className="flex bg-gray-100 p-1 rounded-lg">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 rounded ${viewMode === 'grid' ? 'bg-white shadow' : ''}`}
                >
                  <FiGrid />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 rounded ${viewMode === 'list' ? 'bg-white shadow' : ''}`}
                >
                  <FiList />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Filter Sidebar */}
      <AnimatePresence>
        {showFilters && (
          <motion.div
            initial={{ opacity: 0, x: -300 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -300 }}
            className="fixed inset-y-0 left-0 z-50 w-80 bg-white shadow-2xl p-6 overflow-y-auto lg:static lg:shadow-none lg:bg-transparent"
          >
            <div className="flex justify-between items-center mb-8 lg:hidden">
              <h3 className="text-xl font-bold">Filters</h3>
              <button onClick={() => setShowFilters(false)}>
                <FiX className="text-2xl" />
              </button>
            </div>

            {filters.map((filter) => (
              <div key={filter.title} className="mb-8">
                <h4 className="font-bold text-lg mb-4">{filter.title}</h4>
                <div className="space-y-2">
                  {filter.options.map((option) => (
                    <button
                      key={option}
                      onClick={() => setSelectedFilters(prev => ({ 
                        ...prev, 
                        [filter.title.toLowerCase()]: option.toLowerCase() 
                      }))}
                      className={`block w-full text-left px-4 py-2 rounded-lg transition-colors ${
                        selectedFilters[filter.title.toLowerCase()] === option.toLowerCase()
                          ? 'bg-primary-500 text-white'
                          : 'hover:bg-gray-100'
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>
            ))}

            <button className="w-full bg-gradient-to-r from-gray-900 to-gray-700 text-white py-3 rounded-lg font-semibold hover:shadow-lg transition-shadow">
              Apply Filters
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Products */}
      <div className="container mx-auto px-6 py-8">
        {viewMode === 'grid' ? (
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
          >
            {products.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <div className="space-y-6">
            {products.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow p-6"
              >
                <div className="flex gap-6">
                  <div className="w-64 h-64 rounded-xl overflow-hidden">
                    <img
                      src={product.images[0]}
                      alt={product.name}
                      className="w-full h-full object-cover hover:scale-105 transition-transform"
                    />
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between">
                      <div>
                        <h3 className="text-2xl font-bold">{product.name}</h3>
                        <p className="text-gray-500">{product.category}</p>
                      </div>
                      <div className="text-right">
                        <div className="text-3xl font-bold">${product.price}</div>
                        {product.originalPrice && (
                          <div className="text-gray-400 line-through">
                            ${product.originalPrice}
                          </div>
                        )}
                      </div>
                    </div>
                    <p className="mt-4 text-gray-600">{product.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default ProductGrid
import React from 'react'
import { Link } from 'react-router-dom'

const Footer = () => {
  return (
     <footer className="bg-gray-900/50 border-t border-gray-700 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <div className="text-green-400 text-2xl font-bold mb-4">SoilX</div>
              <p className="text-gray-300 mb-6 max-w-md">
                Empowering farmers with AI-driven insights for sustainable and profitable agriculture.
              </p>
              <div className="flex flex-wrap gap-4">
                {['About', 'Features', 'Contact'].map((item) => (
                  <Link
                    key={item}
                    to={"/"+item.toLowerCase()}
                    className="text-gray-400 hover:text-green-400 transition-colors"
                  >
                    {item}
                  </Link>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-green-400 text-lg font-semibold mb-4">Get Started Today</h3>
              <Link
                to={'/chat'}
                className="bg-green-400 w-fit text-gray-900 px-6 py-3 rounded-lg font-bold hover:bg-green-300 transition-colors flex items-center space-x-2"
              >
                <span>🤖</span>
                <span>Try AI Chat Bot</span>
              </Link>
            </div>
          </div>
          <div className="border-t border-gray-700 mt-8 pt-8 text-center">
            <p className="text-gray-500">
              © {new Date().getFullYear()} SoilX Technologies. All rights reserved. 
              Smart AI for Smarter Farming 🌱
            </p>
          </div>
        </div>
      </footer>
  )
}

export default Footer
import React, { useState } from 'react';
import { FiMenu, FiX, FiArrowRight } from 'react-icons/fi';
import { FaShip, FaWarehouse, FaBoxes, FaGlobeAmericas } from 'react-icons/fa';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center">
            <FaShip className="text-blue-600 text-2xl mr-2" />
            <span className="text-xl font-bold text-blue-800">GlobalFreight</span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#" className="text-blue-800 font-medium hover:text-blue-600 transition">
              Home
            </a>
            <a href="#" className="text-gray-600 hover:text-blue-600 transition">
              Services
            </a>
            <a href="#" className="text-gray-600 hover:text-blue-600 transition">
              Tracking
            </a>
            <a href="#" className="text-gray-600 hover:text-blue-600 transition">
              About Us
            </a>
            <a href="#" className="text-gray-600 hover:text-blue-600 transition">
              Contact
            </a>
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition transform hover:scale-105">
              Get Quote
            </button>
          </nav>

          {/* Mobile menu button */}
          <button
            onClick={toggleMenu}
            className="md:hidden text-gray-600 focus:outline-none"
            aria-label="Toggle menu"
          >
            {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden absolute top-20 left-0 right-0 bg-white shadow-lg py-4 px-6">
            <div className="flex flex-col space-y-4">
              <a
                href="#"
                className="flex items-center justify-between py-2 text-blue-800 font-medium border-b border-gray-100"
              >
                Home <FiArrowRight className="text-blue-600" />
              </a>
              <a
                href="#"
                className="flex items-center justify-between py-2 text-gray-600 hover:text-blue-600 border-b border-gray-100"
              >
                <div className="flex items-center">
                  <FaWarehouse className="mr-3 text-blue-500" />
                  Services
                </div>
                <FiArrowRight className="text-blue-600" />
              </a>
              <a
                href="#"
                className="flex items-center justify-between py-2 text-gray-600 hover:text-blue-600 border-b border-gray-100"
              >
                <div className="flex items-center">
                  <FaBoxes className="mr-3 text-blue-500" />
                  Tracking
                </div>
                <FiArrowRight className="text-blue-600" />
              </a>
              <a
                href="#"
                className="flex items-center justify-between py-2 text-gray-600 hover:text-blue-600 border-b border-gray-100"
              >
                <div className="flex items-center">
                  <FaGlobeAmericas className="mr-3 text-blue-500" />
                  About Us
                </div>
                <FiArrowRight className="text-blue-600" />
              </a>
              <a
                href="#"
                className="flex items-center justify-between py-2 text-gray-600 hover:text-blue-600 border-b border-gray-100"
              >
                Contact <FiArrowRight className="text-blue-600" />
              </a>
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-3 rounded-lg mt-4 transition transform hover:scale-105">
                Get Free Quote
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
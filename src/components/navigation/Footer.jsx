import React from 'react';
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaFacebook, FaTwitter, FaLinkedin, FaInstagram, FaShip } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center">
              <FaShip className="text-blue-400 text-2xl mr-2" />
              <span className="text-xl font-bold">GlobalFreight</span>
            </div>
            <p className="text-gray-400">
              Streamlining global logistics with innovative freight solutions and customs expertise since 2010.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-blue-400 transition">
                <FaFacebook size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-blue-400 transition">
                <FaTwitter size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-blue-400 transition">
                <FaLinkedin size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-blue-400 transition">
                <FaInstagram size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-gray-400 hover:text-blue-400 transition flex items-center">
                  <span className="w-1 h-1 bg-blue-400 mr-2 rounded-full"></span>
                  Home
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-blue-400 transition flex items-center">
                  <span className="w-1 h-1 bg-blue-400 mr-2 rounded-full"></span>
                  Services
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-blue-400 transition flex items-center">
                  <span className="w-1 h-1 bg-blue-400 mr-2 rounded-full"></span>
                  Tracking
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-blue-400 transition flex items-center">
                  <span className="w-1 h-1 bg-blue-400 mr-2 rounded-full"></span>
                  About Us
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-blue-400 transition flex items-center">
                  <span className="w-1 h-1 bg-blue-400 mr-2 rounded-full"></span>
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Our Services</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-gray-400 hover:text-blue-400 transition flex items-center">
                  <span className="w-1 h-1 bg-blue-400 mr-2 rounded-full"></span>
                  Air Freight
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-blue-400 transition flex items-center">
                  <span className="w-1 h-1 bg-blue-400 mr-2 rounded-full"></span>
                  Ocean Freight
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-blue-400 transition flex items-center">
                  <span className="w-1 h-1 bg-blue-400 mr-2 rounded-full"></span>
                  Customs Clearance
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-blue-400 transition flex items-center">
                  <span className="w-1 h-1 bg-blue-400 mr-2 rounded-full"></span>
                  Warehousing
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-blue-400 transition flex items-center">
                  <span className="w-1 h-1 bg-blue-400 mr-2 rounded-full"></span>
                  Supply Chain Solutions
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Contact Us</h3>
            <div className="space-y-3">
              <div className="flex items-start">
                <FaMapMarkerAlt className="text-blue-400 mt-1 mr-3" />
                <p className="text-gray-400">
                  123 Logistics Park,<br />
                  Industrial Area,<br />
                  Dubai, UAE
                </p>
              </div>
              <div className="flex items-center">
                <FaPhoneAlt className="text-blue-400 mr-3" />
                <a href="tel:+97141234567" className="text-gray-400 hover:text-blue-400 transition">
                  +971 4 123 4567
                </a>
              </div>
              <div className="flex items-center">
                <FaEnvelope className="text-blue-400 mr-3" />
                <a href="mailto:info@globalfreight.com" className="text-gray-400 hover:text-blue-400 transition">
                  info@globalfreight.com
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-800 my-8"></div>

        {/* Copyright */}
        <div className="flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} GlobalFreight. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="text-gray-500 hover:text-blue-400 text-sm transition">
              Privacy Policy
            </a>
            <a href="#" className="text-gray-500 hover:text-blue-400 text-sm transition">
              Terms of Service
            </a>
            <a href="#" className="text-gray-500 hover:text-blue-400 text-sm transition">
              Sitemap
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
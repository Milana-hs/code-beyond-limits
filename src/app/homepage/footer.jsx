import React from 'react';
import { FaInstagram, FaLinkedin } from 'react-icons/fa';

export default function Footer() {
  return (
    <footer className="bg-[#0a0a0a] border-t border-gray-800 py-12 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center">
          {/* Social Media Links */}
          <div className="mb-8 md:mb-0">
            <h3 className="text-xl font-semibold text-white mb-4">Connect With Us</h3>
            
            <div className="space-y-3">
              {/* Directorate of Alumni Affairs */}
              <div>
                <h4 className="text-gray-400 mb-2">Directorate of Alumni Affairs</h4>
                <div className="flex flex-wrap gap-4">
                  <a 
                    href="https://instagram.com/alumni_srmist" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-gray-300 hover:text-white transition-colors flex items-center"
                  >
                    <FaInstagram className="mr-2" /> @alumni_srmist
                  </a>
                  <a 
                    href="https://linkedin.com/in/directorate-alumni-affairs-srmist" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-gray-300 hover:text-white transition-colors flex items-center"
                  >
                    <FaLinkedin className="mr-2" /> @directorate-alumni-affairs-srmist
                  </a>
                </div>
              </div>
              
              {/* FSH */}
              <div>
                <h4 className="text-gray-400 mb-2">Faculty of Science and Humanities</h4>
                <div className="flex flex-wrap gap-4">
                  <a 
                    href="https://instagram.com/fsh_srmist" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-gray-300 hover:text-white transition-colors flex items-center"
                  >
                    <FaInstagram className="mr-2" /> @fsh_srmist
                  </a>
                  <a 
                    href="https://linkedin.com/in/fsh-srmist" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-gray-300 hover:text-white transition-colors flex items-center"
                  >
                    <FaLinkedin className="mr-2" /> @fsh-srmist
                  </a>
                </div>
              </div>
            </div>
          </div>
          
          {/* Developer Credits */}
          <div className="text-center md:text-right">
            <h3 className="text-xl font-semibold text-white mb-4">Credits</h3>
            <p className="text-gray-400">Developed by</p>
            <p className="text-white font-medium">Chan's Team</p>
            <p className="text-gray-500 text-sm mt-2">SRM Institute of Science and Technology</p>
          </div>
        </div>
        
        {/* Copyright */}
        <div className="mt-12 pt-6 border-t border-gray-800 text-center">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} SRMIST. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
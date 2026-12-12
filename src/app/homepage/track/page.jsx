'use client';

import { useState, useEffect, useRef } from 'react';
import Folder from '@/components/Folder';
import { FaGraduationCap, FaHeartbeat, FaLeaf, FaLightbulb, FaMoneyBillWave } from 'react-icons/fa';

const techCategories = [
  {
    id: 'health',
    name: 'HealthTech',
    color: '#4CAF50',
    icon: 'Heartbeat',
    overview: 'Focuses on discovering hidden challenges in health and wellness. Participants are encouraged to design creative solutions that improve physical, mental, or community well-being in ways that go beyond conventional approaches.',
    problemStatements: [
      'Develop a solution that improves everyday wellness and lifestyle, such as fitness, mental well-being, or work-life balance, using innovative technology.',
      'Create a tool or system that detects, prevents, or manages overlooked health conditions in communities, schools, or workplaces, focusing on early intervention and impact.'
    ]
  },
  {
    id: 'edu',
    name: 'EduTech',
    color: '#2196F3',
    icon: 'GraduationCap',
    overview: 'Encourages rethinking education and learning. Participants should develop solutions that make education more engaging, accessible, and impactful, addressing gaps often unnoticed in traditional learning systems.',
    problemStatements: [
      'Create a solution that addresses gaps in learning engagement or accessibility, making education more inclusive and effective.',
      'Innovate a platform or tool that transforms a routine educational process into an interactive and impactful experience.'
    ]
  },
  {
    id: 'fin',
    name: 'FinTech',
    color: '#FF9800',
    icon: 'MoneyBillWave',
    overview: 'Focuses on financial innovation that addresses hidden challenges. Participants should design tools or platforms that simplify, secure, and improve financial experiences in ways not typically seen.',
    problemStatements: [
      'Develop a solution that tackles hidden financial challenges faced by students, individuals, or small communities.',
      'Design a tool that enables smarter, more informed financial decision-making, beyond traditional banking solutions.'
    ]
  },
  {
    id: 'green',
    name: 'GreenTech',
    color: '#8BC34A',
    icon: 'Leaf',
    overview: 'Encourages sustainable solutions that tackle overlooked environmental challenges. Participants are invited to innovate in ways that make sustainability practical, effective, and impactful.',
    problemStatements: [
      'Develop a digital solution that transforms everyday waste, emissions, or energy usage data into actionable insights for sustainable living.',
      'Design a community-driven platform that motivates collective action for environmental change through gamification or real-time tracking.'
    ]
  },
  {
    id: 'inno',
    name: 'InnoTech',
    color: '#9C27B0',
    icon: 'Lightbulb',
    overview: 'A free track for bold, boundary-pushing ideas that do not fit the other categories. Participants can combine domains or explore unconventional problems to create imaginative and impactful solutions.',
    problemStatements: [
      'Explore unconventional problems that don\'t fit existing categories and create bold, imaginative solutions.',
      'Combine multiple technologies or domains to develop a project that pushes the boundaries of innovation and impact.'
    ]
  }
];

export default function Track() {
  const [expandedPaperId, setExpandedPaperId] = useState(null);
  const [autoOpen, setAutoOpen] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const folderRef = useRef(null);

  // Check for mobile viewport
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setAutoOpen(true);
        } else {
          setAutoOpen(false);
        }
      },
      { threshold: 0.5 }
    );

    if (folderRef.current) {
      observer.observe(folderRef.current);
    }

    return () => {
      if (folderRef.current) {
        observer.unobserve(folderRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (expandedPaperId) {
      setShowModal(true);
      // Prevent body scroll when modal is open on mobile
      if (isMobile) {
        document.body.style.overflow = 'hidden';
      }
    } else {
      setShowModal(false);
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [expandedPaperId, isMobile]);

  const handleCardClick = (category) => {
    if (category) {
      setExpandedPaperId(category.id);
    } else {
      setExpandedPaperId(null);
    }
  };

  // Find the expanded category data
  const expandedCategory = expandedPaperId 
    ? techCategories.find(cat => cat.id === expandedPaperId)
    : null;

  return (
    <div className="min-h-screen font-archivo bg-[#0c0c0c] text-white p-4 md:p-10 relative overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-2xl md:text-4xl lg:text-5xl font-bold text-center mb-2 px-4">Tech Innovation Challenge</h1>
        <p className="text-base md:text-xl text-center text-gray-300 mb-8 md:mb-12 px-4">
          {isMobile ? 'Tap on the folder to explore tech categories' : 'Click on the folder to explore tech categories'}
        </p>
        
        <div className="flex justify-center items-center min-h-[60vh] md:min-h-[80vh] mt-80 md:mt-24">
          <div ref={folderRef} className="flex justify-center items-center" style={{ height: isMobile ? '450px' : '500px' }}>
            <Folder 
              size={isMobile ? 1.3 : 2} 
              color="#4A4A4A" 
              className="custom-folder"
              techCategories={techCategories}
              onCardClick={handleCardClick}
              expandedPaperId={expandedPaperId}
              autoOpen={autoOpen}
            />
          </div>
        </div>
      </div>

      {/* Backdrop for expanded paper */}
      {expandedPaperId && (
        <div
          className={`fixed inset-0 bg-black bg-opacity-70 backdrop-blur-sm z-40 transition-opacity duration-300 ${
            showModal ? 'opacity-100' : 'opacity-0'
          }`}
          onClick={() => setExpandedPaperId(null)}
        ></div>
      )}

      {/* Expanded Paper Modal - More compact on mobile */}
      {expandedCategory && (
        <div 
          className={`fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 ${
            isMobile ? 'w-[90vw] h-[50vh]' : 'w-[80vw] max-w-[800px] max-h-[80vh]'
          } overflow-y-auto bg-[#1a1a1a] border rounded-lg z-50 p-4 md:p-6 text-gray-200 transition-all duration-300 ease-out ${
            showModal 
              ? 'opacity-100 scale-100' 
              : 'opacity-0 scale-95'
          }`}
          style={{ 
            borderColor: '#4A4A4A', 
            boxShadow: '0 0 20px rgba(74, 74, 74, 0.3)'
          }}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex justify-between items-start mb-2">
            <div className="flex items-center">
              <div 
                className={`${isMobile ? 'w-8 h-8' : 'w-10 h-10'} rounded-full mr-3 flex items-center justify-center`}
                style={{ backgroundColor: '#4A4A4A' }}
              >
                {expandedCategory.icon === 'Heartbeat' && <FaHeartbeat className={`text-white ${isMobile ? 'text-base' : 'text-lg'}`} />}
                {expandedCategory.icon === 'GraduationCap' && <FaGraduationCap className={`text-white ${isMobile ? 'text-base' : 'text-lg'}`} />}
                {expandedCategory.icon === 'MoneyBillWave' && <FaMoneyBillWave className={`text-white ${isMobile ? 'text-base' : 'text-lg'}`} />}
                {expandedCategory.icon === 'Leaf' && <FaLeaf className={`text-white ${isMobile ? 'text-base' : 'text-lg'}`} />}
                {expandedCategory.icon === 'Lightbulb' && <FaLightbulb className={`text-white ${isMobile ? 'text-base' : 'text-lg'}`} />}
              </div>
              <h2 className={`${isMobile ? 'text-xl' : 'text-2xl'} font-bold`}>{expandedCategory.name}</h2>
            </div>
            <button
              onClick={() => setExpandedPaperId(null)}
              className="text-gray-400 hover:text-white text-2xl transition-colors duration-200"
            >
              &times;
            </button>
          </div>
          
          <div className="mb-4 md:mb-6">
            <h3 className={`${isMobile ? 'text-base' : 'text-lg'} font-semibold mb-2 text-gray-300`}>Overview</h3>
            <p className="text-gray-400 text-sm md:text-base leading-relaxed">{expandedCategory.overview}</p>
          </div>
          
          <div>
            <h3 className={`${isMobile ? 'text-base' : 'text-lg'} font-semibold mb-3 text-gray-300`}>Problem Statements</h3>
            <ul className="space-y-2 md:space-y-3">
              {expandedCategory.problemStatements.map((statement, index) => (
                <li key={index} className="flex items-start">
                  <span className={`inline-block ${
                    isMobile ? 'w-5 h-5 text-xs' : 'w-6 h-6'
                  } rounded-full flex items-center justify-center mr-3 mt-0.5 flex-shrink-0`} style={{ backgroundColor: '#4A4A4A' }}>
                    {index + 1}
                  </span>
                  <span className="text-gray-400 text-sm md:text-base flex-1 leading-relaxed">{statement}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}
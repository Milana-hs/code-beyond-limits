// components/TechCard.jsx
import { useState } from 'react';

const TechCard = ({ category, onClick, isSelected }) => {
  const [isHovered, setIsHovered] = useState(false);
  
  return (
    <div
      className={`relative cursor-pointer transition-all duration-300 ${
        isSelected ? 'z-50' : 'hover:z-40'
      }`}
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        transform: isSelected ? 'scale(1.05)' : isHovered ? 'scale(1.03)' : 'scale(1)',
        transition: 'transform 0.3s ease, box-shadow 0.3s ease',
        boxShadow: isSelected ? '0 10px 25px rgba(0,0,0,0.3)' : isHovered ? '0 8px 15px rgba(0,0,0,0.2)' : '0 4px 6px rgba(0,0,0,0.1)'
      }}
    >
      <div 
        className="w-40 h-40 rounded-lg flex flex-col items-center justify-center p-4 text-center"
        style={{ backgroundColor: category.color }}
      >
        <h3 className="text-white font-bold text-lg mb-2">{category.name}</h3>
        <div className="w-12 h-12 rounded-full bg-white bg-opacity-20 flex items-center justify-center">
          <span className="text-white text-xl">+</span>
        </div>
      </div>
    </div>
  );
};

export default TechCard;
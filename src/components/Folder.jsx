'use client';
import { useState, useEffect } from 'react';
import { FaHeartbeat, FaGraduationCap, FaMoneyBillWave, FaLeaf, FaLightbulb } from 'react-icons/fa';

const darkenColor = (hex, percent) => {
  let color = hex.startsWith('#') ? hex.slice(1) : hex;
  if (color.length === 3) {
    color = color
      .split('')
      .map(c => c + c)
      .join('');
  }
  const num = parseInt(color, 16);
  let r = (num >> 16) & 0xff;
  let g = (num >> 8) & 0xff;
  let b = num & 0xff;
  r = Math.max(0, Math.min(255, Math.floor(r * (1 - percent))));
  g = Math.max(0, Math.min(255, Math.floor(g * (1 - percent))));
  b = Math.max(0, Math.min(255, Math.floor(b * (1 - percent))));
  return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1).toUpperCase();
};

const iconMap = {
  Heartbeat: FaHeartbeat,
  GraduationCap: FaGraduationCap,
  MoneyBillWave: FaMoneyBillWave,
  Leaf: FaLeaf,
  Lightbulb: FaLightbulb
};

const Folder = ({ 
  color = '#4A4A4A', 
  size = 2, 
  className = '',
  techCategories = [],
  onCardClick,
  expandedPaperId = null,
  autoOpen = false
}) => {
  const [open, setOpen] = useState(false);
  const [paperOffsets, setPaperOffsets] = useState(Array.from({ length: 5 }, () => ({ x: 0, y: 0 })));
  const [hoveredPaper, setHoveredPaper] = useState(null);
  const [isMobile, setIsMobile] = useState(false);

  const folderBackColor = darkenColor(color, 0.15);

  // Check if mobile on mount and resize
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Control folder open state based on autoOpen prop
  useEffect(() => {
    setOpen(autoOpen);
  }, [autoOpen]);

  const handleClick = () => {
    setOpen(prev => !prev);
    if (open) {
      setPaperOffsets(Array.from({ length: 5 }, () => ({ x: 0, y: 0 })));
      setHoveredPaper(null);
    }
  };

  const handlePaperMouseMove = (e, index) => {
    if (!open || expandedPaperId !== null || isMobile) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const offsetX = (e.clientX - centerX) * 0.15;
    const offsetY = (e.clientY - centerY) * 0.15;
    setPaperOffsets(prev => {
      const newOffsets = [...prev];
      newOffsets[index] = { x: offsetX, y: offsetY };
      return newOffsets;
    });
  };

  const handlePaperMouseEnter = (index) => {
    if (!open || expandedPaperId !== null || isMobile) return;
    setHoveredPaper(index);
  };

  const handlePaperMouseLeave = (index) => {
    setPaperOffsets(prev => {
      const newOffsets = [...prev];
      newOffsets[index] = { x: 0, y: 0 };
      return newOffsets;
    });
    setHoveredPaper(null);
  };

  const folderStyle = {
    '--folder-color': color,
    '--folder-back-color': folderBackColor
  };

  // Responsive scaling
  const responsiveSize = isMobile ? Math.min(size, 1.5) : size;
  const scaleStyle = { transform: `scale(${responsiveSize})` };

const getOpenTransform = index => {
  if (isMobile) {
    // Mobile: Balanced spacing
    const yOffset = 80 + (index * 70); // Reduced spacing
    const xOffset = index % 2 === 0 ? -35 : 35; // Reduced horizontal spread
    return `translate(calc(-50% + ${xOffset}px), -${yOffset}%) rotate(${index % 2 === 0 ? -12 : 12}deg)`;
  }
  
  // Desktop: Balanced positioning - all papers out but not too far apart
  switch(index) {
    case 0: return 'translate(-200%, -120%) rotate(-18deg)'; // Balanced top-left
    case 1: return 'translate(160%, -100%) rotate(18deg)';   // Balanced top-right  
    case 2: return 'translate(-60%, -160%) rotate(8deg)';    // Balanced top-center
    case 3: return 'translate(-180%, 80%) rotate(-15deg)';   // Balanced bottom-left
    case 4: return 'translate(140%, 80%) rotate(15deg)';     // Balanced bottom-right
    default: return '';
  }
};

  const getPaperColor = index => {
    const colors = [
      '#f0f0f0',
      '#e8e8e8',
      '#ffffff',
      '#ececec',
      '#f5f5f5'
    ];
    return colors[index % colors.length];
  };

  return (
    <div style={scaleStyle} className={`${className} ${isMobile ? 'mobile-folder' : ''}`}>
      <div
        className={`group relative transition-all duration-500 ease-out cursor-pointer ${
          !open ? 'hover:-translate-y-2' : ''
        }`}
        style={{
          ...folderStyle,
          transform: open ? 'translateY(-8px)' : undefined,
          filter: !open ? 'drop-shadow(0 0 8px rgba(74, 74, 74, 0.7))' : undefined
        }}
        onClick={handleClick}
      >
        <div
          className="relative w-[150px] h-[120px] rounded-tl-0 rounded-tr-[10px] rounded-br-[10px] rounded-bl-[10px]"
          style={{ backgroundColor: folderBackColor }}
        >
          <span
            className="absolute z-0 bottom-[98%] left-0 w-[50px] h-[20px] rounded-tl-[5px] rounded-tr-[5px] rounded-bl-0 rounded-br-0"
            style={{ backgroundColor: folderBackColor }}
          ></span>
          
          {/* Tech Categories as Papers */}
          {techCategories.map((category, i) => {
            let sizeClasses = isMobile ? 'w-[85%] h-[70%]' : 'w-[70%] h-[80%]';
            
            const isExpanded = expandedPaperId === category.id;
            
            const transformStyle = open && !isExpanded
              ? `${getOpenTransform(i)} translate(${paperOffsets[i].x}px, ${paperOffsets[i].y}px)`
              : undefined;

            const IconComponent = iconMap[category.icon];

            return (
              <div
                key={category.id}
                onMouseMove={(e) => handlePaperMouseMove(e, i)}
                onMouseEnter={() => handlePaperMouseEnter(i)}
                onMouseLeave={() => handlePaperMouseLeave(i)}
                onClick={(e) => {
                  e.stopPropagation();
                  if (onCardClick) onCardClick(category);
                }}
                className={`absolute z-20 bottom-[10%] left-1/2 transition-all duration-700 ease-out ${
                  !open 
                    ? 'transform -translate-x-1/2 translate-y-[10%] group-hover:translate-y-0' 
                    : isExpanded 
                      ? 'z-50' 
                      : 'hover:scale-110 hover:z-30'
                } ${sizeClasses} ${isMobile ? 'touch-manipulation' : ''}`}
                style={{
                  ...(!open ? {} : { transform: transformStyle }),
                  backgroundColor: getPaperColor(i),
                  borderRadius: '10px',
                  boxShadow: (hoveredPaper === i && !isMobile) ? '0 10px 15px rgba(0,0,0,0.2)' : 'none',
                  border: (hoveredPaper === i && !isMobile) ? `2px solid ${category.color}` : 'none',
                  zIndex: isExpanded ? 50 : (hoveredPaper === i ? 30 : 20 + i),
                }}
              >
                {/* Normal paper content when not expanded */}
                <div className="h-full flex flex-col items-center justify-center p-2">
                  <div 
                    className={`${isMobile ? 'w-7 h-7' : 'w-8 h-8'} rounded-full mb-1 flex items-center justify-center`}
                    style={{ backgroundColor: category.color }}
                  >
                    <IconComponent className={`text-white ${isMobile ? 'text-xs' : 'text-sm'}`} />
                  </div>
                  <span className={`${isMobile ? 'text-[10px]' : 'text-xs'} font-medium text-center text-gray-800 px-1`}>
                    {category.name}
                  </span>
                </div>
              </div>
            );
          })}
          
          <div
            className={`absolute z-30 w-full h-full origin-bottom transition-all duration-500 ease-out ${
              !open ? 'group-hover:[transform:skew(15deg)_scaleY(0.6)]' : ''
            }`}
            style={{
              backgroundColor: color,
              borderRadius: '5px 10px 10px 10px',
              ...(open && { transform: 'skew(15deg) scaleY(0.6)' })
            }}
          ></div>
          <div
            className={`absolute z-30 w-full h-full origin-bottom transition-all duration-500 ease-out ${
              !open ? 'group-hover:[transform:skew(-15deg)_scaleY(0.6)]' : ''
            }`}
            style={{
              backgroundColor: color,
              borderRadius: '5px 10px 10px 10px',
              ...(open && { transform: 'skew(-15deg) scaleY(0.6)' })
            }}
          ></div>
        </div>
      </div>
    </div>
  );
};

export default Folder;
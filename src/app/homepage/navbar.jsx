// app/components/Navbar.js
"use client";
import PillNav from '@/components/PillNav';
import { useActiveSection } from '@/components/contexts/ActiveSectionContext';

const Navbar = () => {
  const { activeSection } = useActiveSection();

  return (
    <PillNav
      logo="/srmlogo.png"
      logoAlt="SRM Logo"
      items={[
        { label: 'Home', href: '#hero' },
        { label: 'About', href: '#about' },
        { label: 'Tracks', href: '#track' },
        { label: 'Rules', href: '#rules' }
      ]}
      activeHref={`#${activeSection}`}
      className="custom-nav"
      ease="power2.easeOut"
      baseColor="#000000"
      pillColor="#ffffff"
      hoveredPillTextColor="#ffffff"
      pillTextColor="#000000"
    />
  );
};

export default Navbar;
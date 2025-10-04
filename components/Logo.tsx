
import React from 'react';

const Logo: React.FC<{ className?: string }> = ({ className }) => {
  return (
    // The container will handle the shimmer effect and animation timing
    // It inherits width/height from the className prop
    <div className={`logo-container ${className}`}> 
      <img 
        src="https://i.imgur.com/Z5jlL8Y.png" 
        alt="Pane & Caffè Logo" 
        // Image styles
        className="w-full h-full"
      />
    </div>
  );
};

export default Logo;
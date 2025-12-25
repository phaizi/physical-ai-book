import React, { useEffect } from 'react';

// Component to handle anchor navigation with fallback
const AnchorFallback = ({ targetId, fallbackId = "introduction" }) => {
  useEffect(() => {
    // Check if the target element exists
    const targetElement = document.getElementById(targetId);

    if (!targetElement) {
      // If target doesn't exist, redirect to fallback
      const fallbackElement = document.getElementById(fallbackId);
      if (fallbackElement) {
        fallbackElement.scrollIntoView({ behavior: 'smooth' });
      } else {
        // If fallback doesn't exist either, go to top
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  }, [targetId, fallbackId]);

  // This component doesn't render anything visible
  return null;
};

export default AnchorFallback;
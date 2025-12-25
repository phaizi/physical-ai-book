import React, {useState, useEffect} from 'react';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {ThemeClassNames} from '@docusaurus/theme-common';
import {useLocation} from '@docusaurus/router';

const BackToTopButton = () => {
  const [showButton, setShowButton] = useState(false);
  const {siteConfig} = useDocusaurusContext();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      // Show button when scrolled more than 300px
      if (window.scrollY > 300) {
        setShowButton(true);
      } else {
        setShowButton(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    // Initial check
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const handleClick = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  // Don't show the button on the home page based on the URL
  if (location.pathname === '/' || location.pathname === '/index.html') {
    return null;
  }

  return (
    showButton && (
      <button
        aria-label="Scroll back to top"
        className={`clean-btn ${ThemeClassNames.common.backToTopButton}`}
        onClick={handleClick}
        style={{
          position: 'fixed',
          bottom: '2rem',
          right: '2rem',
          backgroundColor: 'var(--ifm-color-primary)',
          color: 'white',
          border: 'none',
          borderRadius: '50%',
          width: '3rem',
          height: '3rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          zIndex: 100,
          boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
          fontSize: '1.5rem'
        }}
      >
        {/* Up arrow icon */}
        <span style={{fontWeight: 'bold'}}>↑</span>
      </button>
    )
  );
};

export default BackToTopButton;
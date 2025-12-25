import React from 'react';
import OriginalNavbar from '@theme-original/Navbar';
import {useLocation} from '@docusaurus/router';
import clsx from 'clsx';

// Custom Navbar that wraps the original with conditional navigation items
export default function Navbar(props) {
  const location = useLocation();

  // Determine if we're on the home page or book page
  const isHomePage = location.pathname === '/' || location.pathname === '/index.html';
  const isBookPage = location.pathname.startsWith('/book');

  // Clone the original props to avoid modifying them
  const modifiedProps = {
    ...props,
    items: [...(props.items || [])] // Create a copy of items array
  };

  // Add conditional items based on the current page
  if (isHomePage) {
    // On home page, add "Book" link
    modifiedProps.items.push({
      to: '/book/introduction',
      label: 'Book',
      position: 'left',
      className: 'navbar__link--book'
    });
  } else if (isBookPage) {
    // On book page, add "Home" link
    modifiedProps.items.push({
      to: '/',
      label: 'Home',
      position: 'left',
      className: 'navbar__link--home'
    });
  }

  return (
    <>
      <OriginalNavbar {...modifiedProps} />
    </>
  );
}
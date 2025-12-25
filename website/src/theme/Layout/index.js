import React from 'react';
import OriginalLayout from '@theme-original/Layout';
import BackToTopButton from '@site/src/components/BackToTopButton';

export default function Layout(props) {
  return (
    <>
      <OriginalLayout {...props} />
      <BackToTopButton />
    </>
  );
}
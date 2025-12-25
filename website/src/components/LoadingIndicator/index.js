import React from 'react';
import clsx from 'clsx';
import styles from './styles.module.css';

const LoadingIndicator = ({ message = "Loading...", visible = true }) => {
  if (!visible) {
    return null;
  }

  return (
    <div className={styles.loadingContainer}>
      <div className={styles.spinner}></div>
      <p className={styles.loadingText}>{message}</p>
    </div>
  );
};

export default LoadingIndicator;
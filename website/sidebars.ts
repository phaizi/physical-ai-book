import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

/**
 * Creating a sidebar enables you to:
 - create an ordered group of docs
 - render a sidebar for each doc of that group
 - provide next/previous navigation

 The sidebars can be generated from the filesystem, or explicitly defined here.

 Create as many sidebars as you want.
 */
const sidebars: SidebarsConfig = {
  // Sidebar for the Physical AI & Humanoid Robotics book
  bookSidebar: [
    {
      type: 'category',
      label: 'Introduction',
      items: ['introduction'],
      link: {
        type: 'doc',
        id: 'introduction',
      },
    },
    {
      type: 'category',
      label: 'Modules',
      items: [
        'module-1',
        'module-2',
        'module-3',
        'module-4',
      ],
    },
    {
      type: 'category',
      label: 'Additional Resources',
      items: [
        'assessments',
        'hardware-requirements',
        'learning-outcomes',
        'weekly-breakdown',
        'why-physical-ai-matters',
      ],
    },
  ],
};

export default sidebars;

# Quickstart Guide: Physical AI & Humanoid Robotics Book Website

## Prerequisites

- Node.js (v18 or higher)
- npm or yarn package manager
- Git (for version control)

## Setup Instructions

### 1. Clone or Initialize the Project
```bash
# If starting fresh
mkdir physical-ai-book-website
cd physical-ai-book-website
```

### 2. Initialize Docusaurus Project with TypeScript
```bash
npx create-docusaurus@latest website classic --typescript
cd website
```

### 3. Install Additional Dependencies
```bash
npm install --save-dev @docusaurus/tsconfig @docusaurus/types
```

### 4. Project Structure
After setup, your project will have the following structure:
```
website/
├── blog/                 # Blog posts (optional)
├── docs/                 # Documentation files (book content)
├── src/
│   ├── components/       # Custom React components
│   ├── css/              # Custom CSS files
│   │   └── custom.css
│   ├── pages/            # Custom pages (e.g., home page)
│   │   └── index.tsx
│   └── theme/            # Custom theme components
├── static/               # Static assets (images, etc.)
├── docusaurus.config.js  # Main configuration
├── package.json
└── tsconfig.json         # TypeScript configuration
```

### 5. Configuration Files

#### Update `docusaurus.config.js`
```javascript
// docusaurus.config.js
import {themes as prismThemes} from 'prism-react-renderer';

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Physical AI & Humanoid Robotics',
  tagline: 'AI Systems in the Physical World. Embodied Intelligence.',
  favicon: 'img/favicon.ico',

  // Set the production url of your site here
  url: 'https://your-website-domain.com',
  // Set the /<base> pathname under which your site is served
  // For GitHub Pages: set this to '/<repository-name>/' if deploying to GitHub Pages
  baseUrl: '/',

  // GitHub pages deployment config.
  organizationName: 'phaizi', // Usually your GitHub org/user name.
  projectName: 'physical-ai-book', // Usually your repo name.

  onBrokenLinks: 'throw',
  onBrokenMarkdownLinks: 'warn',

  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang. For example, if your site is Chinese, you
  // may want to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: './sidebars.js',
          // Please change this to your repo.
          // Remove this to remove the "edit this page" links.
          editUrl:
            'https://github.com/phaizi/physical-ai-book/tree/main/',
        },
        blog: {
          showReadingTime: true,
          // Please change this to your repo.
          // Remove this to remove the "edit this page" links.
          editUrl:
            'https://github.com/phaizi/physical-ai-book/tree/main/',
        },
        theme: {
          customCss: './src/css/custom.css',
        },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      // Replace with your project's social card
      image: 'img/docusaurus-social-card.jpg',
      navbar: {
        title: 'Physical AI & Humanoid Robotics',
        logo: {
          alt: 'Physical AI Logo',
          src: 'img/logo.svg',
        },
        items: [
          {
            type: 'docSidebar',
            sidebarId: 'tutorialSidebar',
            position: 'left',
            label: 'Book',
          },
          {to: '/blog', label: 'Blog', position: 'left'},
          {
            href: 'https://github.com/phaizi/physical-ai-book',
            label: 'GitHub',
            position: 'right',
          },
        ],
      },
      footer: {
        style: 'dark',
        links: [
          {
            title: 'Docs',
            items: [
              {
                label: 'Introduction',
                to: '/docs/intro',
              },
            ],
          },
          {
            title: 'Community',
            items: [
              {
                label: 'Stack Overflow',
                href: 'https://stackoverflow.com/questions/tagged/docusaurus',
              },
              {
                label: 'Discord',
                href: 'https://discordapp.com/invite/docusaurus',
              },
              {
                label: 'Twitter',
                href: 'https://twitter.com/docusaurus',
              },
            ],
          },
          {
            title: 'More',
            items: [
              {
                label: 'Blog',
                to: '/blog',
              },
              {
                label: 'GitHub',
                href: 'https://github.com/phaizi/physical-ai-book',
              },
            ],
          },
        ],
        copyright: `Copyright © ${new Date().getFullYear()} Physical AI & Humanoid Robotics. Built with Docusaurus.`,
      },
      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
      },
    }),
};

export default config;
```

#### Create `src/css/custom.css` for custom styling
```css
/* Custom CSS for Physical AI & Humanoid Robotics Book Website */

/* Theme Colors */
:root {
  --ifm-color-primary: #FFD41D; /* Primary color */
  --ifm-color-primary-dark: #e6b919; /* Darker primary */
  --ifm-color-primary-darker: #d9ae17; /* Even darker primary */
  --ifm-color-primary-darkest: #b89113; /* Darkest primary */
  --ifm-color-primary-light: #ffe03a; /* Lighter primary */
  --ifm-color-primary-lighter: #ffe34a; /* Even lighter primary */
  --ifm-color-primary-lightest: #ffeb78; /* Lightest primary */
  --ifm-code-font-size: 95%;
  --docusaurus-highlighted-code-line-bg: rgba(0, 0, 0, 0.1);
}

/* Dark mode colors */
[data-theme='dark'] {
  --ifm-color-primary: #FFD41D; /* Primary color remains the same */
  --ifm-color-primary-dark: #e6b919;
  --ifm-color-primary-darker: #d9ae17;
  --ifm-color-primary-darkest: #b89113;
  --ifm-color-primary-light: #ffe03a;
  --ifm-color-primary-lighter: #ffe34a;
  --ifm-color-primary-lightest: #ffeb78;
  --docusaurus-highlighted-code-line-bg: rgba(0, 0, 0, 0.3);

  /* Dark mode font color */
  --ifm-font-color-base: #e0e0e0; /* Dull light color for dark mode */
}

/* Light mode font color */
:root {
  --ifm-font-color-base: #000000; /* Black font for light mode */
}

/* Smooth scrolling */
html {
  scroll-behavior: smooth;
}

/* Back to top button custom styling */
.back-to-top-button {
  position: fixed;
  bottom: 20px;
  right: 20px;
  background-color: var(--ifm-color-primary);
  color: white;
  border: none;
  border-radius: 50%;
  width: 50px;
  height: 50px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  z-index: 1000;
  opacity: 0;
  transition: opacity 0.3s ease;
  box-shadow: 0 4px 8px rgba(0,0,0,0.2);
}

.back-to-top-button.visible {
  opacity: 1;
}

.back-to-top-button:hover {
  background-color: var(--ifm-color-primary-dark);
}

/* Module cards styling */
.module-card {
  border: 1px solid var(--ifm-color-primary);
  border-radius: 8px;
  padding: 16px;
  margin: 10px 0;
  transition: transform 0.2s ease;
}

.module-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 4px 12px rgba(0,0,0,0.1);
}

/* Responsive design */
@media (max-width: 996px) {
  /* On mobile, collapse 3-column layout to single column */
  .docs-wrapper {
    flex-direction: column;
  }

  .sidebar {
    width: 100%;
    border-right: none;
    border-bottom: 1px solid var(--ifm-toc-border-color);
  }

  .doc-page {
    padding: 0;
  }

  .toc {
    display: none; /* Hide TOC on mobile */
  }
}
```

### 6. Create Content Files

Create the required MDX files in the `docs/` directory:

- `docs/intro.mdx` - Introduction to the book
- `docs/module-1.mdx` - Module 1 content
- `docs/module-2.mdx` - Module 2 content
- `docs/module-3.mdx` - Module 3 content
- `docs/module-4.mdx` - Module 4 content
- Additional content files as needed

### 7. Create Custom Home Page

Create `src/pages/index.tsx` for the custom home page with hero section, module cards, and "Start Reading" button.

### 8. Development Workflow

#### Start Development Server
```bash
npm run start
```

#### Build for Production
```bash
npm run build
```

#### Deploy
```bash
npm run deploy
```

### 9. Swizzling Components

To customize Docusaurus components:

```bash
# Swizzle Navbar
npm run swizzle @docusaurus/theme-classic Navbar -- --typescript

# Swizzle BackToTopButton
npm run swizzle @docusaurus/theme-classic BackToTopButton -- --typescript

# Swizzle CodeBlock
npm run swizzle @docusaurus/theme-classic CodeBlock -- --typescript
```

This will create local copies of these components in the `src/theme/` directory that you can customize.

### 10. Testing

- Ensure the site builds without TypeScript errors
- Verify responsive design on different screen sizes
- Test all navigation links
- Confirm smooth scrolling functionality
- Check that the "Scroll to Top" button appears after scrolling 300px
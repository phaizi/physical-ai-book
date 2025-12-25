# Task List: Physical AI & Humanoid Robotics Book Website

## Feature Overview
Develop a complete Docusaurus 3.9.2 project in TypeScript for a book website on "Physical AI & Humanoid Robotics", featuring a home page with overview, module cards, and "Start Reading" button, and a book page with 3-column docs layout for module-divided content.

**Feature**: 001-physical-ai-book-website
**Priority Order**: US1 (P1) → US2 (P1) → US3 (P2) → US4 (P3) → US5 (P3)
**MVP Scope**: US1 + US2 (Home page + Book page)

---

## Phase 1: Project Setup

### Setup Tasks
- [x] T001 Initialize Docusaurus project with classic template and TypeScript: `npx create-docusaurus@latest website classic --typescript`
- [x] T002 Install additional dependencies: `npm install --save-dev @docusaurus/tsconfig @docusaurus/types`
- [x] T003 Create project directory structure following Docusaurus conventions
- [x] T004 Update package.json with project metadata (name, description, author)

---

## Phase 2: Foundational Components

### Configuration Setup
- [x] T005 Use Context7 mcp tool before implementing anything related to Docusaurus. Configure docusaurus.config.js with project details (title, tagline, GitHub info)
- [x] T006 Set up custom CSS with theme colors (#FFD41D primary, #FFA240 secondary)
- [x] T007 Configure TypeScript settings in tsconfig.json for Docusaurus
- [x] T008 Create sidebars.js configuration for docs navigation

### Base Styling
- [x] T009 Implement smooth scrolling globally in CSS
- [x] T010 Set up light/dark mode color variables in CSS
- [x] T011 Create responsive design breakpoints for mobile layout

---

## Phase 3: [US1] Home Page Overview

**Goal**: Create a home page with hero section, module cards, and "Start Reading" button for prospective readers.

**Independent Test**: Load home page URL and verify hero section, module links, and "Start Reading" button functionality.

### UI Components
- [x] T012 Create custom home page component at src/pages/index.tsx
- [x] T013 Implement hero section with title "Physical AI & Humanoid Robotics" and subtitle
- [x] T014 Create module card components with hover effects
- [x] T015 Add "Start Reading" button linking to /book#introduction

### Content & Navigation
- [x] T016 [P] Create module data structure for displaying module cards
- [x] T017 [P] Implement module links that navigate to corresponding sections on book page
- [x] T018 [P] Add proper routing for home page at root URL (/)

### Acceptance Criteria Implementation
- [x] T019 [P] [US1] Verify hero section displays correct title and subtitle when page loads
- [x] T020 [P] [US1] Implement module link functionality to redirect to book page sections

---

## Phase 4: [US2] Book Page Navigation

**Goal**: Create a book page with 3-column layout (sidebar, content, TOC) for efficient navigation of modules and subtopics.

**Independent Test**: Navigate to /book and verify docs layout, content rendering from MDX files, and module navigation.

### Layout Structure
- [x] T021 Set up docs plugin configuration for 3-column layout
- [x] T022 Create sidebar navigation for module index
- [x] T023 Implement auto-generated TOC for content sections
- [x] T024 Add prev/next pagination buttons at bottom of sections with the title of content

### Content Files
- [x] T025 [P] Create introduction.mdx content file with book overview
- [x] T026 [P] Create module-1.mdx content file (e.g., ROS 2 fundamentals)
- [x] T027 [P] Create module-2.mdx content file (e.g., Embodied Intelligence)
- [x] T028 [P] Create module-3.mdx content file (e.g., Hardware Integration)
- [x] T029 [P] Create module-4.mdx content file (e.g., Advanced Applications)
- [x] T030 [P] Create additional content files: assessments.mdx, hardware-requirements.mdx, learning-outcomes.mdx, weekly-breakdown.mdx, why-physical-ai-matters.mdx

### Navigation & UX
- [x] T031 [P] [US2] Implement sidebar module selection to display content in center column
- [x] T032 [P] [US2] Ensure right column shows TOC of subtopics within selected module
- [x] T033 [P] [US2] Add smooth scrolling navigation between modules
- [x] T033a [P] [US2] Implement code copy feature button for coding examples in book
- [x] T034 [P] [US2] Implement next chapter navigation with smooth scrolling

---

## Phase 5: [US3] Shared Navigation

**Goal**: Implement consistent navbar with contextual links (Book/Home/GitHub) for easy page switching.

**Independent Test**: Load both pages, click navbar items, and verify redirects while adding polish to existing pages.

### Navbar Customization
- [x] T035 Swizzle Navbar component to customize navigation behavior
- [x] T036 Implement conditional "Book" link on home page
- [x] T037 Implement conditional "Home" link on book page
- [x] T038 Add persistent GitHub link to repository

### Navigation Logic
- [x] T039 [P] [US3] Implement home page navbar with "Book" and GitHub links
- [x] T040 [P] [US3] Implement book page navbar with "Home" and GitHub links
- [x] T041 [P] [US3] Ensure GitHub link opens https://github.com/phaizi/physical-ai-book in new tab

---

## Phase 6: [US4] Scroll Features

**Goal**: Add smooth scrolling and floating "Scroll to Top" button for improved user experience on content-heavy pages.

**Independent Test**: Scroll down on book page, verify button visibility and smooth scroll to top on click.

### Smooth Scrolling
- [x] T042 Implement global smooth scrolling behavior for all anchor navigations
- [x] T043 Configure scroll behavior for internal links and TOC navigation

### Scroll to Top Button
- [x] T044 Swizzle BackToTopButton component to customize behavior
- [x] T045 Implement button visibility after scrolling >300px
- [x] T046 Add smooth scroll animation to top functionality
- [x] T047 Style button with primary color (#FFD41D) and proper positioning

### Acceptance Criteria Implementation
- [x] T048 [P] [US4] Implement floating button that appears after 300px scroll
- [x] T049 [P] [US4] Ensure smooth scrolling on anchor link clicks

---

## Phase 7: [US5] GitHub Access

**Goal**: Provide GitHub repository access from navbar for technical users to view/contribute to source code.

**Independent Test**: Click GitHub link on any page and verify it opens the repository URL in a new tab.

### GitHub Integration
- [x] T050 [P] [US5] Add GitHub icon/link to navbar that opens in new tab
- [x] T051 [P] [US5] Verify GitHub link points to https://github.com/phaizi/physical-ai-book
- [x] T052 [P] [US5] Test GitHub link functionality from both home and book pages

---

## Phase 8: Polish & Cross-Cutting Concerns

### Responsive Design
- [x] T053 Implement responsive behavior for 3-column layout on mobile devices
- [x] T054 Test mobile navigation with collapsed sidebar
- [x] T055 Optimize module cards for mobile viewing

### Edge Case Handling
- [x] T056 Implement fallback for non-existent module anchors to introduction
- [x] T057 Add loading indicators for slow network conditions
- [x] T058 Create 404 page for invalid URLs

### Performance & Validation
- [x] T059 Optimize images and assets for fast loading (under 5s on broadband)
- [x] T060 Run TypeScript compilation to ensure zero errors
- [x] T061 Test all module links for correct navigation without errors
- [x] T062 Validate responsive design across different screen sizes
- [x] T063 Run Docusaurus build process to ensure no errors

### Final Testing
- [x] T064 Test complete user flow from home page to book content
- [x] T065 Verify prev/next pagination works correctly between modules
- [x] T066 Validate all acceptance criteria are met
- [x] T067 Perform cross-browser compatibility testing

---

## Dependencies

### User Story Completion Order
1. **US1 & US2**: Can be developed in parallel as they are foundational (P1 priority)
2. **US3**: Depends on US1 & US2 for navigation between pages
3. **US4**: Can be developed after US2 (requires content pages to scroll)
4. **US5**: Can be developed in parallel with US3

### Parallel Execution Examples
- Tasks T025-T030 (content files) can be developed in parallel by different developers
- Navbar customizations (T035-T040) can be done in parallel with content creation
- Styling tasks (T006, T009-T011) can run alongside component development

---

## Implementation Strategy

### MVP First Approach
1. **Core MVP**: Complete US1 (Home page) and US2 (Book page) for basic functionality
2. **Enhancement Phase**: Add US3 (Navigation), US4 (Scroll features), US5 (GitHub access)
3. **Polish Phase**: Handle edge cases, optimize performance, and finalize design

### Incremental Delivery
- **Sprint 1**: Project setup + Home page (T001-T020)
- **Sprint 2**: Book page + Content files (T021-T034)
- **Sprint 3**: Navigation + GitHub access (T035-T052)
- **Sprint 4**: Scroll features + Polish (T053-T067)

### Success Metrics
- SC-001: Home page loads and "Start Reading" button reaches book introduction in under 5 seconds
- SC-002: 100% of module links navigate correctly without errors
- SC-003: Users can successfully read full modules with prev/next buttons and TOC
- SC-004: Site builds with zero TypeScript errors and smooth scrolling on all navigations

---

## Phase 9: Logo Size Fix

### CSS Styling Tasks
- [x] T068 Add CSS rules to properly size navbar logo in custom.css
- [x] T069 [P] Set maximum width and height for navbar logo to prevent overlapping
- [x] T070 [P] Ensure logo maintains aspect ratio when resized
- [x] T070a [P] Ensure logo does not exceeds navbar height
- [x] T071 [P] Add responsive adjustments for mobile navbar logo

### Implementation Tasks
- [x] T072 Test logo size fix on different screen sizes
- [x] T073 Verify logo no longer overlaps navbar content
- [x] T074 Ensure logo remains visible and recognizable after resizing

### Validation Tasks
- [x] T075 Test navbar functionality with resized logo
- [x] T076 Verify logo appearance on both light and dark modes
- [x] T077 Check logo sizing across different browsers
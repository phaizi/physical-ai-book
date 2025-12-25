# Data Model: Physical AI & Humanoid Robotics Book Website

## Entities

### Page
- **Entity name**: Page
- **Fields**:
  - id: string (unique identifier)
  - title: string (page title)
  - path: string (URL route)
  - layout: string (page layout type)
  - content: string (MDX content)
  - createdAt: Date
  - updatedAt: Date
- **Relationships**: Links to other pages via navigation
- **Validation**: Path must be unique, title required
- **State transitions**: Draft → Published

### Module
- **Entity name**: Module
- **Fields**:
  - id: string (module identifier, e.g., "module-1")
  - title: string (module title)
  - focus: string (main topic of the module)
  - weeks: number (duration in weeks)
  - hardwareRequirements: string (required hardware)
  - subtopics: string[] (list of subtopics)
  - content: string (MDX content)
  - order: number (sequence in book)
  - nextModuleId: string (ID of next module)
  - prevModuleId: string (ID of previous module)
- **Relationships**: Linked from home page, linked to other modules via pagination
- **Validation**: Title and content required, order must be unique
- **State transitions**: Draft → Published

### ContentFile
- **Entity name**: ContentFile
- **Fields**:
  - id: string (file identifier)
  - filename: string (file name with extension)
  - path: string (relative path from docs directory)
  - headings: object[] (parsed headings for TOC)
  - content: string (raw MDX content)
  - createdAt: Date
  - updatedAt: Date
- **Relationships**: Referenced by pages and modules
- **Validation**: Path must exist, content must be valid MDX
- **State transitions**: Draft → Published

### NavigationItem
- **Entity name**: NavigationItem
- **Fields**:
  - id: string (unique identifier)
  - label: string (display text)
  - path: string (destination URL)
  - icon: string (optional icon name)
  - order: number (position in navigation)
  - parent: string (optional parent item ID)
- **Relationships**: Composed into navigation structures
- **Validation**: Label and path required
- **State transitions**: N/A

### ThemeConfig
- **Entity name**: ThemeConfig
- **Fields**:
  - primaryColor: string (hex code for primary color)
  - secondaryColor: string (hex code for secondary color)
  - darkModeFontColor: string (font color in dark mode)
  - lightModeFontColor: string (font color in light mode)
  - smoothScrolling: boolean (enable smooth scrolling)
- **Relationships**: Applied globally to all pages
- **Validation**: Color values must be valid hex codes
- **State transitions**: N/A

## Validation Rules from Requirements

### Functional Requirements Validation
- FR-001: System must initialize with all necessary components
- FR-002: Smooth scrolling enabled globally, custom BackToTopButton appears after 300px scroll
- FR-003: Home page must have hero section, module links, and "Start Reading" button
- FR-004: Book page must have 3-column layout (sidebar, content, TOC)
- FR-005: All book content files must be generated and rendered
- FR-006: Navbar must show conditional links (Book/Home) and GitHub link
- FR-007: Prev/next pagination buttons must exist at bottom of sections
- FR-008: Site must be responsive and build without errors

### Edge Case Handling
- Non-existent module anchors should fall back to introduction
- Slow network loads should show loading indicators
- Mobile devices should collapse 3-column layout to single column
- Invalid URLs should render 404 page without errors
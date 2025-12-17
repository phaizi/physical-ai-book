---
id: 1
title: Create Constitution
stage: constitution
date: 2025-12-18
surface: agent
model: claude-sonnet-4-5-20250929
feature: none
branch: main
user: claude
command: /sp.constitution
labels: [constitution, governance, principles]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
  - .specify/memory/constitution.md
tests: []
---

## Prompt

```text
# Physical AI & Humanoid Robotics Course and Website Constitution
## Core Principles
### I. Readability
All content and code must be clear, concise, and accessible. Use simple language, logical structure, and visual aids to avoid overwhelming users. For code, follow PEP 8 (Python) or equivalent standards, with meaningful variable names, comments, and modular functions.
### II. Scalability
Design for growth—book modules should allow easy additions (e.g., new chapters or updates); website code should handle increasing users, content, or features without major rewrites, using modular architectures like microservices or component-based frameworks.
### III. Security
Embed security by design. Protect user data (e.g., GDPR compliance), prevent vulnerabilities (e.g., SQL injection, XSS), and ensure ethical AI use in the chatbot (e.g., bias mitigation, transparent decision-making).
### IV. UI/UX Best Practices
Prioritize user-centered design. For the book, use intuitive navigation and interactive elements; for the website, ensure responsive layouts, accessibility (e.g., WCAG 2.2 compliance), fast load times, and seamless interactions. Focus on learner journeys: progressive learning, feedback loops, and personalization.
### V. Ethics and Inclusivity
Promote diverse perspectives in robotics/AI, address biases (e.g., in datasets or algorithms), ensure safety in examples (e.g., robot-human interactions), and make content accessible to underrepresented groups.
### VI. Sustainability
Optimize for efficiency—minimize computational resources in code/examples, encourage eco-friendly hardware recommendations.
### VII. Validation and Iteration
Cross-verify facts with reliable sources; design for iterative updates based on user feedback.
## Principles for Writing the Book
- **Content Structure and Pedagogy**: Organize as a modular curriculum with clear learning paths. Start with foundational concepts, build progressively to advanced topics, and end with practical applications. Include learning objectives, summaries, quizzes, and real-world case studies (e.g., Boston Dynamics' Atlas or Tesla Optimus) to reinforce embodied intelligence.
- **Engagement and Interactivity**: Incorporate hands-on exercises, code snippets (e.g., Python/ROS 2), diagrams (e.g., flowcharts for VLA pipelines), and glossaries. Use analogies (e.g., comparing ROS 2 to a nervous system) to make complex ideas relatable.
- **Technical Accuracy**: Base content on verified tools/technologies (e.g., ROS 2 Humble, NVIDIA Isaac Sim 2025 releases). Include warnings on limitations (e.g., sim-to-real gaps) and promote best practices like version control (Git) for projects.
- **Length and Depth**: Aim for 200-300 pages, balancing theory (20%), practice (60%), and assessments (20%). Use markdown for digital formats to enable easy rendering and updates.
- **Integration with Website**: Design book sections to link seamlessly to website features, such as chatbot queries for clarifications or interactive simulations.
## Principles for Coding the Website
- **Architecture Overview**: Build a full-stack web application hosting the book as interactive pages. Use modern frameworks: Frontend (e.g., React.js for dynamic UI), Backend (e.g., Python/FastAPI for API handling), Database (e.g., Neon Serverless PostgreSQL for user data/scores). Deploy on scalable platforms (e.g., github pages, Vercel, railway) with CI/CD pipelines.
- **Frontend Principles**: Implement responsive design (e.g., using Tailwind CSS), dark/light modes, and intuitive navigation (e.g., sidebar for modules, search bar for topics). Ensure smooth transitions and progressive loading for large content like diagrams or code editors. Embed code playgrounds (e.g., via Monaco Editor) for ROS 2 snippets, and integrate visualizations (e.g., Three.js for robot simulations).
- **Backend Principles**: Use RESTful/GraphQL APIs for modular endpoints (e.g., /modules, /assessments). Implement caching (e.g., Redis) and load balancing for high traffic. Use HTTPS, JWT for authentication, input validation, and rate limiting.
- **Integrated Chatbot Principles**: Develop an AI-powered chatbot (e.g., using openai agents sdk) for Q&A, code debugging, or personalized guidance (e.g., "Explain bipedal locomotion"). It should reference book content dynamically. Make it conversational and context-aware (e.g., maintain session state). Follow UI/UX by placing it as a floating widget with natural language processing, fallback to human-like responses, and feedback mechanisms (e.g., thumbs up/down). Train on curated datasets to avoid hallucinations; include disclaimers on AI limitations; ensure privacy (no storing personal queries without consent).
- **Integration and Testing**: Ensure book content is rendered dynamically (e.g., via Markdown-to-HTML parsers). Use unit/integration tests (e.g., Jest, PyTest), accessibility audits, and performance benchmarks. Support offline access via PWAs if feasible.
- **Hardware/Deployment Alignment**: Link to course hardware requirements; provide cloud setup guides (e.g., AWS for simulations) with cost estimates.
## Generation Guidelines
- **Output Format**: Produce artifacts in phases—first the book draft, then website code prototypes. Use version control for all code.
- **Tools and Standards**: Adhere to open-source where possible (e.g., MIT license). Validate against standards like OWASP for security, ISO 9241 for UX.
- **Metrics for Success**: Measure by user engagement (e.g., completion rates), code quality (e.g., via SonarQube), and feedback loops.
## Governance
This constitution supersedes all other practices and guidelines for the project. Amendments require thorough documentation, stakeholder approval (including AI authors and developers), and a detailed migration plan for existing content or code. All pull requests, code reviews, and content updates must verify compliance with these principles. Any added complexity must be justified in writing, demonstrating alignment with scalability and simplicity goals. For runtime development guidance, refer to the project's main README or associated guidance files.
**Version**: 1.0.0 | **Ratified**: 2025-12-18 | **Last Amended**: 2025-12-18
```

## Response snapshot

Created a comprehensive constitution for the Physical AI & Humanoid Robotics course book and website project. The constitution includes:

- Core principles: Readability, Scalability, Security, UI/UX Best Practices, Ethics and Inclusivity, Sustainability, and Validation and Iteration
- Book writing principles: Content Structure and Pedagogy, Engagement and Interactivity, Technical Accuracy, Length and Depth, and Integration with Website
- Website coding principles: Architecture Overview, Frontend Principles, Backend Principles, Integrated Chatbot Principles, Integration and Testing, and Hardware/Deployment Alignment
- Generation guidelines: Output Format, Tools and Standards, and Metrics for Success
- Governance section with amendment procedures and compliance requirements

The constitution has been saved to `.specify/memory/constitution.md` with version 1.0.0, ratified on 2025-12-18.

## Outcome

- ✅ Impact: Created foundational governance document for the Physical AI & Humanoid Robotics project
- 🧪 Tests: No tests applicable for constitution creation
- 📁 Files: Updated .specify/memory/constitution.md with comprehensive principles
- 🔁 Next prompts: Ready to proceed with project development following these principles
- 🧠 Reflection: The constitution provides clear guidance for both content creation and technical development

## Evaluation notes (flywheel)

- Failure modes observed: None
- Graders run and results (PASS/FAIL): N/A
- Prompt variant (if applicable): N/A
- Next experiment (smallest change to try): N/A
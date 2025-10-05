<!-- Use this file to provide workspace-specific custom instructions to Copilot. For more details, visit https://code.visualstudio.com/docs/copilot/copilot-customization#_use-a-githubcopilotinstructionsmd-file -->

# FractionMaster - Learning App Instructions

This is an educational Next.js application for learning fractions and decimals with interactive visualizations.

## Project Context
- **Purpose**: Interactive learning platform for fractions and decimals
- **Target Users**: Students, teachers, and parents
- **Key Features**: Visual manipulatives, drag-and-drop calculator, step-by-step solutions

## Technology Stack
- **Frontend**: Next.js 15, React 18, TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Drag & Drop**: React DnD with HTML5 backend
- **Charts**: Recharts
- **Icons**: Lucide React
- **API**: Next.js API routes with Node.js

## Code Style Guidelines
- Use TypeScript for all components and utilities
- Follow React functional components with hooks
- Use Tailwind CSS for styling with consistent design patterns
- Implement proper error handling and loading states
- Add accessibility features (ARIA labels, keyboard navigation)
- Use semantic HTML elements

## Key Components Structure
- **Visualizations**: PieChart, NumberLine, BarModel components for fraction representation
- **Calculator**: DragDropCalculator with drag-and-drop functionality
- **Layout**: Navigation component with responsive design
- **Utils**: FractionCalculator class for mathematical operations
- **API**: Backend endpoints for calculations and conversions

## Educational Focus
- Visual learning through multiple representation types
- Step-by-step problem solving
- Progressive difficulty levels
- Immediate feedback and validation
- Gamification elements (badges, progress tracking)

## Performance Considerations
- Use React.memo for expensive visualizations
- Implement proper loading states
- Optimize SVG renders for smooth animations
- Use lazy loading for large components

When writing code for this project, prioritize educational value, accessibility, and engaging user interactions that help students learn mathematical concepts effectively.

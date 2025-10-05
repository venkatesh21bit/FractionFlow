# FractionMaster - Interactive Fractions & Decimals Learning Platform

![FractionMaster](https://img.shields.io/badge/FractionMaster-Learning%20Platform-blue)
![Next.js](https://img.shields.io/badge/Next.js-15-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-3-teal)

An engaging, interactive learning platform designed to help students master fractions and decimals through visual manipulatives, drag-and-drop calculators, and step-by-step problem solving.

## 🌟 Features

### 🎯 Interactive Learning Tools
- **Drag & Drop Calculator**: Build fractions by dragging numbers and see step-by-step solutions
- **Visual Manipulatives**: Pie charts, number lines, and bar models for visual learning
- **Decimal Workshop**: Convert between fractions, decimals, and percentages
- **Practice Problems**: Guided exercises with immediate feedback

### 📊 Visual Representations
- **Pie Charts**: Circular fraction representations with animated segments
- **Number Lines**: Interactive fraction positioning on number lines
- **Bar Models**: Rectangle-based fraction visualization
- **Multiple Views**: Compare different visualization types simultaneously

### 🎮 Gamification Elements
- **Progress Tracking**: Monitor learning journey with detailed analytics
- **Achievement Badges**: Unlock rewards for milestones and streaks
- **Difficulty Levels**: Progressive complexity from easy to hard
- **Performance Analytics**: Track accuracy, time spent, and topic mastery

### 🔧 Advanced Features
- **Step-by-Step Solutions**: Detailed explanations for each calculation
- **Custom Problem Generator**: Adjustable difficulty and operation types
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile
- **Accessibility**: Screen reader support and keyboard navigation

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ and npm
- Modern web browser with JavaScript enabled

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd fractions-decimals-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Building for Production

```bash
npm run build
npm start
```

## 🏗️ Technology Stack

### Frontend
- **Next.js 15** - React framework with App Router
- **React 18** - Component-based UI library
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS** - Utility-first CSS framework

### Interactive Libraries
- **Framer Motion** - Smooth animations and micro-interactions
- **React DnD** - Drag and drop functionality
- **Recharts** - Data visualization and charts
- **Lucide React** - Beautiful, customizable icons

### Backend
- **Next.js API Routes** - Serverless API endpoints
- **Custom Math Engine** - Fraction calculations and conversions

## 📁 Project Structure

```
fractions-decimals-app/
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── api/               # API endpoints
│   │   ├── calculator/        # Calculator page
│   │   ├── visualizations/    # Visualizations page
│   │   ├── decimals/          # Decimal converter page
│   │   ├── practice/          # Practice problems page
│   │   └── progress/          # Progress tracking page
│   ├── components/            # React components
│   │   ├── calculator/        # Calculator components
│   │   ├── layout/           # Layout components
│   │   └── visualizations/   # Visualization components
│   ├── lib/                  # Utility functions
│   │   ├── fractionUtils.ts  # Math operations
│   │   └── utils.ts          # General utilities
│   └── types/                # TypeScript type definitions
├── public/                   # Static assets
├── .github/                  # GitHub configuration
└── package.json             # Dependencies and scripts
```

## 🧮 Core Mathematics Features

### Fraction Operations
- **Addition & Subtraction**: Find common denominators and combine
- **Multiplication & Division**: Cross-multiply and simplify
- **Simplification**: Greatest Common Divisor (GCD) reduction
- **Equivalence**: Generate and compare equivalent fractions

### Decimal Conversions
- **Fraction to Decimal**: Precise division with step-by-step explanation
- **Decimal to Fraction**: Convert with automatic simplification
- **Percentage Conversion**: Both directions with visual feedback

### Visual Learning
- **Multiple Representations**: Same fraction shown in different ways
- **Interactive Manipulation**: Click, drag, and modify visualizations
- **Comparative Analysis**: Side-by-side fraction comparisons

## 🎨 Design Principles

### Educational Focus
- **Visual First**: Every concept includes visual representation
- **Progressive Complexity**: Start simple, gradually increase difficulty
- **Immediate Feedback**: Instant validation and correction
- **Multiple Learning Styles**: Visual, auditory, and kinesthetic approaches

### User Experience
- **Intuitive Interface**: Clean, uncluttered design
- **Responsive Layout**: Optimized for all device sizes
- **Smooth Animations**: Engaging but not distracting
- **Accessibility**: WCAG compliant for inclusive learning

## 🔄 API Endpoints

### `/api/calculate`
**POST** - Perform fraction arithmetic operations
```json
{
  "fraction1": { "numerator": 1, "denominator": 2 },
  "fraction2": { "numerator": 1, "denominator": 3 },
  "operation": "add"
}
```

### `/api/convert`
**POST** - Convert between fractions, decimals, and percentages
```json
{
  "value": { "numerator": 3, "denominator": 4 },
  "convertTo": "decimal"
}
```

### `/api/problems`
**GET** - Generate practice problems
```
GET /api/problems?difficulty=medium&type=fraction&count=5
```

## 🎯 Learning Objectives

### Students Will Be Able To:
- **Visualize Fractions**: Understand fractions as parts of a whole
- **Perform Operations**: Add, subtract, multiply, and divide fractions
- **Convert Between Forms**: Switch between fractions, decimals, and percentages
- **Compare Values**: Determine relative sizes of different representations
- **Solve Problems**: Apply fraction skills to real-world scenarios

### Educational Standards Alignment
- Common Core Mathematics Standards
- National Council of Teachers of Mathematics (NCTM) principles
- Universal Design for Learning (UDL) guidelines

## 🤝 Contributing

We welcome contributions to improve the learning experience!

### Development Guidelines
1. Follow TypeScript best practices
2. Maintain consistent code formatting
3. Add tests for new mathematical functions
4. Ensure accessibility compliance
5. Update documentation for new features

### Submitting Changes
1. Fork the repository
2. Create a feature branch
3. Make your changes with tests
4. Submit a pull request with detailed description

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🆘 Support

### Getting Help
- **Documentation**: Check this README and code comments
- **Issues**: Report bugs or request features via GitHub Issues
- **Community**: Join discussions in GitHub Discussions

### Educational Support
- **Teachers**: Classroom integration guides available
- **Parents**: Home learning tips and progress monitoring
- **Students**: Self-paced learning paths and help resources

## 🔮 Future Enhancements

### Planned Features
- **Multi-language Support**: Internationalization for global use
- **Advanced Analytics**: Detailed learning path recommendations
- **Collaborative Features**: Classroom sharing and teacher dashboard
- **Mobile App**: Native iOS and Android applications
- **AI Tutoring**: Personalized learning assistance

### Educational Expansions
- **Word Problems**: Real-world application scenarios
- **Advanced Topics**: Mixed numbers, complex fractions
- **Assessment Tools**: Formal testing and evaluation
- **Curriculum Integration**: Align with specific educational standards

---

**Built with ❤️ for learners everywhere**

*FractionMaster makes learning fractions and decimals engaging, visual, and fun through interactive technology and proven educational principles.*

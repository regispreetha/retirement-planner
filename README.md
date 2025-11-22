# Retirement Planning Application

A comprehensive, interactive web-based retirement planning platform built for **Blooming Tree Financials** that guides users through making informed decisions about life insurance, annuities, wills, and trusts across all 50 US states.

## Features

### 🎯 Interactive Visual Flowchart
- Dynamic decision tree built with React Flow
- Age-based entry points and personalized pathways
- State-specific routing and recommendations
- Progress tracking and completion status

### 👤 User Profile & Assessment System
- Comprehensive onboarding flow (4-step process)
- Personal information collection (age, state, income, dependents)
- Financial goals assessment
- Current coverage evaluation
- Risk tolerance questionnaire

### 🛡️ Life Insurance Module
- Advanced needs calculator
- Income replacement analysis (10x rule)
- Debt coverage calculations
- Education funding estimates
- Age-appropriate product recommendations
- Premium estimations for different policy types

### 💰 Annuities Module
- Income projection calculator
- Multiple annuity type comparisons (Fixed, Variable, Indexed, Immediate, Deferred)
- Conservative, moderate, and aggressive scenarios
- Tax implications analysis
- Integration with retirement planning

### 📜 Wills Module
- State-specific legal requirements for all 50 states
- Probate information and complexity analysis
- Witness and notarization requirements
- Holographic and electronic will validity
- Essential components checklist
- Special considerations (community property, blended families)

### 🏛️ Trusts Module
- Trust type comparisons (Revocable Living, ILIT, CRT, QPRT, Dynasty, SNT)
- Trust vs. Will comparison
- State-specific trust advantages
- Asset protection strategies
- Setup process and cost estimates
- Trust-friendly state identification

### 📊 State-Specific Compliance Engine
- Complete data for all 50 US states plus DC
- Probate laws and thresholds
- Estate and inheritance tax structures
- Property rights systems (Community vs. Common Law)
- Will and trust requirements
- State-specific warnings and considerations

### 🧮 Advanced Calculation Engines
- Life insurance needs calculator
- Annuity income projector with Monte Carlo scenarios
- Retirement savings projections (401k, IRA)
- Estate tax calculations (federal and state)
- Future value calculators with compound interest

### 📱 Progressive Web App Features
- Fully responsive design (mobile, tablet, desktop)
- Tailwind CSS for modern UI
- Redux Toolkit for state management
- React Router for seamless navigation
- Progress saving (local storage ready)

### ⚖️ Legal Compliance
- Comprehensive legal disclaimers
- Professional consultation recommendations
- Educational content warnings
- State-specific guidance
- Data privacy information

## Technology Stack

### Frontend Framework
- **React 18** with TypeScript
- **Vite** for fast development and optimized builds
- **React Router v6** for routing

### State Management
- **Redux Toolkit** for global state
- Custom hooks (`useAppDispatch`, `useAppSelector`)

### UI & Styling
- **Tailwind CSS** for utility-first styling
- **@xyflow/react** (React Flow) for interactive flowcharts
- Responsive grid layouts
- Custom component library

### Form Handling
- **React Hook Form** for efficient form management
- Input validation and error handling

### Data Visualization
- **Recharts** for charts and graphs
- React Flow for flowchart visualization

### Type Safety
- **TypeScript** throughout the application
- Comprehensive type definitions for all data structures

## Installation & Setup

### Prerequisites
- Node.js 18+ and npm

### Install Dependencies
```bash
npm install
```

### Development Server
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

### Production Build
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

## Key Features Explained

### State Compliance Engine
The application includes comprehensive data for all 50 US states:
- **Probate Laws**: Complexity, thresholds, average duration, and costs
- **Tax Structure**: Estate tax exemptions and rates, inheritance tax information
- **Property Rights**: Community property vs. common law states
- **Will Requirements**: Witness requirements, notarization, holographic/electronic validity
- **Trust Advantages**: Trust-friendly states and specific benefits

**Top Trust-Friendly States**: Nevada, South Dakota, Alaska, Delaware, Florida, Tennessee, Texas, Wyoming, New Hampshire, Washington

**States with Estate Tax**: Connecticut, Hawaii, Illinois, Maine, Maryland, Massachusetts, Minnesota, New York, Oregon, Rhode Island, Vermont, Washington, DC

**States with Inheritance Tax**: Iowa, Kentucky, Maryland, Nebraska, New Jersey, Pennsylvania

### User Flow

1. **Welcome Page** → Overview of services and features
2. **Onboarding** → 4-step assessment (Personal Info, Goals, Coverage, Estate Planning)
3. **Flowchart** → Interactive visual guide with personalized pathway
4. **Modules** → Deep dive into each planning area
5. **Recommendations** → Prioritized action items based on profile
6. **Professional Consultation** → Connect with Blooming Tree Financials

## Data Sources & Disclaimers

This application provides **educational information only** and does not constitute:
- Financial advice
- Legal advice
- Tax advice
- Investment recommendations

Users should consult with:
- Licensed financial advisors for investment decisions
- Estate planning attorneys for wills and trusts
- CPAs for tax planning
- Insurance agents for policy purchases

All calculations are estimates based on general assumptions. Actual results will vary based on individual circumstances, market conditions, and product-specific features.

## Future Enhancements

### Phase 2
- AI-powered chatbot for instant Q&A
- Integration with financial planning software
- Multi-language support
- Advanced tax optimization tools
- Professional advisor portal
- Document generation

### Phase 3
- Machine learning recommendations
- Real-time market data integration
- White-label licensing
- Mobile app
- Calendar integration

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

Proprietary - © 2024 Blooming Tree Financials. All rights reserved.

---

Built with ❤️ for Blooming Tree Financials

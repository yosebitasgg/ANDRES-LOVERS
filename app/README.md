# Smart Lube Recommender

A modern web dashboard for recommending lubricating greases based on cosine similarity. This is a **frontend prototype** demonstrating the UI/UX design and interaction patterns. All data and ML calculations are currently mocked.

## 🎯 Features

- **Grease Recommender**: Query-based similarity search with visual comparisons
- **Data Explorer**: Dataset overview with preprocessing pipeline visualization
- **Regression Model**: Train and use linear regression for property prediction
- **Metrics Dashboard**: System usage statistics and design rationale
- **Help & Documentation**: Comprehensive guide and technical explanations

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ and npm

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

The application will be available at `http://localhost:3000`

## 📁 Project Structure

```
smart-lube-recommender/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── common/          # Generic components (Button, Input, Card, etc.)
│   │   ├── layout/          # Layout components (Navbar)
│   │   ├── recommender/     # Recommender-specific components
│   │   ├── dataexplorer/    # Data explorer components
│   │   ├── regressor/       # Regression components
│   │   └── metrics/         # Metrics components
│   ├── layouts/             # Page layouts (AppShell)
│   ├── pages/               # Main page components
│   │   ├── HomeRecommender.tsx
│   │   ├── DataExplorer.tsx
│   │   ├── Regressor.tsx
│   │   ├── MetricsReports.tsx
│   │   └── HelpAbout.tsx
│   ├── services/            # Mock data and service stubs
│   │   ├── mockData.ts
│   │   ├── recommenderService.ts
│   │   └── regressionService.ts
│   ├── types/               # TypeScript type definitions
│   │   ├── products.ts
│   │   ├── metrics.ts
│   │   └── regression.ts
│   ├── styles/              # Global styles
│   ├── App.tsx              # Main app with routing
│   └── main.tsx             # Entry point
├── index.html
├── package.json
├── vite.config.ts
├── tailwind.config.js
└── README.md
```

## 📄 Page Descriptions

### 1. Home / Recommender

Main interface for finding similar greases:
- Configure query parameters (base oil, thickener, NLGI grade, viscosity, etc.)
- Get top K recommendations ranked by cosine similarity
- View results in horizontal bar chart and detailed table
- Compare query vs product properties using radar chart

### 2. Data Explorer

Understand the dataset and preprocessing:
- View dataset statistics (records, features, types)
- Analyze missing data distribution
- Explore preprocessing pipeline steps
- See before/after examples of data transformation

### 3. Regressor

Train and use linear regression models:
- Select target variable to predict
- Choose predictor features
- Train model and view performance metrics (R², MAE, RMSE)
- Make predictions on custom input samples
- Visualize actual vs predicted with scatter plots

### 4. Metrics & Reports

System usage and design insights:
- View system metrics (sessions, response times)
- Weekly activity trends
- Usability and design rationale
- Export reports (placeholder for backend integration)

### 5. Help / About

Documentation and guidance:
- System overview and purpose
- Cosine similarity explanation with formula
- Step-by-step usage guide for each page
- Current limitations and future roadmap

## 🎨 Design Philosophy

### Clean Light Theme
- Soft light grey/blue background
- White content cards with rounded corners and subtle shadows
- Generous padding and clear typography hierarchy
- Responsive two-column layout (main content + sidebar)

### Accessibility
- Semantic HTML structure
- Proper color contrast ratios
- ARIA labels where needed
- Keyboard navigation support

### User Experience
- Progressive disclosure (collapsible advanced options)
- Immediate visual feedback
- Clear error states and helper text
- Intuitive form controls

## 🛠 Technology Stack

- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Routing**: React Router v6
- **Charts**: Recharts
- **Icons**: Lucide React

## 🔌 Backend Integration Points

All services in `src/services/` have clear TODO comments marking where to replace mock implementations with actual API calls:

1. **Recommender Service** (`recommenderService.ts`)
   - `POST /api/recommend` - Get recommendations
   - `GET /api/products/:id` - Get product details
   - `GET /api/products/count` - Get catalog count

2. **Regression Service** (`regressionService.ts`)
   - `POST /api/regression/train` - Train model
   - `POST /api/regression/predict` - Make predictions
   - `GET /api/regression/features` - Get available features

3. **Metrics Service** (to be created)
   - `GET /api/metrics/system` - Get system metrics
   - `GET /api/metrics/usage` - Get usage patterns

See `TODO.md` for comprehensive integration checklist.

## 📝 Development Notes

### Mock Data
All product data, metrics, and calculations are mocked in `src/services/mockData.ts`. This allows the frontend to be fully functional without a backend.

### Type Safety
TypeScript interfaces in `src/types/` ensure type safety throughout the application and serve as contracts for future API integration.

### Component Reusability
Common UI components in `src/components/common/` are designed to be reusable across the entire application, maintaining consistency.

## 🧪 Testing (Future)

```bash
# Run tests (to be implemented)
npm run test

# Run tests in watch mode
npm run test:watch

# Generate coverage report
npm run test:coverage
```

## 📦 Building for Production

```bash
npm run build
```

The built files will be in the `dist/` directory, ready to be served by any static file server.

## 🤝 Contributing

This is a prototype project. For production deployment:
1. Implement real backend API
2. Replace mock data with actual database
3. Add authentication/authorization
4. Implement proper error handling
5. Add comprehensive testing
6. Set up CI/CD pipeline

## 📄 License

[Your License Here]

## 👥 Authors

Engineering Team

## 🔗 Links

- [Project Documentation](./TODO.md)
- [API Specification](#) (to be added)
- [Deployment Guide](#) (to be added)

---

**Note**: This is a frontend prototype. All data and calculations are mocked for demonstration purposes. See TODO.md for production deployment requirements.

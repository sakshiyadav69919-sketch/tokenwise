# TokenWise — LLM Cost Optimizer

TokenWise is a web-based LLM cost estimation tool built with React and Vite. It helps developers and teams estimate monthly API costs and explore potential savings through prompt caching and batch processing.

## Live Demo

[Open TokenWise](https://tokenwise-five.vercel.app/)

## GitHub Repository

[View Source Code](https://github.com/sakshiyadav69919-sketch/tokenwise)

## Features

- Provider and model selection across six providers.
- Monthly input and output token cost estimation.
- Estimated caching savings where pricing data is available.
- Estimated batch processing savings for supported models.
- Combined optimization calculations designed to avoid double-counting.
- Available benchmark information for selected OpenAI models.
- Automated calculation tests.
- GitHub Actions CI workflow.

## Technology Stack

- React
- JavaScript
- Vite
- CSS
- Vitest
- GitHub Actions
- Vercel

## Quick Start

### 1. Clone the repository

```bash
git clone https://github.com/sakshiyadav69919-sketch/tokenwise.git
```

### 2. Open the project

```bash
cd tokenwise
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

Open the local URL displayed in your terminal.

### 5. Run tests

```bash
npm test
```

### 6. Run lint

```bash
npm run lint
```

### 7. Create a production build

```bash
npm run build
```

## Deployment

The application is deployed on Vercel.

To deploy your own copy:

1. Push the project to GitHub.
2. Import the repository into Vercel.
3. Keep the framework preset as Vite.
4. Use `npm run build` as the build command.
5. Use `dist` as the output directory.
6. Deploy the application.

No environment variables are currently required.

## Project Decisions

### 1. React with Vite

React was selected to build reusable interface components and manage application state. Vite provides a straightforward development and production build workflow.

### 2. JavaScript instead of TypeScript

JavaScript was used to keep the implementation manageable while developing the prototype. TypeScript would be a useful improvement for stronger type safety.

### 3. Deterministic cost calculations

Cost calculations are performed using JavaScript rather than an LLM. This keeps the calculation logic predictable and testable.

### 4. Local pricing configuration

Pricing information is stored in a dedicated JavaScript module. This keeps pricing separate from the interface, although it requires manual maintenance.

### 5. Frontend-first implementation

The current version focuses on the calculator and its core estimation logic. Backend services and lead capture were left outside the current implementation scope.

## Testing and CI

The project includes nine automated calculation tests using Vitest.

GitHub Actions runs:

- Dependency installation
- Automated tests
- ESLint
- Production build

## Current Limitations

- Natural-language workload intake is not implemented.
- Pricing data is stored locally and is not dynamically updated.
- Benchmark coverage is limited to selected OpenAI models.
- Provider-specific caching and batch rules are simplified estimates.
- Model routing and committed-capacity discounts are not implemented.
- There is no backend, email capture or report-saving service.
- Multi-line workload analysis and shareable report URLs are not implemented.

## Screenshots and Demo

Add at least three screenshots of the deployed application here before submission.

Add the demo video link here before submission.

## Disclaimer

TokenWise provides estimates based on configured pricing data and assumptions. Actual provider billing and savings may differ.
## Application Screenshots

### Homepage
![TokenWise Homepage](screenshots/homepage.png)

### Cost Analysis
![Cost Analysis](screenshots/cost-analysis.png)

### Model Recommendations
![Model Recommendations](screenshots/recommendations.png)
## Application Screenshots

### 1. Homepage
![TokenWise Homepage](screenshots/homepage.png)

### 2. Cost Analysis
![TokenWise Cost Analysis](screenshots/cost-analysis.png)

### 3. Model Recommendations
![TokenWise Model Recommendations](screenshots/recommendations.png)
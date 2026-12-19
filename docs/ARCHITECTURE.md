# TokenWise — Architecture

## 1. Project Overview

TokenWise is a web-based LLM Cost Optimizer that helps users estimate monthly AI API costs and explore potential cost-saving opportunities.

Users enter their AI workload details and receive cost calculations, model comparisons, and optimization estimates.

## 2. Technology Stack

- Frontend: React.js
- Build Tool: Vite
- Programming Language: JavaScript
- Styling: CSS
- Development Environment: Visual Studio Code

## 3. Project Structure

```text
tokenwise/
├── public/
├── src/
│   ├── assets/
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   ├── main.jsx
│   ├── pricing.js
│   └── modelQuality.js
├── docs/
├── index.html
├── package.json
├── package-lock.json
└── README.md
```

## 4. Application Components

### App.jsx
Handles the main application interface, user inputs, calculations, model comparisons, and result presentation.

### pricing.js
Stores model pricing information, including input prices, output prices, cached input prices, and batch pricing where supported.

### modelQuality.js
Stores available benchmark information for selected models.

### App.css
Contains styling for application components.

### index.css
Contains global styling.

### main.jsx
Entry point of the React application.

## 5. Application Workflow

1. User selects an AI provider.
2. User selects an AI model.
3. User enters monthly requests and average token usage.
4. User enters caching and batch eligibility percentages.
5. User selects a task type and quality requirement.
6. The application calculates estimated input and output costs.
7. The application estimates caching and batch savings.
8. Available benchmark information is used for quality-aware model recommendations.
9. Results are displayed in the dashboard.

## 6. Calculation Approach

The application uses deterministic JavaScript calculations based on the pricing data stored locally in pricing.js.

The main calculations include:

- Input cost
- Output cost
- Total monthly cost
- Estimated caching savings
- Estimated batch processing savings
- Combined optimization savings
- Estimated optimized monthly cost

## 7. Quality Recommendation Approach

Benchmark information is currently available for selected OpenAI models.

The application uses application-defined quality thresholds to filter models with available benchmark scores.

Models without benchmark information are not treated as quality-verified recommendations.

## 8. Current Scope and Limitations

- Pricing information is stored locally and requires maintenance.
- Estimates depend on the accuracy of the stored pricing data.
- Provider-specific caching and batch eligibility rules are simplified.
- Benchmark coverage is currently limited.
- The current implementation does not include an LLM-powered natural-language workload intake.
- The current implementation does not include a backend or lead-capture service.

## 9. Future Improvements

- Add provider-specific pricing validation.
- Expand benchmark coverage.
- Improve caching and batch eligibility calculations.
- Add automated calculation tests.
- Introduce backend support if required.
- Improve deployment and monitoring.
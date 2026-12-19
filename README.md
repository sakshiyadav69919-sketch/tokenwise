# TokenWise – LLM Cost Optimizer

**Live Demo:** https://tokenwise-five.vercel.app/  
**GitHub Repository:** https://github.com/sakshiyadav69919-sketch/tokenwise

## Overview

TokenWise is a web-based LLM Cost Optimizer that helps users estimate monthly AI API expenses and explore potential savings through model selection, prompt caching, and batch processing.

It provides a simple interface where users can enter their expected AI workload and compare estimated costs.

## Features

- Provider and model selection.
- Monthly API request estimation.
- Average input and output token configuration.
- Task type and quality requirement selection.
- Prompt caching savings estimation.
- Batch processing savings estimation.
- Monthly cost and optimization breakdown.
- Model cost comparison within the selected provider.
- Responsive, dark-themed interface.

## Supported Providers

- OpenAI
- Anthropic
- Google Gemini
- Mistral
- DeepSeek
- Groq

## Technology Stack

- React
- JavaScript
- Vite
- CSS
- Git and GitHub
- Vercel

## Getting Started

### Prerequisites

- Node.js
- npm
- Git

### Installation

Clone the repository:

```bash
git clone https://github.com/sakshiyadav69919-sketch/tokenwise.git
```

Move into the project directory:

```bash
cd tokenwise
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL displayed in your terminal.

### Production Build

To create a production build:

```bash
npm run build
```

The generated production files are stored in the `dist` directory.

## Project Structure

```text
tokenwise/
├── public/
├── src/
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   ├── main.jsx
│   ├── pricing.js
│   └── modelQuality.js
├── docs/
├── index.html
├── package.json
└── README.md
```

## How It Works

1. Select an AI provider.
2. Select a model.
3. Enter monthly requests and average token usage.
4. Specify caching and batch processing percentages.
5. Select the task type and quality requirement.
6. Calculate estimated costs and potential savings.

The cost calculations are performed using JavaScript and locally configured pricing data.

## Current Limitations

- Pricing information is maintained locally and requires regular updates.
- Provider-specific pricing and caching rules may differ.
- Benchmark coverage is currently limited.
- Natural-language workload intake is not yet integrated.
- Backend services and lead capture are not implemented.
- Recommendations should be treated as estimates, not guaranteed savings.

Refer to the `docs` folder for architecture, pricing sources, model tiers, testing plans, and future improvements.

## Deployment

TokenWise is deployed using Vercel.

**Live Website:** https://tokenwise-five.vercel.app/

## Future Improvements

- Integrate natural-language workload intake.
- Expand benchmark coverage.
- Improve provider-specific optimization rules.
- Add annual savings visualizations.
- Introduce multi-workload cost analysis.
- Add automated tests and CI.
- Improve pricing update and verification workflows.

## Author

Developed as part of the Web Development Intern Assignment – Round 1.
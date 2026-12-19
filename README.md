# TokenWise — LLM Cost Optimizer

TokenWise is a React-based web application that helps estimate monthly costs for Large Language Model (LLM) usage. It allows users to select an AI provider and model, enter workload details, and explore potential cost-saving opportunities.

## Features

- **Multi-provider support:** Model options from OpenAI, Anthropic, Google Gemini, Mistral, DeepSeek, and Groq.
- **Cost estimation:** Estimates monthly input and output token costs.
- **Caching estimates:** Calculates potential savings based on repeated input tokens.
- **Batch processing estimates:** Estimates potential savings for workloads that can be processed in batches.
- **Model comparison:** Compares available models from the selected provider.
- **Quality requirements:** Includes configurable quality thresholds for supported benchmark-based comparisons.
- **Cost-saving recommendations:** Displays estimated savings and optimized costs.

## Tech Stack

- React
- JavaScript
- Vite
- HTML
- CSS

## Getting Started

Follow these steps to run TokenWise locally.

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Open the project folder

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

Open the local URL displayed in your terminal, usually:

```text
http://localhost:5173
```

## Project Structure

```text
tokenwise/
├── docs/
│   ├── ARCHITECTURE.md
│   ├── BUILD_LOG.md
│   ├── CUSTOMER_CONVERSATIONS.md
│   ├── GTM.md
│   ├── LANDING_COPY.md
│   ├── METRICS.md
│   ├── MODEL_TIERS.md
│   ├── PRICING_SOURCES.md
│   ├── PROMPTS.md
│   ├── RETRO.md
│   ├── TESTS.md
│   └── UNIT_ECONOMICS.md
├── src/
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   ├── main.jsx
│   ├── pricing.js
│   └── modelQuality.js
├── index.html
├── package.json
└── README.md
```

## Documentation

Additional project documentation is available in the `docs/` folder:

- `ARCHITECTURE.md` — Application architecture and design decisions.
- `BUILD_LOG.md` — Development progress.
- `CUSTOMER_CONVERSATIONS.md` — Customer interview records.
- `GTM.md` — Go-to-market strategy.
- `LANDING_COPY.md` — Product landing-page content.
- `METRICS.md` — Product success metrics.
- `MODEL_TIERS.md` — Model classifications.
- `PRICING_SOURCES.md` — Pricing references and assumptions.
- `PROMPTS.md` — Proposed natural-language intake prompts.
- `RETRO.md` — Project retrospective.
- `TESTS.md` — Test cases and validation status.
- `UNIT_ECONOMICS.md` — Business model and financial assumptions.

## Important Notes and Limitations

- Cost results are estimates and may differ from actual provider invoices.
- Pricing and model availability can change over time.
- Caching and batch-processing savings depend on provider-specific conditions.
- Benchmark-based quality comparisons are currently limited to the models with benchmark data in the application.
- Model comparisons are currently limited to the selected provider.
- Natural-language LLM intake and backend integrations are not implemented in this prototype.

## Project Status

TokenWise is an early-stage working prototype. The project focuses on deterministic cost calculations, model comparisons, and estimated optimization opportunities.

## AI Tool Disclosure

AI tools were used as development assistance during the project. Implementation decisions, project configuration, and final validation remain the responsibility of the developer.
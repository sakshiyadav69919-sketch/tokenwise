# TokenWise — Model Tiers

## 1. Purpose

This document records the model classifications used by TokenWise.

The labels Flagship, Mid-tier and Smaller model are application-level classifications. They are not claims of benchmark superiority.

## 2. Supported Providers and Models

### OpenAI

| Model | Application Tier |
|---|---|
| GPT-5.4 | Flagship |
| GPT-5.2 | Mid-tier |
| GPT-5.4 Mini | Smaller model |

### Anthropic

| Model | Application Tier |
|---|---|
| Claude Opus 5.5 | Flagship |
| Claude Sonnet 5.5 | Mid-tier |
| Claude Haiku 5.5 | Smaller model |

### Google Gemini

| Model | Application Tier |
|---|---|
| Gemini 3.1 Pro Preview | Flagship |
| Gemini 3.8 Flash | Mid-tier |
| Gemini 3.5 Flash-Lite | Smaller model |

### Mistral

| Model | Application Tier |
|---|---|
| Mistral Large 4 | Flagship |
| Mistral Small Latest | Mid-tier |
| Ministral 3B | Smaller model |

### DeepSeek

| Model | Application Tier |
|---|---|
| DeepSeek V4 Pro | Flagship |
| DeepSeek Flash | Smaller model |

Only two DeepSeek model entries are currently configured. A third tier has not been invented.

### Groq

| Model | Application Tier |
|---|---|
| GPT OSS 120B | Flagship |
| Qwen 3.8 27B | Mid-tier |
| GPT OSS 20B | Smaller model |

## 3. Benchmark Evidence

Benchmark information is currently stored only for selected OpenAI models.

The application records benchmark names, scores, configurations and source references in `src/modelQuality.js`.

Other models do not currently have verified benchmark scores in the application.

## 4. Important Limitations

- Application tiers do not establish equivalent quality across providers.
- Benchmark results from different tasks and configurations should not be treated as directly interchangeable.
- No unsupported benchmark scores have been invented.
- Model availability and naming should be rechecked before future releases.
- Quality comparisons should be expanded using public benchmarks and provider documentation.

## 5. Future Improvements

- Add verified benchmarks for more providers.
- Add task-specific quality evaluations.
- Record benchmark configurations and dates.
- Improve cross-provider model recommendations.
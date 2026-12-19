# TokenWise — Pricing Sources

## 1. Purpose

This document records the official pricing references used to maintain the model pricing data in TokenWise.

All prices are represented in USD per one million tokens unless otherwise specified.

## 2. Official Provider Sources

| Provider | Official Pricing Source |
|---|---|
| OpenAI | OpenAI API Pricing Documentation |
| Anthropic | Claude Platform API Pricing |
| Google Gemini | Gemini API Pricing Documentation |
| Mistral | Mistral API Pricing Documentation |
| DeepSeek | DeepSeek API Pricing Documentation |
| Groq | GroqCloud Pricing and Supported Models |

## 3. Pricing Information

### OpenAI

Models included:
- GPT-5.4
- GPT-5.2
- GPT-5.4 Mini

The application includes input, cached-input, output and selected batch pricing.

Official reference: OpenAI API Pricing Documentation.

### Anthropic

Models included:
- Claude Opus 5.5
- Claude Sonnet 5.5
- Claude Haiku 5.5

The application includes input, cached-input, cache-write and batch pricing.

Important limitation: Haiku pricing varies with prompt length. The current calculator does not model every pricing tier or cache-retention condition.

Official reference: Claude Platform API Pricing.

### Google Gemini

Models included:
- Gemini 3.1 Pro Preview
- Gemini 3.8 Flash
- Gemini 3.5 Flash-Lite

The current application uses stored estimates. Exact model IDs and pricing must be checked against the current official Gemini API documentation before treating these values as verified.

### Mistral

Models included:
- Mistral Large 4
- Mistral Small 4
- Ministral 3 (3B)

Official pricing documentation lists:
- Mistral Large 4: $0.70 input and $2.10 output.
- Mistral Small 4: $0.15 input and $0.60 output.
- Ministral 3 (3B): $0.10 input and $0.10 output.

Cached-input availability differs by model.

### DeepSeek

Models included:
- DeepSeek V4 Pro
- DeepSeek V4.1 Flash

DeepSeek pricing can vary between peak and off-peak periods.

The current calculator uses fixed prices and does not dynamically account for these time-based changes.

### Groq

Models included:
- GPT OSS 120B
- GPT OSS 20B
- Qwen model entry

The calculator uses stored input and output prices.

Cached-input discounts should not be assumed unless supported by the relevant official model pricing documentation.

## 4. Pricing Assumptions

- Prices are stored locally in pricing.js.
- Prices are expressed in USD per million tokens.
- Monthly cost estimates use average input and output token counts.
- Cached-input savings depend on provider-specific caching eligibility.
- Batch savings apply only to models marked as batch-supported.
- Actual billing may differ because of provider-specific pricing rules.

## 5. Known Limitations

1. Pricing data is not fetched dynamically.
2. Prices may change after the documentation is updated.
3. Some providers have additional pricing tiers.
4. Cache-write costs and cache retention periods are simplified.
5. Batch eligibility and discounts are provider-specific.
6. Some model IDs and cached-input prices require additional verification.

## 6. Maintenance

Pricing information should be reviewed periodically using official provider documentation.

Third-party pricing estimates should not replace official provider sources.

## 7. Disclaimer

TokenWise provides estimated costs for comparison and educational purposes. It does not guarantee actual provider billing or savings.
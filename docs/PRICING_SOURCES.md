# Pricing Sources and Assumptions

## Overview

TokenWise uses locally maintained pricing data to estimate monthly LLM API costs.

Prices are represented in USD per one million tokens. Actual billing may vary based on provider, model version, context length, region, usage tier, and pricing changes.

## Official Provider Sources

| Provider | Official Pricing Documentation |
|---|---|
| OpenAI | https://openai.com/api/pricing/ |
| Anthropic | https://docs.anthropic.com/en/docs/about-claude/pricing |
| Google Gemini | https://ai.google.dev/gemini-api/docs/pricing |
| Mistral | https://mistral.ai/pricing/ |
| DeepSeek | https://api-docs.deepseek.com/quick_start/pricing |
| Groq | https://groq.com/pricing/ |

## Pricing Method

The calculator uses:

- Input token price
- Cached input token price, where supported
- Output token price
- Batch pricing, where supported

Estimated cost:

`Input Cost + Output Cost = Total Monthly Cost`

Caching and batch savings are calculated separately according to the pricing fields configured for each model.

## Important Assumptions

1. Prices are stored locally in `src/pricing.js`.
2. Prices must be reviewed against official provider documentation before use.
3. Some providers use different rates depending on context length or usage conditions.
4. DeepSeek pricing can vary between peak and off-peak periods.
5. Caching and batch eligibility differ by provider.
6. The calculator provides estimates, not guaranteed billing amounts.

## Limitations

- Pricing is not automatically synchronized with provider APIs.
- Some provider-specific caching and batch interactions require further validation.
- Prices and model availability can change.
- Users should verify current prices with providers before making purchasing decisions.

## Maintenance

Pricing data should be reviewed regularly and updated whenever official provider pricing changes.
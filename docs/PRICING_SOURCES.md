# TokenWise – Pricing Sources & Assumptions

**Last reviewed:** December 19, 2026  
**Currency:** USD  
**Pricing unit:** USD per 1 million tokens

## 1. Purpose

TokenWise estimates monthly LLM API costs using published provider pricing.

The application uses manually maintained pricing data. Prices are not fetched dynamically from provider APIs.

Prices may change, so users should verify current rates with the provider before making purchasing decisions.

## 2. Supported Providers

TokenWise currently includes six providers:

1. OpenAI
2. Anthropic
3. Google Gemini
4. Mistral
5. DeepSeek
6. Groq

## 3. OpenAI

Official source: OpenAI API Pricing Documentation.

| Model | Input | Cached Input | Output |
|---|---:|---:|---:|
| GPT-5.4 | $2.50 | $0.25 | $15.00 |
| GPT-5.2 | $1.75 | $0.175 | $14.00 |
| GPT-5.4 Mini | $0.75 | $0.075 | $4.50 |

### Batch pricing

| Model | Batch Input | Batch Output |
|---|---:|---:|
| GPT-5.2 | $0.875 | $7.00 |
| GPT-5.4 Mini | $0.375 | $2.25 |

GPT-5.4 also has Batch/Flex pricing at reduced rates. Its current application configuration does not yet enable batch optimization for this model.

## 4. Anthropic

Official source: Anthropic API Pricing Documentation.

| Model | Input | Cached Input | Output |
|---|---:|---:|---:|
| Claude Opus 5.5 | $4.00 | $0.20 | $20.00 |
| Claude Sonnet 5.5 | $2.00 | $0.10 | $10.00 |
| Claude Haiku 5.5 | $0.10 | $0.01 | $0.50 |

### Cache-write pricing

| Model | Cache Write |
|---|---:|
| Claude Opus 5.5 | $5.00 |
| Claude Sonnet 5.5 | $2.50 |
| Claude Haiku 5.5 | $0.125 |

The configured cache-write rates represent the 5-minute cache pricing.

### Batch pricing

The application uses a 50% discount assumption for eligible batch workloads.

Actual caching costs depend on cache duration, prompt length and provider-specific rules.

## 5. Google Gemini

Official source: Google Gemini API Pricing Documentation.

| Model | Input | Cached Input | Output |
|---|---:|---:|---:|
| Gemini 3.1 Pro Preview | $2.00 | $0.20 | $12.00 |
| Gemini 3.8 Flash | $0.75 | $0.075 | $3.75 |
| Gemini 3.5 Flash Lite | $0.30 | $0.03 | $2.50 |

These are the standard rates currently configured in the application.

Gemini 3.8 Flash has a temporary pricing period ending December 31, 2026. Its price is expected to change from January 1, 2027.

The current calculator does not model this date-based price change.

Batch optimization is not enabled for Gemini models in the current application configuration.

## 6. Mistral

Official source: Mistral API Pricing Documentation.

| Model | Input | Cached Input | Output |
|---|---:|---:|---:|
| Mistral Large 4 | $0.70 | $0.07 | $2.10 |
| Mistral Small Latest | $0.15 | Not listed | $0.60 |
| Ministral 3B Latest | $0.10 | Not listed | $0.10 |

A null cached-input price means that a separate cached-input rate is not configured.

Batch optimization is not enabled for Mistral in the current application configuration.

## 7. DeepSeek

Official source: DeepSeek API Pricing Documentation.

| Model | Input | Cached Input | Output |
|---|---:|---:|---:|
| DeepSeek V4 Pro | $1.32 | $0.044 | $3.96 |
| DeepSeek Flash | $0.30 | $0.006 | $1.20 |

These prices represent peak-hour rates.

DeepSeek also offers lower off-peak rates. The current calculator does not automatically determine the time of API usage and therefore does not calculate peak and off-peak costs separately.

## 8. Groq

Official source: Groq Model and Pricing Documentation.

| Model | Input | Cached Input | Output |
|---|---:|---:|---:|
| GPT OSS 120B | $0.33 | $0.17 | $0.71 |
| GPT OSS 20B | $0.17 | $0.09 | $0.36 |
| Qwen 3.8 27B | $0.80 | Not listed | $4.00 |

A null cached-input price indicates that no separate cached-input price is configured.

Batch optimization is not enabled for Groq models in the current application configuration.

## 9. Calculation Assumptions

TokenWise uses the following assumptions:

- All token prices are expressed per million tokens.
- Monthly input cost and output cost are calculated separately.
- Cache savings depend on the percentage of repeated input tokens.
- Batch savings depend on the percentage of requests eligible for delayed processing.
- Cache and batch savings are calculated on separate input portions to avoid double-counting.
- Total optimization savings cannot exceed the original workload cost.
- Models without a configured cached-input price do not receive cache savings.
- Models without configured batch prices do not receive batch savings.

## 10. Important Limitations

The current pricing calculator is an estimation tool, not a billing system.

It does not currently account for every provider-specific pricing condition, including:

- Context-length pricing tiers.
- Regional pricing differences.
- Time-dependent pricing changes.
- Different cache expiration periods.
- Image, audio and video token charges.
- Tool usage charges.
- Taxes and additional service fees.

The application assumes a simplified workload for estimation.

Actual API bills may differ from the calculated results.

## 11. Data Maintenance

Pricing information is maintained manually in:

`src/pricing.js`

Before updating model prices:

1. Check the provider's official pricing documentation.
2. Verify input and output rates.
3. Verify cached-input pricing.
4. Verify batch eligibility and discounts.
5. Update the application data.
6. Run automated tests.
7. Update this document with the review date.

## 12. Disclaimer

TokenWise provides approximate cost estimates for educational and planning purposes.

It is not affiliated with or endorsed by the listed model providers.

Users should confirm current API pricing directly with their providers before making financial or infrastructure decisions.
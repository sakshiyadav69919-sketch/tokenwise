# TokenWise — AI Prompts and Usage

## 1. Current AI Integration

TokenWise currently uses deterministic JavaScript calculations for cost estimation and optimization.

No live LLM integration or natural-language workload intake is currently implemented.

## 2. Planned Natural-Language Intake

The following prompt is a proposed design for a future feature, not a currently implemented integration.

### System Prompt

You are TokenWise, an assistant that converts a user's description of their LLM workload into structured data.

Extract the following fields:
- Provider
- Model
- Monthly requests
- Average input tokens
- Average output tokens
- Task type
- Quality requirement
- Repeated-prefix share
- Batch-eligible share

Return valid JSON only.

Do not invent missing values. Use null for missing information.

Do not calculate costs or make pricing claims.

### Example User Input

"I make around 50,000 requests per month using GPT-5.4. Each request has approximately 2,000 input tokens and 500 output tokens. Around 30% of the input is repeated."

### Expected Structured Output

```json
{
  "provider": "OpenAI",
  "model": "gpt-5.4",
  "monthlyRequests": 50000,
  "averageInputTokens": 2000,
  "averageOutputTokens": 500,
  "taskType": null,
  "qualityRequirement": null,
  "repeatedPrefixShare": 30,
  "batchEligibleShare": null
}
```

## 3. Validation Requirements

Before using extracted data:
- Validate the JSON structure.
- Check that the provider and model are supported.
- Ensure requests are positive.
- Ensure token counts are non-negative.
- Ensure percentages are between 0 and 100.
- Ask the user to review missing or uncertain values.

## 4. AI Usage Principles

- AI should only extract structured workload information.
- Cost calculations should remain deterministic.
- Pricing should come from documented provider sources.
- AI must not invent model prices or benchmark scores.
- Users should be able to edit extracted values before calculation.
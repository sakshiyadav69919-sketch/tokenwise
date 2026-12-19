# TokenWise – Test Report

## Testing Approach

Manual testing was performed on the deployed TokenWise application.

Live URL: https://tokenwise-five.vercel.app/

## Completed Manual Tests

| Test ID | Test Description | Expected Result | Status |
|---|---|---|---|
| TC01 | Calculate GPT-5.4 workload cost | Monthly cost = $100 | Passed |
| TC02 | Calculate caching savings for GPT-5.4 | Cache savings = $11.25 | Passed |
| TC03 | Calculate batch savings for GPT-5.2 | Batch savings = $21.875 | Passed |

## Additional Checks

| Check | Status |
|---|---|
| Homepage loads successfully | Passed |
| Provider and model selection | Passed |
| Results displayed after calculation | Passed |
| Production build using npm run build | Passed |
| Live deployment on Vercel | Passed |

## Pending Tests

The following areas require further testing:

- Invalid and missing input validation.
- Zero and negative input handling.
- Models without cached-input pricing.
- Unsupported batch processing.
- Cache and batch interaction.
- Cross-provider recommendation accuracy.
- Automated unit tests.
- Responsive layout across devices.

## Current Testing Limitations

Testing so far has been primarily manual. The completed tests do not establish that every provider's pricing or optimization rules are accurate.

Further automated and provider-specific tests are required before production use.
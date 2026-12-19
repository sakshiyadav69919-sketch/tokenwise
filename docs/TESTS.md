# TokenWise — Automated Tests

## 1. Testing Setup

Testing uses Vitest.

The cost calculation logic is separated into `src/calculateCosts.js` and tested independently.

Run the tests using:

```bash
npm test
```

## 2. Automated Test Results

The following nine tests passed during the latest reported test run.

| ID | Test Scenario | Result |
|---|---|---|
| TC01 | Calculate input, output and total cost | Passed |
| TC02 | Return zero savings without optimization | Passed |
| TC03 | Calculate caching savings | Passed |
| TC04 | Calculate batch savings | Passed |
| TC05 | Prevent double-counting cache and batch savings | Passed |
| TC06 | Reject zero monthly requests | Passed |
| TC07 | Reject percentages above 100 | Passed |
| TC08 | Reject invalid pricing | Passed |
| TC09 | Return no caching savings when caching is unavailable | Passed |

## 3. Important Calculation Safeguards

The calculation module checks:

- Numeric input validity.
- Positive monthly request counts.
- Non-negative token counts.
- Valid percentage ranges.
- Valid model pricing.
- Availability of caching and batch pricing.
- Optimization savings not exceeding total cost.

## 4. Additional Manual Checks

The following application-level checks were also performed during development:

- Provider and model selection.
- Local calculator operation.
- Deployed calculator operation.
- Model comparison display.
- GitHub Actions CI execution.
- Production build.

These are manual or workflow checks, not additional automated unit tests.

## 5. CI Pipeline

GitHub Actions runs the following commands:

```bash
npm ci
npm test
npm run lint
npm run build
```

The latest reported CI run completed successfully.

## 6. Limitations

- The current automated suite primarily tests the calculation module.
- Natural-language intake validation is not tested because that feature is not implemented.
- Full end-to-end browser automation has not been added.
- Provider pricing accuracy requires separate verification.

## 7. Conclusion

Nine automated calculation tests passed in the latest reported test run. The test suite focuses on cost accuracy, optimization calculations and invalid-input handling.
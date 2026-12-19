# TokenWise — Test Plan

## 1. Objective

This document defines the test cases used to evaluate the functionality and reliability of the TokenWise LLM Cost Optimizer.

## 2. Test Cases

| ID | Test Scenario | Expected Result | Status |
|---|---|---|---|
| TC01 | Select an AI provider | Corresponding models appear | Passed |
| TC02 | Select a model | Selected model is accepted | Passed |
| TC03 | Calculate input cost | Correct input cost is displayed | Pending |
| TC04 | Calculate output cost | Correct output cost is displayed | Pending |
| TC05 | Calculate total cost | Input and output costs are added correctly | Pending |
| TC06 | Enter invalid or negative requests | Validation message appears | Pending |
| TC07 | Enter cache share above 100% | Validation message appears | Pending |
| TC08 | Enter batch share above 100% | Validation message appears | Pending |
| TC09 | Select a model without batch support | Batch savings remain zero | Passed |
| TC10 | Calculate caching and batch savings together | Savings are calculated without exceeding total cost | Pending |
| TC11 | Select General task type | Benchmark-unavailable message is displayed | Pending |
| TC12 | Select Coding with Maximum quality | Eligible benchmark-supported model is recommended | Pending |

## 3. Important Calculation Tests

### No Double-Counting

Verify that:

- Combined optimization savings never exceed total cost.
- Optimized monthly cost never becomes negative.
- Savings are calculated using the configured caching and batch assumptions.

### Missing Benchmark Data

Models without benchmark scores must not be presented as quality-verified recommendations.

### Missing Batch Pricing

Models without batch pricing must not produce NaN values.

## 4. Test Execution Notes

Statuses marked Passed represent checks already performed during development.

Statuses marked Pending must be executed and verified before final submission.

## 5. Conclusion

Testing is intended to verify input validation, cost calculations, optimization estimates, and quality-aware recommendations.
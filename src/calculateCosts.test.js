import { describe, it, expect } from "vitest";
import { calculateCosts } from "./calculateCosts";

const gpt54 = {
  inputPrice: 2.5,
  cachedInputPrice: 0.25,
  outputPrice: 15,
  batchSupported: false,
};

const gpt52 = {
  inputPrice: 1.75,
  cachedInputPrice: 0.175,
  outputPrice: 14,
  batchInputPrice: 0.875,
  batchOutputPrice: 7,
  batchSupported: true,
};

const workload = {
  requests: 10000,
  inputTokens: 1000,
  outputTokens: 500,
  cacheShare: 0,
  batchShare: 0,
};

describe("calculateCosts", () => {
  it("calculates current input, output and total costs", () => {
    const result = calculateCosts({
      ...workload,
      prices: gpt54,
    });

    expect(result.inputCost).toBe(25);
    expect(result.outputCost).toBe(75);
    expect(result.totalCost).toBe(100);
  });

  it("returns zero savings when no optimization is selected", () => {
    const result = calculateCosts({
      ...workload,
      prices: gpt54,
    });

    expect(result.optimizationSavings).toBe(0);
    expect(result.optimizedCost).toBe(100);
  });

  it("calculates caching savings correctly", () => {
    const result = calculateCosts({
      ...workload,
      cacheShare: 50,
      prices: gpt54,
    });

    expect(result.cacheSavings).toBeCloseTo(11.25);
    expect(result.optimizedCost).toBeCloseTo(88.75);
  });

  it("calculates batch savings correctly", () => {
    const result = calculateCosts({
      ...workload,
      batchShare: 50,
      prices: gpt52,
    });

    expect(result.batchSavings).toBeCloseTo(21.875);
    expect(result.optimizedCost).toBeCloseTo(65.625);
  });

  it("does not double-count caching and batch savings", () => {
    const result = calculateCosts({
      ...workload,
      cacheShare: 50,
      batchShare: 50,
      prices: gpt52,
    });

    expect(result.cacheSavings).toBeCloseTo(7.875);
    expect(result.batchSavings).toBeCloseTo(19.6875);
    expect(result.optimizationSavings).toBeCloseTo(27.5625);
  });

  it("rejects zero requests", () => {
    expect(() =>
      calculateCosts({
        ...workload,
        requests: 0,
        prices: gpt54,
      })
    ).toThrow();
  });

  it("rejects percentages above 100", () => {
    expect(() =>
      calculateCosts({
        ...workload,
        cacheShare: 120,
        prices: gpt54,
      })
    ).toThrow();
  });

  it("rejects invalid pricing", () => {
    expect(() =>
      calculateCosts({
        ...workload,
        prices: {
          inputPrice: -1,
          outputPrice: 15,
        },
      })
    ).toThrow();
  });

  it("does not calculate caching savings when caching is unavailable", () => {
    const result = calculateCosts({
      ...workload,
      cacheShare: 50,
      prices: {
        inputPrice: 1,
        cachedInputPrice: null,
        outputPrice: 2,
        batchSupported: false,
      },
    });

    expect(result.cacheSavings).toBe(0);
  });
});
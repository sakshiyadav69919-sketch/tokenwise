export function calculateCosts({
  requests,
  inputTokens,
  outputTokens,
  cacheShare,
  batchShare,
  prices,
}) {
  const values = [
    requests,
    inputTokens,
    outputTokens,
    cacheShare,
    batchShare,
  ].map(Number);

  const [r, i, o, c, b] = values;

  if (!values.every(Number.isFinite)) {
    throw new Error("All inputs must be valid numbers.");
  }

  if (r <= 0 || i < 0 || o < 0) {
    throw new Error("Invalid workload values.");
  }

  if (c < 0 || c > 100 || b < 0 || b > 100) {
    throw new Error("Percentages must be between 0 and 100.");
  }

  if (
    !prices ||
    !Number.isFinite(prices.inputPrice) ||
    !Number.isFinite(prices.outputPrice) ||
    prices.inputPrice < 0 ||
    prices.outputPrice < 0
  ) {
    throw new Error("Invalid model pricing.");
  }

  const inputCost = (r * i * prices.inputPrice) / 1_000_000;
  const outputCost = (r * o * prices.outputPrice) / 1_000_000;

  const totalCost = inputCost + outputCost;

  const cachingAvailable =
    Number.isFinite(prices.cachedInputPrice) &&
    prices.cachedInputPrice >= 0 &&
    prices.cachedInputPrice < prices.inputPrice;

  const effectiveCacheShare = cachingAvailable ? c / 100 : 0;

  const cachedTokens = r * i * effectiveCacheShare;

  let cacheSavings = 0;

  if (cachedTokens > 0) {
    if (Number.isFinite(prices.cacheWritePrice)) {
      const tokensPerRequest =
        (i * effectiveCacheShare) / 1_000_000;

      const writeCost =
        tokensPerRequest * prices.cacheWritePrice;

      const readCost =
        Math.max(0, r - 1) *
        tokensPerRequest *
        prices.cachedInputPrice;

      const normalCost =
        (cachedTokens / 1_000_000) * prices.inputPrice;

      cacheSavings = Math.max(
        0,
        normalCost - writeCost - readCost
      );
    } else {
      cacheSavings =
        (cachedTokens / 1_000_000) *
        (prices.inputPrice - prices.cachedInputPrice);
    }
  }

  let batchSavings = 0;

  if (
    prices.batchSupported &&
    Number.isFinite(prices.batchInputPrice) &&
    Number.isFinite(prices.batchOutputPrice)
  ) {
    const batchRequests = r * (b / 100);

    const nonCachedInputTokens =
      i * (1 - effectiveCacheShare);

    const inputBatchSavings =
      (batchRequests *
        nonCachedInputTokens *
        (prices.inputPrice - prices.batchInputPrice)) /
      1_000_000;

    const outputBatchSavings =
      (batchRequests *
        o *
        (prices.outputPrice - prices.batchOutputPrice)) /
      1_000_000;

    batchSavings = Math.max(
      0,
      inputBatchSavings + outputBatchSavings
    );
  }

  const optimizationSavings = Math.min(
    totalCost,
    Math.max(0, cacheSavings + batchSavings)
  );

  const optimizedCost = Math.max(
    0,
    totalCost - optimizationSavings
  );

  return {
    inputCost,
    outputCost,
    totalCost,
    cacheSavings,
    batchSavings,
    optimizationSavings,
    optimizedCost,
    optimizationSavingsPercentage:
      totalCost > 0
        ? (optimizationSavings / totalCost) * 100
        : 0,
  };
}
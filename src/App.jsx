import { useState } from "react";
import { calculateCosts } from "./calculateCosts";
import { modelQuality } from "./modelQuality";
import { modelPricing } from "./pricing";
import "./App.css";

const modelOptions = {
  OpenAI: [
    { value: "gpt-5.4", label: "GPT-5.4" },
    { value: "gpt-5.2", label: "GPT-5.2" },
    { value: "gpt-5.4-mini", label: "GPT-5.4 Mini" },
  ],
  Anthropic: [
    { value: "claude-opus-5-5", label: "Claude Opus 5.5" },
    { value: "claude-sonnet-5-5", label: "Claude Sonnet 5.5" },
    { value: "claude-haiku-5-5", label: "Claude Haiku 5.5" },
  ],
  "Google Gemini": [
    { value: "gemini-3.1-pro-preview", label: "Gemini 3.1 Pro Preview" },
    { value: "gemini-3.8-flash", label: "Gemini 3.8 Flash" },
    { value: "gemini-3.5-flash-lite", label: "Gemini 3.5 Flash-Lite" },
  ],
  Mistral: [
    { value: "mistral-large-4-0", label: "Mistral Large 4" },
    { value: "mistral-small-latest", label: "Mistral Small 4" },
    { value: "ministral-3b-latest", label: "Ministral 3 (3B)" },
  ],
  DeepSeek: [
    { value: "deepseek-v4-pro", label: "DeepSeek V4 Pro" },
    { value: "deepseek-flash", label: "DeepSeek Flash" },
  ],
  Groq: [
    { value: "openai/gpt-oss-120b", label: "GPT OSS 120B" },
    { value: "openai/gpt-oss-20b", label: "GPT OSS 20B" },
    { value: "qwen/qwen3.8-27b", label: "Qwen 3.8 27B" },
  ],
};

const qualityThresholds = {
  Coding: {
    Standard: 54,
    High: 55,
    Maximum: 57.7,
  },
  Reasoning: {
    Standard: 88,
    High: 92,
    Maximum: 92.8,
  },
};

const getModelLabel = (modelName) => {
  for (const models of Object.values(modelOptions)) {
    const found = models.find((item) => item.value === modelName);
    if (found) return found.label;
  }

  return modelName;
};

const formatMoney = (amount) =>
  `$${Number(amount || 0).toFixed(2)}`;

function App() {
  const [provider, setProvider] = useState("OpenAI");
  const [model, setModel] = useState("");
  const [requests, setRequests] = useState("");
  const [inputTokens, setInputTokens] = useState("");
  const [outputTokens, setOutputTokens] = useState("");
  const [taskType, setTaskType] = useState("General");
  const [qualityRequirement, setQualityRequirement] =
    useState("Standard");
  const [cacheShare, setCacheShare] = useState("");
  const [batchShare, setBatchShare] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const handleCalculate = () => {
    setError("");
    setResult(null);

    if (
      !model ||
      requests === "" ||
      inputTokens === "" ||
      outputTokens === "" ||
      cacheShare === "" ||
      batchShare === ""
    ) {
      setError("Please fill in all the fields.");
      return;
    }

    const numericValues = [
      requests,
      inputTokens,
      outputTokens,
      cacheShare,
      batchShare,
    ].map(Number);

    if (!numericValues.every(Number.isFinite)) {
      setError("Please enter valid numbers.");
      return;
    }

    const [r, i, o, c, b] = numericValues;

    if (r <= 0 || i < 0 || o < 0) {
      setError("Requests must be positive. Token values cannot be negative.");
      return;
    }

    if (c < 0 || c > 100 || b < 0 || b > 100) {
      setError("Percentages must be between 0 and 100.");
      return;
    }

    const selectedModel = modelPricing[model];

    if (!selectedModel) {
      setError("Pricing information for this model is unavailable.");
      return;
    }

    try {
      const workload = {
        requests: r,
        inputTokens: i,
        outputTokens: o,
        cacheShare: c,
        batchShare: b,
      };

      // Calculate the selected model's costs.
      const currentResult = calculateCosts({
        ...workload,
        prices: selectedModel,
      });

      // Compare models across ALL configured providers.
      const comparison = Object.entries(modelPricing).map(
        ([modelName, prices]) => {
          const costs = calculateCosts({
            ...workload,
            prices,
          });

          const qualityInfo = modelQuality[modelName];

          const qualityScore =
            qualityInfo?.taskScores?.[taskType.toLowerCase()]?.score ??
            null;

          return {
            modelName,
            provider: prices.provider,
            totalCost: costs.totalCost,
            optimizedCost: costs.optimizedCost,
            cacheSavings: costs.cacheSavings,
            batchSavings: costs.batchSavings,
            qualityScore,
            benchmark:
              qualityInfo?.taskScores?.[taskType.toLowerCase()]
                ?.benchmark ?? null,
          };
        }
      );

      // Apply quality filters only where benchmark thresholds exist.
      const requiredQualityScore =
        qualityThresholds[taskType]?.[qualityRequirement];

      const eligibleModels =
        requiredQualityScore !== undefined
          ? comparison.filter(
              (item) =>
                item.qualityScore !== null &&
                item.qualityScore >= requiredQualityScore
            )
          : comparison;

      // Rank models by optimized cost.
      const rankedModels = [...eligibleModels].sort(
        (a, b) => a.optimizedCost - b.optimizedCost
      );

      const topThreeModels = rankedModels.slice(0, 3);

      const recommendedModel = rankedModels[0] || null;

      const currentModelComparison = comparison.find(
        (item) => item.modelName === model
      );

      const currentModelIsEligible = eligibleModels.some(
        (item) => item.modelName === model
      );

      // Savings are compared only when both models meet
      // the same available quality requirements.
      const potentialSavings =
        recommendedModel && currentModelIsEligible
          ? Math.max(
              0,
              currentModelComparison.optimizedCost -
                recommendedModel.optimizedCost
            )
          : 0;

      const annualSavings = potentialSavings * 12;

      const qualityData = modelQuality[model];

      const taskQualityData =
        qualityData?.taskScores?.[taskType.toLowerCase()];

      const hasQualityEvidence =
        taskQualityData?.score !== undefined;

      setResult({
        provider,
        model,
        taskType,
        qualityRequirement,
        requests: r,
        inputTokens: i,
        outputTokens: o,
        cacheShare: c,
        batchShare: b,

        ...currentResult,

        comparison,
        topThreeModels,
        recommendedModel,
        recommendedModelCost:
          recommendedModel?.optimizedCost ?? null,

        potentialSavings,
        annualSavings,

        qualityThreshold: requiredQualityScore ?? null,
        hasQualityEvidence,
        benchmarkStatus:
          qualityData?.benchmarkStatus ?? "Not verified",

        taskQualityScore: taskQualityData?.score ?? null,
        taskBenchmark: taskQualityData?.benchmark ?? null,
        taskConfiguration: taskQualityData?.configuration ?? null,
        testedVariant: taskQualityData?.testedVariant ?? null,
        sourceUrl: qualityData?.sourceUrl ?? null,

        currentModelIsEligible,
      });
    } catch (err) {
      setError(
        err.message || "Something went wrong while calculating costs."
      );
    }
  };

  return (
    <div className="app">
      <nav>
        <h2>TokenWise</h2>
        <a href="#calculator" className="nav-button">
          Get Started
        </a>
      </nav>

      <main>
        <div className="hero">
          <span className="hero-tag">LLM COST OPTIMIZER</span>

          <h1>Stop Overpaying for AI.</h1>

          <p>
            Analyze your AI workload, compare models across providers,
            and discover opportunities to optimize your LLM costs.
          </p>
        </div>

        <section className="workload-card" id="calculator">
          <h2>Analyze Your AI Workload</h2>

          <div className="form-group">
            <label>AI Provider</label>

            <select
              value={provider}
              onChange={(e) => {
                setProvider(e.target.value);
                setModel("");
                setResult(null);
                setError("");
              }}
            >
              {Object.keys(modelOptions).map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Model Name</label>

            <select
              value={model}
              onChange={(e) => {
                setModel(e.target.value);
                setResult(null);
              }}
            >
              <option value="">Select an AI model</option>

              {modelOptions[provider].map((item) => (
                <option key={item.value} value={item.value}>
                  {item.label}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Monthly Requests</label>
            <input
              type="number"
              min="1"
              placeholder="e.g. 100000"
              value={requests}
              onChange={(e) => setRequests(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Average Input Tokens</label>
            <input
              type="number"
              min="0"
              placeholder="e.g. 1000"
              value={inputTokens}
              onChange={(e) => setInputTokens(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Average Output Tokens</label>
            <input
              type="number"
              min="0"
              placeholder="e.g. 500"
              value={outputTokens}
              onChange={(e) => setOutputTokens(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Repeated Input Share (%)</label>
            <input
              type="number"
              min="0"
              max="100"
              placeholder="e.g. 30"
              value={cacheShare}
              onChange={(e) => setCacheShare(e.target.value)}
            />
            <p className="helper-text">
              Percentage of input tokens that are repeated and eligible
              for caching.
            </p>
          </div>

          <div className="form-group">
            <label>Batch Eligible Requests (%)</label>
            <input
              type="number"
              min="0"
              max="100"
              placeholder="e.g. 40"
              value={batchShare}
              onChange={(e) => setBatchShare(e.target.value)}
            />
            <p className="helper-text">
              Percentage of requests that can wait up to 24 hours.
            </p>
          </div>

          <div className="form-group">
            <label>Task Type</label>

            <select
              value={taskType}
              onChange={(e) => {
                setTaskType(e.target.value);
                setResult(null);
              }}
            >
              <option value="General">General</option>
              <option value="Coding">Coding</option>
              <option value="Summarization">Summarization</option>
              <option value="Classification">Classification</option>
              <option value="Reasoning">Reasoning</option>
            </select>
          </div>

          <div className="form-group">
            <label>Quality Requirement</label>

            <select
              value={qualityRequirement}
              onChange={(e) => {
                setQualityRequirement(e.target.value);
                setResult(null);
              }}
            >
              <option value="Standard">Standard</option>
              <option value="High">High</option>
              <option value="Maximum">Maximum</option>
            </select>
          </div>

          {error && <p className="error-message">{error}</p>}

          <button className="calculate-button" onClick={handleCalculate}>
            Calculate My AI Costs
          </button>
        </section>

        {result && (
          <section className="result-card">
            <h2>Your Workload Summary</h2>

            <div className="summary-grid">
              <div>
                <span>Provider</span>
                <strong>{result.provider}</strong>
              </div>

              <div>
                <span>Selected Model</span>
                <strong>{getModelLabel(result.model)}</strong>
              </div>

              <div>
                <span>Task Type</span>
                <strong>{result.taskType}</strong>
              </div>

              <div>
                <span>Quality Requirement</span>
                <strong>{result.qualityRequirement}</strong>
              </div>
            </div>

            <h3 className="section-heading">Current Monthly Cost</h3>

            <div className="cost-grid">
              <div className="cost-box">
                <span>Input Cost</span>
                <strong>{formatMoney(result.inputCost)}</strong>
              </div>

              <div className="cost-box">
                <span>Output Cost</span>
                <strong>{formatMoney(result.outputCost)}</strong>
              </div>

              <div className="cost-box highlight-box">
                <span>Total Monthly Cost</span>
                <strong>{formatMoney(result.totalCost)}</strong>
              </div>
            </div>

            <div className="savings-card">
              <h3>Optimization Breakdown</h3>

              <div className="breakdown-row">
                <span>Prompt Caching Savings</span>
                <strong>{formatMoney(result.cacheSavings)}</strong>
              </div>

              <div className="breakdown-row">
                <span>Batch Processing Savings</span>
                <strong>{formatMoney(result.batchSavings)}</strong>
              </div>

              <div className="breakdown-row total-row">
                <span>Total Optimization Savings</span>
                <strong>{formatMoney(result.optimizationSavings)}</strong>
              </div>

              <div className="breakdown-row">
                <span>Optimized Monthly Cost</span>
                <strong>{formatMoney(result.optimizedCost)}</strong>
              </div>

              <p className="helper-text">
                Estimates depend on provider pricing, cache eligibility,
                cache retention, and batch processing rules.
              </p>
            </div>

            <div className="savings-card annual-card">
              <h3>Potential Model Switching Savings</h3>

              {result.potentialSavings > 0 ? (
                <>
                  <p>
                    Estimated Monthly Savings:{" "}
                    <strong>{formatMoney(result.potentialSavings)}</strong>
                  </p>

                  <p>
                    Estimated Annual Savings:{" "}
                    <strong>{formatMoney(result.annualSavings)}</strong>
                  </p>
                </>
              ) : (
                <p>
                  No additional savings were identified from the available
                  eligible models compared with your selected model.
                </p>
              )}

              <p className="helper-text">
                Model switching savings are calculated separately from
                caching and batch savings to avoid double-counting.
              </p>
            </div>

            <h3 className="section-heading">Top 3 Model Recommendations</h3>

            {result.topThreeModels.length > 0 ? (
              <div className="recommendation-list">
                {result.topThreeModels.map((item, index) => (
                  <div className="recommendation-row" key={item.modelName}>
                    <div className="recommendation-info">
                      <span className="rank">#{index + 1}</span>

                      <div>
                        <strong>{getModelLabel(item.modelName)}</strong>
                        <span>{item.provider}</span>
                      </div>
                    </div>

                    <div className="recommendation-price">
                      <strong>{formatMoney(item.optimizedCost)}</strong>
                      <span>Optimized / month</span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p>
                No model with verified benchmark data meets this quality
                requirement.
              </p>
            )}

            {result.taskType === "Coding" ||
            result.taskType === "Reasoning" ? (
              <div className="benchmark-note">
                <h3>Benchmark Information</h3>

                <p>
                  Your selected model:{" "}
                  {result.hasQualityEvidence
                    ? `${result.taskBenchmark}: ${result.taskQualityScore}`
                    : "No verified benchmark available"}
                </p>

                <p>Source status: {result.benchmarkStatus}</p>

                {result.sourceUrl && (
                  <a
                    href={result.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View Official Benchmark Source
                  </a>
                )}

                <p className="helper-text">
                  Quality thresholds are application-defined filters,
                  not universal provider quality ratings. Only models
                  with available benchmark evidence are included in
                  these quality-filtered recommendations.
                </p>
              </div>
            ) : (
              <div className="benchmark-note">
                <p>
                  Recommendations for this task are based on cost only.
                  Verified benchmark scores are not currently available
                  for this task category.
                </p>
              </div>
            )}

            <h3 className="section-heading">Cross-Provider Cost Comparison</h3>

            <p className="helper-text">
              All configured models are compared using the same workload.
              Costs below include applicable caching and batch estimates.
            </p>

            <div className="comparison-list">
              {[...result.comparison]
                .sort((a, b) => a.optimizedCost - b.optimizedCost)
                .map((item) => (
                  <div className="comparison-row" key={item.modelName}>
                    <div>
                      <strong>{getModelLabel(item.modelName)}</strong>
                      <span>{item.provider}</span>
                    </div>

                    <div className="comparison-price">
                      <strong>{formatMoney(item.optimizedCost)}</strong>
                      <span>per month</span>
                    </div>
                  </div>
                ))}
            </div>

            <h3 className="section-heading">Savings Visualization</h3>

            <div className="chart-card">
              <div className="chart-item">
                <div className="chart-label">
                  <span>Current Cost</span>
                  <strong>{formatMoney(result.totalCost)}</strong>
                </div>

                <div className="chart-track">
                  <div
                    className="chart-fill current-fill"
                    style={{ width: "100%" }}
                  />
                </div>
              </div>

              <div className="chart-item">
                <div className="chart-label">
                  <span>After Caching & Batch</span>
                  <strong>{formatMoney(result.optimizedCost)}</strong>
                </div>

                <div className="chart-track">
                  <div
                    className="chart-fill optimized-fill"
                    style={{
                      width:
                        result.totalCost > 0
                          ? `${(result.optimizedCost / result.totalCost) * 100}%`
                          : "0%",
                    }}
                  />
                </div>
              </div>
            </div>

            <p className="disclaimer">
              TokenWise provides estimates based on configured pricing
              and workload assumptions. Actual provider charges may vary.
              Model recommendations are not guarantees of equivalent
              quality or performance.
            </p>
          </section>
        )}
      </main>

      <footer>
        <p>TokenWise — Understand and optimize your LLM costs.</p>
      </footer>
    </div>
  );
}

export default App;
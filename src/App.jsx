import { modelQuality } from "./modelQuality";
import { modelPricing } from "./pricing";
import { useState } from "react";
import "./App.css";
function App() {
  const [provider, setProvider] = useState("OpenAI");
  const [model, setModel] = useState("");
  const [requests, setRequests] = useState("");
  const [inputTokens, setInputTokens] = useState("");
  const [outputTokens, setOutputTokens] = useState("");
  const [taskType, setTaskType] = useState("General");
  const [qualityRequirement, setQualityRequirement] = useState("Standard");
  const [cacheShare, setCacheShare] = useState("");
  const [batchShare, setBatchShare] = useState("");
  const modelOptions = {
  OpenAI: [
    { value: "gpt-5.4", label: "GPT-5.4" },
    { value: "gpt-5.2", label: "GPT-5.2" },
    { value: "gpt-5.4-mini", label: "GPT-5.4 Mini" },
  ],

  Anthropic: [{ value: "claude-opus-5-5", label: "Claude Opus 5.5" },
  { value: "claude-sonnet-5-5", label: "Claude Sonnet 5.5" },
  { value: "claude-haiku-5-5", label: "Claude Haiku 5.5" },
],
  "Google Gemini": [{ value: "gemini-3.1-pro-preview", label: "Gemini 3.1 Pro Preview" },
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
  { value: "deepseek-flash", label: "DeepSeek V4.1 Flash" },
],
Groq: [
  { value: "openai/gpt-oss-120b", label: "GPT OSS 120B" },
  { value: "openai/gpt-oss-20b", label: "GPT OSS 20B" },
  { value: "qwen/qwen3.8-27b", label: "Qwen 3.8 27B" },
],
};
// These are application-defined benchmark thresholds,
// not official quality categories from AI providers.
const qualityThresholds = {
  Coding: {
    Standard: 54,
    High: 55,
    Maximum: 57,
  },
  Reasoning: {
    Standard: 88,
    High: 92,
    Maximum: 93.0,
  },
};
  const [result, setResult] = useState(null);
  const handleCalculate = () => {
  if (!model || !requests || !inputTokens || !outputTokens) {
    alert("Please fill in all the fields.");
    return;
  }

  if (
    Number(requests) <= 0 ||
    Number(inputTokens) < 0 ||
    Number(outputTokens) < 0
  ) {
    alert("Please enter valid numbers.");
    return;
  }
  if (
  cacheShare === "" ||
  Number(cacheShare) < 0 ||
  Number(cacheShare) > 100
) {
  alert("Please enter a cache share between 0 and 100.");
  return;
}
if (
  batchShare === "" ||
  Number(batchShare) < 0 ||
  Number(batchShare) > 100
) {
  alert("Please enter a batch share between 0 and 100.");
  return;
}
  const selectedModel = modelPricing[model.trim().toLowerCase()];

if (!selectedModel) {
  alert("Model not found. Please enter a supported model.");
  return;

}

const inputCost =
  (Number(requests) * Number(inputTokens) / 1000000) *
  selectedModel.inputPrice;

const outputCost =
  (Number(requests) * Number(outputTokens) / 1000000) *
  selectedModel.outputPrice;

const totalCost = inputCost + outputCost;
const cachedTokens =
  Number(requests) *
  Number(inputTokens) *
  (Number(cacheShare) / 100);

const cacheSavings =
  selectedModel.cacheWritePrice !== undefined
    ? Math.max(
        0,
        (cachedTokens / 1000000) * selectedModel.inputPrice -
          (
            (cachedTokens / Number(requests)) *
            (
              selectedModel.cacheWritePrice +
              (Number(requests) - 1) *
                selectedModel.cachedInputPrice
            )
          ) / 1000000
      )
    : (cachedTokens / 1000000) *
      (selectedModel.inputPrice - selectedModel.cachedInputPrice);
const batchRequests =
  Number(requests) * (Number(batchShare) / 100);

const nonCachedInputTokens =
  Number(inputTokens) * (1 - Number(cacheShare) / 100);

const batchSavings = selectedModel.batchSupported &&
  selectedModel.batchInputPrice !== undefined &&
  selectedModel.batchCachedInputPrice !== undefined &&
  selectedModel.batchOutputPrice !== undefined
  ? (
      (
        batchRequests *
        nonCachedInputTokens *
        (selectedModel.inputPrice - selectedModel.batchInputPrice)
      ) +
      (
        batchRequests *
        Number(inputTokens) *
        (Number(cacheShare) / 100) *
        (selectedModel.cachedInputPrice -
          selectedModel.batchCachedInputPrice)
      ) +
      (
        batchRequests *
        Number(outputTokens) *
        (selectedModel.outputPrice - selectedModel.batchOutputPrice)
      )
    ) / 1000000
  : 0;
  const optimizationSavings = Math.min(
  totalCost,
  cacheSavings + batchSavings
);

const optimizedCost = Math.max(
  0,
  totalCost - optimizationSavings
);
const optimizationSavingsPercentage =
  totalCost > 0
    ? (optimizationSavings / totalCost) * 100
    : 0;
const comparison = Object.entries(modelPricing)
  .filter(([, prices]) => prices.provider === provider)
  .map( 
  ([modelName, prices]) => {
    const input =
      (Number(requests) * Number(inputTokens) / 1000000) *
      prices.inputPrice;

    const output =
      (Number(requests) * Number(outputTokens) / 1000000) *
      prices.outputPrice;

    const qualityInfo = modelQuality[modelName];

const qualityScore =
  qualityInfo?.taskScores?.[taskType.toLowerCase()]?.score ?? null;

return {
  modelName,
  totalCost: input + output,
  qualityScore,
};
  }
);
const requiredQualityScore =
  qualityThresholds[taskType]?.[qualityRequirement];

const qualityFilteredComparison =
  requiredQualityScore !== undefined
    ? comparison.filter(
        (item) =>
          item.qualityScore !== null &&
          item.qualityScore >= requiredQualityScore
      )
    : [];

qualityFilteredComparison.sort(
  (a, b) => a.totalCost - b.totalCost
);

const cheapestModel = qualityFilteredComparison[0];
if (!cheapestModel) {
  const hasBenchmarkData = comparison.some(
    (item) => item.qualityScore !== null
  );

  if (!hasBenchmarkData) {
    alert(
      "Benchmark data is unavailable for this task. Cost comparison will still be shown."
    );
  } else {
    alert(
      "No available model meets your selected quality requirement. Cost comparison will still be shown."
    );
  }
}
const qualityData = modelQuality[model];
const taskQualityScore =
  qualityData?.taskScores?.[taskType.toLowerCase()]?.score ?? null;

const taskBenchmark =
  qualityData?.taskScores?.[taskType.toLowerCase()]?.benchmark ?? null;
const taskConfiguration =
  qualityData?.taskScores?.[taskType.toLowerCase()]?.configuration ?? null;
const testedVariant =
  qualityData?.taskScores?.[taskType.toLowerCase()]?.testedVariant ?? null;
const hasQualityEvidence = taskQualityScore !== null;
const benchmarkStatus =
  qualityData?.benchmarkStatus ?? "Not verified";

const potentialSavings = cheapestModel
  ? Math.max(0, totalCost - cheapestModel.totalCost)
  : 0;
const savingsPercentage =
  totalCost > 0
    ? (potentialSavings / totalCost) * 100
    : 0;

setResult({
  provider,
  model,
  taskType,
  qualityRequirement,
  cacheShare,
  batchShare,
  hasQualityEvidence,
  benchmarkStatus,
  taskQualityScore,
  taskBenchmark,
  taskConfiguration,
  testedVariant,
  requests,
  inputTokens,
  outputTokens,
  inputCost,
  outputCost,
  totalCost,
  comparison,
  recommendedModel: cheapestModel?.modelName || null,
  recommendedModelCost: cheapestModel?.totalCost ?? null,
  recommendedQualityScore: cheapestModel?.qualityScore ?? null,
  potentialSavings,
  cacheSavings,
  batchSavings,
  optimizationSavings,
  optimizedCost,
  optimizationSavingsPercentage,
  savingsPercentage,
  
});

 
  
};

  return (
    <div>
      <nav>
        <h2>TokenWise</h2>
        <button>Get Started</button>
      </nav>

      <main>
  <h1>Stop Overpaying for AI.</h1>

  <p>
    Analyze your AI workload, discover cheaper models,
    and optimize your LLM costs.
  </p>

  <section className="workload-card">
    <h2>Analyze Your AI Workload</h2>

    <div className="form-group">
      <label>AI Provider</label>
      <select
  value={provider}
  onChange={(e) => {
    setProvider(e.target.value);
    setModel("");
    setResult(null);
  }}
>
  <option value="OpenAI">OpenAI</option>
  <option value="Anthropic">Anthropic</option>
  <option value="Google Gemini">Google Gemini</option>
  <option value="Mistral">Mistral</option>
  <option value="DeepSeek">DeepSeek</option>
  <option value="Groq">Groq</option>
</select>
    </div>

    <div className="form-group">
      <label>Model Name</label>
      <select
  value={model}
  onChange={(e) => setModel(e.target.value)}
>
  <option value="">Select an AI model</option>

  {modelOptions[provider].map((item) => (
    <option key={item.value} value={item.value}>
      {item.label}
    </option>
  ))}
</select>
{modelOptions[provider].length === 0 && (
  <p className="helper-text">
    Model pricing for this provider is coming soon.
  </p>
)}
    </div>

    <div className="form-group">
      <label>Monthly Requests</label>
      <input type="number" placeholder="e.g. 100000" value={requests} onChange={(e) => setRequests(e.target.value)} />
    </div>

    <div className="form-group">
      <label>Average Input Tokens</label>
      <input type="number" placeholder="e.g. 1000" value={inputTokens}  onChange={(e) => setInputTokens(e.target.value)}/>
    </div>

    <div className="form-group">
      <label>Average Output Tokens</label>
      <input type="number" placeholder="e.g. 500" value={outputTokens} onChange={(e) => setOutputTokens(e.target.value)} />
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
    Percentage of input tokens that are repeated and eligible for caching.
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
    Percentage of requests that can wait up to 24 hours for batch processing.
  </p>
</div>
    <div className="form-group">
  <label>Task Type</label>
  <select
    value={taskType}
    onChange={(e) => setTaskType(e.target.value)}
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
    onChange={(e) => setQualityRequirement(e.target.value)}
  >
    <option value="Standard">Standard</option>
    <option value="High">High</option>
    <option value="Maximum">Maximum</option>
  </select>
</div>

    <button onClick={handleCalculate}>Calculate My AI Costs</button>
  </section>
  {result && (
  <section className="result-card">
    <h2>Your Workload Summary</h2>

    <p>Provider: {result.provider}</p>
    <p>Model: {result.model}</p>
    <p>Task Type: {result.taskType}</p>
    <p>Quality Requirement: {result.qualityRequirement}</p>
    <p>
      Repeated Input Share: {result.cacheShare}%
    </p>
    <p>
     Batch Eligible Requests: {result.batchShare}%
    </p>
    <p>
      Quality Evidence:{" "}
      {result.hasQualityEvidence
      ? "Available"
      : "Not yet verified"}
   </p>
   <p>
  Benchmark Status: {result.benchmarkStatus}
</p>
   <p>
  Task Benchmark: {result.taskBenchmark || "Not available"}
</p>

<p>
  Benchmark Score:{" "}
  {result.taskQualityScore !== null
    ? result.taskQualityScore
    : "Not available"}
</p>
<p>
  Benchmark Configuration:{" "}
  {result.taskConfiguration || "Not available"}
</p>
{result.testedVariant && (
  <p>
    Tested Variant: {result.testedVariant}
  </p>
)}
{modelQuality[result.model]?.sourceUrl && (
  <p>
  Benchmark Source:{" "}
  {result.taskBenchmark && modelQuality[result.model]?.sourceUrl ? (
    <a
      href={modelQuality[result.model].sourceUrl}
      target="_blank"
      rel="noopener noreferrer"
    >
      Official Documentation
    </a>
  ) : (
    "Not available"
  )}
</p>
)}
    <p>Monthly Requests: {result.requests}</p>
    <p>Average Input Tokens: {result.inputTokens}</p>
    <p>Average Output Tokens: {result.outputTokens}</p>
    <h3>Estimated Monthly Cost</h3>

<p>
  Input Cost: ${result.inputCost.toFixed(2)}
</p>

<p>
  Output Cost: ${result.outputCost.toFixed(2)}
</p>

<h2>
  Total Cost: ${result.totalCost.toFixed(2)}
</h2>
<div className="savings-card">
  <h3>Potential Monthly Savings</h3>

  {result.potentialSavings > 0 ? (
    <>
      <p>
        You could save{" "}
<strong>${result.potentialSavings.toFixed(2)}</strong>{" "}
per month by switching to the lowest-cost model that meets
your selected quality requirement.
      </p>

      <p>
        That's a {result.savingsPercentage.toFixed(1)}%
        reduction in your monthly AI costs.
      </p>
    </>
  ) : (
    <p>
  No additional savings were identified among the
  available models that meet your quality requirement.
</p>
  )}
</div>
<div className="savings-card">
  <h3>Estimated Prompt Caching Savings</h3>

  <p>
    Estimated savings through caching:{" "}
    <strong>${result.cacheSavings.toFixed(2)}</strong>
    per month.
  </p>
</div>
<div className="savings-card">
  <h3>Estimated Batch Processing Savings</h3>
  <p>
    Estimated Monthly Savings: $
    {result.batchSavings.toFixed(2)}
  </p>
</div>
<div className="savings-card">
  <h3>Total Optimization Savings</h3>
  <p className="helper-text">
  Combines estimated prompt caching and batch processing
  savings. Assumes caching and batch discounts apply to
  eligible workload portions. Actual savings depend on
  provider-specific eligibility, cache retention, and
  pricing rules.
</p>
  <p>
    Estimated Monthly Savings: $
    {result.optimizationSavings.toFixed(2)}
  </p>
  <p>
    Optimized Monthly Cost: $
    {result.optimizedCost.toFixed(2)}
  </p>
  <p>
  Cost Reduction: {result.optimizationSavingsPercentage.toFixed(2)}%
</p>
</div>
<div className="savings-card">
  <h3>Recommended Model</h3>

  {result.recommendedModel ? (
    <>
    <p>
      Best model for your quality requirement:{" "}
      <strong>{result.recommendedModel}</strong>
    </p>
    <p>
  Estimated Monthly Cost:{" "}
  <strong>${result.recommendedModelCost?.toFixed(2)}</strong>
</p>
    {result.recommendedQualityScore !== null && (
  <p>
    Benchmark Score:{" "}
    <strong>{result.recommendedQualityScore}</strong>
  </p>
)}
</>
) : (
  <p>
    {result.taskQualityScore === null
      ? "Quality benchmark data is unavailable for this task. Cost comparison is still available."
      : "No available model meets your selected quality requirement."}
  </p>
)}
</div>
<h2>Model Cost Comparison</h2>

{result.comparison.map((item) => (
  <div
  className={`comparison-row ${
    item.modelName === model ? "selected-model" : ""
  }`}
  key={item.modelName}
>
    <span>{item.modelName}</span>
    <span>${item.totalCost.toFixed(2)}</span>
  </div>
))}
  </section>
)}
</main>{/* <main>
        <h1>Stop Overpaying for AI.</h1>

        <p>
          Analyze your AI workload, discover cheaper models,
          and optimize your LLM costs.
        </p>

        <button>Analyze My Costs</button>
      </main> */}
    </div>
  );
}

export default App;
export const modelPricing = {
  "gpt-5.4": {
    provider: "OpenAI",
    inputPrice: 2.50,
    cachedInputPrice: 0.25,
    outputPrice: 15.00,
    batchSupported: true,
    batchInputPrice: 1.25,
    batchOutputPrice: 7.50,
  },

  "gpt-5.2": {
    provider: "OpenAI",
    inputPrice: 1.75,
    cachedInputPrice: 0.175,
    outputPrice: 14.00,
    batchInputPrice: 0.875,
    batchCachedInputPrice: 0.0875,
    batchOutputPrice: 7.00,
    batchSupported: true,
  },

  "gpt-5.4-mini": {
    provider: "OpenAI",
    inputPrice: 0.75,
    cachedInputPrice: 0.075,
    outputPrice: 4.50,
    batchInputPrice: 0.375,
    batchCachedInputPrice: 0.0375,
    batchOutputPrice: 2.25,
    batchSupported: true,
  },
    "claude-opus-5-5": {
  provider: "Anthropic",
  inputPrice: 4.00,
  cachedInputPrice: 0.20,
  cacheWritePrice: 5.00,

  outputPrice: 20.00,
  batchInputPrice: 2.00,
  batchCachedInputPrice: 0.10,
  batchOutputPrice: 10.00,
  batchSupported: true,
},
"claude-sonnet-5-5": {
  provider: "Anthropic",
  inputPrice: 2.00,
  cachedInputPrice: 0.10,
  cacheWritePrice: 2.50,
  outputPrice: 10.00,
  batchInputPrice: 1.00,
  batchCachedInputPrice: 0.05,
  batchOutputPrice: 5.00,
  batchSupported: true,
},
  

  "claude-haiku-5-5": {
  provider: "Anthropic",
  inputPrice: 0.10,
  cachedInputPrice: 0.01,
  cacheWritePrice: 0.125,
  outputPrice: 0.50,
  batchInputPrice: 0.05,
  batchCachedInputPrice: 0.005,
  batchOutputPrice: 0.25,
  batchSupported: true,
},"gemini-3.1-pro-preview": {
  provider: "Google Gemini",
  inputPrice: 2.00,
  cachedInputPrice: 0.20,
  outputPrice: 12.00,
  batchSupported: false,
},
"gemini-3.8-flash": {
  provider: "Google Gemini",
  inputPrice: 0.75,
  cachedInputPrice: 0.075,
  outputPrice: 3.75,
  batchSupported: false,
},
"gemini-3.5-flash-lite": {
  provider: "Google Gemini",
  inputPrice: 0.30,
  cachedInputPrice: 0.03,
  outputPrice: 2.50,
  batchSupported: false,
},
"mistral-large-4-0": {
  provider: "Mistral",
  inputPrice: 0.70,
  cachedInputPrice: 0.07,
  outputPrice: 2.10,
  batchSupported: false,
},

"mistral-small-latest": {
  provider: "Mistral",
  inputPrice: 0.15,
  cachedInputPrice: null,
  outputPrice: 0.60,
  batchSupported: false,
},

"ministral-3b-latest": {
  provider: "Mistral",
  inputPrice: 0.10,
  cachedInputPrice: null,
  outputPrice: 0.10,
  batchSupported: false,
},
"deepseek-v4-pro": {
  provider: "DeepSeek",
  inputPrice: 1.32,
  cachedInputPrice: 0.044,
  outputPrice: 3.96,
  batchSupported: false,
},

"deepseek-flash": {
  provider: "DeepSeek",
  inputPrice: 0.30,
  cachedInputPrice: 0.006,
  outputPrice: 1.20,
  batchSupported: false,
},
"openai/gpt-oss-120b": {
  provider: "Groq",
  inputPrice: 0.33,
  cachedInputPrice: 0.17,
  outputPrice: 0.71,
  batchSupported: false,
},

"openai/gpt-oss-20b": {
  provider: "Groq",
  inputPrice: 0.17,
  cachedInputPrice: 0.09,
  outputPrice: 0.36,
  batchSupported: false,
},

"qwen/qwen3.8-27b": {
  provider: "Groq",
  inputPrice: 0.80,
  cachedInputPrice: null,
  outputPrice: 4.00,
  batchSupported: false,
},

};
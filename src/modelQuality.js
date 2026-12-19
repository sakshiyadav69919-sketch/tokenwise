export const modelQuality = {
  "gpt-5.4": {
    provider: "OpenAI",
    benchmarkStatus: "Reported by OpenAI",
    sourceUrl: "https://openai.com/index/introducing-gpt-5-4/",
    taskScores: {
      coding: {
        benchmark: "SWE-Bench Pro (Public)",
        score: 57.7,
        configuration: "xhigh",
      },
      reasoning: {
        benchmark: "GPQA Diamond",
        score: 92.8,
        configuration: "xhigh",
      },
    },
  },

  "gpt-5.2": {
    provider: "OpenAI",
    benchmarkStatus: "Reported by OpenAI",
    sourceUrl: "https://openai.com/index/introducing-gpt-5-2/",
    taskScores: {
      coding: {
        benchmark: "SWE-Bench Pro (Public)",
        score: 55.6,
        configuration: "xhigh",
      },
      reasoning: {
        benchmark: "GPQA Diamond",
        score: 92.4,
        configuration: "xhigh",
        testedVariant: "GPT-5.2 Thinking",
      },
    },
  },

  "gpt-5.4-mini": {
    provider: "OpenAI",
    benchmarkStatus: "Reported by OpenAI",
    sourceUrl: "https://openai.com/index/introducing-gpt-5-4-mini-and-nano/",
    taskScores: {
      coding: {
        benchmark: "SWE-Bench Pro (Public)",
        score: 54.4,
        configuration: "xhigh",
      },
      reasoning: {
        benchmark: "GPQA Diamond",
        score: 88.0,
        configuration: "xhigh",
        testedVariant: "GPT-5.4 Mini",
      },
    },
  },
};
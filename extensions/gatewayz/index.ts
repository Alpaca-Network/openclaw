import { emptyPluginConfigSchema } from "openclaw/plugin-sdk";

const PROVIDER_ID = "gatewayz";
const PROVIDER_LABEL = "Gatewayz";
const DEFAULT_BASE_URL = "https://api.gatewayz.ai/v1";
const DEFAULT_CONTEXT_WINDOW = 128000;
const DEFAULT_MAX_TOKENS = 8192;
const DEFAULT_COST = {
  input: 0,
  output: 0,
  cacheRead: 0,
  cacheWrite: 0,
};

function buildModelDefinition(params: {
  id: string;
  name: string;
  reasoning?: boolean;
  input?: Array<"text" | "image">;
  contextWindow?: number;
  maxTokens?: number;
}) {
  return {
    id: params.id,
    name: params.name,
    reasoning: params.reasoning ?? false,
    input: params.input ?? ["text"],
    cost: DEFAULT_COST,
    contextWindow: params.contextWindow ?? DEFAULT_CONTEXT_WINDOW,
    maxTokens: params.maxTokens ?? DEFAULT_MAX_TOKENS,
  };
}

// Default models available through Gatewayz
// Users can access 10,000+ models via Gatewayz's unified API
const DEFAULT_MODELS = [
  buildModelDefinition({
    id: "gpt-4o",
    name: "GPT-4o",
    input: ["text", "image"],
  }),
  buildModelDefinition({
    id: "gpt-4o-mini",
    name: "GPT-4o Mini",
    input: ["text", "image"],
  }),
  buildModelDefinition({
    id: "claude-3-5-sonnet-20241022",
    name: "Claude 3.5 Sonnet",
    input: ["text", "image"],
    contextWindow: 200000,
  }),
  buildModelDefinition({
    id: "claude-3-5-haiku-20241022",
    name: "Claude 3.5 Haiku",
    input: ["text", "image"],
    contextWindow: 200000,
  }),
  buildModelDefinition({
    id: "gemini-1.5-pro",
    name: "Gemini 1.5 Pro",
    input: ["text", "image"],
    contextWindow: 1000000,
  }),
  buildModelDefinition({
    id: "gemini-1.5-flash",
    name: "Gemini 1.5 Flash",
    input: ["text", "image"],
    contextWindow: 1000000,
  }),
  buildModelDefinition({
    id: "llama-3.1-70b-instruct",
    name: "Llama 3.1 70B Instruct",
  }),
  buildModelDefinition({
    id: "llama-3.1-8b-instruct",
    name: "Llama 3.1 8B Instruct",
  }),
  buildModelDefinition({
    id: "deepseek-chat",
    name: "DeepSeek Chat",
    contextWindow: 64000,
  }),
  buildModelDefinition({
    id: "deepseek-reasoner",
    name: "DeepSeek Reasoner",
    reasoning: true,
    contextWindow: 64000,
  }),
  buildModelDefinition({
    id: "qwen-2.5-72b-instruct",
    name: "Qwen 2.5 72B Instruct",
    contextWindow: 131072,
  }),
  buildModelDefinition({
    id: "mistral-large-latest",
    name: "Mistral Large",
    contextWindow: 128000,
  }),
];

const gatewayzPlugin = {
  id: "gatewayz",
  name: "Gatewayz",
  description: "Universal AI inference provider with access to 10,000+ models",
  configSchema: emptyPluginConfigSchema(),
  register(api) {
    api.registerProvider({
      id: PROVIDER_ID,
      label: PROVIDER_LABEL,
      docsPath: "/providers/gatewayz",
      aliases: ["gateway", "gatewayz.ai"],
      envVars: ["GATEWAYZ_API_KEY"],
      models: {
        baseUrl: DEFAULT_BASE_URL,
        api: "openai-completions",
        models: DEFAULT_MODELS,
      },
      auth: [
        {
          id: "api_key",
          label: "API Key",
          hint: "Get your API key from gatewayz.ai",
          kind: "api_key",
          run: async (ctx) => {
            const progress = ctx.prompter.progress("Setting up Gatewayz...");
            try {
              await ctx.prompter.note(
                [
                  "Gatewayz provides unified access to 10,000+ AI models.",
                  "",
                  "Get your API key from: https://gatewayz.ai",
                  "",
                  "Your API key will be stored securely in your auth profile.",
                ].join("\n"),
                "Gatewayz Setup",
              );

              const apiKey = await ctx.prompter.text({
                message: "Enter your Gatewayz API key:",
                validate: (value) => {
                  if (!value?.trim()) {
                    return "API key is required";
                  }
                  return undefined;
                },
              });

              if (!apiKey || typeof apiKey !== "string") {
                throw new Error("API key is required");
              }

              const trimmedKey = apiKey.trim();
              const profileId = `${PROVIDER_ID}:default`;

              progress.stop("Gatewayz setup complete");

              return {
                profiles: [
                  {
                    profileId,
                    credential: {
                      type: "api_key",
                      provider: PROVIDER_ID,
                      key: trimmedKey,
                    },
                  },
                ],
                configPatch: {
                  models: {
                    providers: {
                      [PROVIDER_ID]: {
                        baseUrl: DEFAULT_BASE_URL,
                        apiKey: trimmedKey,
                        api: "openai-completions",
                        models: DEFAULT_MODELS,
                      },
                    },
                  },
                  agents: {
                    defaults: {
                      models: {
                        "gatewayz/gpt-4o": { alias: "gatewayz" },
                        "gatewayz/claude-3-5-sonnet-20241022": { alias: "gatewayz-claude" },
                        "gatewayz/gemini-1.5-pro": { alias: "gatewayz-gemini" },
                      },
                    },
                  },
                },
                defaultModel: "gatewayz/gpt-4o",
                notes: [
                  "Gatewayz provides access to 10,000+ AI models through a unified API.",
                  "You can use any model supported by Gatewayz by specifying its ID.",
                  "See https://docs.gatewayz.ai for the full model catalog.",
                  `Models are accessed as: gatewayz/<model-id> (e.g., gatewayz/gpt-4o)`,
                ],
              };
            } catch (err) {
              progress.stop("Gatewayz setup failed");
              throw err;
            }
          },
        },
      ],
    });
  },
};

export default gatewayzPlugin;

---
summary: "Use Gatewayz's universal AI inference API to access 10,000+ models in OpenClaw"
read_when:
  - You want a single API key for many LLMs
  - You want to run models via Gatewayz in OpenClaw
title: "Gatewayz"
---

# Gatewayz

Gatewayz provides a **universal AI inference API** with unified access to over 10,000 AI models
through a single endpoint. It is OpenAI-compatible, so most OpenAI SDKs work by switching the base URL.

Supported models include GPT, Claude, Gemini, LLaMA, DeepSeek, Qwen, Mistral, and many more.

## Quick start

```bash
openclaw login gatewayz
```

This will prompt you for your API key and configure the provider.

## CLI setup (non-interactive)

```bash
openclaw onboard --auth-choice apiKey --token-provider gatewayz --token "$GATEWAYZ_API_KEY"
```

## Environment variable

You can also set the API key via environment variable:

```bash
export GATEWAYZ_API_KEY="your-api-key"
```

## Config snippet

```json5
{
  env: { GATEWAYZ_API_KEY: "your-api-key" },
  agents: {
    defaults: {
      model: { primary: "gatewayz/gpt-4o" },
    },
  },
}
```

## Available models

Gatewayz provides access to 10,000+ models. Some popular ones:

- `gatewayz/gpt-4o` - OpenAI GPT-4o
- `gatewayz/gpt-4o-mini` - OpenAI GPT-4o Mini
- `gatewayz/claude-3-5-sonnet-20241022` - Anthropic Claude 3.5 Sonnet
- `gatewayz/claude-3-5-haiku-20241022` - Anthropic Claude 3.5 Haiku
- `gatewayz/gemini-1.5-pro` - Google Gemini 1.5 Pro
- `gatewayz/gemini-1.5-flash` - Google Gemini 1.5 Flash
- `gatewayz/deepseek-chat` - DeepSeek Chat
- `gatewayz/deepseek-reasoner` - DeepSeek Reasoner
- `gatewayz/llama-3.1-70b-instruct` - Meta LLaMA 3.1 70B
- `gatewayz/qwen-2.5-72b-instruct` - Qwen 2.5 72B
- `gatewayz/mistral-large-latest` - Mistral Large

For the full model catalog, see [docs.gatewayz.ai](https://docs.gatewayz.ai).

## Notes

- Model refs are `gatewayz/<model-id>`.
- Get your API key from [gatewayz.ai](https://gatewayz.ai).
- Gatewayz uses a Bearer token with your API key under the hood.
- For more model/provider options, see [/concepts/model-providers](/concepts/model-providers).

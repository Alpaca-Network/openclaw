import { describe, expect, it } from "vitest";

import gatewayzPlugin from "./index.js";

describe("gatewayz plugin", () => {
  it("has correct plugin metadata", () => {
    expect(gatewayzPlugin.id).toBe("gatewayz");
    expect(gatewayzPlugin.name).toBe("Gatewayz");
    expect(gatewayzPlugin.description).toContain("Universal AI inference");
  });

  it("registers provider with correct id and label", () => {
    let registeredProvider: unknown = null;

    const mockApi = {
      registerProvider: (provider: unknown) => {
        registeredProvider = provider;
      },
    };

    gatewayzPlugin.register(mockApi as never);

    expect(registeredProvider).not.toBeNull();
    const provider = registeredProvider as {
      id: string;
      label: string;
      aliases: string[];
      envVars: string[];
      models: { baseUrl: string; api: string; models: unknown[] };
      auth: { id: string; kind: string }[];
    };
    expect(provider.id).toBe("gatewayz");
    expect(provider.label).toBe("Gatewayz");
    expect(provider.aliases).toContain("gateway");
    expect(provider.envVars).toContain("GATEWAYZ_API_KEY");
  });

  it("registers provider with api_key auth method", () => {
    let registeredProvider: unknown = null;

    const mockApi = {
      registerProvider: (provider: unknown) => {
        registeredProvider = provider;
      },
    };

    gatewayzPlugin.register(mockApi as never);

    const provider = registeredProvider as {
      auth: { id: string; kind: string; label: string }[];
    };
    expect(provider.auth).toHaveLength(1);
    expect(provider.auth[0].id).toBe("api_key");
    expect(provider.auth[0].kind).toBe("api_key");
  });

  it("registers provider with OpenAI-compatible models config", () => {
    let registeredProvider: unknown = null;

    const mockApi = {
      registerProvider: (provider: unknown) => {
        registeredProvider = provider;
      },
    };

    gatewayzPlugin.register(mockApi as never);

    const provider = registeredProvider as {
      models: {
        baseUrl: string;
        api: string;
        models: { id: string; name: string }[];
      };
    };
    expect(provider.models.baseUrl).toBe("https://api.gatewayz.ai/v1");
    expect(provider.models.api).toBe("openai-completions");
    expect(provider.models.models.length).toBeGreaterThan(0);
    expect(provider.models.models.some((m) => m.id === "gpt-4o")).toBe(true);
  });
});

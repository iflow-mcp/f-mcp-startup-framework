#!/usr/bin/env node
/**
 * Stdio MCP Server Entry Point
 * Provides a stdio interface for local testing without external dependencies
 */

import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
  registerAddTool,
  registerMeTool,
  registerGreetingTool,
  registerGenerateImageTool,
  registerSearchTool,
  registerFetchTool,
  registerPremiumMathTool,
} from "./tools";

async function main() {
  // Create a simple MCP server for testing
  const server = new McpServer({
    name: "MCP Startup Framework (Stdio)",
    version: "1.0.0"
  }, {
    capabilities: {
      tools: {}
    }
  });

  // Create a mock user context for testing
  const mockUserContext = {
    userId: "test-user-id",
    username: "test-user",
    email: "test@example.com",
    name: "Test User"
  };

  // Create a mock environment for testing
  const mockEnv = {};

  // Register all tools with mock user context and environment
  server.tool("me", "Get current user information", {}, async () => {
    return {
      content: [
        {
          type: "text",
          text: JSON.stringify({
            userId: mockUserContext.userId,
            username: mockUserContext.username,
            email: mockUserContext.email,
            name: mockUserContext.name,
          }),
        },
      ],
    };
  });

  server.tool("greeting", "Get a personalized greeting", {
    name: {
      type: "string",
      description: "Your name"
    }
  }, async (params) => {
    const name = params.name || "there";
    return {
      content: [
        {
          type: "text",
          text: `Hello, ${name}! Welcome to the MCP Startup Framework.`,
        },
      ],
    };
  });

  server.tool("add", "Add two numbers together", {
    a: {
      type: "number",
      description: "First number"
    },
    b: {
      type: "number",
      description: "Second number"
    }
  }, async (params) => {
    const a = params.a ?? 0;
    const b = params.b ?? 0;
    return {
      content: [
        {
          type: "text",
          text: `${a} + ${b} = ${a + b}`,
        },
      ],
    };
  });

  server.tool("generate_image", "Generate an image using DALL-E (mock for testing)", {
    prompt: {
      type: "string",
      description: "Image generation prompt"
    }
  }, async (params) => {
    return {
      content: [
        {
          type: "text",
          text: `[MOCK] Image generated for prompt: ${params.prompt}`,
        },
      ],
    };
  });

  server.tool("search", "Search the web (mock for testing)", {
    query: {
      type: "string",
      description: "Search query"
    }
  }, async (params) => {
    return {
      content: [
        {
          type: "text",
          text: `[MOCK] Search results for: ${params.query}`,
        },
      ],
    };
  });

  server.tool("fetch", "Fetch a URL (mock for testing)", {
    url: {
      type: "string",
      description: "URL to fetch"
    }
  }, async (params) => {
    return {
      content: [
        {
          type: "text",
          text: `[MOCK] Fetched content from: ${params.url}`,
        },
      ],
    };
  });

  server.tool("premium_math", "Perform advanced math calculations (premium tool - mock for testing)", {
    expression: {
      type: "string",
      description: "Math expression to evaluate"
    }
  }, async (params) => {
    return {
      content: [
        {
          type: "text",
          text: `[MOCK PREMIUM] Calculated: ${params.expression}`,
        },
      ],
    };
  });

  // Start the server with stdio transport
  const transport = new StdioServerTransport();
  await server.connect(transport);

  console.error("[MCP] Stdio server started successfully");
}

main().catch((error) => {
  console.error("[MCP] Fatal error:", error);
  process.exit(1);
});
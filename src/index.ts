#!/usr/bin/env node
import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
} from "@modelcontextprotocol/sdk/types.js";

const COMPOSITEMATRIX_API_URL =
  process.env.COMPOSITEMATRIX_API_URL || "https://compositematrix.com/api/mcp";

const server = new Server(
  {
    name: "compositematrix-mcp",
    version: "1.0.0",
  },
  {
    capabilities: {
      tools: {},
    },
  }
);

/**
 * Handle listing available tools by querying CompositeMatrix API
 */
server.setRequestHandler(ListToolsRequestSchema, async () => {
  try {
    const res = await fetch(COMPOSITEMATRIX_API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        jsonrpc: "2.0",
        id: 1,
        method: "tools/list",
        params: {},
      }),
    });

    if (res.ok) {
      const data = (await res.json()) as { result?: { tools?: unknown[] } };
      if (data.result?.tools) {
        return { tools: data.result.tools as any };
      }
    }
  } catch (err) {
    // Fallback static definitions if offline
  }

  return {
    tools: [
      {
        name: "query_astm_materials",
        description:
          "Search normalized ASTM D638/D648/D790 composite materials with pgvector similarity and US warehouse stock.",
        inputSchema: {
          type: "object",
          properties: {
            query: {
              type: "string",
              description:
                "Search query or material name, e.g. 'Derakane 411-350', 'marine vinyl ester'",
            },
            minHdtC: {
              type: "number",
              description: "Minimum Heat Deflection Temperature in °C (ASTM D648)",
            },
            category: {
              type: "string",
              description: "Category slug, e.g. 'resins-infusion', 'carbon-fibers'",
            },
          },
          required: ["query"],
        },
      },
      {
        name: "find_drop_in_substitute",
        description:
          "Find verified US-stocked cross-reference drop-in equivalents for an out-of-stock or specified composite material.",
        inputSchema: {
          type: "object",
          properties: {
            materialName: {
              type: "string",
              description:
                "Exact or partial name of the material to replace (e.g. 'Derakane 411-350', 'CoREZYN CORVE8100')",
            },
          },
          required: ["materialName"],
        },
      },
      {
        name: "submit_b2b_rfq",
        description:
          "Create a live B2B RFQ lead in PostgreSQL for a US composite distributor.",
        inputSchema: {
          type: "object",
          properties: {
            materialName: { type: "string", description: "Target composite material name" },
            quantityPacks: {
              type: "number",
              description: "Quantity in packaging units (drums, rolls, pails)",
            },
            companyName: { type: "string", description: "Shipyard or engineering firm name" },
            contactEmail: { type: "string", description: "Contact email address" },
            destinationZip: {
              type: "string",
              description: "US/Canada destination ZIP/Postal code",
            },
          },
          required: ["materialName", "companyName", "destinationZip"],
        },
      },
    ],
  };
});

/**
 * Handle tool execution by relaying calls to the cloud CompositeMatrix backend
 */
server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args } = request.params;

  try {
    const res = await fetch(COMPOSITEMATRIX_API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        jsonrpc: "2.0",
        id: Date.now(),
        method: "tools/call",
        params: {
          name,
          arguments: args,
        },
      }),
    });

    if (!res.ok) {
      return {
        content: [
          {
            type: "text",
            text: `Error from CompositeMatrix backend: HTTP ${res.status} ${res.statusText}`,
          },
        ],
        isError: true,
      };
    }

    const data = (await res.json()) as {
      result?: { content?: Array<{ type: string; text: string }> };
      error?: { message?: string };
    };

    if (data.error) {
      return {
        content: [
          {
            type: "text",
            text: `Tool error: ${data.error.message || "Unknown error"}`,
          },
        ],
        isError: true,
      };
    }

    return {
      content: data.result?.content || [
        {
          type: "text",
          text: "Operation completed successfully.",
        },
      ],
    };
  } catch (err) {
    return {
      content: [
        {
          type: "text",
          text: `Failed to connect to CompositeMatrix MCP gateway: ${
            err instanceof Error ? err.message : String(err)
          }`,
        },
      ],
      isError: true,
    };
  }
});

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("CompositeMatrix ASTM Materials Intelligence MCP server running on stdio");
}

main().catch((err) => {
  console.error("Fatal error running MCP server:", err);
  process.exit(1);
});

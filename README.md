# CompositeMatrix™ Model Context Protocol (MCP) Server

[![Smithery Compatible](https://img.shields.io/badge/Smithery-Verified-blue)](https://smithery.ai)
[![Glama Compatible](https://glama.ai/mcp/servers/taktarovg/compositematrix-mcp/badges/score.svg)](https://glama.ai/mcp/servers/taktarovg/compositematrix-mcp)
[![NPM Version](https://img.shields.io/npm/v/compositematrix-mcp)](https://www.npmjs.com/package/compositematrix-mcp)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

Official Model Context Protocol (MCP) server for **[CompositeMatrix™](https://compositematrix.com)** — The North American B2B Composite Materials Intelligence Platform, Normalized ASTM Engineering Registry (200+ SKUs across 9 Industrial Categories), Stoichiometric Cure Engine, and Autonomous B2B Procurement Desk.

Seamlessly connect **Claude Desktop**, **Cursor IDE**, **Windsurf**, or **OpenAI Agent Frameworks** directly to real-time ASTM composite properties, drop-in replacement matrices, and regional US distributor inventories (FGCI Tampa, Revchem California, Composites One Houston).

---

## 🛠 Available Tools

| Tool | Description | Key Parameters |
|---|---|---|
| `query_astm_materials` | Hybrid semantic vector + SQL search over ASTM mechanical and thermal properties (D638 tensile, D648 HDT, D790 flexural, viscosity, DOT Hazmat) | `query`, `minHdtC`, `category` |
| `find_drop_in_substitute` | Instant drop-in resin and multiaxial fabric cross-reference when specified materials are out of stock | `materialName` |
| `submit_b2b_rfq` | Autonomous dispatch of Request for Quote (RFQ) to regional US composite distributors | `materialName`, `companyName`, `destinationZip`, `quantityPacks` |

---

## 🚀 Quickstart & Installation

### Option 1: Claude Desktop

Add this to your `claude_desktop_config.json`:

- **macOS**: `~/Library/Application Support/Claude/claude_desktop_config.json`
- **Windows**: `%APPDATA%\Claude\claude_desktop_config.json`

```json
{
  "mcpServers": {
    "compositematrix": {
      "command": "npx",
      "args": ["-y", "compositematrix-mcp"]
    }
  }
}
```

### Option 2: Cursor IDE

1. Open **Cursor Settings** $\rightarrow$ **Features** $\rightarrow$ **MCP Servers**.
2. Click **+ Add New MCP Server**.
3. Name: `compositematrix`
4. Type: `command`
5. Command: `npx -y compositematrix-mcp`

### Option 3: Smithery.ai CLI

Install automatically via Smithery CLI:

```bash
npx -y @smithery/cli install compositematrix-mcp --client claude
```

---

## 💡 Example Prompts for Claude & Cursor

- *"Find high-temperature vinyl ester infusion resins with ASTM D648 HDT greater than 105°C and check regional Florida distributor availability."*
- *"We are out of INEOS Derakane 411-350. Use CompositeMatrix to find certified drop-in substitutes with comparable viscosity for marine vacuum infusion."*
- *"Look up the ASTM D638 tensile strength and US DOT 49 CFR Hazmat class for AOC Vipel F010."*
- *"Generate a B2B RFQ for 2 drums of structural infusion epoxy for our shipyard in Fort Lauderdale, ZIP 33315."*

---

## 🌐 Web & API Platform

- **Platform Homepage**: [https://compositematrix.com](https://compositematrix.com)
- **MCP Streamable Gateway**: `https://compositematrix.com/api/mcp`
- **ASTM Benchmark Dataset**: [https://compositematrix.com/benchmarks/astm-composites](https://compositematrix.com/benchmarks/astm-composites)
- **Contact & Support**: [engineering@compositematrix.com](mailto:engineering@compositematrix.com)

---

## 📄 License

MIT © 2026 AvailAgent LLC / CompositeMatrix™

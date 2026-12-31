# eu-epr-packaging-mcp (`@crisplo/eu-epr-packaging-mcp`)

[![MCP stdio](https://img.shields.io/badge/MCP-stdio%20JSON--RPC%202.0-111827)](https://modelcontextprotocol.io)
[![Zero Dependencies](https://img.shields.io/badge/Dependencies-0%20Runtime-059669)](#security-and-privacy)
[![Node.js >= 20](https://img.shields.io/badge/Node.js-%3E%3D20-339933)](https://nodejs.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

Zero-dependency local **Model Context Protocol (MCP)** server (`stdio` JSON-RPC 2.0) for **EU PPWR (Regulation (EU) 2025/40), Decision 97/129/EC packaging material identification codes, EU-27 packaging EPR thresholds (Germany LUCID / France CITEO / Austria / Spain / Italy CONAI), and annual ZSVR LUCID packaging weight aggregation**.

Runs **100% locally** on Node.js 20+ with zero external network calls, zero third-party packages, and zero API keys.

---

## 10-Second Quick Start

Verify the server in one line (zero global install, zero API key):

```bash
npx -y github:ww1049282751/eu-epr-packaging-mcp --version
```

### Claude Desktop (`claude_desktop_config.json`) & Antigravity (`mcp_config.json`)

```json
{
  "mcpServers": {
    "eu-epr-packaging-mcp": {
      "command": "npx",
      "args": ["-y", "github:ww1049282751/eu-epr-packaging-mcp"]
    }
  }
}
```

### Cursor (`.cursor/mcp.json`)

```json
{
  "mcpServers": {
    "eu-epr-packaging-mcp": {
      "command": "npx",
      "args": ["-y", "github:ww1049282751/eu-epr-packaging-mcp"]
    }
  }
}
```

### VS Code (`.vscode/mcp.json`)

```json
{
  "servers": {
    "eu-epr-packaging-mcp": {
      "type": "stdio",
      "command": "npx",
      "args": ["-y", "github:ww1049282751/eu-epr-packaging-mcp"]
    }
  }
}
```

---

## Tools & Example I/O

All 3 tools are strictly read-only (`readOnlyHint: true`, `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: false`) and make zero outbound network calls.

### 1. `lookup_eu_packaging_material_code`

Searches official **EU Decision 97/129/EC** packaging material codes (`01 PET` through `72 GL` plus common `C/PAP` composites) by numeric code, abbreviation, material family, or natural e-commerce keyword (e.g., `"poly mailer"`, `"corrugated"`, `"amber"`), returning Italy CONAI hints, Germany LUCID fraction mappings, and EU PPWR recyclability notes.

```json
{
  "query": "poly mailer"
}
```

### 2. `check_eu_epr_thresholds`

Checks public packaging EPR registration thresholds, national registries, and foreign distance-seller **Authorized Representative** mandates across all **EU-27 member states** (pass specific ISO-2 codes like `["DE", "FR", "AT", "NL"]` or `["ALL"]`).

```json
{
  "countries": ["DE", "FR", "AT", "ES", "NL"],
  "annualPackagingKg": 1200,
  "isForeignDistanceSeller": true
}
```

### 3. `calculate_lucid_packaging_weights`

Aggregates annual packaging weights (grams, kg, and metric tons) into **Germany ZSVR LUCID's 8 official material fractions** from SKU order counts and either custom gram weights or built-in e-commerce packaging presets (`small_mailer_box`, `medium_corrugated_box`, `poly_mailer_bag`, `glass_jar_with_lid`, `apparel_polybag_box`, `cosmetic_carton_bottle`). Automatically checks German **Declaration of Completeness** thresholds (`80t` glass / `50t` PPK / `30t` LVP) and generates a LUCID-ready summary CSV.

```json
{
  "items": [
    { "sku": "TEE-01", "unitsSold": 500, "preset": "poly_mailer_bag" },
    {
      "sku": "CANDLE-02",
      "unitsSold": 1000,
      "components": [
        { "name": "Glass jar", "materialCategory": "glass", "materialCode": "70 GL", "unitWeightGrams": 180 },
        { "name": "Shipping box", "materialCategory": "paper_cardboard", "materialCode": "20 PAP", "unitWeightGrams": 120 }
      ]
    }
  ]
}
```

---

## Security and Privacy

- **Zero Runtime Dependencies**: Pure Node.js 20+ ESM (`dependencies: {}`).
- **Zero Outbound Network Calls**: Your SKU sales volumes and packaging bills of materials never leave your machine.
- **Hardened Stdio Protocol**: Bounded JSON-RPC frame cap (4 MiB), stdin backpressure queue, UTF-8 multibyte safe buffering, and non-root Alpine `Dockerfile`.

---

## Free Browser Packaging & Pro EPR Compliance Tool

Need an interactive visual EU packaging & EPR checker or full LUCID/CITEO + 24-language PPWR Annex VIII export packs in the browser without installing Node.js?

- **TareLedger Free EU Packaging & EPR Check** (browser-local, zero upload; optional Pro filing packs): https://tareledger.crisplo.com/free-eu-packaging-check

---

## Development & Verification

```bash
npm run check:syntax
npm test
```

## Legal & Compliance Disclaimer

This server provides deterministic packaging material code lookups, public EPR threshold summaries, and weight calculations for informational planning purposes only. It does **not** act as an Authorized Representative, submit official filings to ZSVR LUCID, CITEO/ADEME, CONAI, or any EU government registry, or constitute legal or regulatory advice. Always confirm national EPR obligations and EU PPWR delegated acts with an accredited PRO or qualified legal counsel.

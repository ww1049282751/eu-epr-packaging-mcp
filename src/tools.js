import {
    lookupEuPackagingMaterialCode,
    checkEuEprThresholds,
    calculateLucidPackagingWeights,
    LUCID_CATEGORIES,
    PACKAGING_PRESETS,
} from './epr-engine.js';

export const SERVER_NAME = 'crisplo-eu-epr-packaging-mcp';
export const SERVER_VERSION = '1.0.1';
export const WEB_TOOL_URL = 'https://tareledger.crisplo.com/free-eu-packaging-check';

export const LEGAL_DISCLAIMER =
    'Informational EU packaging material code, EPR threshold, and LUCID weight calculation aid only. '
    + 'This tool does NOT act as an Authorized Representative, file official declarations with ZSVR LUCID, CITEO/ADEME, CONAI, or national registries, '
    + 'or constitute legal or regulatory compliance advice. Always verify current member-state EPR rules and PPWR delegated acts with your PRO or legal counsel.';

const COMMON_METADATA = Object.freeze({
    server: SERVER_NAME,
    version: SERVER_VERSION,
    executionMode: 'local_zero_cost_deterministic',
    externalNetworkCalls: 0,
    webToolUrl: WEB_TOOL_URL,
    companionNote: `Free browser-local EU packaging check & Pro LUCID/CITEO/PPWR packs (zero upload): ${WEB_TOOL_URL}`,
    disclaimer: LEGAL_DISCLAIMER,
});

export const TOOL_DEFINITIONS = Object.freeze([
    {
        name: 'lookup_eu_packaging_material_code',
        title: 'Lookup EU 97/129/EC Packaging Material Codes',
        description:
            'Looks up official EU Commission Decision 97/129/EC packaging material identification codes (01 PET through 72 GL + common C/PAP composites) '
            + 'by code, abbreviation, category, or keyword (e.g., "corrugated", "poly mailer", "glass"), including Italy CONAI hints and EU PPWR notes. 100% local.',
        inputSchema: {
            type: 'object',
            additionalProperties: false,
            properties: {
                code: {
                    type: 'string',
                    description: 'Exact material code or abbreviation (e.g., "20", "PAP 20", "04", "LDPE", "70 GL").',
                },
                query: {
                    type: 'string',
                    description: 'Keyword search across material names and e-commerce packaging examples (e.g., "bubble wrap", "carton", "amber").',
                },
                category: {
                    type: 'string',
                    enum: ['all', 'plastic', 'paper', 'metal', 'wood', 'textile', 'glass', 'composite'],
                    description: 'Filter by material family (default: "all").',
                },
            },
        },
        annotations: {
            readOnlyHint: true,
            destructiveHint: false,
            idempotentHint: true,
            openWorldHint: false,
        },
    },
    {
        name: 'check_eu_epr_thresholds',
        title: 'Check EU-27 Packaging EPR Registration Thresholds',
        description:
            'Checks public packaging EPR registration thresholds, national registry names, and foreign distance-seller Authorized Representative obligations '
            + 'across all EU-27 member states (e.g., Germany LUCID 0 kg, France CITEO 0 kg, Austria mandatory AR, Spain, Italy, Netherlands 50t, etc.). 100% local.',
        inputSchema: {
            type: 'object',
            additionalProperties: false,
            properties: {
                countries: {
                    type: 'array',
                    minItems: 1,
                    maxItems: 30,
                    items: { type: 'string' },
                    description: 'List of EU-27 ISO-2 country codes (e.g., ["DE", "FR", "AT", "NL"]) or ["ALL"] for all 27 states.',
                },
                annualPackagingKg: {
                    type: 'number',
                    minimum: 0,
                    maximum: 1000000000,
                    description: 'Optional annual total packaging weight placed on the market in kg.',
                },
                annualTurnoverEur: {
                    type: 'number',
                    minimum: 0,
                    maximum: 100000000000,
                    description: 'Optional annual market turnover in EUR (used for dual-threshold states like Ireland).',
                },
                isForeignDistanceSeller: {
                    type: 'boolean',
                    description: 'Whether the seller ships cross-border without a local entity in the destination state (default: true).',
                },
            },
        },
        annotations: {
            readOnlyHint: true,
            destructiveHint: false,
            idempotentHint: true,
            openWorldHint: false,
        },
    },
    {
        name: 'calculate_lucid_packaging_weights',
        title: 'Calculate Germany LUCID Annual Packaging Weights',
        description:
            'Calculates annual packaging weight totals (grams, kg, metric tons) grouped by Germany ZSVR LUCID 8 official material fractions '
            + 'from SKU unit volumes and custom components or built-in e-commerce presets, checks Declaration of Completeness thresholds (80t/50t/30t), '
            + 'and outputs a LUCID-ready summary CSV. 100% local.',
        inputSchema: {
            type: 'object',
            additionalProperties: false,
            required: ['items'],
            properties: {
                items: {
                    type: 'array',
                    minItems: 1,
                    maxItems: 500,
                    description: 'SKUs or order batches with unitsSold and either custom components or a built-in preset.',
                    items: {
                        type: 'object',
                        additionalProperties: false,
                        required: ['unitsSold'],
                        properties: {
                            sku: { type: 'string', maxLength: 120 },
                            unitsSold: { type: 'integer', minimum: 1, maximum: 100000000 },
                            preset: {
                                type: 'string',
                                enum: Object.keys(PACKAGING_PRESETS),
                                description: `Optional built-in packaging weight preset (${Object.keys(PACKAGING_PRESETS).join(', ')}).`,
                            },
                            components: {
                                type: 'array',
                                minItems: 1,
                                maxItems: 50,
                                items: {
                                    type: 'object',
                                    additionalProperties: false,
                                    required: ['materialCategory', 'unitWeightGrams'],
                                    properties: {
                                        name: { type: 'string', maxLength: 120 },
                                        materialCategory: {
                                            type: 'string',
                                            enum: Object.keys(LUCID_CATEGORIES),
                                        },
                                        materialCode: { type: 'string', maxLength: 30 },
                                        unitWeightGrams: { type: 'number', exclusiveMinimum: 0, maximum: 1000000 },
                                    },
                                },
                            },
                        },
                    },
                },
            },
        },
        annotations: {
            readOnlyHint: true,
            destructiveHint: false,
            idempotentHint: true,
            openWorldHint: false,
        },
    },
]);

function makeToolResult(payload, isError = false) {
    return {
        content: [{ type: 'text', text: JSON.stringify(payload, null, 2) }],
        isError,
    };
}

function rejectInvalid(message) {
    return makeToolResult({ status: 'invalid_input', errorCode: 'INVALID_INPUT', message, metadata: COMMON_METADATA }, true);
}

function isPlainObject(v) {
    return Boolean(v) && typeof v === 'object' && !Array.isArray(v);
}

const LOOKUP_KEYS = new Set(['code', 'query', 'category']);
const THRESHOLD_KEYS = new Set(['countries', 'annualPackagingKg', 'annualTurnoverEur', 'isForeignDistanceSeller']);
const LUCID_KEYS = new Set(['items']);

export async function executeToolCall(toolName, rawArgs = {}) {
    if (rawArgs !== undefined && !isPlainObject(rawArgs)) {
        return rejectInvalid('Tool arguments must be a JSON object.');
    }
    const args = rawArgs ?? {};

    if (toolName === 'lookup_eu_packaging_material_code') {
        for (const k of Object.keys(args)) {
            if (!LOOKUP_KEYS.has(k)) return rejectInvalid(`Unknown argument "${k}" for lookup_eu_packaging_material_code.`);
        }
        try {
            return makeToolResult({ ...lookupEuPackagingMaterialCode(args), metadata: COMMON_METADATA }, false);
        } catch (err) {
            return rejectInvalid(err?.message || 'Invalid material lookup input.');
        }
    }

    if (toolName === 'check_eu_epr_thresholds') {
        for (const k of Object.keys(args)) {
            if (!THRESHOLD_KEYS.has(k)) return rejectInvalid(`Unknown argument "${k}" for check_eu_epr_thresholds.`);
        }
        try {
            return makeToolResult({ ...checkEuEprThresholds(args), metadata: COMMON_METADATA }, false);
        } catch (err) {
            return rejectInvalid(err?.message || 'Invalid EPR threshold check input.');
        }
    }

    if (toolName === 'calculate_lucid_packaging_weights') {
        for (const k of Object.keys(args)) {
            if (!LUCID_KEYS.has(k)) return rejectInvalid(`Unknown argument "${k}" for calculate_lucid_packaging_weights.`);
        }
        try {
            return makeToolResult({ ...calculateLucidPackagingWeights(args), metadata: COMMON_METADATA }, false);
        } catch (err) {
            return rejectInvalid(err?.message || 'Invalid LUCID weight calculation input.');
        }
    }

    throw new Error(`UNKNOWN_TOOL:${toolName}`);
}

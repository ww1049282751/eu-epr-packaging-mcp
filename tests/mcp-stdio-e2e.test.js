import test from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { PassThrough } from 'node:stream';
import { startStdioServer } from '../src/server.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const CLI_PATH = path.resolve(__dirname, '..', 'bin', 'cli.js');

function spawnMcpClient() {
    const child = spawn(process.execPath, [CLI_PATH], { stdio: ['pipe', 'pipe', 'pipe'] });
    const stderrChunks = [];
    child.stderr.on('data', (c) => stderrChunks.push(c.toString('utf8')));
    let buf = '';
    const queue = [];
    const waiters = [];
    child.stdout.setEncoding('utf8');
    child.stdout.on('data', (chunk) => {
        buf += chunk;
        let idx;
        while ((idx = buf.indexOf('\n')) !== -1) {
            const line = buf.slice(0, idx).replace(/\r$/, '');
            buf = buf.slice(idx + 1);
            if (!line.trim()) continue;
            const parsed = JSON.parse(line);
            if (waiters.length > 0) waiters.shift()(parsed);
            else queue.push(parsed);
        }
    });
    const readNext = (timeoutMs = 5000) => (queue.length > 0
        ? Promise.resolve(queue.shift())
        : new Promise((resolve, reject) => {
            const t = setTimeout(() => reject(new Error(`Timeout waiting stdout. stderr=${stderrChunks.join('')}`)), timeoutMs);
            waiters.push((m) => { clearTimeout(t); resolve(m); });
        }));
    const sendJson = (obj) => child.stdin.write(`${JSON.stringify(obj)}\n`);
    const request = async (obj) => { sendJson(obj); return readNext(); };
    const close = () => new Promise((resolve, reject) => {
        const t = setTimeout(() => { child.kill('SIGKILL'); reject(new Error('Did not exit cleanly')); }, 5000);
        child.once('exit', (code) => { clearTimeout(t); resolve({ code, stderr: stderrChunks.join('') }); });
        child.stdin.end();
    });
    return { child, sendJson, request, close };
}

test('eu-epr-packaging-mcp E2E: initialize, tools/list, material lookup, EU-27 thresholds, and LUCID weights', async () => {
    const client = spawnMcpClient();
    try {
        const init = await client.request({
            jsonrpc: '2.0',
            id: 1,
            method: 'initialize',
            params: { protocolVersion: '2025-06-18', capabilities: {}, clientInfo: { name: 'test', version: '1.0' } },
        });
        assert.equal(init.result.protocolVersion, '2025-06-18');
        assert.equal(init.result.serverInfo.name, 'crisplo-eu-epr-packaging-mcp');

        client.sendJson({ jsonrpc: '2.0', method: 'notifications/initialized' });
        const list = await client.request({ jsonrpc: '2.0', id: 2, method: 'tools/list' });
        assert.deepEqual(
            list.result.tools.map((t) => t.name),
            ['lookup_eu_packaging_material_code', 'check_eu_epr_thresholds', 'calculate_lucid_packaging_weights'],
        );

        // 1. Lookup 97/129/EC code by code and by keyword
        const allRes = await client.request({
            jsonrpc: '2.0',
            id: 3,
            method: 'tools/call',
            params: { name: 'lookup_eu_packaging_material_code', arguments: {} },
        });
        const allData = JSON.parse(allRes.result.content[0].text);
        assert.ok(allData.matchCount >= 18);
        assert.equal(allData.metadata.webToolUrl, 'https://tareledger.crisplo.com/free-eu-packaging-check');
        assert.match(allData.metadata.companionNote, /free-eu-packaging-check/);

        const codeRes = await client.request({
            jsonrpc: '2.0',
            id: 4,
            method: 'tools/call',
            params: { name: 'lookup_eu_packaging_material_code', arguments: { code: 'PAP 20' } },
        });
        const codeData = JSON.parse(codeRes.result.content[0].text);
        assert.equal(codeData.matchCount, 1);
        assert.equal(codeData.materials[0].label, '20 PAP');

        const kwRes = await client.request({
            jsonrpc: '2.0',
            id: 5,
            method: 'tools/call',
            params: { name: 'lookup_eu_packaging_material_code', arguments: { query: 'poly mailer' } },
        });
        const kwData = JSON.parse(kwRes.result.content[0].text);
        assert.equal(kwData.materials[0].code, '04');

        // 2. Check all EU-27 EPR thresholds
        const eprRes = await client.request({
            jsonrpc: '2.0',
            id: 6,
            method: 'tools/call',
            params: {
                name: 'check_eu_epr_thresholds',
                arguments: { countries: ['ALL'], annualPackagingKg: 1200, isForeignDistanceSeller: true },
            },
        });
        const epr = JSON.parse(eprRes.result.content[0].text);
        assert.equal(epr.assumptions.countriesEvaluated, 27);
        assert.ok(epr.summary.zeroThresholdCountries.includes('DE'));
        assert.ok(epr.summary.zeroThresholdCountries.includes('FR'));
        assert.ok(epr.summary.mandatoryAuthorizedRepCountries.includes('AT'));
        assert.ok(epr.summary.mandatoryAuthorizedRepCountries.includes('ES'));
        const nl = epr.evaluations.find((e) => e.countryCode === 'NL');
        assert.equal(nl.registrationLikelyRequired, false);

        // 3. Calculate LUCID packaging weights with preset + custom SKU
        const lucidRes = await client.request({
            jsonrpc: '2.0',
            id: 7,
            method: 'tools/call',
            params: {
                name: 'calculate_lucid_packaging_weights',
                arguments: {
                    items: [
                        { sku: 'TEE-01', unitsSold: 500, preset: 'poly_mailer_bag' },
                        {
                            sku: 'CANDLE-02',
                            unitsSold: 1000,
                            components: [
                                { name: 'Glass jar', materialCategory: 'glass', materialCode: '70 GL', unitWeightGrams: 180 },
                                { name: 'Shipping box', materialCategory: 'paper_cardboard', materialCode: '20 PAP', unitWeightGrams: 120 },
                            ],
                        },
                    ],
                },
            },
        });
        const lucid = JSON.parse(lucidRes.result.content[0].text);
        assert.equal(lucid.status, 'calculated');
        assert.equal(lucid.grandTotal.totalKg, 315);
        assert.equal(lucid.declarationOfCompletenessCheck.triggered, false);
        assert.ok(lucid.lucidSummaryCsv.includes('plastics,'));
        assert.ok(lucid.lucidSummaryCsv.includes('glass,'));
        assert.match(lucid.metadata.disclaimer, /does NOT act as an Authorized Representative/i);

        // 4. Invalid argument rejection
        const badRes = await client.request({
            jsonrpc: '2.0',
            id: 8,
            method: 'tools/call',
            params: { name: 'check_eu_epr_thresholds', arguments: { countries: ['US'] } },
        });
        assert.equal(badRes.result.isError, true);

        const exit = await client.close();
        assert.equal(exit.code, 0);
        assert.equal(exit.stderr, '');
    } finally {
        if (!client.child.killed) client.child.kill();
    }
});

test('eu-epr-packaging-mcp protocol hardening: oversized frame recovery & --version flag', async () => {
    const input = new PassThrough();
    const output = new PassThrough();
    let out = '';
    output.on('data', (c) => { out += c.toString('utf8'); });
    const srv = startStdioServer({ input, output, maxMessageBytes: 512 });
    input.write(`${JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'ping', params: { pad: 'b'.repeat(1024) } })}\n`);
    input.write(`${JSON.stringify({ jsonrpc: '2.0', id: 2, method: 'ping' })}\n`);
    input.end();
    await srv.closed;
    const lines = out.trim().split('\n').map((l) => JSON.parse(l));
    assert.equal(lines[0].error.code, -32600);
    assert.equal(lines[1].id, 2);

    const ver = await new Promise((resolve, reject) => {
        const proc = spawn(process.execPath, [CLI_PATH, '--version'], { stdio: ['ignore', 'pipe', 'pipe'] });
        let s = '';
        proc.stdout.on('data', (d) => { s += d.toString('utf8'); });
        proc.once('exit', (code) => (code === 0 ? resolve(s.trim()) : reject(new Error(`exit ${code}`))));
    });
    assert.equal(ver, '1.0.1');
});

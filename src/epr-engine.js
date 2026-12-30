/**
 * 欧盟 PPWR (EU 2025/40)、97/129/EC 包装材质编码、EU-27 EPR 公开门槛与德国 LUCID 申报重量纯本地核算引擎。
 * 零外网请求、确定性计算；仅作合规自查与台账核算参考，不构成欧盟官方申报代理或法律意见。
 */

export const EU_MATERIAL_CODES = Object.freeze([
    // Plastics (01-07)
    { code: '01', abbr: 'PET', label: '01 PET', category: 'plastic', lucidCategory: 'plastics', name: 'Polyethylene Terephthalate', examples: ['Clear beverage bottles', 'Clamshell blisters', 'Cosmetic jars'], italyConaiHint: 'PET 1 - Raccolta plastica', ppwrNote: 'Widely recyclable; avoid opaque dark pigments or incompatible PVC sleeves.' },
    { code: '02', abbr: 'HDPE', label: '02 HDPE', category: 'plastic', lucidCategory: 'plastics', name: 'High-Density Polyethylene', examples: ['Shampoo & detergent bottles', 'Rigid opaque bottles', 'Milk jugs'], italyConaiHint: 'HDPE 2 - Raccolta plastica', ppwrNote: 'High recyclability stream; keep closures polyolefin-compatible.' },
    { code: '03', abbr: 'PVC', label: '03 PVC', category: 'plastic', lucidCategory: 'plastics', name: 'Polyvinyl Chloride', examples: ['Shrink sleeves', 'Blister packs', 'Rigid vinyl trays'], italyConaiHint: 'PVC 3 - Verifica disposizioni comune', ppwrNote: 'High eco-modulation penalty risk under EU EPR/PPWR; substitute with PET/PP where feasible.' },
    { code: '04', abbr: 'LDPE', label: '04 LDPE', category: 'plastic', lucidCategory: 'plastics', name: 'Low-Density Polyethylene', examples: ['Poly mailers', 'Garment polybags', 'Bubble wrap', 'Stretch film'], italyConaiHint: 'LDPE 4 - Raccolta plastica', ppwrNote: 'Mono-material PE film is preferred over multi-layer laminated mailers.' },
    { code: '05', abbr: 'PP', label: '05 PP', category: 'plastic', lucidCategory: 'plastics', name: 'Polypropylene', examples: ['Bottle caps & pumps', 'Woven bags', 'Food tubs', 'Strapping tape'], italyConaiHint: 'PP 5 - Raccolta plastica', ppwrNote: 'Good recyclability; avoid metal springs in cosmetic pumps if possible.' },
    { code: '06', abbr: 'PS', label: '06 PS', category: 'plastic', lucidCategory: 'plastics', name: 'Polystyrene / EPS', examples: ['Protective EPS foam corners', 'Rigid trays', 'Disposable cups'], italyConaiHint: 'PS 6 - Raccolta plastica', ppwrNote: 'Frequent eco-modulation malus in France CITEO and EU PPWR recyclability scrutiny.' },
    { code: '07', abbr: 'O', label: '07 O', category: 'plastic', lucidCategory: 'plastics', name: 'Other Plastics (Multi-layer, PC, Bioplastics, ABS)', examples: ['Multi-layer pouches', 'Polycarbonate cases', 'PLA/compostable films'], italyConaiHint: 'O 7 - Raccolta plastica / verifica comune', ppwrNote: 'Multi-layer mixed plastics face steep EPR fees; check if mono-material PE/PP can replace it.' },

    // Paper & Cardboard (20-22)
    { code: '20', abbr: 'PAP', label: '20 PAP', category: 'paper', lucidCategory: 'paper_cardboard', name: 'Corrugated Fibreboard (Cardboard)', examples: ['E-commerce shipping boxes', 'Mailer boxes', 'Corrugated inserts'], italyConaiHint: 'PAP 20 - Raccolta carta', ppwrNote: 'Primary e-commerce shipping material; ensure <=50% empty space ratio under PPWR Art. 24.' },
    { code: '21', abbr: 'PAP', label: '21 PAP', category: 'paper', lucidCategory: 'paper_cardboard', name: 'Non-Corrugated Fibreboard (Paperboard / Carton)', examples: ['Retail folding cartons', 'Cosmetic boxes', 'Hanging card sleeves'], italyConaiHint: 'PAP 21 - Raccolta carta', ppwrNote: 'Avoid heavy plastic lamination or metallic foil >5% by weight.' },
    { code: '22', abbr: 'PAP', label: '22 PAP', category: 'paper', lucidCategory: 'paper_cardboard', name: 'Paper', examples: ['Kraft void fill paper', 'Paper mailers', 'Tissue wrapping', 'Paper tape'], italyConaiHint: 'PAP 22 - Raccolta carta', ppwrNote: 'Clean uncoated kraft paper achieves top recyclability grades.' },

    // Metals (40-41)
    { code: '40', abbr: 'FE', label: '40 FE', category: 'metal', lucidCategory: 'ferrous_metals', name: 'Steel (Ferrous Metal)', examples: ['Tinplate gift tins', 'Metal jar lids (twist-off)', 'Aerosol cans'], italyConaiHint: 'FE 40 - Raccolta metalli', ppwrNote: 'Highly recyclable via magnetic separation.' },
    { code: '41', abbr: 'ALU', label: '41 ALU', category: 'metal', lucidCategory: 'aluminium', name: 'Aluminium', examples: ['Aluminium cosmetic tubes', 'Beverage cans', 'Foil pouches', 'Tins'], italyConaiHint: 'ALU 41 - Raccolta metalli', ppwrNote: 'High value recycling stream when mono-material.' },

    // Wood (50-51)
    { code: '50', abbr: 'FOR', label: '50 FOR', category: 'wood', lucidCategory: 'other_materials', name: 'Wood', examples: ['Wooden gift crates', 'Wine boxes', 'Shipping pallets'], italyConaiHint: 'FOR 50 - Raccolta legno / isola ecologica', ppwrNote: 'Check ISPM-15 heat-treatment markings for international wood pallets/crates.' },
    { code: '51', abbr: 'FOR', label: '51 FOR', category: 'wood', lucidCategory: 'other_materials', name: 'Cork', examples: ['Natural wine stoppers', 'Bottle closures'], italyConaiHint: 'FOR 51 - Raccolta sughero / organico', ppwrNote: 'Natural biodegradable closure material.' },

    // Textiles (60-61)
    { code: '60', abbr: 'TEX', label: '60 TEX', category: 'textile', lucidCategory: 'other_materials', name: 'Cotton', examples: ['Cotton drawstring dust bags', 'Fabric pouches'], italyConaiHint: 'TEX 60 - Raccolta tessili / indifferenziato', ppwrNote: 'Counts as sales packaging in DE LUCID & FR CITEO even when reusable.' },
    { code: '61', abbr: 'TEX', label: '61 TEX', category: 'textile', lucidCategory: 'other_materials', name: 'Jute', examples: ['Burlap gift sacks', 'Coffee/grain bags'], italyConaiHint: 'TEX 61 - Verifica disposizioni comune', ppwrNote: 'Natural fiber textile packaging.' },

    // Glass (70-72)
    { code: '70', abbr: 'GL', label: '70 GL', category: 'glass', lucidCategory: 'glass', name: 'Colourless (Clear/Flint) Glass', examples: ['Clear dropper bottles', 'Candle jars', 'Food jars'], italyConaiHint: 'GL 70 - Raccolta vetro', ppwrNote: 'Highly recyclable; pair with easily separable caps.' },
    { code: '71', abbr: 'GL', label: '71 GL', category: 'glass', lucidCategory: 'glass', name: 'Green Glass', examples: ['Olive oil bottles', 'Wine bottles', 'Specialty beverage glass'], italyConaiHint: 'GL 71 - Raccolta vetro', ppwrNote: 'Widely recycled across EU municipal glass banks.' },
    { code: '72', abbr: 'GL', label: '72 GL', category: 'glass', lucidCategory: 'glass', name: 'Brown (Amber) Glass', examples: ['Essential oil amber bottles', 'Supplement bottles', 'Beer bottles'], italyConaiHint: 'GL 72 - Raccolta vetro', ppwrNote: 'Standard UV-protective recyclable glass stream.' },

    // Common Composite Reference Codes (81, 84)
    { code: '81', abbr: 'C/PAP', label: '81 C/PAP', category: 'composite', lucidCategory: 'other_composite_packaging', name: 'Paper and Fibreboard / Plastic Composite', examples: ['Padded paper-plastic bubble mailers', 'Plastic-lined kraft pouches'], italyConaiHint: 'C/PAP 81 - Verifica componente prevalente', ppwrNote: 'Composite (>5% secondary material) requires composite reporting; consider switching to mono-paper or mono-LDPE.' },
    { code: '84', abbr: 'C/PAP', label: '84 C/PAP', category: 'composite', lucidCategory: 'beverage_cartons', name: 'Paper and Fibreboard / Plastic / Aluminium Composite', examples: ['Aseptic beverage cartons', 'Foil-lined coffee stand-up pouches'], italyConaiHint: 'C/PAP 84 - Raccolta cartoni per bevande', ppwrNote: 'Beverage cartons have a dedicated LUCID category; non-beverage foil-paper pouches fall under other_composite_packaging.' },
]);

export const EU27_EPR_THRESHOLDS = Object.freeze({
    DE: { country: 'Germany', registry: 'ZSVR LUCID Packaging Register', thresholdKg: 0, thresholdNote: 'ZERO threshold (from first single parcel shipped to DE end-consumers). Dual System licensing required.', authorizedRepForeign: 'Optional (distance sellers can register directly in LUCID and license with a Dual System).' },
    FR: { country: 'France', registry: 'ADEME SYDEREP / CITEO / Léko', thresholdKg: 0, thresholdNote: 'ZERO threshold (UIN / IDU mandatory from first unit sold to FR consumers; Triman + Info-Tri labeling required).', authorizedRepForeign: 'Not mandatory for packaging (direct registration with CITEO/Léko possible), though marketplace checks UIN.' },
    AT: { country: 'Austria', registry: 'EDM / ARA / Interzero Austria', thresholdKg: 0, thresholdNote: 'ZERO threshold for household/commercial packaging placed on the Austrian market.', authorizedRepForeign: 'MANDATORY Authorized Representative (Bevollmächtigter) established in Austria for foreign distance sellers.' },
    ES: { country: 'Spain', registry: 'MITECO Register of Product Producers / Ecoembes', thresholdKg: 0, thresholdNote: 'ZERO threshold under Royal Decree 1055/2022 (simplified reporting available under 15 tonnes/year, registration still mandatory).', authorizedRepForeign: 'MANDATORY Authorized Representative in Spain for foreign sellers without Spanish establishment.' },
    IT: { country: 'Italy', registry: 'CONAI', thresholdKg: 0, thresholdNote: 'ZERO threshold for environmental labeling (97/129/EC codes mandatory on all packaging); CONAI obligations apply to importers/distance sellers.', authorizedRepForeign: 'Authorized representative / fiscal representation often used by foreign distance sellers for CONAI participation.' },
    NL: { country: 'Netherlands', registry: 'Verpact (formerly Afvalfonds Verpakkingen)', thresholdKg: 50000, thresholdNote: '50,000 kg (50 tonnes) annual threshold for financial contribution/reporting; verify SUP (Single-Use Plastic) rules separately as SUP has lower triggers.', authorizedRepForeign: 'Not required below 50 tonnes; required/recommended if exceeding threshold without NL entity.' },
    BE: { country: 'Belgium', registry: 'Fost Plus (household) / VALIPAC (industrial)', thresholdKg: 300, thresholdNote: '300 kg/year household packaging threshold for Fost Plus participation (prevention plan at 10t+).' , authorizedRepForeign: 'Foreign distance sellers can register directly or via representative once exceeding threshold.' },
    PL: { country: 'Poland', registry: 'BDO (Baza danych o produktach i opakowaniach)', thresholdKg: 0, thresholdNote: 'ZERO registration threshold for entities introducing packaged products into Poland (de minimis aid exemption may reduce fees under 1 tonne, but BDO registration still applies).', authorizedRepForeign: 'Foreign distance sellers typically require Authorized Representative / Polish registration path.' },
    SE: { country: 'Sweden', registry: 'Naturvårdsverket (Swedish EPA) & Näringslivets Producentansvar', thresholdKg: 0, thresholdNote: 'ZERO threshold for producer registration with Swedish EPA; simplified flat-fee tiers for small volumes (<1 tonne).', authorizedRepForeign: 'Authorized Representative required/supported for foreign distance sellers.' },
    IE: { country: 'Ireland', registry: 'Repak', thresholdKg: 10000, thresholdNote: 'Major Producer threshold: >10 tonnes packaging/year AND >€1M annual turnover in Ireland; smaller sellers still have basic local-authority obligations.', authorizedRepForeign: 'Applicable when crossing Major Producer or distance-selling obligations.' },
    PT: { country: 'Portugal', registry: 'APA (SILIAmb) / Sociedade Ponto Verde', thresholdKg: 0, thresholdNote: 'ZERO threshold for packaging producer registration in SILiAmb and PRO contract.', authorizedRepForeign: 'MANDATORY Authorized Representative in Portugal for foreign distance sellers.' },
    DK: { country: 'Denmark', registry: 'DPA (Dansk Producentansvar)', thresholdKg: 0, thresholdNote: 'ZERO registration threshold under Danish packaging EPR (simplified reporting under 8 tonnes/year; full grading above 8 tonnes).', authorizedRepForeign: 'MANDATORY Authorized Representative in Denmark for foreign companies without Danish CVR.' },
    FI: { country: 'Finland', registry: 'Pirkanmaa ELY Centre / Rinki', thresholdKg: 0, thresholdNote: 'ZERO threshold (previous €1M turnover exemption was removed in 2024; all packaging producers including micro/distance sellers must register).', authorizedRepForeign: 'Foreign distance sellers must appoint an Authorized Representative or register directly with a Finnish PRO.' },
    CZ: { country: 'Czechia', registry: 'EKO-KOM / Ministry of Environment', thresholdKg: 300, thresholdNote: 'Exemption for businesses placing <=300 kg/year AND <=25M CZK turnover; registration required above either threshold.', authorizedRepForeign: 'Foreign distance sellers above threshold require compliance setup.' },
    SK: { country: 'Slovakia', registry: 'Ministry of Environment Register / ENVI-PAK / NATUR-PACK', thresholdKg: 0, thresholdNote: 'ZERO threshold for producer registration (simplified reporting under 100 kg/year).', authorizedRepForeign: 'MANDATORY Authorized Representative in Slovakia for foreign distance sellers.' },
    HU: { country: 'Hungary', registry: 'MOHU / OKIR', thresholdKg: 0, thresholdNote: 'ZERO threshold under Hungarian EPR concession system (MOHU quarterly reporting).', authorizedRepForeign: 'Foreign entities placing packaged goods directly to HU consumers require HU tax/EPR representation.' },
    RO: { country: 'Romania', registry: 'AFM (Administrația Fondului pentru Mediu)', thresholdKg: 0, thresholdNote: 'ZERO threshold for producers/importers placing packaged goods on the Romanian market.', authorizedRepForeign: 'Authorized representative / local fiscal setup typically required for foreign distance sellers.' },
    BG: { country: 'Bulgaria', registry: 'EEA (Executive Environment Agency) / ECOPACK', thresholdKg: 0, thresholdNote: 'ZERO threshold for entities placing packaged products on the Bulgarian market.', authorizedRepForeign: 'Foreign distance sellers should verify local Authorized Representative requirements.' },
    GR: { country: 'Greece', registry: 'EOAN (EMPA) / HERRCO', thresholdKg: 0, thresholdNote: 'ZERO threshold for registration in EMPA and participation in an approved collective system.', authorizedRepForeign: 'MANDATORY Authorized Representative in Greece for foreign distance sellers.' },
    HR: { country: 'Croatia', registry: 'FZOEU (Environmental Protection and Energy Efficiency Fund)', thresholdKg: 300, thresholdNote: 'Thresholds vary by material (e.g., 300 kg glass, 100 kg paper/plastic/metal/wood) for fee triggers; verify exact material caps.', authorizedRepForeign: 'MANDATORY Authorized Representative in Croatia for foreign distance sellers.' },
    SI: { country: 'Slovenia', registry: 'ARSO / Slopak / Interseroh', thresholdKg: 0, thresholdNote: 'ZERO threshold (previous 15t threshold was abolished; registration and reporting required from first unit).', authorizedRepForeign: 'MANDATORY Authorized Representative in Slovenia for foreign distance sellers.' },
    LT: { country: 'Lithuania', registry: 'GPAIS (Unified Product, Packaging and Waste Record-Keeping System)', thresholdKg: 0, thresholdNote: 'ZERO registration threshold in GPAIS (small volume fee exemptions under 500 kg exist for some flows, registration still applies).', authorizedRepForeign: 'Authorized Representative required for foreign distance sellers without LT establishment.' },
    LV: { country: 'Latvia', registry: 'VVD / Natural Resources Tax (DRN) / Zaļā josta', thresholdKg: 300, thresholdNote: '300 kg/year threshold for Natural Resources Tax / PRO exemption; monitor annual volume.', authorizedRepForeign: 'Foreign distance sellers exceeding threshold require local compliance path.' },
    EE: { country: 'Estonia', registry: 'PAKIS (Packaging Register) / ETO / TVO', thresholdKg: 0, thresholdNote: 'ZERO registration/reporting obligation with small-volume recovery thresholds (100 kg plastic / 200 kg other materials).', authorizedRepForeign: 'Foreign distance sellers should verify representative obligations.' },
    LU: { country: 'Luxembourg', registry: 'Administration de l\'environnement / Valorlux', thresholdKg: 0, thresholdNote: 'ZERO threshold for placing packaged goods on the Luxembourg market.', authorizedRepForeign: 'MANDATORY Authorized Representative in Luxembourg for foreign distance sellers.' },
    CY: { country: 'Cyprus', registry: 'Department of Environment / Green Dot Cyprus', thresholdKg: 0, thresholdNote: 'ZERO threshold for packaging producers/importers placing goods on the Cyprus market.', authorizedRepForeign: 'Authorized Representative required for foreign distance sellers.' },
    MT: { country: 'Malta', registry: 'ERA (Environment & Resources Authority) / GreenPak / GreenMT', thresholdKg: 0, thresholdNote: 'ZERO threshold for producers/importers; de minimis fee tiers apply for <100 kg.', authorizedRepForeign: 'Authorized Representative required for foreign distance sellers.' },
});

export const LUCID_CATEGORIES = Object.freeze({
    paper_cardboard: { label: 'Paper, paperboard, cardboard (PPK)', docThresholdKg: 50000, docGroup: 'PPK' },
    plastics: { label: 'Plastics', docThresholdKg: 30000, docGroup: 'LVP' },
    glass: { label: 'Glass', docThresholdKg: 80000, docGroup: 'Glass' },
    ferrous_metals: { label: 'Ferrous metals (Steel/Tinplate)', docThresholdKg: 30000, docGroup: 'LVP' },
    aluminium: { label: 'Aluminium', docThresholdKg: 30000, docGroup: 'LVP' },
    beverage_cartons: { label: 'Beverage cartons', docThresholdKg: 30000, docGroup: 'LVP' },
    other_composite_packaging: { label: 'Other composite packaging', docThresholdKg: 30000, docGroup: 'LVP' },
    other_materials: { label: 'Other materials (Wood, Cork, Textiles, Ceramics)', docThresholdKg: null, docGroup: 'Other' },
});

export const PACKAGING_PRESETS = Object.freeze({
    small_mailer_box: {
        label: 'Small E-Commerce Mailer Box + Kraft Fill + Paper Tape',
        components: [
            { name: 'Corrugated mailer box', materialCategory: 'paper_cardboard', materialCode: '20 PAP', unitWeightGrams: 85 },
            { name: 'Kraft void fill & tape', materialCategory: 'paper_cardboard', materialCode: '22 PAP', unitWeightGrams: 15 },
        ],
    },
    medium_corrugated_box: {
        label: 'Medium Shipping Carton + Bubble Wrap + Poly Tape',
        components: [
            { name: 'Corrugated shipping carton', materialCategory: 'paper_cardboard', materialCode: '20 PAP', unitWeightGrams: 240 },
            { name: 'LDPE bubble wrap & poly tape', materialCategory: 'plastics', materialCode: '04 LDPE', unitWeightGrams: 28 },
        ],
    },
    poly_mailer_bag: {
        label: 'LDPE Poly Mailer + Inner Apparel Polybag',
        components: [
            { name: 'Outer LDPE poly mailer', materialCategory: 'plastics', materialCode: '04 LDPE', unitWeightGrams: 18 },
            { name: 'Inner garment polybag', materialCategory: 'plastics', materialCode: '04 LDPE', unitWeightGrams: 12 },
        ],
    },
    glass_jar_with_lid: {
        label: 'Amber/Clear Glass Jar + Steel Lid + Retail Carton + Shipper',
        components: [
            { name: 'Glass jar', materialCategory: 'glass', materialCode: '70 GL', unitWeightGrams: 165 },
            { name: 'Steel twist-off lid', materialCategory: 'ferrous_metals', materialCode: '40 FE', unitWeightGrams: 14 },
            { name: 'Folding carton & shipping box', materialCategory: 'paper_cardboard', materialCode: '20 PAP', unitWeightGrams: 110 },
        ],
    },
    apparel_polybag_box: {
        label: 'Apparel Box + Tissue Paper + Polybag',
        components: [
            { name: 'Corrugated apparel box & tissue', materialCategory: 'paper_cardboard', materialCode: '20 PAP', unitWeightGrams: 145 },
            { name: 'Protective polybag', materialCategory: 'plastics', materialCode: '04 LDPE', unitWeightGrams: 14 },
        ],
    },
    cosmetic_carton_bottle: {
        label: 'Cosmetic PET/HDPE Bottle + PP Pump + Retail Carton + Mailer',
        components: [
            { name: 'PET bottle + PP cap/pump', materialCategory: 'plastics', materialCode: '01 PET', unitWeightGrams: 34 },
            { name: 'Retail folding carton + shipping mailer', materialCategory: 'paper_cardboard', materialCode: '21 PAP', unitWeightGrams: 95 },
        ],
    },
});

function round3(n) {
    return Math.round((n + Number.EPSILON) * 1000) / 1000;
}

export function lookupEuPackagingMaterialCode(input = {}) {
    const codeRaw = input.code !== undefined ? String(input.code).trim() : '';
    const queryRaw = input.query !== undefined ? String(input.query).trim() : '';
    const categoryRaw = input.category !== undefined ? String(input.category).trim().toLowerCase() : 'all';

    const validCategories = ['all', 'plastic', 'paper', 'metal', 'wood', 'textile', 'glass', 'composite'];
    if (!validCategories.includes(categoryRaw)) {
        throw new Error(`Invalid "category": expected one of ${validCategories.join(', ')}.`);
    }

    let results = [...EU_MATERIAL_CODES];
    if (categoryRaw !== 'all') {
        results = results.filter((m) => m.category === categoryRaw);
    }

    if (codeRaw) {
        const normalizedCode = codeRaw.toUpperCase().replace(/\s+/g, ' ');
        const digitsOnly = normalizedCode.replace(/[^0-9]/g, '');
        const paddedDigits = digitsOnly.length === 1 ? `0${digitsOnly}` : digitsOnly;
        results = results.filter((m) => (
            m.code === paddedDigits
            || m.abbr.toUpperCase() === normalizedCode
            || m.label.toUpperCase() === normalizedCode
            || `${m.abbr.toUpperCase()} ${m.code}` === normalizedCode
            || `${m.abbr.toUpperCase()} ${Number(m.code)}` === normalizedCode
        ));
    }

    if (queryRaw) {
        const terms = queryRaw.toLowerCase().split(/\s+/).filter(Boolean);
        results = results.filter((m) => {
            const haystack = [
                m.code,
                m.abbr,
                m.label,
                m.category,
                m.name,
                ...m.examples,
                m.ppwrNote,
            ].join(' ').toLowerCase();
            return terms.every((t) => haystack.includes(t));
        });
    }

    return {
        status: 'ok',
        standardReference: 'EU Commission Decision 97/129/EC & EU PPWR (Regulation (EU) 2025/40)',
        matchCount: results.length,
        materials: results,
    };
}

export function checkEuEprThresholds(input = {}) {
    let countries = input.countries;
    if (countries === undefined) {
        countries = ['DE', 'FR', 'AT', 'ES', 'IT', 'NL', 'PL'];
    }
    if (!Array.isArray(countries) || countries.length === 0 || countries.length > 30) {
        throw new Error('"countries" must be a non-empty array of EU-27 ISO-2 country codes (or ["ALL"]).');
    }

    const annualPackagingKg = input.annualPackagingKg !== undefined ? input.annualPackagingKg : null;
    if (annualPackagingKg !== null && (typeof annualPackagingKg !== 'number' || !Number.isFinite(annualPackagingKg) || annualPackagingKg < 0)) {
        throw new Error('"annualPackagingKg" must be a non-negative finite number.');
    }

    const annualTurnoverEur = input.annualTurnoverEur !== undefined ? input.annualTurnoverEur : null;
    if (annualTurnoverEur !== null && (typeof annualTurnoverEur !== 'number' || !Number.isFinite(annualTurnoverEur) || annualTurnoverEur < 0)) {
        throw new Error('"annualTurnoverEur" must be a non-negative finite number.');
    }

    const isForeignDistanceSeller = input.isForeignDistanceSeller !== undefined ? Boolean(input.isForeignDistanceSeller) : true;

    let codes;
    if (countries.some((c) => String(c).trim().toUpperCase() === 'ALL')) {
        codes = Object.keys(EU27_EPR_THRESHOLDS);
    } else {
        codes = [...new Set(countries.map((c) => String(c).trim().toUpperCase()))];
    }

    const evaluations = [];
    const unsupportedCountries = [];

    for (const code of codes) {
        const entry = EU27_EPR_THRESHOLDS[code];
        if (!entry) {
            unsupportedCountries.push(code);
            continue;
        }
        let registrationLikelyRequired = entry.thresholdKg === 0;
        if (entry.thresholdKg > 0 && annualPackagingKg !== null) {
            if (code === 'IE') {
                registrationLikelyRequired = annualPackagingKg > 10000 && (annualTurnoverEur === null || annualTurnoverEur > 1000000);
            } else {
                registrationLikelyRequired = annualPackagingKg >= entry.thresholdKg;
            }
        }
        const mandatoryAr = /MANDATORY/i.test(entry.authorizedRepForeign);
        evaluations.push({
            countryCode: code,
            country: entry.country,
            registryName: entry.registry,
            publicThresholdKg: entry.thresholdKg,
            registrationLikelyRequired: annualPackagingKg === null && entry.thresholdKg > 0
                ? 'depends_on_volume'
                : registrationLikelyRequired,
            authorizedRepresentativeLikelyRequired: isForeignDistanceSeller && mandatoryAr,
            riskLevel: registrationLikelyRequired === true
                ? (isForeignDistanceSeller && mandatoryAr ? 'high_registration_and_ar' : 'high_registration_required')
                : 'monitor_threshold',
            thresholdNote: entry.thresholdNote,
            authorizedRepresentativeNote: entry.authorizedRepForeign,
        });
    }

    if (evaluations.length === 0) {
        throw new Error(`No valid EU-27 ISO-2 country codes supplied. Unsupported: ${unsupportedCountries.join(', ')}`);
    }

    return {
        status: 'checked',
        assumptions: {
            annualPackagingKg,
            annualTurnoverEur,
            isForeignDistanceSeller,
            countriesEvaluated: evaluations.length,
        },
        summary: {
            zeroThresholdCountries: evaluations.filter((e) => e.publicThresholdKg === 0).map((e) => e.countryCode),
            mandatoryAuthorizedRepCountries: evaluations.filter((e) => e.authorizedRepresentativeLikelyRequired).map((e) => e.countryCode),
            registrationLikelyRequiredCount: evaluations.filter((e) => e.registrationLikelyRequired === true).length,
            unsupportedCountries,
        },
        evaluations,
    };
}

export function calculateLucidPackagingWeights(input = {}) {
    if (!Array.isArray(input.items) || input.items.length === 0 || input.items.length > 500) {
        throw new Error('"items" must be a non-empty array (1 to 500 SKUs/entries).');
    }

    const totalsGrams = {};
    for (const cat of Object.keys(LUCID_CATEGORIES)) {
        totalsGrams[cat] = 0;
    }

    const skuBreakdown = [];

    for (let i = 0; i < input.items.length; i += 1) {
        const item = input.items[i];
        if (!item || typeof item !== 'object') {
            throw new Error(`items[${i}] must be an object.`);
        }
        const unitsSold = item.unitsSold;
        if (typeof unitsSold !== 'number' || !Number.isInteger(unitsSold) || unitsSold < 1 || unitsSold > 100000000) {
            throw new Error(`items[${i}].unitsSold must be a positive integer.`);
        }
        const sku = typeof item.sku === 'string' && item.sku.trim() ? item.sku.trim() : `SKU-${i + 1}`;

        let components;
        if (Array.isArray(item.components) && item.components.length > 0) {
            components = item.components;
        } else if (typeof item.preset === 'string' && Object.prototype.hasOwnProperty.call(PACKAGING_PRESETS, item.preset)) {
            components = PACKAGING_PRESETS[item.preset].components;
        } else {
            throw new Error(
                `items[${i}] must provide non-empty "components" or a valid "preset" (${Object.keys(PACKAGING_PRESETS).join(', ')}).`,
            );
        }

        let skuTotalGrams = 0;
        const resolvedComponents = [];
        for (let c = 0; c < components.length; c += 1) {
            const comp = components[c];
            if (!comp || typeof comp !== 'object') {
                throw new Error(`items[${i}].components[${c}] must be an object.`);
            }
            const cat = String(comp.materialCategory || '').trim();
            if (!Object.prototype.hasOwnProperty.call(LUCID_CATEGORIES, cat)) {
                throw new Error(
                    `Invalid materialCategory "${cat}" in items[${i}]. Valid LUCID categories: ${Object.keys(LUCID_CATEGORIES).join(', ')}.`,
                );
            }
            const g = comp.unitWeightGrams;
            if (typeof g !== 'number' || !Number.isFinite(g) || g <= 0 || g > 1000000) {
                throw new Error(`items[${i}].components[${c}].unitWeightGrams must be a positive finite number.`);
            }
            const lineGrams = g * unitsSold;
            totalsGrams[cat] += lineGrams;
            skuTotalGrams += lineGrams;
            resolvedComponents.push({
                name: typeof comp.name === 'string' && comp.name.trim() ? comp.name.trim() : cat,
                materialCategory: cat,
                materialCode: typeof comp.materialCode === 'string' ? comp.materialCode.trim() : null,
                unitWeightGrams: round3(g),
                totalGrams: round3(lineGrams),
                totalKg: round3(lineGrams / 1000),
            });
        }

        skuBreakdown.push({
            sku,
            unitsSold,
            presetUsed: item.preset || null,
            totalGrams: round3(skuTotalGrams),
            totalKg: round3(skuTotalGrams / 1000),
            components: resolvedComponents,
        });
    }

    const byCategory = [];
    let grandTotalGrams = 0;
    const csvRows = ['lucid_category,lucid_label,total_grams,total_kg,total_metric_tons'];

    for (const [catKey, meta] of Object.entries(LUCID_CATEGORIES)) {
        const g = round3(totalsGrams[catKey]);
        const kg = round3(g / 1000);
        const tons = round3(kg / 1000);
        grandTotalGrams += g;
        byCategory.push({
            category: catKey,
            label: meta.label,
            totalGrams: g,
            totalKg: kg,
            totalMetricTons: tons,
        });
        if (g > 0) {
            csvRows.push(`${catKey},"${meta.label}",${g},${kg},${tons}`);
        }
    }

    // 德国完整性声明（Vollständigkeitserklärung / Declaration of Completeness）门槛校验
    const glassKg = round3(totalsGrams.glass / 1000);
    const ppkKg = round3(totalsGrams.paper_cardboard / 1000);
    const lvpKg = round3(
        (totalsGrams.plastics
            + totalsGrams.ferrous_metals
            + totalsGrams.aluminium
            + totalsGrams.beverage_cartons
            + totalsGrams.other_composite_packaging) / 1000,
    );

    const docTriggers = [];
    if (glassKg >= 80000) docTriggers.push(`Glass (${glassKg} kg >= 80,000 kg / 80t)`);
    if (ppkKg >= 50000) docTriggers.push(`Paper/Cardboard PPK (${ppkKg} kg >= 50,000 kg / 50t)`);
    if (lvpKg >= 30000) docTriggers.push(`Light Packaging LVP (${lvpKg} kg >= 30,000 kg / 30t)`);

    return {
        status: 'calculated',
        reportingStandard: 'Germany VerpackG / ZSVR LUCID 8 Material Fractions',
        grandTotal: {
            totalGrams: round3(grandTotalGrams),
            totalKg: round3(grandTotalGrams / 1000),
            totalMetricTons: round3(grandTotalGrams / 1000000),
        },
        declarationOfCompletenessCheck: {
            triggered: docTriggers.length > 0,
            glassKg,
            ppkKg,
            lvpKg,
            thresholdsKg: { glass: 80000, ppk: 50000, lvp: 30000 },
            triggeredGroups: docTriggers,
        },
        byCategory,
        skuBreakdown,
        lucidSummaryCsv: csvRows.join('\n'),
    };
}

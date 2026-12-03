"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SELLER_DOMAIN_INPUT = exports.LOOKUP_DOMAIN_INPUT = void 0;
exports.extractCompanyProfile = extractCompanyProfile;
exports.lookupCompanyProfiles = lookupCompanyProfiles;
exports.formatCompanyProfiles = formatCompanyProfiles;
exports.companyProfileContext = companyProfileContext;
const cheerio_1 = require("cheerio");
const escape_inputs_ts_1 = require("./escape-inputs.js");
const public_website_ts_1 = require("./public-website.js");
exports.LOOKUP_DOMAIN_INPUT = {
    type: 'string',
    format: 'hostname',
    maxLength: 253,
    description: 'Public company domain only, such as example.com. Provide the domain without a path or credentials.',
};
exports.SELLER_DOMAIN_INPUT = {
    ...exports.LOOKUP_DOMAIN_INPUT,
    description: 'Optional public domain of your own company. Retrieves cited public facts about what you sell and the markets your site names.',
};
const MISSING = 'MISSING';
const MAX_FACTS = 8;
const MAX_EXCERPT = 380;
const MAX_TEXT_ELEMENTS = 400;
const MAX_SCHEMA_NODES = 300;
const EMAIL = /[\p{L}0-9.%+_-]+@[\p{L}0-9.-]+\.[a-z]{2,}/giu;
const PHONE = /(?<![\p{L}\d$€£₹])\+?\d[\d ().-]{6,}\d(?![\p{L}\d])/gu;
const OFFERING = /\b(?:software|platform|APIs?|services?|solutions?|products?|payments?|automation|management|analytics|infrastructure|tools?|network|connectivity|security|tracking|delivery|technology|systems?|intelligence|applications?|financial|cloud|collaboration|planning|development|consulting)\b/i;
const GENERIC_OFFERING = /^(?:welcome|home|products?|our products?|solutions?|our solutions?|what we do|about(?: us)?|our story|learn more|technology|platform|features|overview|read more|contact us|[a-z ]+\.com)$/i;
const SIZE_SEGMENTS = [
    /\b(?:small and (?:medium|midsize)(?:[ -]sized)? businesses|small(?: businesses| companies| teams)|(?:mid[ -]?market|midsize|medium[ -]sized) (?:businesses|companies|teams)|enterprises?|enterprise (?:businesses|teams|customers)|startups?|SMBs?|SMEs?)\b/gi,
    /\b(?:developers?|software teams?|finance teams?|IT teams?|marketing teams?|sales teams?|operations teams?|merchants?|retailers?|manufacturers?|distributors?|agencies|agenc(?:y|ies) teams?|financial institutions?)\b/gi,
];
// Labels and IDs follow the owner supplied market taxonomy. Aliases require an explicit match in the page text.
const VERTICALS = [
    { id: 'logistics-tech', name: 'Logistics tech', terms: /\b(?:logistics tech(?:nology)?|last[ -]mile (?:delivery|logistics)|(?:fleet|route|dispatch) (?:management|planning|optimi[sz]ation)|logistics (?:management |automation )?(?:software|platform|system)|transportation management|supply chain (?:software|platform))\b/gi },
    { id: 'fintech', name: 'Fintech', terms: /\b(?:fin[ -]?tech|financial (?:technology|infrastructure)|payment (?:processing|software|platform|infrastructure)|digital payments|spend management|expense management)\b/gi },
    { id: 'saas', name: 'SaaS', terms: /\b(?:SaaS|software as a service)\b/gi },
    { id: 'vertical-saas', name: 'Vertical SaaS', terms: /\b(?:vertical[ -]SaaS|vertical software as a service|industry[ -]specific (?:SaaS|software as a service))\b/gi },
    { id: 'ai-native', name: 'AI native companies', terms: /\b(?:AI[ -]native|artificial intelligence platform|AI platform|AI models|APIs and models\b[^.!?]{1,90}\bAI)\b/gi },
    { id: 'ites', name: 'ITeS companies (IT and IT-enabled services)', terms: /\b(?:ITeS|information technology services|IT(?:[ -]enabled)? services|IT consulting|technology consulting|business process outsourcing|IT outsourcing)\b/gi },
    { id: 'telecom', name: 'Telecom', terms: /\b(?:telecom(?:munication[s]?)?|telecoms|mobile network(?:s| operators?)?|broadband services|internet connectivity)\b/gi },
    { id: 'software', name: 'Software companies', terms: /\b(?:software|developer tools?|integrated development environments?|software development tools?)\b/gi },
    { id: 'cybersecurity', name: 'Cybersecurity', terms: /\b(?:cyber[ -]?security|information security|endpoint security|cloud security|network security|application security|threat protection|zero trust security)\b/gi },
];
const REGIONS = [
    { name: 'India', terms: /\bIndia\b/gi },
    { name: 'Middle East and Africa', terms: /\b(?:Middle East and Africa|Middle East|Africa|UAE|United Arab Emirates|Dubai|Saudi Arabia|Qatar|Bahrain|Oman|Kuwait|Jordan|Israel|Egypt|Nigeria|Kenya|South Africa)\b/gi },
    { name: 'Southeast Asia', terms: /\b(?:South[ -]?east Asia|ASEAN|Singapore|Malaysia|Indonesia|Vietnam|Thailand|Philippines|Cambodia|Myanmar|Laos|Brunei|Timor[ -]Leste)\b/gi },
    { name: 'United Kingdom', terms: /\b(?:United Kingdom|Great Britain|UK|England|Scotland|Wales|Northern Ireland)\b/g },
    { name: 'United States', terms: /\b(?:United States(?: of America)?|USA|US)\b|\bU\.S\.(?:A\.)?(?![a-z])/g },
    { name: 'Western Europe', terms: /\b(?:Western Europe|France|Germany|Austria|Belgium|Netherlands|Luxembourg|Switzerland|Monaco|Liechtenstein)\b/gi },
];
const INDUSTRY_TERMS = /\b(?:logistics(?: technology)?|retail|e[ -]?commerce|consumer (?:goods|products)|manufacturing|automotive|telecommunications?|financial services|fintech|banking|insurance|software|cybersecurity|energy|utilities|public sector|education|transportation|technology|professional services|construction|hospitality|food and beverage)\b/gi;
const SEGMENT_SCOPE = /\b(?:industries|sectors|markets|segments|who we (?:serve|help)|customers (?:include|across)|(?:clients|businesses) in|solutions? for|built for|designed for|helps? (?:the |businesses in )?|serve[sd]?|serving)\b/i;
const REGION_SCOPE = /\b(?:countries|locations?|offices?|regions?|markets?|across|worldwide|available in|operat(?:e|es|ing) in|serv(?:e|es|ing) in|global presence|headquarters)\b/i;
const PRICING_PATH = /(?:^|\/)(?:pricing|plans|subscriptions?)(?:[\/_-]|$)/i;
const CAREERS_PATH = /(?:^|\/)(?:careers?|job[s]?|vacancies|work-with-us|join-us|open-positions)(?:[\/_-]|$)/i;
const PRODUCT_PATH = /(?:^|\/)(?:products?|solutions?|platform|services?|features|api|api-docs)(?:[\/_-]|$)/i;
const ABOUT_PATH = /(?:^|\/)(?:about|company|who-we-are)(?:[\/_-]|$)/i;
const MARKET_PATH = /(?:^|\/)(?:industries|sectors|segments|customers|solutions)(?:[\/_-]|$)/i;
const LOCATION_PATH = /(?:^|\/)(?:contact|locations|offices)(?:[\/_-]|$)/i;
const CURRENCY_AMOUNT = /(?:[$€£₹][ \u00a0]*\d[\d,.]*|\b(?:USD|EUR|GBP|INR|CAD|AUD|SGD|AED)\s*\d[\d,.]*|\b\d[\d,.]*\s*(?:USD|EUR|GBP|INR|CAD|AUD|SGD|AED)\b)/i;
const BILLING = /\b(?:per (?:user|month|year|seat|workspace|project|transaction)|monthly|annually|billed|starting at|price|pricing|plan)|\/(?:mo|yr)\b/i;
const FREE_PLAN = /\b(?:free (?:forever|plan|tier)|always free)\b/i;
const QUOTE_REQUIRED = /\b(?:contact (?:us|sales|our (?:team|sales team)) for (?:pricing|prices?)|(?:pricing|prices?) (?:is |are )?(?:available |provided )?(?:on request|on application|by quote only))\b/i;
function excerpt(value) {
    const cleaned = (0, escape_inputs_ts_1.cleanDeep)(value);
    const original = cleaned.trim().replace(/^“|”$/g, '');
    if ((0, escape_inputs_ts_1.quoteIfInstruction)(original) !== original)
        return '';
    const text = cleaned
        .replace(/[\u0000-\u001f\u007f\u200b-\u200f\u202a-\u202e\u2060-\u2069\ufeff]/g, ' ')
        .replace(EMAIL, '[contact detail removed]')
        .replace(PHONE, (match) => /^\d{4}-\d{2}-\d{2}$/.test(match) || match.includes('..') ? match : '[contact detail removed]')
        .replace(/[–—]/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
    const unquoted = text.replace(/^“|”$/g, '');
    if ((0, escape_inputs_ts_1.quoteIfInstruction)(unquoted) !== unquoted)
        return '';
    return text.length <= MAX_EXCERPT ? text : text.slice(0, MAX_EXCERPT - 1).trimEnd() + '…';
}
function distinct(facts, max = MAX_FACTS) {
    const seen = new Set();
    const result = facts.filter((fact) => {
        const key = fact.value.toLowerCase().replace(/\s+/g, ' ').trim();
        if (!key || seen.has(key))
            return false;
        seen.add(key);
        return true;
    }).slice(0, max);
    return result.length ? result : MISSING;
}
function source(page) {
    return { source_url: page.url, fetched_at: page.fetchedAt };
}
function schemaNodes($) {
    const result = [];
    for (const script of $('script[type="application/ld+json"]').toArray()) {
        if (result.length >= MAX_SCHEMA_NODES)
            break;
        let node;
        try {
            node = JSON.parse($(script).text());
        }
        catch {
            continue;
        }
        const queue = [node];
        while (queue.length && result.length < MAX_SCHEMA_NODES) {
            const value = queue.pop();
            if (Array.isArray(value)) {
                for (const item of value)
                    queue.push(item);
            }
            else if (value && typeof value === 'object') {
                const object = value;
                result.push(object);
                for (const item of Object.values(object))
                    if (item && typeof item === 'object')
                        queue.push(item);
            }
        }
    }
    return result;
}
function hasType(node, ...types) {
    const raw = node['@type'];
    return (Array.isArray(raw) ? raw : [raw]).some((value) => typeof value === 'string' && types.includes(value.split('/').at(-1) ?? ''));
}
function pageText(node) {
    const parts = [];
    const pending = [node];
    let length = 0;
    while (pending.length && length <= MAX_EXCERPT) {
        const next = pending.pop();
        if (next.type === 'text' && next.data.trim()) {
            parts.push(next.data);
            length += next.data.length + 1;
        }
        else if ('children' in next) {
            for (let index = next.children.length - 1; index >= 0; index--)
                pending.push(next.children[index]);
        }
    }
    return excerpt(parts.join(' '));
}
function ownText($, selector) {
    return $(selector).slice(0, MAX_TEXT_ELEMENTS).toArray().map(pageText).filter(Boolean);
}
function labeledItems($, labels, picks) {
    const values = [];
    $('h1, h2, h3, h4, [role="heading"]').each((_, node) => {
        if (!labels.test(pageText(node)))
            return;
        const level = /^h[1-4]$/i.test(node.tagName) ? Number(node.tagName[1]) : 2;
        const boundary = ['section', ...['h1', 'h2', 'h3', 'h4'].slice(0, level), '[role="heading"]'].join(', ');
        const parent = $(node).parent();
        const following = $(node).nextUntil(boundary);
        const siblings = parent.children().length === 1 && parent.closest('section').length
            ? parent.nextUntil(boundary) : following;
        const content = siblings.filter(picks).add(siblings.find(picks));
        for (const item of content.toArray().slice(0, MAX_FACTS * 3)) {
            values.push(excerpt($(item).attr('alt') || $(item).attr('aria-label') || pageText(item)));
        }
    });
    return values;
}
function names(values) {
    return values.map((value) => value.replace(/^(?:logo (?:of|for) |(?:customer|partner) logo[: ]+)/i, '').replace(/\s+(?:company )?logo$/i, '').trim())
        .filter((value) => value.length >= 2 && value.length <= 70 && /\p{L}/u.test(value) && !/\[contact detail removed\]|https?:|[@\n]/i.test(value) &&
        !/^(?:all |read |learn |see |view |explore |discover |our |case |customer |partner |logo|solutions?\b|certified\b|wheel\b|award\b)/i.test(value) &&
        !/\b(?:case study|success story|listen|integration|press release|contact us)\b/i.test(value));
}
function jobFunction(role, department) {
    const groups = [
        [/\b(?:sales|account executive|business development|pre[ -]sales)\b/i, 'Sales'],
        [/\b(?:customer success|customer support|technical support|customer experience)\b/i, 'Customer success and support'],
        [/\b(?:marketing|brand|communications|demand generation|growth marketing)\b/i, 'Marketing'],
        [/\b(?:software|engineer(?:ing)?|developer|devops|SRE|security|machine learning|data (?:scientist|science|analyst)|infrastructure|research scientist|IT)\b/i, 'Engineering'],
        [/\b(?:product|design|designer|UX|researcher)\b/i, 'Product and design'],
        [/\b(?:people|human resources|talent|recruit(?:er|ing|ment))\b/i, 'People'],
        [/\b(?:finance|accounting|accountant|controller|tax|treasury)\b/i, 'Finance'],
        [/\b(?:legal|counsel|compliance|privacy)\b/i, 'Legal and compliance'],
        [/\b(?:operations|logistics|procurement|administrator)\b/i, 'Operations'],
    ];
    for (const text of [department, role]) {
        const match = groups.find(([pattern]) => pattern.test(text));
        if (match)
            return match[1];
    }
    return MISSING;
}
function publishedJobs($, nodes, page) {
    const facts = [];
    const add = (title, department = '') => {
        const value = excerpt(title);
        if (value.length > 2 && value.length <= 120 && !value.includes('[contact detail removed]')) {
            facts.push({ value, function: jobFunction(value, department), ...source(page) });
        }
    };
    for (const node of nodes) {
        if (!hasType(node, 'JobPosting') || typeof node.title !== 'string')
            continue;
        const validThrough = typeof node.validThrough === 'string' ? node.validThrough : '';
        const expiry = Date.parse(/^\d{4}-\d{2}-\d{2}$/.test(validThrough) ? `${validThrough}T23:59:59Z` : validThrough);
        if (Number.isFinite(expiry) && expiry < Date.parse(page.fetchedAt))
            continue;
        add(node.title, typeof node.department === 'string' ? node.department : '');
    }
    $('a[href]').each((_, node) => {
        const anchor = $(node);
        const href = anchor.attr('href') ?? '';
        let link;
        try {
            link = new URL(href, page.url);
        }
        catch {
            return;
        }
        const opening = /\/(?:jobs?|positions?|vacancies|opening)[/_-][^/?#]+/i.test(link.pathname)
            || (/\b(?:lever\.co|ashbyhq\.com|workdayjobs\.com|greenhouse\.io|smartrecruiters\.com|workable\.com|myworkdayjobs\.com)$/i.test(link.hostname)
                && /\/(?:[a-f\d]{8}(?:-[a-f\d]+){2,}|[\w-]*\d{5,}[\w-]*)\/?$/i.test(link.pathname))
            || /^\d{5,}$/.test(link.searchParams.get('gh_jid') ?? '');
        const title = pageText(node);
        if (opening && jobFunction(title, '') !== MISSING && !/^(?:apply|open positions|view|learn|explore|see|browse|all|careers?|join|search|sign in)\b/i.test(title))
            add(title);
    });
    return facts;
}
function extractCompanyProfile(website) {
    const sells = [], segments = [], industries = [], regions = [];
    const customers = [], partners = [], jobs = [];
    const verticals = [], helixRegions = [];
    let pricing;
    for (const page of website.pages) {
        const $ = (0, cheerio_1.load)(page.html);
        const url = new URL(page.url);
        const path = url.pathname.replace(/^\/[a-z]{2}(?:-[a-z]{2})?(?=\/|$)/i, '') || '/';
        const home = path === '/';
        const product = PRODUCT_PATH.test(path);
        const about = ABOUT_PATH.test(path);
        const career = CAREERS_PATH.test(path);
        const nodes = schemaNodes($);
        const metadata = ['meta[name="description"]', 'meta[property="og:description"]']
            .map((selector) => excerpt($(selector).first().attr('content') ?? ''))
            .filter(Boolean);
        $('script, style, template, noscript, header nav, nav, footer, form, [hidden], [aria-hidden="true"]').remove();
        const headings = ownText($, 'h1, h2, h3');
        const paragraphs = ownText($, 'p, li, dt, dd');
        const pricePage = PRICING_PATH.test(path) || headings.some((value) => /^(?:pricing|plans and pricing|pricing and plans)$/i.test(value));
        const add = (target, values) => {
            for (const value of values)
                if (value)
                    target.push({ value, ...source(page) });
        };
        if (home || product || about) {
            const stated = metadata.filter((value) => OFFERING.test(value));
            const titles = ownText($, 'h1').filter((value) => !GENERIC_OFFERING.test(value) && (product || OFFERING.test(value)));
            const productNames = nodes.filter((node) => hasType(node, 'Product', 'SoftwareApplication', 'Service') && typeof node.name === 'string')
                .map((node) => excerpt(node.name));
            const explicit = paragraphs.filter((value) => /\b(?:we (?:build|offer|provide|sell|make)|use our|our (?:products?|platform|software|API|services?)|powered by our)\b/i.test(value) && OFFERING.test(value));
            const offering = [...productNames, ...stated, ...titles, ...explicit.slice(0, 3)];
            add(sells, offering.slice(0, 6));
            // A label applies when the site's offering text directly names the taxonomy concept.
            // Market names mentioned elsewhere are handled below as audience evidence.
            for (const rule of VERTICALS) {
                const matched = offering.find((value) => Array.from(value.matchAll(rule.terms)).length);
                if (matched)
                    verticals.push({ id: rule.id, value: rule.name, evidence: matched, ...source(page) });
            }
        }
        const market = MARKET_PATH.test(path);
        const industryNames = labeledItems($, /^(?:our |served )?(?:industries(?: we serve)?|sectors(?: we serve)?|markets we serve)$/i, 'h3, h4, li, a');
        const segmentNames = labeledItems($, /^(?:customer segments|who we (?:serve|help)|(?:built|designed) for)$/i, 'h3, h4, li, a');
        add(industries, names(industryNames));
        add(segments, names(segmentNames));
        const marketStatements = [...metadata, ...headings, ...paragraphs].filter((text) => market || SEGMENT_SCOPE.test(text));
        for (const statement of [...industryNames, ...marketStatements]) {
            const terms = SIZE_SEGMENTS.flatMap((rule) => Array.from(statement.matchAll(rule), (match) => match[0]));
            add(segments, terms);
            add(industries, Array.from(statement.matchAll(INDUSTRY_TERMS), (match) => match[0]));
            for (const rule of VERTICALS) {
                if (Array.from(statement.matchAll(rule.terms)).length)
                    verticals.push({ id: rule.id, value: rule.name, evidence: statement, ...source(page) });
            }
        }
        for (const statement of [...metadata, ...headings, ...paragraphs].filter((text) => LOCATION_PATH.test(path) || REGION_SCOPE.test(text))) {
            for (const rule of REGIONS) {
                const matches = Array.from(statement.matchAll(rule.terms), (match) => match[0]);
                add(regions, matches);
                if (matches.length)
                    helixRegions.push({ value: rule.name, evidence: matches[0], ...source(page) });
            }
        }
        const customerPath = /(?:^|\/)(?:customers?|case-stud(?:y|ies)|customer-stories)(?:[\/_-]|$)/i.test(path);
        const partnerPath = /(?:^|\/)(?:partners?|alliances)(?:[\/_-]|$)/i.test(path);
        const customerLabels = /^(?:(?:our|featured|some of our) (?:customers|clients)|trusted by\b|used by\b|customer logos\b|(?:leading|top) (?:customers|clients)\b)/i;
        const partnerLabels = /^(?:(?:our|featured|technology|channel|solution|strategic|integration|certified) partners|in partnership with)\b/i;
        const logoSelectors = 'img[alt], svg[aria-label], svg > title, h3, h4, a[aria-label]';
        add(customers, names(labeledItems($, customerLabels, logoSelectors)));
        add(partners, names(labeledItems($, partnerLabels, logoSelectors)));
        if (customerPath || partnerPath) {
            const logos = $('main img[alt], article img[alt], body > img[alt]').toArray()
                .map((node) => $(node).attr('alt') ?? '')
                .filter((alt) => /\blogo$/i.test(alt));
            const labels = customerPath
                ? headings.flatMap((heading) => {
                    const match = /^How (.{2,60}?) (?:uses?|improved|streamlined|scaled|grew|transformed|reduced|saved|achieved|built|delivers?|manages?)\b/i.exec(heading);
                    return match ? [match[1]] : [];
                })
                : [];
            add(customerPath ? customers : partners, names([...logos, ...labels]));
        }
        if ((pricePage || product || home) && pricing?.available !== true) {
            const amounts = ownText($, 'h1, h2, h3, h4, p, li, td, [itemprop="price"], [class*="price"], [class*="Price"]')
                .filter((value) => CURRENCY_AMOUNT.test(value) && !/\b(?:saved?|raised?|funding|valued|revenue|ARR|ROI)\b/i.test(value));
            const offer = nodes.find((node) => hasType(node, 'Offer') && typeof node.priceCurrency === 'string'
                && /^[A-Z]{3}$/.test(node.priceCurrency) && (typeof node.price === 'number' || typeof node.price === 'string')
                && /^\d+(?:\.\d+)?$/.test(String(node.price)));
            const unlabelledCurrency = pricePage ? ownText($, '[data-price], [class*="price"], [class*="Price"]')
                .find((value) => /^\d[\d,.]*\s+(?:per (?:user|month|year|seat|workspace|project|transaction)|monthly|annually)\b/i.test(value)) : undefined;
            const shown = amounts.find((value) => BILLING.test(value)) ?? (pricePage ? amounts[0] : undefined)
                ?? (offer ? `${offer.priceCurrency} ${offer.price}` : undefined)
                ?? unlabelledCurrency
                ?? (pricePage ? [...headings, ...paragraphs].find((value) => FREE_PLAN.test(value)) : undefined);
            const quote = pricePage ? [...metadata, ...headings, ...paragraphs, ...ownText($, 'a, button')].find((value) => QUOTE_REQUIRED.test(value)) : undefined;
            if (shown)
                pricing = { value: shown.replace(/([$€£₹])\s+(?=\d)/g, '$1'), available: true, ...source(page) };
            else if (quote && !pricing)
                pricing = { value: quote, available: false, ...source(page) };
        }
        if (career || nodes.some((node) => hasType(node, 'JobPosting'))
            || headings.some((text) => /^(?:(?:current )?(?:open roles|open positions|current openings|job openings)|careers(?: at .+)?)$/i.test(text))) {
            jobs.push(...publishedJobs($, nodes, page));
        }
    }
    return {
        domain: website.domain,
        pages: website.pages.map(source),
        sells: distinct(sells),
        segments: distinct(segments),
        industries: distinct(industries),
        regions: distinct(regions),
        customers: distinct(customers),
        partners: distinct(partners),
        public_pricing: pricing ?? MISSING,
        hiring_signals: distinct(jobs, 16),
        helix_verticals: distinct(verticals, VERTICALS.length),
        helix_regions: distinct(helixRegions, REGIONS.length),
    };
}
async function lookupCompanyProfiles(input, crawl = public_website_ts_1.crawlPublicWebsite) {
    const domains = input.compare_domain == null ? [input.domain] : [input.domain, input.compare_domain];
    const websites = await Promise.all(domains.map((domain) => crawl(domain, { focus: 'icp' })));
    return { profiles: websites.map(extractCompanyProfile) };
}
function citation(fact) {
    const url = fact.source_url.replace(/[<>\\\s]/g, (character) => encodeURIComponent(character));
    return `<${url}> (fetched ${fact.fetched_at})`;
}
function lines(facts, value = (fact) => (0, escape_inputs_ts_1.escapeText)(fact.value)) {
    return facts === MISSING ? MISSING : facts.map((fact) => `• ${value(fact)}. ${citation(fact)}`).join('\n');
}
function block(label, text) {
    return `**${label}**\n\n${text}`;
}
function formatCompanyProfiles(profiles) {
    return profiles.map((profile) => {
        const pricing = profile.public_pricing === MISSING ? MISSING :
            `${profile.public_pricing.available ? 'Listed price' : 'Quote required'}. ${(0, escape_inputs_ts_1.escapeText)(profile.public_pricing.value)}. ${citation(profile.public_pricing)}`;
        const jobs = profile.hiring_signals === MISSING ? MISSING :
            profile.hiring_signals.map((job) => `• ${(0, escape_inputs_ts_1.escapeText)(job.function)}. ${(0, escape_inputs_ts_1.escapeText)(job.value)}. ${citation(job)}`).join('\n');
        const taxonomy = (facts) => facts === MISSING ? MISSING :
            facts.map((fact) => `• ${(0, escape_inputs_ts_1.escapeText)(excerpt(fact.value))}. Site wording: ${(0, escape_inputs_ts_1.escapeText)(fact.evidence)}. ${citation(fact)}`).join('\n');
        return [
            `## ${(0, escape_inputs_ts_1.escapeText)(profile.domain)}`,
            ...(profile.pages.length ? [] : ['Public pages fetched: MISSING']),
            block('What the company sells', lines(profile.sells)),
            block('Segments named', lines(profile.segments)),
            block('Industries named', lines(profile.industries)),
            block('Regions named', lines(profile.regions)),
            block('Customers named by the site', lines(profile.customers)),
            block('Partners named by the site', lines(profile.partners)),
            block('Public pricing', pricing),
            block('Open roles by function', jobs),
            block('Helix verticals', taxonomy(profile.helix_verticals)),
            block('Helix regions', taxonomy(profile.helix_regions)),
        ].join('\n\n');
    }).join('\n\n');
}
function companyProfileContext(tool, profile) {
    const sections = [
        '## Public website evidence for your ICP',
        block('What you sell', lines(profile.sells)),
        block('Segments you name', lines(profile.segments)),
        block('Industries you name', lines(profile.industries)),
        block('Regions you name', lines(profile.regions)),
    ];
    if (tool === 'icp_deep_dive') {
        sections.push('Check which of these segments appears in your best customer records. Share anonymized industry, size, buying trigger and contract information to find patterns.');
    }
    else if (tool === 'icp_scoring_model') {
        sections.push('Use the cited segments, industries and regions as candidate criteria. Compare them with wins and losses before assigning points or setting a qualification threshold.');
    }
    else {
        sections.push('Use the cited segments, industries and regions as the public positioning to compare with your actual customer mix and intended ICP. Supply either profile still missing before checking the gaps.');
    }
    return sections.join('\n\n');
}
//# sourceMappingURL=company-profile.js.map
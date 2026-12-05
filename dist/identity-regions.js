"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.locationCountries = exports.COUNTRY_LABELS = void 0;
exports.locationQs = locationQs;
// Shared country/region expansion for identity constraints and peer discovery.
const COUNTRY_Q = { india: 'Q668', 'united states': 'Q30', usa: 'Q30', us: 'Q30', 'united kingdom': 'Q145', uk: 'Q145', 'saudi arabia': 'Q851', ksa: 'Q851', 'united arab emirates': 'Q878', uae: 'Q878', singapore: 'Q334', indonesia: 'Q252', nigeria: 'Q1033', kenya: 'Q114', 'south africa': 'Q258', egypt: 'Q79', germany: 'Q183', france: 'Q142', australia: 'Q408', canada: 'Q16', brazil: 'Q155', japan: 'Q17', netherlands: 'Q55', sweden: 'Q34', israel: 'Q801', spain: 'Q29', italy: 'Q38', mexico: 'Q96', malaysia: 'Q833', philippines: 'Q928', vietnam: 'Q881', ireland: 'Q27', switzerland: 'Q39', poland: 'Q36', turkey: 'Q43', qatar: 'Q846', norway: 'Q20', denmark: 'Q35', finland: 'Q33', belgium: 'Q31', austria: 'Q40', portugal: 'Q45', 'new zealand': 'Q664', 'south korea': 'Q884', estonia: 'Q191', 'great britain': 'Q145', britain: 'Q145', england: 'Q145', 'united states of america': 'Q30' };
// Round 7: region words typed as a location stand for these countries.
const EU_Q = ['Q183', 'Q142', 'Q55', 'Q29999', 'Q34', 'Q29', 'Q38', 'Q27', 'Q36', 'Q31', 'Q40', 'Q45', 'Q35', 'Q33', 'Q191', 'Q32', 'Q213', 'Q218', 'Q28', 'Q211', 'Q37', 'Q41', 'Q224', 'Q214', 'Q215', 'Q219', 'Q229', 'Q233'];
// Round 8 (red team round 5: "Western Europe", "Africa" and "Europe" found nothing): region words for lookalike locations.
const WEST_EU_Q = ['Q145', 'Q27', 'Q142', 'Q183', 'Q55', 'Q29999', 'Q31', 'Q32', 'Q39', 'Q40', 'Q29', 'Q45', 'Q38'];
const AFRICA_NAMES = { Nigeria: 'Q1033', Kenya: 'Q114', 'South Africa': 'Q258', Egypt: 'Q79', Ghana: 'Q117', Rwanda: 'Q1037', Morocco: 'Q1028', Ethiopia: 'Q115', Tanzania: 'Q924', Uganda: 'Q1036', Senegal: 'Q1041', "Côte d’Ivoire": 'Q1008', Algeria: 'Q262', Tunisia: 'Q948', Angola: 'Q916', Benin: 'Q962', Botswana: 'Q963', 'Burkina Faso': 'Q965', Burundi: 'Q967', 'Cabo Verde': 'Q1011', Cameroon: 'Q1009', 'Central African Republic': 'Q929', Chad: 'Q657', Comoros: 'Q970', 'Republic of the Congo': 'Q971', 'Democratic Republic of the Congo': 'Q974', Djibouti: 'Q977', 'Equatorial Guinea': 'Q983', Eritrea: 'Q986', Eswatini: 'Q1050', Gabon: 'Q1000', Gambia: 'Q1005', Guinea: 'Q1006', 'Guinea-Bissau': 'Q1007', Lesotho: 'Q1013', Liberia: 'Q1014', Libya: 'Q1016', Madagascar: 'Q1019', Malawi: 'Q1020', Mali: 'Q912', Mauritania: 'Q1025', Mauritius: 'Q1027', Mozambique: 'Q1029', Namibia: 'Q1030', Niger: 'Q1032', 'São Tomé and Príncipe': 'Q1039', Seychelles: 'Q1042', 'Sierra Leone': 'Q1044', Somalia: 'Q1045', 'South Sudan': 'Q958', Sudan: 'Q1049', Togo: 'Q945', Zambia: 'Q953', Zimbabwe: 'Q954' };
const AFRICA_Q = Object.values(AFRICA_NAMES);
const NORTH_AFRICA_Q = ['Q79', 'Q1028', 'Q262', 'Q948', 'Q1016', 'Q1049'];
const SEA_Q = ['Q334', 'Q252', 'Q833', 'Q928', 'Q881', 'Q869', 'Q921', 'Q424', 'Q819', 'Q836', 'Q574'];
const LATAM_Q = ['Q155', 'Q96', 'Q414', 'Q298', 'Q739', 'Q419', 'Q77'];
const APAC_Q = ['Q668', 'Q334', 'Q17', 'Q408', 'Q252', 'Q833', 'Q928', 'Q881', 'Q869', 'Q884', 'Q664', 'Q8646', 'Q148'];
const ME_Q = ['Q878', 'Q851', 'Q846', 'Q817', 'Q398', 'Q842', 'Q801', 'Q810', 'Q79', 'Q822', 'Q858', 'Q796', 'Q794', 'Q805', 'Q43', 'Q219060'];
const EAST_EU_Q = ['Q36', 'Q213', 'Q218', 'Q28', 'Q219', 'Q214', 'Q212', 'Q191', 'Q211', 'Q37', 'Q224', 'Q403'];
const REGION_Q = { europe: ['Q145', 'Q39', 'Q20', ...EU_Q], emea: ['Q145', 'Q39', 'Q20', ...EU_Q, ...ME_Q, ...AFRICA_Q], 'europe middle east and africa': ['Q145', 'Q39', 'Q20', ...EU_Q, ...ME_Q, ...AFRICA_Q], eu: EU_Q, 'european union': EU_Q, 'western europe': WEST_EU_Q, 'eastern europe': EAST_EU_Q, 'central europe': ['Q183', 'Q40', 'Q39', 'Q36', 'Q213', 'Q28', 'Q214', 'Q215'], 'central and eastern europe': EAST_EU_Q, cee: EAST_EU_Q, nordics: ['Q34', 'Q20', 'Q35', 'Q33', 'Q189'], nordic: ['Q34', 'Q20', 'Q35', 'Q33', 'Q189'], scandinavia: ['Q34', 'Q20', 'Q35'], 'north america': ['Q30', 'Q16'], americas: ['Q30', 'Q16', ...LATAM_Q], dach: ['Q183', 'Q40', 'Q39'], benelux: ['Q31', 'Q55', 'Q29999', 'Q32'], 'uk and ireland': ['Q145', 'Q27'], 'uk ireland': ['Q145', 'Q27'], 'southeast asia': ['Q334', 'Q252', 'Q833', 'Q928', 'Q881', 'Q869'], sea: ['Q334', 'Q252', 'Q833', 'Q928', 'Q881', 'Q869'], asean: ['Q334', 'Q252', 'Q833', 'Q928', 'Q881', 'Q869'], gcc: ['Q878', 'Q851', 'Q846', 'Q817', 'Q398', 'Q842'], 'middle east': ME_Q, mena: [...ME_Q, 'Q1028', 'Q262', 'Q948'], africa: AFRICA_Q, 'sub saharan africa': AFRICA_Q.filter(q => !['Q79', 'Q1028', 'Q262', 'Q948'].includes(q)), 'east africa': ['Q114', 'Q924', 'Q1036', 'Q1037', 'Q115'], 'west africa': ['Q1033', 'Q117', 'Q1041', 'Q1008'], 'north africa': ['Q79', 'Q1028', 'Q262', 'Q948'], 'latin america': LATAM_Q, latam: LATAM_Q, 'south america': LATAM_Q.filter(q => q !== 'Q96'), apac: APAC_Q, 'asia pacific': APAC_Q, asia: APAC_Q.filter(q => !['Q408', 'Q664'].includes(q)), anz: ['Q408', 'Q664'] };
// A typed location that is not exactly a country or region word ("across Western Europe", "UK & Ireland") is read by the
// country and region words it contains, longest first, as whole words.
const MORE_COUNTRIES = { Iceland: 'Q189', Luxembourg: 'Q32', Czechia: 'Q213', Romania: 'Q218', Hungary: 'Q28', Latvia: 'Q211', Lithuania: 'Q37', Greece: 'Q41', Croatia: 'Q224', Slovakia: 'Q214', Slovenia: 'Q215', Bulgaria: 'Q219', Cyprus: 'Q229', Malta: 'Q233', Ukraine: 'Q212', Serbia: 'Q403', Albania: 'Q222', Montenegro: 'Q236', 'North Macedonia': 'Q221', 'Bosnia and Herzegovina': 'Q225', Moldova: 'Q217', Belarus: 'Q184', Russia: 'Q159', Andorra: 'Q228', Monaco: 'Q235', Liechtenstein: 'Q347', 'San Marino': 'Q238', 'Vatican City': 'Q237', Georgia: 'Q230', Armenia: 'Q399', Azerbaijan: 'Q227', 'Kingdom of the Netherlands': 'Q29999', Kuwait: 'Q817', Bahrain: 'Q398', Oman: 'Q842', Jordan: 'Q810', Lebanon: 'Q822', Syria: 'Q858', Iraq: 'Q796', Iran: 'Q794', Yemen: 'Q805', Palestine: 'Q219060', Thailand: 'Q869', Brunei: 'Q921', Cambodia: 'Q424', Laos: 'Q819', Myanmar: 'Q836', 'Timor-Leste': 'Q574', Argentina: 'Q414', Chile: 'Q298', Colombia: 'Q739', Peru: 'Q419', Uruguay: 'Q77', China: 'Q148', 'Hong Kong': 'Q8646' };
const locationKey = (s) => s.toLowerCase().replace(/u\.s\.(?:a\.)?/g, 'us').replace(/u\.k\./g, 'uk').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/&/g, ' and ').replace(/[^a-z ]/g, ' ').replace(/\s+/g, ' ').trim();
for (const [name, q] of Object.entries({ ...AFRICA_NAMES, ...MORE_COUNTRIES }))
    COUNTRY_Q[locationKey(name)] = q;
exports.COUNTRY_LABELS = new Map();
for (const [name, q] of Object.entries(COUNTRY_Q))
    if (!exports.COUNTRY_LABELS.has(q))
        exports.COUNTRY_LABELS.set(q, name.replace(/\b[a-z]/g, x => x.toUpperCase()));
for (const [name, q] of Object.entries({ ...AFRICA_NAMES, ...MORE_COUNTRIES }))
    exports.COUNTRY_LABELS.set(q, name);
const EUROPE_Q = [...new Set([...REGION_Q.europe, ...EAST_EU_Q, 'Q189', 'Q222', 'Q236', 'Q221', 'Q225', 'Q217', 'Q184', 'Q159', 'Q228', 'Q235', 'Q347', 'Q238', 'Q237', 'Q230', 'Q399', 'Q227', 'Q43'])];
Object.assign(REGION_Q, { europe: EUROPE_Q, emea: [...new Set([...EUROPE_Q, ...ME_Q, ...AFRICA_Q])], 'europe middle east and africa': [...new Set([...EUROPE_Q, ...ME_Q, ...AFRICA_Q])], 'north africa': NORTH_AFRICA_Q, 'sub saharan africa': AFRICA_Q.filter(q => !NORTH_AFRICA_Q.includes(q)), mena: [...new Set([...ME_Q, ...NORTH_AFRICA_Q])], 'southeast asia': SEA_Q, 'south east asia': SEA_Q, sea: SEA_Q, asean: SEA_Q });
const LOC_KEYS = [...Object.keys(REGION_Q), ...Object.keys(COUNTRY_Q)].sort((x, y) => y.length - x.length);
function locationQs(l) {
    const k = locationKey(l);
    if (COUNTRY_Q[k])
        return [COUNTRY_Q[k]];
    if (REGION_Q[k])
        return [...new Set(REGION_Q[k])];
    let rest = ` ${k} `;
    const out = [];
    for (const key of LOC_KEYS)
        if (rest.includes(` ${key} `)) {
            out.push(...(REGION_Q[key] || [COUNTRY_Q[key]]));
            rest = rest.replace(` ${key} `, ' ');
        }
    return [...new Set(out)];
}
const locationCountries = (l) => locationQs(l).map(q => exports.COUNTRY_LABELS.get(q) || q);
exports.locationCountries = locationCountries;
//# sourceMappingURL=identity-regions.js.map
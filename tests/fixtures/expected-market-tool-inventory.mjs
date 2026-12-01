import { readFileSync } from 'node:fs';

const descriptions = JSON.parse(readFileSync(new URL('./market-sizing-descriptions.json', import.meta.url), 'utf8'));

export function withMarketSizingDescriptions(inventory) {
  const expected = structuredClone(inventory);
  const market = expected.tools.find(tool => tool.name === 'tam_sam_som_calculator');
  market.description = descriptions.description;
  market.inputSchema.properties.icp_percentage.description = descriptions.icp_percentage;
  market.inputSchema.properties.year1_market_share_target.description = descriptions.year1_market_share_target;
  return expected;
}

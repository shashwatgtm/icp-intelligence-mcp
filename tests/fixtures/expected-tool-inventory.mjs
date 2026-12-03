import { readFileSync } from 'node:fs';

const descriptions = JSON.parse(readFileSync(new URL('./market-sizing-descriptions.json', import.meta.url), 'utf8'));

export function withInputDescriptions(inventory) {
  const expected = structuredClone(inventory);
  const market = expected.tools.find(tool => tool.name === 'tam_sam_som_calculator');
  market.description = descriptions.description;
  market.inputSchema.properties.icp_percentage.description = descriptions.icp_percentage;
  market.inputSchema.properties.year1_market_share_target.description = descriptions.year1_market_share_target;
  const scoring = expected.tools.find(tool => tool.name === 'icp_scoring_model');
  scoring.description = JSON.parse(readFileSync(new URL('./scoring-description.json', import.meta.url), 'utf8'));
  return expected;
}

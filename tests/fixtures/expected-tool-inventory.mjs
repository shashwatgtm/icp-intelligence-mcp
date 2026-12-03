import { readFileSync } from 'node:fs';

const read = url => JSON.parse(readFileSync(new URL(url, import.meta.url), 'utf8'));

export function expectedToolInventory() {
  const { result } = read('../../docs/live-tools-list-20261201.json');
  const approved = read('./market-sizing-descriptions.json');
  const market = result.tools.find(tool => tool.name === 'tam_sam_som_calculator');
  market.description = approved.description;
  market.inputSchema.properties.icp_percentage.description = approved.icp_percentage;
  market.inputSchema.properties.year1_market_share_target.description = approved.year1_market_share_target;
  const scoring = result.tools.find(tool => tool.name === 'icp_scoring_model');
  scoring.description = read('./scoring-description.json');
  return result;
}

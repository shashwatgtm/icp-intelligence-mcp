import { readerLabel } from './text-signals.ts';

type InputSchema = {
  type?: string;
  required?: readonly string[];
  properties?: Record<string, InputSchema>;
  items?: InputSchema;
  minItems?: number;
};

const supply: Record<string, string> = {
  average_contract_value: 'the annual contract value in US dollars',
  total_potential_companies: 'the number of companies that could buy what you sell',
  as_of: 'the date of the assessment with year, month and day',
  target_close_date: 'the agreed close date with year, month and day',
  focus_phase: 'the step you want to see, or choose all for the full framework',
  cta_goal: 'the action you want readers to take',
  proof_points: 'verified results or examples that support the sales claim',
};

export function isMissing(value: unknown): boolean {
  return value == null || (typeof value === 'string' && value.trim() === '');
}

export function missingInput(path: string, instruction?: string): string {
  const label = path.split('.').map(part => /^\d+$/.test(part) ? `entry ${Number(part) + 1}` : readerLabel(part)).join(' ');
  const defaultInstruction = /^(?:your|how) /.test(label) ? label : `the ${label}`;
  return `MISSING: ${label}\nSupply ${instruction ?? supply[path] ?? defaultInstruction}.`;
}

export function requiredInputMessages(
  value: unknown, schema: InputSchema, path = '',
): string[] {
  if (Array.isArray(value)) {
    const items = schema.items;
    return items ? value.flatMap((entry, index) => requiredInputMessages(entry, items, `${path}.${index}`)) : [];
  }
  if (value != null && typeof value !== 'object') return [];
  const input = (value ?? {}) as Record<string, unknown>;
  const messages: string[] = [];
  for (const [field, property] of Object.entries(schema.properties ?? {})) {
    const fieldPath = path ? `${path}.${field}` : field;
    const entry = Object.prototype.hasOwnProperty.call(input, field) ? input[field] : undefined;
    if (schema.required?.includes(field) && (isMissing(entry) || (Array.isArray(entry) && property.minItems && entry.length === 0))) {
      messages.push(missingInput(fieldPath));
    } else if (entry != null) {
      messages.push(...requiredInputMessages(entry, property, fieldPath));
    }
  }
  return messages;
}

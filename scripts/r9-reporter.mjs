// Compact local receipts: no full response bodies, secrets or external fixtures.
export default async function* report(events) {
  for await (const event of events) {
    if (event.type === 'test:pass' || event.type === 'test:fail') yield JSON.stringify({ type: event.type, name: event.data.name, skip: !!event.data.skip }) + '\n';
  }
}

export default async function* report(events) {
  for await (const event of events) {
    if (event.type === 'test:fail') yield JSON.stringify({ type: 'failure', name: event.data.name, message: event.data.details?.error?.message, stack: event.data.details?.error?.stack }) + '\n';
    if (event.type === 'test:summary') yield JSON.stringify({ type: 'summary', ...event.data }) + '\n';
  }
}

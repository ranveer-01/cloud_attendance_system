export function awsAdapter(service, methods) {
  return Object.fromEntries(methods.map(method => [
    method,
    async () => { throw new Error(`AWS ${service}.${method} is scheduled for Phase 2. Set VITE_DATA_PROVIDER=LOCAL to use the demo.`) },
  ]))
}

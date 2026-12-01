import { basePath } from '@/lib/basePath';

let workerStarted: Promise<void> | undefined;

async function startWorker() {
  const [{ setupWorker }, { handlers }] = await Promise.all([
    import(/* turbopackOptional: true */ 'msw/browser'),
    import('@/mocks/handlers'),
  ]);
  await setupWorker(...handlers).start({
    serviceWorker: { url: `${basePath}/mockServiceWorker.js` },
    onUnhandledFrame: 'bypass',
    quiet: true,
  });
}

export function ensureMockApi() {
  workerStarted ??= startWorker().catch((error: unknown) => {
    workerStarted = undefined;
    throw error;
  });
  return workerStarted;
}

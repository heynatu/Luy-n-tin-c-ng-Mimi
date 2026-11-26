export function ensureWritableFetch(target: object): void {
  try {
    const ownDesc = Object.getOwnPropertyDescriptor(target, 'fetch');
    const proto = Object.getPrototypeOf(target);
    const protoDesc = !ownDesc && proto ? Object.getOwnPropertyDescriptor(proto, 'fetch') : undefined;
    const targetDesc = ownDesc ?? protoDesc;

    if (targetDesc && targetDesc.get && !targetDesc.set) {
      if (ownDesc && !ownDesc.configurable) {
        return;
      }
      const originalGet = targetDesc.get;
      let overriddenFetch: unknown;
      Object.defineProperty(target, 'fetch', {
        configurable: true,
        enumerable: targetDesc.enumerable ?? true,
        get() {
          return overriddenFetch !== undefined ? overriddenFetch : originalGet.call(target);
        },
        set(nextFetch: unknown) {
          overriddenFetch = nextFetch;
        },
      });
    }
  } catch {
    // Ignore if environment forbids redefining fetch
  }
}

export function isExtensionScriptError(filename?: string, message?: string): boolean {
  if (
    typeof filename === 'string' &&
    (filename.startsWith('chrome-extension://') ||
      filename.startsWith('moz-extension://') ||
      filename.startsWith('safari-extension://'))
  ) {
    return true;
  }
  if (typeof message === 'string' && message.includes('chrome-extension://')) {
    return true;
  }
  return false;
}

export function installExtensionErrorGuard(): void {
  if (typeof window === 'undefined') return;
  ensureWritableFetch(window);
  window.addEventListener(
    'error',
    (event: ErrorEvent) => {
      if (isExtensionScriptError(event.filename, event.message)) {
        event.preventDefault();
        event.stopImmediatePropagation();
      }
    },
    true,
  );
}

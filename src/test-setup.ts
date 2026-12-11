// Polyfills para jsdom: GSAP, Lenis y los observadores los necesitan en las pruebas.
if (typeof window.matchMedia !== 'function') {
  window.matchMedia = (query: string): MediaQueryList =>
    ({
      matches: false,
      media: query,
      onchange: null,
      addListener: () => undefined,
      removeListener: () => undefined,
      addEventListener: () => undefined,
      removeEventListener: () => undefined,
      dispatchEvent: () => false
    }) as MediaQueryList;
}

class NoopObserver {
  observe(): void {}
  unobserve(): void {}
  disconnect(): void {}
  takeRecords(): [] {
    return [];
  }
}

const globals = globalThis as Record<string, unknown>;
globals['IntersectionObserver'] ??= NoopObserver;
globals['ResizeObserver'] ??= NoopObserver;

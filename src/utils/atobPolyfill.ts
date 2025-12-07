export function atobPolyfill(base64Data: string): string {
  // Use globalThis.atob if available (react-native JS environment may not have it)
  if (typeof (globalThis as any).atob === 'function') {
    return (globalThis as any).atob(base64Data);
  }

  // Fallback to Buffer (NodeJS / metro) for binary conversions
  try {
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    const Buffer = require('buffer').Buffer;
    return Buffer.from(base64Data, 'base64').toString('binary');
  } catch (e) {
    throw new Error('No atob available and Buffer fallback failed');
  }
}

export default atobPolyfill;

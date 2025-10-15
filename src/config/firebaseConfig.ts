export const db = {
  runTransaction: async <T>(fn: (tx: unknown) => Promise<T>) => fn({}),
} as unknown as {
  runTransaction: <T>(fn: (tx: unknown) => Promise<T>) => Promise<T>;
};

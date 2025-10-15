export async function createDocument<T>(collectionName: string, data: T, id?: string): Promise<T & { id: string }> {
  return { ...(data as any), id: id ?? "mock-id" };
}

export async function deleteDocumentsByFieldValues(
  collectionName: string,
  fieldName: string,
  values: string[],
  transaction: unknown
): Promise<number> {
  return 0;
}

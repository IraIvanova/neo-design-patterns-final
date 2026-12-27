export async function readFile(path: string): Promise<string> {
  const response = await fetch(path);

  if (!response.ok) {
    throw new Error(`Failed to load résumé (HTTP ${response.status})`);
  }

  return response.text();
}

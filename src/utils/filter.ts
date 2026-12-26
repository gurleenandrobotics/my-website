export type SearchEntry = { title: string; href: string; terms?: string };
const normalize = (value: string) =>
    value
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase()
        .replace(/[^\p{L}\p{N}]+/gu, ' ');
export function matches(entry: SearchEntry, query: string) {
    const text = normalize(entry.title + ' ' + (entry.terms ?? ''));
    return normalize(query)
        .trim()
        .split(/\s+/)
        .every((word) => text.includes(word));
}

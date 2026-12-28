// Sync codes are 16 Crockford Base32 characters (80 random bits) created by the server.
const codePattern = /^[0-9A-HJKMNP-TV-Z]{16}$/;

export const syncCodeLength = 16;

const typedCharacters = (text: string) => text.normalize('NFKC').toUpperCase().replace(/[^0-9A-Z]/g, '')
  .replaceAll('O', '0').replace(/[IL]/g, '1').slice(0, syncCodeLength);

// The input's text while a code is typed: capitals, and a dash once a new group of four begins, so that
// deleting never meets a dash that comes back.
export const typeSyncCode = (text: string): string => formatSyncCode(typedCharacters(text));
export const typedLength = (text: string): number => typedCharacters(text).length;

// Accepts what a player types or pastes: any case, spaces and dashes, O for 0, I or L for 1.
export function normalizeSyncCode(text: unknown): string | null {
  if (typeof text !== 'string') return null;
  const code = text.replace(/[\s\-‐-―－]/g, '').toUpperCase().replaceAll('O', '0').replace(/[IL]/g, '1');
  return codePattern.test(code) ? code : null;
}

export const formatSyncCode = (code: string): string => code.match(/.{1,4}/g)?.join('-') ?? '';

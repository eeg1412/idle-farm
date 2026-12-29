// Loaded by `node --import` before every test file: modules that read text expect the language pack ready.
import { initI18n, loadTextGroup } from '../src/i18n/index.ts';

await initI18n({ storage: undefined, languages: ['zh-CN'] });
await loadTextGroup('games');

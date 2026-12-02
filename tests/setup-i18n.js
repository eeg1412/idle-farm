// Loaded by `node --import` before every test file: modules that read text expect the language pack ready.
import { initI18n } from '../src/i18n/index.js';

await initI18n({ storage: undefined, languages: ['zh-CN'] });

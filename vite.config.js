import { defineConfig } from 'vite';

const developmentBuildMode = 'development-tools';

function localeForModule(id) {
  return id?.replaceAll('\\', '/').split('?')[0].match(/\/src\/locales\/([^/]+)\//)?.[1];
}

function staticChunks(bundle, roots) {
  const chunks = new Set();
  function visit(name) {
    const chunk = bundle[name];
    if (chunk?.type !== 'chunk' || chunks.has(name)) return;
    chunks.add(name);
    chunk.imports.forEach(visit);
  }
  roots.forEach(visit);
  return chunks;
}

export default defineConfig(({ command, mode, isPreview }) => ({
  base: './',
  build: { target: 'es2022' },
  define: {
    __DEV_TEST_MODE__: JSON.stringify(
      (command === 'serve' && !isPreview && mode === 'development') ||
      (command === 'build' && mode === developmentBuildMode),
    ),
  },
  plugins: [mode !== developmentBuildMode && {
    name: 'exclude-development-tools',
    apply: 'build',
    generateBundle(_options, bundle) {
      const devModules = ['/src/game/development-tools.js', '/src/view/estate-development-panel.js'];
      const devEntries = ['grantDevelopmentTools', 'development-settings-title', 'idle-farm-development',
        'estate-development-test-button', 'playDevelopmentManagerAction', 'developmentManagerActionScroll',
        'cancelDevelopmentManagerActions'];
      for (const output of Object.values(bundle)) {
        if (output.type !== 'chunk') continue;
        const includesModule = Object.keys(output.modules).some((id) => {
          const file = id.replaceAll('\\', '/').split('?')[0];
          return devModules.some((module) => file.endsWith(module));
        });
        const includesEntry = devEntries.some((marker) => output.code.includes(marker));
        if (includesModule || includesEntry) this.error('正式构建不能包含开发测试入口或奖励模块。');
      }
    },
  }, {
    name: 'offline-locale-chunks',
    apply: 'build',
    generateBundle(_options, bundle) {
      // Keep the application entry, non-language entry points, the zh-CN fallback,
      // and their static dependencies in the existing precache classification.
      const requiredRoots = [];
      const localeRoots = new Map();
      for (const chunk of Object.values(bundle)) {
        if (chunk.type !== 'chunk') continue;
        const facadeLocale = localeForModule(chunk.facadeModuleId);
        const locales = new Set([...Object.keys(chunk.modules).map(localeForModule), facadeLocale]);
        if (chunk.isEntry || (chunk.isDynamicEntry && !facadeLocale) || locales.has('zh-CN')) {
          requiredRoots.push(chunk.fileName);
        }
        for (const code of locales) {
          if (!code || code === 'zh-CN') continue;
          if (!localeRoots.has(code)) localeRoots.set(code, []);
          localeRoots.get(code).push(chunk.fileName);
        }
      }

      const required = staticChunks(bundle, requiredRoots);
      const localeChunks = Object.fromEntries([...localeRoots.keys()].sort().map((code) => {
        const chunks = staticChunks(bundle, localeRoots.get(code));
        return [code, [...chunks].filter((name) => !required.has(name)).sort()];
      }));
      this.emitFile({
        type: 'asset',
        fileName: '.vite/offline-locale-chunks.json',
        source: JSON.stringify(localeChunks),
      });
    },
  }],
}));

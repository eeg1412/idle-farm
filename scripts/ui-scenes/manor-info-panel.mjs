// scripts/ui-scenes/manor-info-panel.mjs
// 审查方案 A 左上角庄园信息面板：初始态、极限超大数值（987.65AA / 999.99K / 888.88B + 满权重长名）、横竖屏切换
export default async function (ui) {
  // 1. 初始常规数值态（3,000 / 0 / 0）
  await ui.open('#/farm');
  await ui.wait(400);
  await ui.shot('01-default');

  // 2. 写入极限未来大数字（AA / B / T 级）与满权重长名称，确保首存已落盘后再经真实读档流程重新加载验证
  await ui.wait(600);
  const patched = await ui.page.evaluate(async () => {
    const dbNames = ['idle-farm-v7-development', 'idle-farm-v7'];
    let updated = 0;
    for (let attempt = 0; attempt < 15 && updated === 0; attempt += 1) {
      for (const dbName of dbNames) {
        const db = await new Promise((resolve) => {
          const req = indexedDB.open(dbName);
          req.onsuccess = () => resolve(req.result);
          req.onerror = () => resolve(null);
        });
        if (!db || !db.objectStoreNames.contains('records')) {
          db?.close();
          continue;
        }
        updated += await new Promise((resolve) => {
          let count = 0;
          const tx = db.transaction('records', 'readwrite');
          const store = tx.objectStore('records');
          const cursorReq = store.openCursor();
          cursorReq.onsuccess = () => {
            const cursor = cursorReq.result;
            if (!cursor) return;
            const rec = cursor.value;
            if (rec && typeof rec === 'object') {
              const target = rec.world ?? rec;
              if ('coins' in target) {
                target.coins = '987654321987654321';      // 987.65AA -> compactLabel 自动缩小数/缩字
                target.capsules = '99999999999';          // 99.99B -> 极端测试窄胶囊严格缩字
                target.decorationShells = '888888888888'; // 888.88B
                target.manorProfile = {
                  ...(target.manorProfile ?? {}),
                  completed: true,
                  estateName: '阳光海风大庄园物语',        // 权重 18（9 全角）
                  ownerName: '星野瑞洛小庄主',             // 权重 14（7 全角）
                };
                cursor.update(rec);
                count += 1;
              }
            }
            cursor.continue();
          };
          tx.oncomplete = () => { db.close(); resolve(count); };
          tx.onerror = () => { db.close(); resolve(0); };
        });
      }
      if (updated === 0) await new Promise((r) => setTimeout(r, 200));
    }
    return updated;
  });
  if (!patched) throw new Error('Failed to patch IndexedDB save for extreme-big HUD shot');
  await ui.page.reload({ waitUntil: 'domcontentloaded' });
  await ui.wait(1000);
  await ui.settle();
  await ui.shot('02-extreme-big');

  // 3. 运行中横竖屏切换
  await ui.rotate();
  await ui.wait(400);
  await ui.shot('03-extreme-rotated');
  await ui.rotate();
  await ui.wait(250);
}

const roles = { orders: '12_订单管理', commerce: '14_商业管理' };
const genders = { female: '女', male: '男' };
const expressions = { smile: '微笑', happy: '高兴', angry: '生气', sad: '不高兴' };

export function managerPortraitSource(role, gender, expression) {
  const directory = roles[role];
  const name = directory.split('_')[1];
  return `docs/Pixel-Characters-Complete-Pack/立绘/${directory}/${name}_${genders[gender]}_${expressions[expression]}.png`;
}

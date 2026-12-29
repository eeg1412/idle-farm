import { t, tList } from '../i18n/index.ts';
import { characterHelpCopy } from './manager-help-text.ts';

export function roboticLine(line) {
  return line?.text ? { ...line, text: t('dialogue.robot.guided', { text: line.text }) } : line;
}

// Reads as a string array (index, length, iteration, array methods); every read takes the current language's list.
function localizedList(key) {
  return new Proxy([], {
    get(_, property) {
      const list = tList(key);
      const value = Reflect.get(list, property);
      return typeof value === 'function' ? value.bind(list) : value;
    },
    has: (_, property) => Reflect.has(tList(key), property),
    ownKeys: () => Reflect.ownKeys(tList(key)),
    getOwnPropertyDescriptor(_, property) {
      const list = tList(key);
      if (property === 'length') return { value: list.length, writable: true, enumerable: false, configurable: false };
      const descriptor = Reflect.getOwnPropertyDescriptor(list, property);
      return descriptor && { ...descriptor, configurable: true };
    },
  });
}

export const robotTaskPageLines = localizedList('dialogue.robot.taskPage');

const managerRoles = ['robot', 'tasks', 'estate', 'livestock', 'field', 'mine', 'fish', 'processing', 'refining',
  'warehouse', 'research', 'orders', 'merchant', 'construction', 'commerce', 'entertainment', 'house'];

// One appearance: name and bio from managers.*, lines from dialogue.*; every read takes the current language.
function appearance(role, gender) {
  const profile = 'managers.roles.' + role + '.' + gender + '.';
  const lines = 'dialogue.' + role + '.' + gender + '.';
  return {
    get name() { return t(profile + 'name'); },
    get bio() { return t(profile + 'bio'); },
    get returnPrompts() { return tList(lines + 'returnPrompts'); },
    get hello() { return tList(lines + 'hello'); },
    get thanks() { return tList(lines + 'thanks'); },
    get wantedThanks() { return tList(lines + 'wantedThanks'); },
    get return() { return t(lines + 'return'); },
    get received() { return t(lines + 'received'); },
    ...(characterHelpCopy[role] ? { help: characterHelpCopy[role][gender] } : {}),
  };
}

// Lines and bios follow the two character designs supplied for each role.
export const managerCharacters = Object.fromEntries(managerRoles.map((role) => [role, {
  get title() { return t('managers.roles.' + role + '.title'); },
  female: appearance(role, 'female'),
  male: appearance(role, 'male'),
}]));

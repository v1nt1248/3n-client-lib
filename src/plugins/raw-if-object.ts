import { markRaw } from 'vue';

export function rawIfObject<T>(value: T): T {
  return value && typeof value === 'object' ? markRaw(value) : value;
}

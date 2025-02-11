import { Preferences } from "@capacitor/preferences";

export class StorageService {
  static async setItem<T = unknown>(key: string, value: T): Promise<void> {
    await Preferences.set({
      key,
      value: JSON.stringify(value),
    });
  }

  static async getItem<T = unknown>(key: string): Promise<T | null> {
    const result = await Preferences.get({ key });
    return result.value && result.value !== "undefined"
      ? (JSON.parse(result.value) as T)
      : null;
  }

  static async removeItem(key: string): Promise<void> {
    await Preferences.remove({ key });
  }

  static async clear(): Promise<void> {
    await Preferences.clear();
  }
}

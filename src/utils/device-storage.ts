import type { App } from 'obsidian';

//////////////
//////////////

let boundApp: App | null = null;

const DEVICE_SETTINGS_CHANGED_EVENT = 'au-device-settings-changed';

/**
 * Bind Obsidian `App` once in `Plugin.onload` before any device-local reads.
 */
export function bindDeviceStorageApp(app: App): void {
	boundApp = app;
}

/**
 * Returns the App bound for vault-scoped localStorage.
 */
export function getBoundDeviceStorageApp(): App {
	if (!boundApp) {
		throw new Error('bindDeviceStorageApp(app) must run in Plugin.onload before device storage is used');
	}
	return boundApp;
}

/**
 * Builds a vault-unique key from a caller-supplied prefix and suffix.
 */
export function deviceStorageKey(storagePrefix: string, storageSuffix: string): string {
	return `${storagePrefix}${storageSuffix}`;
}

/**
 * Writes a string or boolean to vault-scoped localStorage and notifies same-tab listeners.
 */
export function saveDeviceLocal(storagePrefix: string, storageSuffix: string, value: string | boolean): void {
	const app = getBoundDeviceStorageApp();
	const key = deviceStorageKey(storagePrefix, storageSuffix);
	app.saveLocalStorage(key, String(value));
	window.dispatchEvent(new CustomEvent(DEVICE_SETTINGS_CHANGED_EVENT, { detail: { key } }));
}

/**
 * Reads vault-scoped localStorage.
 */
export function loadDeviceLocal(storagePrefix: string, storageSuffix: string): string | null {
	const app = getBoundDeviceStorageApp();
	const raw = app.loadLocalStorage(deviceStorageKey(storagePrefix, storageSuffix));
	if (raw === null || raw === undefined || raw === '') return null;
	return String(raw);
}

/**
 * Removes a vault-scoped localStorage key.
 */
export function deleteDeviceLocal(storagePrefix: string, storageSuffix: string): void {
	const app = getBoundDeviceStorageApp();
	const key = deviceStorageKey(storagePrefix, storageSuffix);
	app.saveLocalStorage(key, null);
	window.dispatchEvent(new CustomEvent(DEVICE_SETTINGS_CHANGED_EVENT, { detail: { key } }));
}

export interface DeviceSettingsStoreOptions<T extends Record<string, unknown>> {
	app: App;
	storageKey: string;
	defaults: T;
	migrate?: (raw: Record<string, unknown>) => T;
}

/**
 * Versioned JSON blob for per-device settings. Same-tab updates emit `au-device-settings-changed`.
 */
export function createDeviceSettingsStore<T extends Record<string, unknown>>(
	options: DeviceSettingsStoreOptions<T>,
): {
	read: () => T;
	patch: (partial: Partial<T>) => T;
	subscribe: (onChange: () => void) => () => void;
} {
	bindDeviceStorageApp(options.app);

	const read = (): T => {
		const rawText = options.app.loadLocalStorage(options.storageKey);
		if (!rawText || rawText === 'true' || rawText === 'false') {
			return { ...options.defaults };
		}
		try {
			const parsed = JSON.parse(String(rawText)) as Record<string, unknown>;
			if (options.migrate) return options.migrate(parsed);
			return { ...options.defaults, ...parsed };
		} catch {
			return { ...options.defaults };
		}
	};

	const patch = (partial: Partial<T>): T => {
		const next = { ...read(), ...partial };
		options.app.saveLocalStorage(options.storageKey, JSON.stringify(next));
		window.dispatchEvent(
			new CustomEvent(DEVICE_SETTINGS_CHANGED_EVENT, { detail: { key: options.storageKey } }),
		);
		return next;
	};

	const subscribe = (onChange: () => void): (() => void) => {
		const handler = (event: Event): void => {
			const custom = event as CustomEvent<{ key?: string }>;
			if (custom.detail?.key && custom.detail.key !== options.storageKey) return;
			onChange();
		};
		window.addEventListener(DEVICE_SETTINGS_CHANGED_EVENT, handler);
		return () => window.removeEventListener(DEVICE_SETTINGS_CHANGED_EVENT, handler);
	};

	return { read, patch, subscribe };
}

export { DEVICE_SETTINGS_CHANGED_EVENT };

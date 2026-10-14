import { bindDeviceStorageApp, createDeviceSettingsStore } from '../src/utils/device-storage';

function fakeApp(store: Record<string, string | null> = {}) {
	return {
		loadLocalStorage: (key: string) => store[key] ?? null,
		saveLocalStorage: (key: string, value: string | null) => {
			store[key] = value;
		},
	} as never;
}

describe('createDeviceSettingsStore', () => {
	it('round-trips a JSON blob through App localStorage', () => {
		const memory: Record<string, string | null> = {};
		const app = fakeApp(memory);
		bindDeviceStorageApp(app);
		const store = createDeviceSettingsStore({
			app,
			storageKey: 'au-file-sync-device-settings_v1',
			defaults: { deviceName: 'Mac', verboseLogging: false },
		});
		store.patch({ deviceName: 'iPad' });
		expect(store.read().deviceName).toBe('iPad');
		expect(JSON.parse(memory['au-file-sync-device-settings_v1'] as string).deviceName).toBe('iPad');
	});
});

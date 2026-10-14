import { migrateSettings } from '../src/utils/migrate-settings';

describe('migrateSettings', () => {
	it('returns defaults for null loadData', () => {
		const defaults = { settingsVersion: 1, debounceSeconds: 5 };
		expect(migrateSettings([], null, defaults)).toEqual(defaults);
	});

	it('runs the chain then fills defaults', () => {
		const result = migrateSettings(
			[
				(raw) => {
					if (!raw.settingsVersion) return { ...raw, settingsVersion: 1 };
					return raw as { settingsVersion: number };
				},
			],
			{ debounceSeconds: 10 },
			{ settingsVersion: 1, debounceSeconds: 5 },
		);
		expect(result).toEqual({ settingsVersion: 1, debounceSeconds: 10 });
	});
});

//////////////
//////////////

export type SettingsMigration<TSettings extends Record<string, unknown>> = (
	raw: Record<string, unknown>,
) => TSettings;

/**
 * Runs a plugin-owned migration chain. Each plugin still owns its version files.
 */
export function migrateSettings<TSettings extends Record<string, unknown>>(
	chain: SettingsMigration<TSettings>[],
	data: unknown,
	defaults: TSettings,
): TSettings {
	if (data === null || data === undefined || typeof data !== 'object') {
		return { ...defaults };
	}
	let current: Record<string, unknown> = { ...(data as Record<string, unknown>) };
	for (const migrateStep of chain) {
		current = migrateStep(current);
	}
	return { ...defaults, ...current } as TSettings;
}

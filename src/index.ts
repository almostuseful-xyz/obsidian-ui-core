import './styles/settings.scss';

//////////////
//////////////

export { TwoWayToggleSetting } from './settings/two-way-toggle-setting';
export { ThreeWayToggleSetting } from './settings/three-way-toggle-setting';
export type { ThreeWayToggleOption } from './settings/three-way-toggle-setting';
export { ToggleAccordionSetting } from './settings/toggle-accordion-setting';
export {
	createCollapsibleControlsSection,
	createCollapsibleSectionContent,
} from './settings/collapsible-controls-section';
export type { CollapsibleControlsSectionProps } from './settings/collapsible-controls-section';

export { ConfirmationModal, askConfirmation } from './modals/confirmation-modal';
export type { ConfirmationModalOptions } from './modals/confirmation-modal';

export {
	createNoticeTemplate,
	launchPersistentNotice,
	createNoticeBodyCtaRow,
	createNoticeBodyCtaButton,
	createNoticeInlineQuote,
	createNoticeCtaBar,
} from './notices/notice-components';
export type { NoticeTemplate, CreateNoticeTemplateOptions, CreateNoticeCtaBarProps } from './notices/notice-components';

export { createSupportButtonSet } from './buttons/support-button-set';
export type { CreateSupportButtonSetProps, SupportLink } from './buttons/support-button-set';

export {
	bindDeviceStorageApp,
	getBoundDeviceStorageApp,
	deviceStorageKey,
	saveDeviceLocal,
	loadDeviceLocal,
	deleteDeviceLocal,
	createDeviceSettingsStore,
	DEVICE_SETTINGS_CHANGED_EVENT,
} from './utils/device-storage';
export type { DeviceSettingsStoreOptions } from './utils/device-storage';

export { singleOrPlural, isRootPath, sanitizeFileFolderName, sanitizeRelativePath } from './utils/filename';
export { migrateSettings } from './utils/migrate-settings';
export type { SettingsMigration } from './utils/migrate-settings';

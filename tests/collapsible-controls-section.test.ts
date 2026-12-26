import { createCollapsibleControlsSection } from '../src/settings/collapsible-controls-section';

describe('createCollapsibleControlsSection', () => {
	it('renders the header directly as a Setting without a nested setting-item', () => {
		const root = document.createElement('div');
		const { wrapperEl, contentEl } = createCollapsibleControlsSection({
			containerEl: root,
			heading: 'Cloud provider',
			description: 'Full Dropbox access.',
		});

		const sectionEl = wrapperEl.querySelector('.au_controls-section');
		expect(sectionEl).not.toBeNull();

		const headerEl = sectionEl?.querySelector(':scope > .au_controls-header.au_controls-header--clickable.setting-item');
		expect(headerEl).not.toBeNull();
		expect(headerEl?.querySelector('.setting-item')).toBeNull();
		expect(headerEl?.getAttribute('aria-expanded')).toBe('true');

		const collapseEl = sectionEl?.querySelector(':scope > .au_controls-collapse');
		const innerEl = collapseEl?.querySelector(':scope > .au_controls-collapse-inner');
		expect(innerEl?.firstElementChild).toBe(contentEl);
		expect(contentEl.classList.contains('au_controls-content')).toBe(true);
	});

	it('toggles expanded state on click and keyboard activation', () => {
		const root = document.createElement('div');
		const { wrapperEl } = createCollapsibleControlsSection({
			containerEl: root,
			heading: 'Troubleshooting',
			isExpanded: false,
		});

		const headerEl = wrapperEl.querySelector<HTMLElement>('.au_controls-header--clickable');
		expect(headerEl).not.toBeNull();
		expect(wrapperEl.classList.contains('au_expanded')).toBe(false);
		expect(headerEl?.getAttribute('aria-expanded')).toBe('false');

		headerEl?.click();
		expect(wrapperEl.classList.contains('au_expanded')).toBe(true);
		expect(headerEl?.getAttribute('aria-expanded')).toBe('true');

		headerEl?.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
		expect(wrapperEl.classList.contains('au_expanded')).toBe(false);
		expect(headerEl?.getAttribute('aria-expanded')).toBe('false');
	});
});

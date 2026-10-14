import { TwoWayToggleSetting } from '../src/settings/two-way-toggle-setting';

describe('TwoWayToggleSetting', () => {
	it('changes value when the end option is clicked', () => {
		const root = document.createElement('div');
		const changes: string[] = [];
		const toggle = new TwoWayToggleSetting<'keepBoth' | 'askMe'>(root)
			.setOptionPair('keepBoth', 'Keep both', 'askMe', 'Ask me')
			.setValue('keepBoth')
			.onChange((value) => {
				changes.push(value);
			});

		toggle.leftButton.buttonEl.click();
		expect(changes).toEqual(['askMe']);
		expect(toggle.leftButton.buttonEl.getAttribute('aria-pressed')).toBe('true');
	});
});

import { ConfirmationModal } from '../src/modals/confirmation-modal';

function fakeApp() {
	return {} as never;
}

describe('ConfirmationModal', () => {
	it('runs confirmAction on confirm', () => {
		let didConfirm = false;
		const modal = new ConfirmationModal({
			app: fakeApp(),
			title: 'Stop syncing?',
			confirmAction: () => {
				didConfirm = true;
			},
		});
		modal.onOpen();
		const buttons = modal.contentEl.querySelectorAll('button');
		buttons[1].dispatchEvent(new MouseEvent('click'));
		expect(didConfirm).toBe(true);
	});

	it('runs cancelAction on cancel', () => {
		let didCancel = false;
		const modal = new ConfirmationModal({
			app: fakeApp(),
			confirmAction: () => {},
			cancelAction: () => {
				didCancel = true;
			},
		});
		modal.onOpen();
		const buttons = modal.contentEl.querySelectorAll('button');
		buttons[0].dispatchEvent(new MouseEvent('click'));
		expect(didCancel).toBe(true);
	});
});

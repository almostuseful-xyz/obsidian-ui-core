import { Modal } from 'obsidian';
import { ConfirmationModal, askConfirmation } from '../src/modals/confirmation-modal';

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

	it('still closes the modal if confirmAction throws', () => {
		const closeSpy = jest.spyOn(Modal.prototype, 'close');
		const caught: unknown[] = [];
		const onWindowError = (event: ErrorEvent): void => {
			event.preventDefault();
			caught.push(event.error);
		};
		window.addEventListener('error', onWindowError);
		try {
			const modal = new ConfirmationModal({
				app: fakeApp(),
				confirmAction: () => {
					throw new Error('boom');
				},
			});
			modal.onOpen();
			const buttons = modal.contentEl.querySelectorAll('button');
			buttons[1].dispatchEvent(new MouseEvent('click'));
			expect(caught).toHaveLength(1);
			expect(closeSpy).toHaveBeenCalledTimes(1);
		} finally {
			window.removeEventListener('error', onWindowError);
			closeSpy.mockRestore();
		}
	});
});

describe('askConfirmation', () => {
	// Obsidian's Modal.close() runs onClose synchronously (verified in Obsidian 1.16), and the mock does too.
	// askConfirmation treats onClose as "dismissed", so the confirm action must settle before close().
	function openCaptured(): { getModal: () => ConfirmationModal } {
		let captured: ConfirmationModal | null = null;
		jest.spyOn(Modal.prototype, 'open').mockImplementation(function (this: ConfirmationModal) {
			captured = this;
			this.onOpen();
		});
		return {
			getModal: () => {
				if (!captured) throw new Error('modal was not opened');
				return captured;
			},
		};
	}

	afterEach(() => {
		jest.restoreAllMocks();
	});

	it('resolves true when the confirm button is clicked', async () => {
		const opened = openCaptured();
		const answer = askConfirmation({ app: fakeApp(), title: 'Allow?', confirmLabel: 'Allow' });
		opened.getModal().contentEl.querySelectorAll('button')[1].dispatchEvent(new MouseEvent('click'));
		await expect(answer).resolves.toBe(true);
	});

	it('resolves false when the cancel button is clicked', async () => {
		const opened = openCaptured();
		const answer = askConfirmation({ app: fakeApp(), title: 'Allow?' });
		opened.getModal().contentEl.querySelectorAll('button')[0].dispatchEvent(new MouseEvent('click'));
		await expect(answer).resolves.toBe(false);
	});

	it('resolves false when dismissed without a button (Escape / backdrop)', async () => {
		const opened = openCaptured();
		const answer = askConfirmation({ app: fakeApp(), title: 'Allow?' });
		opened.getModal().close();
		await expect(answer).resolves.toBe(false);
	});
});

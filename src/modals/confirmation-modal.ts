import { App, Modal, Setting } from 'obsidian';

//////////////
//////////////

export interface ConfirmationModalOptions {
	app: App;
	title?: string;
	message?: string;
	cancelLabel?: string;
	cancelAction?: () => void;
	confirmLabel?: string;
	confirmAction: () => void;
}

/**
 * Yes/no modal that takes `App` only. Titles go through `setTitle`.
 */
export class ConfirmationModal extends Modal {
	title: string = 'Confirmation';
	message: string = 'Are you sure?';
	cancelLabel: string = 'Cancel';
	cancelAction: () => void = () => {};
	confirmLabel: string = 'Yes';
	confirmAction: () => void;

	constructor(options: ConfirmationModalOptions) {
		super(options.app);
		if (options.title) this.title = options.title;
		if (options.message) this.message = options.message;
		if (options.cancelLabel) this.cancelLabel = options.cancelLabel;
		if (options.confirmLabel) this.confirmLabel = options.confirmLabel;
		if (options.cancelAction) this.cancelAction = options.cancelAction;
		this.confirmAction = options.confirmAction;
	}

	onOpen(): void {
		this.setTitle(this.title);
		this.contentEl.createEl('p', { text: this.message });

		new Setting(this.contentEl)
			.setClass('au_modal-actions')
			.addButton((cancelBtn) => {
				cancelBtn.setClass('au_button');
				cancelBtn.setButtonText(this.cancelLabel);
				// Act before close(): Obsidian runs onClose synchronously, and askConfirmation reads onClose as a dismissal.
				cancelBtn.onClick(() => {
					try {
						this.cancelAction();
					} finally {
						this.close();
					}
				});
			})
			.addButton((confirmBtn) => {
				confirmBtn.setClass('au_button');
				confirmBtn.setWarning();
				confirmBtn.setButtonText(this.confirmLabel);
				confirmBtn.onClick(() => {
					try {
						this.confirmAction();
					} finally {
						this.close();
					}
				});
			});
	}

	onClose(): void {
		this.titleEl.empty();
		this.contentEl.empty();
	}
}

/**
 * Opens a confirmation modal and resolves when the user chooses.
 */
export function askConfirmation(options: Omit<ConfirmationModalOptions, 'confirmAction' | 'cancelAction'>): Promise<boolean> {
	return new Promise((resolve) => {
		let isSettled = false;
		const finish = (didConfirm: boolean): void => {
			if (isSettled) return;
			isSettled = true;
			resolve(didConfirm);
		};
		const modal = new ConfirmationModal({
			...options,
			confirmAction: () => finish(true),
			cancelAction: () => finish(false),
		});
		const originalOnClose = modal.onClose.bind(modal);
		modal.onClose = () => {
			originalOnClose();
			finish(false);
		};
		modal.open();
	});
}

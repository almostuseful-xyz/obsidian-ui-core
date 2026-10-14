import '../styles/support-button-set.scss';
import { Setting } from 'obsidian';

//////////////
//////////////

export interface SupportLink {
	label: string;
	url: string;
	icon?: string;
	isPrimary?: boolean;
}

export interface CreateSupportButtonSetProps {
	containerEl: HTMLElement | DocumentFragment;
	heading: string;
	links: SupportLink[];
}

/**
 * Parameterised support/social row. Callers supply heading text and URLs.
 */
export function createSupportButtonSet(props: CreateSupportButtonSetProps): void {
	const supportBarEl = props.containerEl.createDiv('au_support-btn-set');
	const settingEl = new Setting(supportBarEl);
	settingEl.infoEl.createEl('p').setText(props.heading);
	for (const link of props.links) {
		settingEl.addButton((btn) => {
			btn.setClass(link.isPrimary ? 'au_primary-button' : 'au_secondary-button');
			btn.setTooltip(link.label);
			if (link.icon) btn.setIcon(link.icon);
			else btn.setButtonText(link.label);
			btn.onClick(() => {
				window.open(link.url, '_blank');
			});
		});
	}
}

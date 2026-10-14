import { Setting } from 'obsidian';

//////////////
//////////////

export interface CollapsibleControlsSectionProps {
	containerEl: HTMLElement;
	heading: string;
	description?: string;
	isExpanded?: boolean;
}

/**
 * Builds a headed, collapsible settings card (`au_section-wrapper` + `au_controls-section`).
 */
export function createCollapsibleControlsSection(props: CollapsibleControlsSectionProps): {
	wrapperEl: HTMLElement;
	contentEl: HTMLElement;
	setExpanded: (isExpanded: boolean) => void;
} {
	const wrapperEl = props.containerEl.createDiv('au_section-wrapper');
	const sectionEl = wrapperEl.createDiv('au_controls-section');
	const headerEl = sectionEl.createDiv('au_controls-header au_controls-header--clickable');
	const arrowEl = headerEl.createSpan('au_collapse-arrow');
	arrowEl.setText('›');
	const contentWrapEl = sectionEl.createDiv('au_controls-content');
	const contentEl = contentWrapEl.createDiv();

	new Setting(headerEl).setName(props.heading).setDesc(props.description ?? '').setClass('au_setting');

	const setExpanded = (isExpanded: boolean): void => {
		wrapperEl.classList.toggle('au_expanded', isExpanded);
		arrowEl.classList.toggle('au_expanded', isExpanded);
		headerEl.setAttribute('aria-expanded', String(isExpanded));
	};

	let isExpanded = props.isExpanded ?? true;
	setExpanded(isExpanded);
	headerEl.addEventListener('click', () => {
		isExpanded = !isExpanded;
		setExpanded(isExpanded);
	});

	return { wrapperEl, contentEl, setExpanded };
}

import '../styles/settings.scss';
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
 * Builds the animated body of a settings card.
 * The closing row has no padding of its own, so it can reach zero height.
 */
export function createCollapsibleSectionContent(sectionEl: HTMLElement, contentClass?: string): HTMLElement {
	const collapseEl = sectionEl.createDiv('au_controls-collapse');
	const clipEl = collapseEl.createDiv('au_controls-collapse-inner');
	let contentClasses = 'au_controls-content';
	if (contentClass) contentClasses = `${contentClasses} ${contentClass}`;
	return clipEl.createDiv(contentClasses);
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

	// Build the header directly as a Setting rather than wrapping a Setting in a
	// container div; Obsidian 1.15+ styles each .setting-item as its own card.
	const headerSetting = new Setting(sectionEl)
		.setClass('au_controls-header')
		.setClass('au_controls-header--clickable')
		.setName(props.heading)
		.setDesc(props.description ?? '');

	const headerEl = headerSetting.settingEl;
	headerEl.setAttribute('role', 'button');
	headerEl.setAttribute('tabindex', '0');

	const arrowEl = headerEl.createSpan('au_collapse-arrow');
	arrowEl.setText('›');
	arrowEl.setAttribute('aria-hidden', 'true');

	const contentEl = createCollapsibleSectionContent(sectionEl);

	const setExpanded = (isExpanded: boolean): void => {
		wrapperEl.classList.toggle('au_expanded', isExpanded);
		arrowEl.classList.toggle('au_expanded', isExpanded);
		headerEl.setAttribute('aria-expanded', String(isExpanded));
	};

	let isExpanded = props.isExpanded ?? true;
	setExpanded(isExpanded);

	const toggleExpanded = (): void => {
		isExpanded = !isExpanded;
		setExpanded(isExpanded);
	};

	headerEl.addEventListener('click', toggleExpanded);
	headerEl.addEventListener('keydown', (event: KeyboardEvent) => {
		if (event.key !== 'Enter' && event.key !== ' ') return;
		event.preventDefault();
		toggleExpanded();
	});

	return { wrapperEl, contentEl, setExpanded };
}

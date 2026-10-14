import '../styles/toggle-accordion.scss';
import { Setting, ToggleComponent } from 'obsidian';

//////////////
//////////////

/**
 * A toggle that expands nested settings underneath the same card.
 */
export class ToggleAccordionSetting {
	containerEl: HTMLElement;
	toggleSetting: Setting;
	toggle: ToggleComponent;
	sectionEl: HTMLElement;
	sectionHeaderEl: HTMLElement;
	sectionContentEl: HTMLElement;
	sectionContentInnerEl: HTMLElement;

	constructor(containerEl: HTMLElement) {
		this.containerEl = containerEl;
		this.sectionEl = this.containerEl.createDiv('au_toggle-accordion');
		this.sectionHeaderEl = this.sectionEl.createDiv('au_toggle-accordion-header');
		this.sectionContentEl = this.sectionEl.createDiv('au_toggle-accordion-content');
		this.sectionContentInnerEl = this.sectionContentEl.createDiv('au_toggle-accordion-content-inner');
		this.toggleSetting = new Setting(this.sectionHeaderEl)
			.setClass('au_setting')
			.addToggle((toggle) => {
				this.toggle = toggle;
			});
	}

	setName(name: string): ToggleAccordionSetting {
		this.toggleSetting.setName(name);
		return this;
	}

	setDesc(desc: string): ToggleAccordionSetting {
		this.toggleSetting.setDesc(desc);
		return this;
	}

	setExpanded(expanded: boolean): ToggleAccordionSetting {
		this.toggle.setValue(expanded);
		this.sectionEl.classList.toggle('au_expanded', expanded);
		return this;
	}

	onToggle(toggleHandler: (value: boolean) => unknown): ToggleAccordionSetting {
		this.toggle.onChange((value) => {
			this.setExpanded(value);
			toggleHandler(value);
		});
		return this;
	}

	setContent(contentHandler: (container: HTMLElement) => unknown): this {
		contentHandler(this.sectionContentInnerEl);
		return this;
	}
}

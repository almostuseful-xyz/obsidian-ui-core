import '../styles/notices.scss';
import { Notice } from 'obsidian';

//////////////
//////////////

export interface NoticeTemplate {
	noticeBody: DocumentFragment;
	scrollAreaEl: HTMLDivElement;
	footerEl: HTMLDivElement;
}

export interface CreateNoticeTemplateOptions {
	pluginDisplayName: string;
	noticeNumber?: number;
	noticeTotal?: number;
}

/**
 * Builds a labelled notice body. Pass the plugin display name so the kit never hard-codes a product.
 */
export function createNoticeTemplate(options: CreateNoticeTemplateOptions): NoticeTemplate {
	const noticeBody = createFragment();
	const scrollAreaEl = noticeBody.createDiv('au_notice-scroll');
	const labelEl = scrollAreaEl.createEl('p', { cls: 'au_notice-label' });
	labelEl.setText(options.pluginDisplayName);
	const footerEl = noticeBody.createDiv('au_notice-footer');
	return { noticeBody, scrollAreaEl, footerEl };
}

/**
 * Shows a notice that stays until dismissed.
 */
export function launchPersistentNotice(noticeBody: DocumentFragment): Notice {
	const notice = new Notice(noticeBody, 0);
	notice.noticeEl.classList.add('au_notice');
	wireNoticePointerHandling(notice.noticeEl);
	return notice;
}

/**
 * Scroll and footer need pointer events; stop bubbling so Obsidian does not dismiss on body clicks.
 */
function wireNoticePointerHandling(noticeContentEl: HTMLElement): void {
	noticeContentEl.querySelector('.au_notice-scroll')?.addEventListener('click', (event) => {
		event.stopPropagation();
	});

	noticeContentEl.querySelector('.au_notice-footer')?.addEventListener('click', (event) => {
		const isActionTarget = event.target instanceof HTMLElement && event.target.closest('a, button');
		if (isActionTarget) return;
		event.stopPropagation();
	});
}

/**
 * Row for primary CTAs in notice scroll content.
 */
export function createNoticeBodyCtaRow(scrollAreaEl: HTMLElement): HTMLDivElement {
	return scrollAreaEl.createDiv('au_notice-body-cta-row');
}

/**
 * Primary CTA button inside a notice body CTA row.
 */
export function createNoticeBodyCtaButton(parentEl: HTMLElement, label: string): HTMLButtonElement {
	const buttonEl = parentEl.createEl('button');
	buttonEl.setText(label);
	buttonEl.classList.add('au_primary-btn');
	return buttonEl;
}

/**
 * Inline quote chip for shortcuts or commands inside a sentence.
 */
export function createNoticeInlineQuote(parentEl: HTMLElement, text: string): HTMLQuoteElement {
	return parentEl.createEl('q', {
		cls: 'au_notice-inline-quote',
		text,
	});
}

export interface CreateNoticeCtaBarProps {
	primaryLabel?: string;
	tertiaryLabel?: string;
	footerLink?: { href: string; label: string };
	footerLinks?: { href: string; label: string }[];
}

/**
 * Footer action bar for a persistent notice.
 */
export function createNoticeCtaBar(footerEl: HTMLElement, props: CreateNoticeCtaBarProps): {
	ctaBarEl: HTMLDivElement;
	primaryBtnEl: HTMLButtonElement | null;
	tertiaryBtnEl: HTMLButtonElement | null;
	footerLinkEls: HTMLAnchorElement[];
} {
	let primaryBtnEl: HTMLButtonElement | null = null;
	let tertiaryBtnEl: HTMLButtonElement | null = null;
	const footerLinkEls: HTMLAnchorElement[] = [];
	const links = props.footerLinks ?? (props.footerLink ? [props.footerLink] : []);

	if (links.length > 0) {
		const footerLinksEl = footerEl.createDiv('au_notice-footer-links');
		for (const link of links) {
			const footerLinkEl = footerLinksEl.createEl('a');
			footerLinkEl.setAttribute('href', link.href);
			footerLinkEl.setText(link.label);
			footerLinkEl.onClickEvent((event) => event.stopPropagation());
			footerLinkEls.push(footerLinkEl);
		}
	}

	const ctaBarEl = footerEl.createDiv('au_notice-cta-bar');

	if (props.primaryLabel) {
		primaryBtnEl = ctaBarEl.createEl('button');
		primaryBtnEl.setText(props.primaryLabel);
		primaryBtnEl.classList.add('au_primary-btn');
	}

	if (props.tertiaryLabel) {
		tertiaryBtnEl = ctaBarEl.createEl('button');
		tertiaryBtnEl.setText(props.tertiaryLabel);
		tertiaryBtnEl.classList.add('au_tertiary-btn');
	}

	return { ctaBarEl, primaryBtnEl, tertiaryBtnEl, footerLinkEls };
}

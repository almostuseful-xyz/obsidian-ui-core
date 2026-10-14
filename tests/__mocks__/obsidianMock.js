class Setting {
	constructor(containerEl) {
		this.containerEl = containerEl;
		this.controlEl = document.createElement('div');
		containerEl.appendChild(this.controlEl);
		this.buttons = [];
		this.toggles = [];
	}
	setClass() {
		return this;
	}
	setName() {
		return this;
	}
	setDesc() {
		return this;
	}
	addButton(cb) {
		const buttonEl = document.createElement('button');
		const button = {
			buttonEl,
			setClass() {
				return this;
			},
			setButtonText(text) {
				buttonEl.textContent = text;
				return this;
			},
			setWarning() {
				return this;
			},
			onClick(handler) {
				buttonEl.addEventListener('click', handler);
				return this;
			},
		};
		this.buttons.push(button);
		this.controlEl.appendChild(buttonEl);
		cb(button);
		return this;
	}
	addToggle(cb) {
		const toggle = {
			value: false,
			setValue(value) {
				this.value = value;
				return this;
			},
			onChange(handler) {
				this.onChangeHandler = handler;
				return this;
			},
		};
		this.toggles.push(toggle);
		cb(toggle);
		return this;
	}
}

class Modal {
	constructor(app) {
		this.app = app;
		this.titleEl = document.createElement('div');
		this.contentEl = document.createElement('div');
		if (!this.contentEl.createEl) {
			this.contentEl.createEl = (tag, opts = {}) => {
				const el = document.createElement(tag);
				if (opts.text) el.textContent = opts.text;
				if (opts.cls) el.className = opts.cls;
				this.contentEl.appendChild(el);
				return el;
			};
		}
	}
	setTitle(title) {
		this.titleEl.textContent = title;
	}
	open() {}
	close() {
		this.onClose();
	}
	onOpen() {}
	onClose() {}
}

class Notice {
	constructor(body) {
		this.noticeEl = document.createElement('div');
		this.noticeEl.appendChild(body);
	}
}

const Platform = { isDesktopApp: true, isMobile: false, isIosApp: false, isAndroidApp: false };

function normalizePath(path) {
	return path.replace(/\\/g, '/');
}

module.exports = { Setting, Modal, Notice, Platform, normalizePath };

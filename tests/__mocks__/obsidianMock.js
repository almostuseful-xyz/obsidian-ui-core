class Setting {
	constructor(containerEl) {
		this.containerEl = containerEl;
		this.settingEl = document.createElement('div');
		this.settingEl.className = 'setting-item';
		this.infoEl = document.createElement('div');
		this.infoEl.className = 'setting-item-info';
		this.nameEl = document.createElement('div');
		this.nameEl.className = 'setting-item-name';
		this.descEl = document.createElement('div');
		this.descEl.className = 'setting-item-description';
		this.infoEl.appendChild(this.nameEl);
		this.infoEl.appendChild(this.descEl);
		this.controlEl = document.createElement('div');
		this.controlEl.className = 'setting-item-control';
		this.settingEl.appendChild(this.infoEl);
		this.settingEl.appendChild(this.controlEl);
		containerEl.appendChild(this.settingEl);
		this.buttons = [];
		this.toggles = [];
	}
	setClass(cls) {
		if (cls) this.settingEl.classList.add(cls);
		return this;
	}
	setName(name) {
		this.nameEl.textContent = typeof name === 'string' ? name : '';
		return this;
	}
	setDesc(desc) {
		this.descEl.textContent = typeof desc === 'string' ? desc : '';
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

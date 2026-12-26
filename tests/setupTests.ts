if (typeof global.TextEncoder === 'undefined') {
	const { TextEncoder, TextDecoder } = require('util');
	global.TextEncoder = TextEncoder;
	global.TextDecoder = TextDecoder;
}

HTMLElement.prototype.empty = function () {
	this.replaceChildren();
};

HTMLElement.prototype.setText = function (val) {
	this.textContent = typeof val === 'string' ? val : val.textContent ?? '';
};

HTMLElement.prototype.createDiv = function (cls) {
	const el = document.createElement('div');
	if (cls) el.className = cls;
	this.appendChild(el);
	return el;
};
HTMLElement.prototype.createSpan = function (cls) {
	const el = document.createElement('span');
	if (cls) el.className = cls;
	this.appendChild(el);
	return el;
};
HTMLElement.prototype.createEl = function (tag, opts = {}) {
	const el = document.createElement(tag);
	if (opts.text) el.textContent = opts.text;
	if (opts.cls) el.className = opts.cls;
	this.appendChild(el);
	return el;
};
DocumentFragment.prototype.createDiv = HTMLElement.prototype.createDiv;
DocumentFragment.prototype.createEl = HTMLElement.prototype.createEl;

global.createFragment = () => document.createDocumentFragment();

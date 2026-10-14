import { isRootPath, sanitizeFileFolderName, singleOrPlural } from '../src/utils/filename';

describe('filename helpers', () => {
	it('replaces every forbidden character', () => {
		expect(sanitizeFileFolderName('a<>:"|?*\\/b')).toBe('a_________b');
	});

	it('treats empty and slash as root', () => {
		expect(isRootPath('')).toBe(true);
		expect(isRootPath('/')).toBe(true);
		expect(isRootPath('Notes')).toBe(false);
	});

	it('picks singular vs plural', () => {
		expect(singleOrPlural(1, 'file')).toBe('file');
		expect(singleOrPlural(2, 'file')).toBe('files');
	});
});

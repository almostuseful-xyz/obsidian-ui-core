//////////////
//////////////

const DROPBOX_FORBIDDEN_CHARS = /[\\/<>:"|?*\u0000-\u001f]/g;
const WINDOWS_RESERVED_NAMES = /^(con|prn|aux|nul|com[1-9]|lpt[1-9])(\..*)?$/i;

/**
 * Returns a singular or plural label from a count.
 */
export function singleOrPlural(count: number, singleVersion: string, pluralVersion?: string): string {
	if (count === 1) return singleVersion;
	if (pluralVersion) return pluralVersion;
	return `${singleVersion}s`;
}

/**
 * True when the path is the vault or Dropbox root.
 */
export function isRootPath(path: string): boolean {
	return path === '' || path === '/';
}

/**
 * Replaces Dropbox- and OS-forbidden characters so a local name can be uploaded.
 */
export function sanitizeFileFolderName(name: string): string {
	let cleaned = name.replace(DROPBOX_FORBIDDEN_CHARS, '_');
	cleaned = cleaned.replace(/[. ]+$/g, '');
	if (WINDOWS_RESERVED_NAMES.test(cleaned)) cleaned = `_${cleaned}`;
	if (!cleaned) cleaned = '_untitled';
	return cleaned;
}

/**
 * Sanitises each path segment independently.
 */
export function sanitizeRelativePath(path: string): string {
	return path
		.split('/')
		.map((segment) => (segment === '.' || segment === '..' ? segment : sanitizeFileFolderName(segment)))
		.join('/');
}

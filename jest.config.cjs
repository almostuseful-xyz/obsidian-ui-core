module.exports = {
	clearMocks: true,
	testEnvironment: 'jest-environment-jsdom',
	setupFilesAfterEnv: ['<rootDir>/tests/setupTests.ts'],
	moduleNameMapper: {
		'\\.(css|scss)$': '<rootDir>/tests/__mocks__/styleMock.js',
		'^obsidian$': '<rootDir>/tests/__mocks__/obsidianMock.js',
	},
	transform: {
		'^.+\\.(t|j)sx?$': 'babel-jest',
	},
	testMatch: ['<rootDir>/tests/**/*.test.ts'],
};
